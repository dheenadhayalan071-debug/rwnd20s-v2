#!/usr/bin/env python3
"""Attach product images to the import files.

Existing Shopify CDN files are kept as they are. Products with no image get
either an existing repo photo (product-images/) or a generated one
(product-images/generated/).

Image Src is written as an absolute GitHub raw URL, which is what the Shopify
importer can actually download from (see IMAGES.md). A bare `/product-images/…`
path is not fetchable and will silently import as "no image".
"""
import csv, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NEW = ROOT / "archive/catalog/new-products.csv"
MAIN = ROOT / "products_export_fixed.csv"
RAW = "https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main"

# handle -> repo file stem in product-images/
REPO = {
    "marlboro-keychain": "marlboro-keychain-studio",
    "diet-coke-keychain": "diet-coke-keychain-studio",
    "monster-keychain": "monster-keychain-studio",
    "red-bull-keychain": "red-bull-keychain-studio",
    "chocobee-keychain": "choco-chip-keychain-studio",
    "spider-man-couple-keychain": "spider-couple-keychains-studio",
    "wine-bottle-chain": "wine-flight-keychain-studio",
    "skull-cross": "skull-cross",
    "thick-silver-chain": "curb-chain",
}
# live products with no image, and the repo photo that belongs to them
LIVE = {
    "gta-keychain": "gta-vi-keychain-studio",
}

# Live products whose CSV rows point only at dead/stale Shopify CDN files, but
# whose photo is already in product-images/ under the product's real name. The
# handle says nothing useful here (`earring-1` is Scarlet Nova, not an earring),
# so the stems are looked up by title instead.
LIVE_STEMS = {
    "scarlet-nova": "scarlet-nova",
    "nocturne-cross": "nocturne-cross",
    "thorned-romance": "thorned-romance",
    "ruby-edge": "ruby-edge",
    "y2k-cyber-signet-ring": "y2k-cyber-signet-ring",
    "gta-keychain": "gta-vi-keychain-studio",
}

# Y2K Watch: five dials, one photo each. Keyed by the Option1 value in the CSV.
WATCH_DIALS = {
    "Black": "y2k-watch-black",
    "Cobalt Blue": "y2k-watch-blue",
    "Rose Mauve": "y2k-watch-pink",
    "Silver Grid": "y2k-watch-silver",
    "Wine Red": "y2k-watch-red",
    "Rainbow": "y2k-watch-rainbow",
}
# generated, single-product shots
GEN = {
    "skull-ring": "skull-ring",
    "tiger-ring": "tiger-ring",
    "eye-ring": "eye-ring",
    "red-stone-ring": "red-stone-ring",
    "feather-ring": "feather-ring",
    "long-ring": "long-ring",
    "eagle-ring": "eagle-ring",
    "cheetah-ring": "cheetah-ring",
    "fox-ring": "fox-ring",
    "fox-huge-ring": "fox-ring",  # generated shot is a chunky open-band fox head
    "serpent-pendant": "serpent-pendant",
    "silver-chain-thin": "silver-chain-thin",
    "black-chain": "black-chain",
    "star-swirl-pendant": "star-swirl-pendant",
    "red-cross-with-red-heart": "red-cross-with-red-heart",
    "y2k-heart-pendant": "y2k-heart-pendant",
    "silver-cross-with-black-stone": "silver-cross-with-black-stone",
    "snake-chain": "snake-chain",
    "black-rectangle-chain": "black-rectangle-chain",
    "silver-feather-bracelet": "silver-feather-bracelet",
    "star-with-stone-bracelet": "star-with-stone-bracelet",
    "red-eye-monkey-ring": "red-eye-monkey-ring",
    "evil-skull-ring": "evil-skull-ring",
    "thick-black-silver-bracelet": "thick-black-silver-bracelet",
}


def find(stem, folder):
    for ext in (".jpg", ".jpeg", ".png", ".webp"):
        p = folder / f"{stem}{ext}"
        if p.exists():
            return p
    return None


def url(path_or_str):
    """Repo-relative path or already-absolute URL -> fetchable URL."""
    s = str(path_or_str)
    if s.startswith("http"):
        return s
    return RAW + "/" + s.lstrip("/")


def exists_local(src):
    """True if an Image Src cell resolves to a file that is actually in the repo."""
    if not src.startswith("http"):
        return (ROOT / src.lstrip("/")).exists()
    if src.startswith(RAW + "/"):
        return (ROOT / src[len(RAW) + 1:]).exists()
    # stale Shopify CDN reference — check whether the photo still exists locally
    b = src.split("/")[-1].split("?")[0]
    b = re.sub(r"_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?=\.)", "", b)
    return (ROOT / "product-images" / b).exists()


def product_image(handle, title):
    """Best repo/generated photo for a product, or None."""
    if handle in REPO:
        p = find(REPO[handle], ROOT / "product-images")
        if p:
            return p
    if handle in GEN:
        p = find(GEN[handle], ROOT / "product-images" / "generated")
        if p:
            return p
    stem = LIVE_STEMS.get(handle)
    if stem:
        p = find(stem, ROOT / "product-images")
        if p:
            return p
    # fall back to the title's slug — several handles are misleading
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    p = find(slug, ROOT / "product-images")
    return p


SUFFIXES = ("", "-model", "-rope", "-detail", "-studio")
UUID = re.compile(r"_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?=\.)")


