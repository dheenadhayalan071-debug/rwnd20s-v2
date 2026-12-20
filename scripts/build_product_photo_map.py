#!/usr/bin/env python3
"""Map every catalogue product's repo photo onto the theme.

products_export_fixed.csv lists the repo photo for each product in its
`Image Src` column. Shopify does not serve those files, and theme sync only
uploads theme folders, so this script copies each approved photo into
assets/ as WebP and writes the Liquid lookups the theme uses:

  snippets/product-photo-map.liquid      handle + view -> asset file
  snippets/product-photo-handles.liquid  every handle the cart needs

Rules:
  * first CSV image  -> primary view
  * second distinct image -> alternate (hover / touch flip)
  * the watch uses only the owner's black-dial photo; its other colour
    photos are not verified as the real colourways, so none are shown
  * EXCLUDED handles keep their Shopify media (held, withdrawn, or the three
    products whose photoshoots the owner asked to remove)
  * manual overrides in snippets/product-image-repair.liquid still win

Usage:
    python3 scripts/build_product_photo_map.py          # regenerate
    python3 scripts/build_product_photo_map.py --check  # verify, no writes
"""
from __future__ import annotations

import csv
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(ROOT, "products_export_fixed.csv")
MAP_PATH = os.path.join(ROOT, "snippets", "product-photo-map.liquid")
HANDLES_PATH = os.path.join(ROOT, "snippets", "product-photo-handles.liquid")
ASSET_DIR = os.path.join(ROOT, "assets")

# Held or withdrawn products, plus the products whose photoshoots the owner
# asked to remove (Serpent Cross signet, jeweled cross necklace, Ivory Carton).
EXCLUDED = {
    "bracelet-1", "bracelet-2", "bracelet-3", "y2k-chain-bracelet",
    "heart-chrome", "sword-heart-couple-pendant",
    "ring-2",
    "y2k-cyber-signet-ring", "earring-2", "ivory-carton", "cobalt-tonic",
    "pink-chrome-earphones-type-c", "silver-tonic",
    "wine-bottle-chain",
    # Y2K Watch: the Shopify dial photos are the source of truth; no repo override.
    "y2k-watch",
    # Withdrawn in the owner review (black chains, rings, pendants, bracelets).
    "black-chain", "black-rectangle-chain", "thick-black-silver-bracelet", "eye-ring", "ring-1", "long-ring", "red-cross-with-red-heart", "silver-chain-thin", "silver-cross-with-black-stone", "skull-cross", "snake-chain", "star-swirl-pendant", "star-with-stone-bracelet", "thick-silver-chain",
}
# Hand-approved generated photos (product-images/generated) for these handles.
OVERRIDES = {
    "monster-keychain": "product-images/generated/monster-ultra-white-brand.jpg",
    "marlboro-keychain": "product-images/generated/marlboro-keychain-brand.jpg",
    "diet-coke-keychain": "product-images/generated/diet-coke-keychain-brand.jpg",
    "chocobee-keychain": "product-images/generated/chocobee-keychain-brand.jpg",
    "spider-man-couple-keychain": "product-images/generated/spiderman-couple-keychain-brand.jpg",
    "heart-sword-couple-ring": "product-images/sword-heart-couple-ring.jpg",
    "red-bull-keychain": "product-images/generated/red-bull-keychain-brand.jpg",
    "3-piece-y2k-cyber-set": "product-images/generated/3-piece-y2k-cyber-set-brand.jpg",
}
# Products the owner removed from the catalogue (see snippets/product-withdrawn.liquid).
REMOVED = {"ivory-carton", "cobalt-tonic", "y2k-cyber-signet-ring", "pink-chrome-earphones-type-c", "silver-tonic"}
# Handles with a hand-approved image in product-image-repair.liquid. That file
# is checked first at runtime, so these generated entries are only fallbacks.
MANUAL = {"red-bull-keychain", "earring-3", "thorned-romance", "red-iced-cross",
          "pink-iced-cross", "wyrm-fin-ring"}


IMPORT_CSV = os.path.join(ROOT, "archive/catalog/new-products-shopify.csv")

import sys as _sys
_sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from model_shots import MODEL_SHOTS  # noqa: E402


