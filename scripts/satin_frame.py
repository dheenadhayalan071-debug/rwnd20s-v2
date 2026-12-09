#!/usr/bin/env python3
"""
satin_frame.py — turn a photograph shot on dark cloth into a catalogue frame.

This is the production tool for real photography. It does no compositing and
invents no pixels: it crops, squares on the cloth, lifts shadow detail, matches
the house grade, and exports 1600x1600. Because the piece is already on black
satin, there is nothing to mask — which is the whole point.

Shooting spec the tool assumes (see SHOOTING-LIST.md):
  * piece on black cloth / black satin, no other objects in frame
  * window light from one side, no flash, no overhead spotlight
  * phone at full resolution, one piece per file
  * piece fills roughly 60-80% of the frame

Usage:
    python3 scripts/satin_frame.py refs/photo.jpg --handle kitty-milk
    python3 scripts/satin_frame.py refs/*.jpg --out product-images --review
"""
import argparse
import glob
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIZE = 1600


def _lut(contrast=1.05, lift=0.012):
    x = np.arange(256, dtype=np.float32) / 255.0
    y = np.clip((x - 0.5) * contrast + 0.5 + lift, 0, 1)
    return (y * 255).round().astype(np.uint8).tolist()


def grade(img, contrast=1.02, lift=0.0, shadow_lift=0.07, grain=0.0,
          vignette=0.14):
    """Uniform LUT only. Never per-channel gamma — that turns silver gold."""
    t = _lut(contrast, lift)
    r, g, b = img.split()
    img = Image.merge("RGB", (r.point(t), g.point(t), b.point(t)))

    a = np.asarray(img).astype(np.float32)
    # lift the cloth off pure black so the fold texture survives compression
    a = a * (1.0 - shadow_lift) + 255.0 * shadow_lift * (a / 255.0) ** 0.55

    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    r2 = np.sqrt(((xx - w / 2) / w) ** 2 + ((yy - h / 2) / h) ** 2)
    a *= (1.0 - vignette * np.clip(r2 / 0.72, 0, 1) ** 2)[..., None]

    rng = np.random.default_rng(3)
    a += rng.normal(0, grain, a.shape[:2])[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGB")


def subject_box(img, dark_cloth=26.0):
    """Find where the piece sits, so it can be centred without hand-guessing."""
    sm = img.copy()
    sm.thumbnail((400, 400))
    a = np.asarray(sm.convert("L")).astype(np.float32)
    mask = a > dark_cloth
    if mask.sum() < 40:
        return None
    ys, xs = np.where(mask)
    h, w = a.shape
    # trim the extreme 0.3% so a single hot pixel cannot set the box
    lo_y, hi_y = np.percentile(ys, 0.3) / h, np.percentile(ys, 99.7) / h
    lo_x, hi_x = np.percentile(xs, 0.3) / w, np.percentile(xs, 99.7) / w
    return lo_x, lo_y, hi_x, hi_y


def frame(path, pad=0.14, centre=True):
    img = Image.open(path).convert("RGB")
    box = subject_box(img) if centre else None
    if box:
        w, h = img.size
        x0, y0, x1, y1 = box
        # square the box on the subject, keeping context around it
        cw, ch = (x1 - x0) * w, (y1 - y0) * h
        side = max(cw, ch) / (1 - 2 * pad)
        cx, cy = (x0 + x1) / 2 * w, (y0 + y1) / 2 * h
        left, top = int(cx - side / 2), int(cy - side / 2)
        if side >= min(w, h) or left < 0 or top < 0 or left + side > w or top + side > h:
            s = min(w, h)
            left, top, side = (w - s) // 2, (h - s) // 2, s
        crop = img.crop((left, top, left + int(side), top + int(side)))
    else:
        s = min(img.size)
        crop = img.crop(((img.width - s) // 2, (img.height - s) // 2,
                         (img.width + s) // 2, (img.height + s) // 2))

    # square by mirroring the cloth edge when the crop runs short
    if crop.size != (crop.width, crop.width):
        crop = crop.resize((crop.width, crop.width), Image.LANCZOS)
    crop = crop.resize((SIZE, SIZE), Image.LANCZOS)
    crop = crop.filter(ImageFilter.UnsharpMask(radius=1.8, percent=58, threshold=2))
    return grade(crop)


def detail(preview, box=(0.22, 0.20, 0.80, 0.78)):
    w, h = preview.size
    c = preview.crop((int(box[0] * w), int(box[1] * h),
                      int(box[2] * w), int(box[3] * h)))
    return c.resize((SIZE, SIZE), Image.LANCZOS).filter(
        ImageFilter.UnsharpMask(radius=1.4, percent=45, threshold=3))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("photos", nargs="+")
    ap.add_argument("--handle", help="output name; omit to use the file stem")
    ap.add_argument("--out", default=os.path.join(ROOT, "product-images"))
    ap.add_argument("--review", action="store_true")
    ap.add_argument("--no-detail", action="store_true")
    args = ap.parse_args()

    paths = []
    for p in args.photos:
        paths.extend(sorted(glob.glob(p)) or [p])

    made = []
    for p in paths:
        if not os.path.exists(p):
            print("  missing:", p)
            continue
        name = args.handle or os.path.splitext(os.path.basename(p))[0].lower()
        img = frame(p)
        os.makedirs(args.out, exist_ok=True)
        img.save(os.path.join(args.out, name + ".jpg"), quality=88,
                 optimize=True, progressive=True)
        if not args.no_detail:
            detail(img).save(os.path.join(args.out, name + "-detail.jpg"),
                             quality=88, optimize=True, progressive=True)
        kb = os.path.getsize(os.path.join(args.out, name + ".jpg")) // 1024
        print(f"  {name:36s} {kb:4d}KB")
        made.append((name, img))

    if args.review and made:
        cols, cell = 4, 400
        rows = (len(made) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 20)), (14, 14, 16))
        d = ImageDraw.Draw(sheet)
        for i, (n, im) in enumerate(made):
            t = im.copy()
            t.thumbnail((cell - 6, cell - 14))
            x, y = (i % cols) * cell, (i // cols) * (cell + 20)
            sheet.paste(t, (x + (cell - t.width) // 2, y + 18))
            d.text((x + 4, y + 4), n, fill=(235, 235, 235))
        out = "/tmp/satin_review.jpg"
        sheet.save(out, quality=90)
        print("review ->", out)


if __name__ == "__main__":
    main()
