#!/usr/bin/env python3
"""Make every Image Src in the two product CSVs a real, fetchable URL.

`scripts/attach_images.py` writes workspace-relative paths such as
`/product-images/ring-1.jpg`. Shopify's importer cannot resolve those — it
needs an absolute URL it can download. This repo publishes its photos through
GitHub raw (see IMAGES.md), so each path is rewritten to

    https://raw.githubusercontent.com/<repo>/main/product-images/<file>

Two extra jobs:

  * fills the blank `Image Src` cells of the Y2K Watch variants, one photo per
    dial colour (Black / Cobalt Blue / Rose Mauve / Silver Grid / Wine Red);
  * fails loudly if a rewritten URL points at a file that is not on disk.

Idempotent: already-absolute URLs are left alone.

    python3 scripts/product_image_urls.py            # rewrite
    python3 scripts/product_image_urls.py --check    # verify only
"""
from __future__ import annotations

import csv
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = "https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main"
CSVS = ["products_export_fixed.csv", "archive/catalog/new-products.csv"]

# Y2K Watch: the five dials, keyed by the Option1 value as it appears in the CSV.
WATCH_DIALS = {
    "Black": "product-images/y2k-watch-black.jpg",
    "Cobalt Blue": "product-images/y2k-watch-blue.jpg",
    "Rose Mauve": "product-images/y2k-watch-pink.jpg",
    "Silver Grid": "product-images/y2k-watch-silver.jpg",
    "Wine Red": "product-images/y2k-watch-red.jpg",
}


def to_url(path: str) -> str:
    """'/product-images/x.jpg' -> raw GitHub URL. Already-absolute URLs pass through."""
    if path.startswith(("http://", "https://")):
        return path
    return RAW + "/" + path.lstrip("/")


def rel(url: str) -> str | None:
    """Recover a repo-relative path from a raw URL, or None if foreign."""
    if url.startswith(RAW + "/"):
        return url[len(RAW) + 1:]
    return None


UUID = re.compile(r"_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?=\.)")


def photo_dir_files() -> set[str]:
    out = set()
    for d in ("product-images", "product-images/generated"):
        p = os.path.join(ROOT, d)
        if os.path.isdir(p):
            out |= set(os.listdir(p))
    return out


def from_cdn(cell: str, files: set[str]) -> str | None:
    """Shopify CDN cell -> repo file, or None.

    The CDN basename is the uploaded filename, sometimes with a Shopify UUID
    suffix (`ring-1_7efdcb59-….jpg`) and always with a `?v=<ts>` cache buster.
    Both are stripped before looking for the file.
    """
    base = cell.split("?")[0].rstrip("/").split("/")[-1]
    base = UUID.sub("", base)
    return base if base in files else None


def main() -> int:
    check_only = "--check" in sys.argv
    total_missing = 0

    for name in CSVS:
        path = os.path.join(ROOT, name)
        with open(path, newline="", encoding="utf-8-sig") as fh:
            reader = csv.DictReader(fh)
            fields = reader.fieldnames
            rows = list(reader)

        # Y2K Watch: give each dial exactly one row a photo. Runs before the URL
        # rewrite so an already-filled row is counted, never re-filled.
        watch_filled = 0
        watch_claimed = set()
        for row in rows:
            if row.get("Handle") != "y2k-watch":
                continue
            dial = (row.get("Option1 Value") or "").strip()
            if dial not in WATCH_DIALS:
                continue
            want = to_url("/" + WATCH_DIALS[dial])
            if dial in watch_claimed:
                if (row.get("Image Src") or "").strip() == want:
                    row["Image Src"] = ""
                continue
            watch_claimed.add(dial)
            if (row.get("Image Src") or "").strip() != want:
                row["Image Src"] = want
                watch_filled += 1
            row["Image Alt Text"] = row["Image Alt Text"] or f"Y2K Watch — {dial} dial"

        changed = 0
        for row in rows:
            src = (row.get("Image Src") or "").strip()

            if not src:
                continue
            url = to_url(src)
            if url != src:
                row["Image Src"] = url
                changed += 1

            # a variant image should follow the product image unless it is a real URL
            vimg = (row.get("Variant Image") or "").strip()
            if vimg.startswith("/"):
                row["Variant Image"] = to_url(vimg)
                changed += 1

        # single-row products with a photo should still set Image Position 1,
        # which is what makes Shopify attach it as the featured image
        files = photo_dir_files()
        cdn_ok = cdn_dropped = 0
        for row in rows:
            for key in ("Image Src", "Variant Image"):
                if key not in fields:
                    continue
                cell = (row.get(key) or "").strip()
                if not cell or "cdn.shopify.com" not in cell:
                    continue
                hit = from_cdn(cell, files)
                if hit:
                    folder = "product-images/generated/" if hit in set(
                        os.listdir(os.path.join(ROOT, "product-images", "generated"))
                    ) and not os.path.exists(os.path.join(ROOT, "product-images", hit)) else "product-images/"
                    row[key] = to_url(f"/{folder}{hit}")
                    cdn_ok += 1
                else:
                    # nothing on disk matches: a blank cell inherits the product
                    # image, a dead URL fails the import's download
                    row[key] = ""
                    cdn_dropped += 1
                changed += 1

        if "Image Position" not in fields:
            fields.append("Image Position")
        counts = {}
        for row in rows:
            counts[row.get("Handle", "")] = counts.get(row.get("Handle", ""), 0) + 1
        for row in rows:
            if counts.get(row.get("Handle", "")) == 1 and (row.get("Image Src") or "").strip():
                if not (row.get("Image Position") or "").strip():
                    row["Image Position"] = "1"
                    changed += 1

        # ---- one Image Position per distinct photo, numbered 1..n
        # Shopify rejects a product whose image positions repeat, and rows that
        # name the same file twice would import as the same image twice. Keep the
        # first occurrence, blank the duplicates (they inherit the product image).
        seen: dict[str, dict[str, int]] = {}
        deduped = 0
        for row in rows:
            handle = row.get("Handle", "")
            src = (row.get("Image Src") or "").strip()
            if not src:
                row["Image Position"] = ""
                continue
            group = seen.setdefault(handle, {})
            if src in group:
                row["Image Src"] = ""
                row["Image Position"] = ""
                deduped += 1
                continue
            group[src] = len(group) + 1
            row["Image Position"] = str(group[src])
        changed += deduped

        # ---- validate every absolute URL resolves to a file in the repo
        missing = []
        for row in rows:
            for key in ("Image Src", "Variant Image"):
                cell = (row.get(key) or "").strip()
                if not cell.startswith("http"):
                    continue
                relpath = rel(cell)
                if relpath is not None and not os.path.exists(os.path.join(ROOT, relpath)):
                    missing.append(relpath)
        total_missing += len(missing)

        blanks = sum(1 for r in rows if not (r.get("Image Src") or "").strip())
        print(f"{name}: {changed} cell(s) rewritten ({cdn_ok} CDN refs repointed, "
              f"{cdn_dropped} dead CDN refs cleared, {deduped} duplicate frames merged), "
              f"{watch_filled} watch variants filled, "
              f"{blanks} still blank, {len(set(missing))} missing file(s)")

        if not check_only and changed:
            with open(path, "w", newline="", encoding="utf-8") as fh:
                writer = csv.DictWriter(fh, fieldnames=fields, lineterminator="\n")
                writer.writeheader()
                writer.writerows(rows)

        for m in sorted(set(missing)):
            print("   MISSING", m)

    return 1 if total_missing else 0


if __name__ == "__main__":
    raise SystemExit(main())