def read_images(path: str, images: dict, only_new: bool) -> None:
    with open(path, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    for row in rows:
        handle = (row.get("Handle") or "").strip()
        src = (row.get("Image Src") or "").strip()
        if not handle or not src or "/main/" not in src:
            continue
        if only_new and handle in images:
            continue
        path_in_repo = src.split("/main/", 1)[1]
        # Generated/ holds unreviewed AI drafts; only real product photos are used
        # for products that exist only in the import file.
        if only_new and "/generated/" in path_in_repo:
            continue
        bucket = images.setdefault(handle, [])
        if path_in_repo not in bucket:
            bucket.append(path_in_repo)


def load_plan():
    """Return {handle: (primary_repo_path, alternate_repo_path_or_None)}."""
    images: dict[str, list[str]] = {}
    read_images(CSV_PATH, images, only_new=False)
    read_images(IMPORT_CSV, images, only_new=True)
    for handle, path in OVERRIDES.items():
        images[handle] = [path]

    plan = {}
    for handle, paths in images.items():
        if handle in EXCLUDED or handle in REMOVED:
            continue
        if handle in OVERRIDES:
            plan[handle] = (OVERRIDES[handle], None)
            continue
        primary = paths[0]
        alternate = paths[1] if len(paths) > 1 else None
        plan[handle] = (primary, alternate)
    # Model photoshoot becomes the hover (second) photo.
    for handle, path in MODEL_SHOTS.items():
        if handle not in plan:
            # Rings and earphones without a repo photo: use the generated render as primary.
            stem = handle.replace("-huge", "")
            prim = next((c for c in (f"product-images/generated/{handle}.jpg",
                                     f"product-images/generated/{stem}.jpg",
                                     f"product-images/{handle}.jpg")
                         if os.path.exists(os.path.join(ROOT, c))), None)
            if prim is None:
                if handle in MANUAL:
                    # Primary comes from the repair snippet; the map only carries the hover.
                    plan[handle] = (None, path)
                continue
            plan[handle] = (prim, None)
        plan[handle] = (plan[handle][0], path)
    return plan


def asset_name(repo_path: str) -> str:
    stem = os.path.splitext(os.path.basename(repo_path))[0]
    return "photo-" + re.sub(r"[^a-z0-9-]+", "-", stem.lower()).strip("-") + ".webp"


def convert(repo_path: str, out_name: str, write: bool) -> None:
    dest = os.path.join(ASSET_DIR, out_name)
    if not write:
        return
    if shutil.which("convert") is None:
        sys.exit("ImageMagick (`convert`) is required to regenerate photos: brew/apt install imagemagick")
    subprocess.run(
        ["convert", os.path.join(ROOT, repo_path), "-resize", "1200x1200>",
         "-quality", "82", "-strip", dest],
        check=True,
    )


def render_map(plan) -> str:
    primary, alternate = {}, {}
    for handle, (prim, alt) in sorted(plan.items()):
        if prim:
            primary[handle] = asset_name(prim)
        if alt:
            alternate[handle] = asset_name(alt)

    def cases(mapping):
        lines = []
        for handle, name in mapping.items():
            lines.append(f"    {{%- when '{handle}' -%}}{{{{- '{name}' | asset_url -}}}}")
        return "\n".join(lines)

    return (
        "{%- comment -%}\n"
        "  GENERATED by scripts/build_product_photo_map.py. Do not edit by hand.\n"
        "{%- endcomment -%}\n"
        "{%- case image_view -%}\n"
        "{%- when 'alternate' -%}\n"
        "  {%- case product_handle -%}\n"
        f"{cases(alternate)}\n"
        "  {%- endcase -%}\n"
        "{%- else -%}\n"
        "  {%- case product_handle -%}\n"
        f"{cases(primary)}\n"
        "  {%- endcase -%}\n"
        "{%- endcase -%}\n"
    )


def render_handles(plan) -> str:
    handles = sorted(set(plan) | MANUAL | {
        "bracelet-1", "bracelet-2", "bracelet-3", "y2k-chain-bracelet", "heart-chrome",
        "sword-heart-couple-pendant", "heart-sword-couple-ring",
    })
    return (
        "{%- comment -%}GENERATED by scripts/build_product_photo_map.py.{%- endcomment -%}"
        + ",".join(handles)
    )


def main(argv):
    check = "--check" in argv
    plan = load_plan()
    primary_jobs = {}
    for handle, (prim, alt) in plan.items():
        for repo_path in filter(None, (prim, alt)):
            primary_jobs[repo_path] = asset_name(repo_path)

    problems = []
    for repo_path in primary_jobs:
        if not os.path.exists(os.path.join(ROOT, repo_path)):
            problems.append(f"missing source photo: {repo_path}")
    if problems:
        print("\n".join(problems))
        return 1

    if not check:
        for repo_path, name in primary_jobs.items():
            convert(repo_path, name, write=True)
        with open(MAP_PATH, "w", encoding="utf-8") as f:
            f.write(render_map(plan))
        with open(HANDLES_PATH, "w", encoding="utf-8") as f:
            f.write(render_handles(plan))
        print(f"wrote {len(primary_jobs)} WebP photos, {MAP_PATH}, {HANDLES_PATH}")
        return 0

    for name in primary_jobs.values():
        if not os.path.exists(os.path.join(ASSET_DIR, name)):
            problems.append(f"missing asset {name}; run without --check")
    with open(MAP_PATH, encoding="utf-8") as f:
        if f.read() != render_map(plan):
            problems.append("snippets/product-photo-map.liquid is out of date")
    with open(HANDLES_PATH, encoding="utf-8") as f:
        if f.read() != render_handles(plan):
            problems.append("snippets/product-photo-handles.liquid is out of date")
    if problems:
        print("\n".join(problems))
        return 1
    print(f"✓ {len(primary_jobs)} product photos mapped and present")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