def repair_cdn(src, handle, title):
    """A stale Shopify CDN cell -> the same frame in the repo, if we have it.

    The CDN basename encodes the *old* handle plus an optional frame suffix
    (`earring-1-model.jpg`, `chain-3-rope.jpg`). Once the product was renamed,
    the photo is filed under its real name, so the handle prefix is swapped for
    the real stem and the suffix kept.
    """
    base = src.split("/")[-1].split("?")[0]
    base = UUID.sub("", base)
    stem, dot, ext = base.partition(".")
    if not dot:
        return None
    for suffix in SUFFIXES:
        if stem.endswith(suffix) and suffix:
            frame = suffix
            break
    else:
        frame = ""

    candidates = []
    stem_real = LIVE_STEMS.get(handle)
    if stem_real:
        candidates.append(stem_real + frame)
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    if slug:
        candidates.append(slug + frame)
    candidates.append(stem)  # unchanged, in case the file is simply here
    for c in candidates:
        p = find(c, ROOT / "product-images")
        if p:
            return p
    return None


def main():
    # These are historical import snapshots, not the live catalogue. Do not
    # rewrite or prepare them for import while a removed listing and imagery
    # explicitly rejected by the owner still appear in those files.
    blocked = {"ring-2", "bracelet-1", "bracelet-2", "bracelet-3", "y2k-chain-bracelet", "heart-chrome", "sword-heart-couple-pendant", "heart-sword-couple-ring"}
    for csv_path in (NEW, MAIN):
        with csv_path.open(newline="", encoding="utf-8-sig") as source:
            found = {row.get("Handle", "") for row in csv.DictReader(source)} & blocked
        if found:
            sys.exit(f"Refusing to prepare historical import {csv_path.name}: review withdrawn/held handles: {', '.join(sorted(found))}.")
    rows = list(csv.DictReader(NEW.open(newline="", encoding="utf-8-sig")))
    fields = list(rows[0].keys())
    attached, missing = 0, []

    for r in rows:
        h = r["Handle"]
        path = None
        if h in REPO:
            path = find(REPO[h], ROOT / "product-images")
        if path is None and h in GEN:
            path = find(GEN[h], ROOT / "product-images" / "generated")
        if path is None:
            missing.append(r["Title"])
            continue
        rel = path.relative_to(ROOT).as_posix()
        if "Image Src" not in fields:
            fields.append("Image Src")
        if "Image Alt Text" not in fields:
            fields.append("Image Alt Text")
        r["Image Src"] = url(rel)
        r["Image Alt Text"] = f"{r['Title']} \u2014 316L stainless steel {r['Type'].lower()}"
        attached += 1

    with NEW.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    main_rows = list(csv.DictReader(MAIN.open(newline="", encoding="utf-8-sig")))
    live_fixed = 0
    live_repaired = 0
    lost_frames = []

    for r in main_rows:
        src = r["Image Src"].strip()
        handle = r["Handle"]

        # Y2K Watch: one photo per dial, regardless of what the stale CDN cell says
        if handle == "y2k-watch":
            dial = (r.get("Option1 Value") or "").strip()
            stem = WATCH_DIALS.get(dial)
            p = find(stem, ROOT / "product-images") if stem else None
            if p is not None:
                new = url(p.relative_to(ROOT).as_posix())
                if src != new:
                    live_repaired += 1
                r["Image Src"] = new
                if not r["Image Alt Text"].strip():
                    r["Image Alt Text"] = f"Y2K Watch \u2014 {dial} dial"
            continue

        # rows whose CDN file no longer exists anywhere: repoint at the local photo
        if src and not exists_local(src):
            p = repair_cdn(src, handle, r["Title"]) if "cdn.shopify.com" in src else None
            p = p or product_image(handle, r["Title"])
            if p is not None:
                r["Image Src"] = url(p.relative_to(ROOT).as_posix())
                if not r["Image Alt Text"].strip():
                    r["Image Alt Text"] = f"{r['Title']} \u2014 316L stainless steel"
                live_repaired += 1
                continue
            # No replacement in the repo (these are the second "-model" frame of
            # the Black Rope Chain variant). Clear the cell rather than leave a
            # dead URL: on import a blank Image Src keeps whatever Shopify already
            # has, while a dead one fails the download and can void the row.
            r["Image Src"] = ""
            lost_frames.append((handle, src.split("/")[-1][:40]))
            continue

        if src:
            continue
        stem = LIVE.get(handle)
        if not stem:
            continue
        p = find(stem, ROOT / "product-images")
        if p is None:
            continue
        r["Image Src"] = url(p.relative_to(ROOT).as_posix())
        if not r["Image Alt Text"].strip():
            r["Image Alt Text"] = f"{r['Title']} \u2014 316L stainless steel"
        live_fixed += 1

    with MAIN.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(main_rows[0].keys()), lineterminator="\n")
        w.writeheader()
        w.writerows(main_rows)

    print(f"archive/catalog/new-products.csv: {attached} images attached")
    print(f"products_export_fixed.csv: {live_fixed} blank images filled, "
          f"{live_repaired} dead/stale image refs repointed at the local photo")
    if lost_frames:
        print(f"\nunrepairable CDN frame refs dropped ({len(lost_frames)}) — no repo photo:")
        for h, b in lost_frames:
            print(f"   {h:28} {b}")
    print(f"\nstill without an image ({len(missing)}):")
    for t in missing:
        print(f"   {t}")


if __name__ == "__main__":
    main()
