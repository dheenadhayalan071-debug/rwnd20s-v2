#!/usr/bin/env python3
"""Add a product image to every product row that has none, for a Shopify CSV import.

Image sources, in order:
  1. snippets/product-photo-map.liquid (approved photos, default view)
  2. the hand-approved overrides in snippets/product-image-repair.liquid
  3. product-images/generated/<handle>.jpg (generated renders, flagged in the report)

Rows of withdrawn products are dropped (delete them in Shopify admin), held
products keep their existing Shopify media, and products that already have an
image URL are left alone. Image URLs point at the public GitHub repo, which
Shopify can fetch.

Usage: python3 scripts/make_image_import.py <input.csv> <output.csv>
"""
import csv
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO_RAW = 'https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/'

WITHDRAWN = {'ring-2', 'ivory-carton', 'cobalt-tonic', 'y2k-cyber-signet-ring',
             'pink-chrome-earphones-type-c', 'silver-tonic', 'serpent-pendant', 'y2k-heart-pendant'}
HELD = {'bracelet-1', 'bracelet-2', 'bracelet-3', 'y2k-chain-bracelet', 'heart-chrome',
        'sword-heart-couple-pendant', 'heart-sword-couple-ring', 'wine-bottle-chain',
        'spider-man-couple-keychain'}
# Renames where the generated file name differs from the product handle.
GENERATED_NAME = {'fox-huge-ring': 'fox-ring'}
# Products whose old image is replaced by a new first image even though they already have one.
REPLACE_FIRST = {'y2k-watch'}


def read_text(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as fh:
        return fh.read()


def photo_map():
    default = read_text('snippets/product-photo-map.liquid').split("{%- else -%}")[1]
    pairs = dict(re.findall(r"when '([a-z0-9-]+)' -%\}\{\{- '(photo-[^']+)'", default))
    repair = read_text('snippets/product-image-repair.liquid')
    for handles, file in re.findall(r"when ([^%]+?) -%\}\{%- assign manual = '([^']+)'", repair):
        for h in re.findall(r"'([a-z0-9-]+)'", handles):
            pairs[h] = file
    return pairs


def image_for(handle, pairs):
    if handle in pairs:
        return 'assets/' + pairs[handle]
    gen = GENERATED_NAME.get(handle, handle) + '.jpg'
    if os.path.exists(os.path.join(ROOT, 'product-images/generated', gen)):
        return 'product-images/generated/' + gen
    return None


REPLACE_FIRST_SEEN = set()


def main(src, dst):
    with open(src, encoding='utf-8-sig', newline='') as fh:
        reader = csv.DictReader(fh)
        fields = reader.fieldnames
        rows = list(reader)
    pairs = photo_map()
    has_image = {r['Handle'] for r in rows if r.get('Image Src')} - REPLACE_FIRST
    done, skipped, generated = {}, [], []
    out = []
    for row in rows:
        h = row['Handle']
        if h in WITHDRAWN:
            continue
        if row.get('Title') and h not in done and h not in has_image and h not in HELD:
            path = image_for(h, pairs)
            if path:
                done[h] = path
                if path.startswith('product-images/generated/'):
                    generated.append(h)
            else:
                skipped.append(h)
        if h in done and (h in REPLACE_FIRST or not row.get('Image Src')) and not any(o.get('Handle') == h and o.get('Image Src') for o in out) and h not in REPLACE_FIRST_SEEN:
            if h in REPLACE_FIRST:
                REPLACE_FIRST_SEEN.add(h)
            if row.get('Title'):
                row['Image Src'] = REPO_RAW + done[h]
                row['Image Position'] = '1'
                row['Image Alt Text'] = row['Title']
        out.append(row)
    with open(dst, 'w', encoding='utf-8-sig', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=fields, lineterminator='\r\n')
        writer.writeheader()
        writer.writerows(out)
    print(f'images added: {len(done)} ({len(generated)} generated renders)')
    print('generated renders used:', ', '.join(sorted(generated)))
    print('still no image:', ', '.join(sorted(skipped)) or 'none')
    print('held (keep Shopify media):', ', '.join(sorted(HELD)))
    print('withdrawn rows dropped:', ', '.join(sorted(WITHDRAWN)))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
