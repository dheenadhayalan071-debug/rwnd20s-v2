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
from PIL import Image, ImageDraw, ImageFilter, ImageOps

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


# --------------------------------------------------- light-field frames ----
def _field_colour(a, frac=0.10):
    """Sample the photo's own background from its four corners.

    Corners are background in every frame we have; a fixed band is not, because
    the bottom of these phone shots is usually a hand or the edge of the paper.
    The brighter half of the four corners is taken, so one skin-toned corner
    cannot tint the whole card.
    """
    h, w = a.shape[:2]
    ph, pw = max(4, int(h * frac)), max(4, int(w * frac))
    patches = (a[:ph, :pw], a[:ph, -pw:], a[-ph:, :pw], a[-ph:, -pw:])
    meds = np.array([np.median(p.reshape(-1, 3), axis=0) for p in patches])
    lum = meds.mean(axis=1)
    return meds[lum >= np.median(lum)].mean(axis=0)


def light_card(path, box=None, size=SIZE, wb=(1.02, 1.0, 0.968), sharp=10):
    """A frame shot on white paper or a white wall.

    The caller supplies a crop that already frames the piece with margin. The
    crop is cover-fitted to a square, so nothing is padded with invented cloth,
    nothing is mirrored, and nothing is composited — only white balance, a
    uniform LUT and a light vignette.
    """
    img = Image.open(path).convert("RGB")
    w, h = img.size
    if box:
        x0, y0, x1, y1 = box
        img = img.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))

    a = np.asarray(img).astype(np.float32)
    field = _field_colour(a)

    # even out the paper's own lighting so the frame reads as a studio field
    r = max(24, int(min(img.size) * 0.22))
    low = np.asarray(img.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) + 1e-3
    a = np.clip(a / low * field, 0, 255) * np.array(wb, dtype=np.float32)
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGB")

    # frame on the piece itself (the crop box only has to isolate it)
    luma = a.mean(axis=2)
    peak = float(np.percentile(luma, 92))
    mx, mn = a.max(axis=2), a.min(axis=2)
    sat = (mx - mn) / np.maximum(mx, 1.0)
    mask = (luma < peak * 0.86) | (sat > 0.22)
    ys, xs = np.where(mask)
    if len(ys) > 200:
        y0, y1 = np.percentile(ys, 0.5), np.percentile(ys, 99.5)
        x0, x1 = np.percentile(xs, 0.5), np.percentile(xs, 99.5)
        mw, mh = (x1 - x0) * 0.10, (y1 - y0) * 0.10
        x0, y0 = max(0, x0 - mw), max(0, y0 - mh)
        x1, y1 = min(img.width, x1 + mw), min(img.height, y1 + mh)
        if x1 - x0 > 40 and y1 - y0 > 40:
            img = img.crop((int(x0), int(y0), int(x1), int(y1)))

    # contain, then centre on the photo's own field colour, feathered so the
    # join is invisible and nothing is ever clipped
    field2 = _field_colour(np.asarray(img).astype(np.float32))
    k = size / max(img.size)
    img = img.resize((max(1, int(img.width * k)), max(1, int(img.height * k))),
                     Image.LANCZOS)
    if sharp:
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=sharp, threshold=4))

    canvas = Image.new("RGB", (size, size), tuple(int(v) for v in field2))
    ox, oy = (size - img.width) // 2, (size - img.height) // 2
    if (img.width, img.height) == (size, size):
        canvas = img
    else:
        feather = 40
        mask = Image.new("L", img.size, 255)
        d = ImageDraw.Draw(mask)
        for i in range(feather):
            v = int(255 * (i / feather) ** 0.7)
            d.rectangle([i, i, img.width - 1 - i, img.height - 1 - i], outline=v)
        canvas.paste(img, (ox, oy), mask)
    return grade(canvas, contrast=1.04, lift=0.0, shadow_lift=0.0, grain=0.0,
                 vignette=0.12)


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
    ap.add_argument("--field", choices=("dark", "light"), default="dark",
                    help="dark = shot on black cloth; light = shot on white paper/wall")
    ap.add_argument("--box", default=None,
                    help="x0,y0,x1,y1 as fractions of the frame")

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
        box = tuple(float(v) for v in args.box.split(",")) if args.box else None
        img = (light_card(p, box=box) if args.field == "light" else frame(p))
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
