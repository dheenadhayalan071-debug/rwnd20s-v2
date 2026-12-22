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
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from model_shots import MODEL_SHOTS
REPO_RAW = 'https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/'

WITHDRAWN = {'ring-2', 'ivory-carton', 'cobalt-tonic', 'y2k-cyber-signet-ring',
             'pink-chrome-earphones-type-c', 'silver-tonic', 'serpent-pendant', 'y2k-heart-pendant',
             'black-chain', 'black-rectangle-chain', 'thick-black-silver-bracelet', 'eye-ring', 'ring-1', 'long-ring', 'red-cross-with-red-heart', 'silver-chain-thin', 'silver-cross-with-black-stone', 'skull-cross', 'snake-chain', 'star-swirl-pendant', 'star-with-stone-bracelet', 'thick-silver-chain'}
# Y2K Watch dial photos are uploaded in Shopify; the import must not replace them.
SKIP_IMAGES = {'y2k-watch'}
HELD = {'bracelet-1', 'bracelet-2', 'bracelet-3', 'y2k-chain-bracelet', 'heart-chrome',
        'sword-heart-couple-pendant', 'wine-bottle-chain'}
# Eight-image galleries (brand set on black satin). Each variant product gets exactly these
# images, in this order, as Shopify media positions 1-8: hero, wide, model shot, then product shots.
EARPHONE_GALLERY = {
    'chrome-earphones-type-c': [
        'chrome-01-grey-fabric', 'chrome-09-wide', 'chrome-02-ear', 'chrome-03-packaging-pile',
        'chrome-04-iphone', 'chrome-05-blobs-buds', 'chrome-06-packaging-hero', 'chrome-07-diagonal'],
    'pink-chrome-earphones': [
        'pink-01-coil', 'pink-09-wide', 'pink-04-ear', 'pink-03-packaging-hero',
        'pink-05-phone', 'pink-06-diagonal', 'pink-07-stack', 'pink-08-floating'],
}
GALLERY = {h: ['product-images/earphones/brand/' + n + '.jpg' for n in names]
           for h, names in EARPHONE_GALLERY.items()}
# Renames where the generated file name differs from the product handle.
GENERATED_NAME = {'fox-huge-ring': 'fox-ring'}
# Per-dial variant images for Y2K Watch (Shopify option value -> generated render).
VARIANT_IMAGES = {
    # Uploaded dial photos only (product-images/y2k-watch). Cobalt Blue and Rose Mauve
    # have no uploaded photo yet, so they get no variant image.
    'y2k-watch': {
        'Wine Red': 'product-images/y2k-watch/wine-red.jpg',
        'Black': 'product-images/y2k-watch/black.jpg',
        'Silver Grid': 'product-images/y2k-watch/silver-grid.jpg',
        'Rainbow': 'product-images/y2k-watch/rainbow.jpg',
    },
}
# Hand-supplied photos that override the photo map (owner-approved).
OVERRIDE_IMAGES = {
    'monster-keychain': 'product-images/generated/monster-ultra-white-brand.jpg',
    'marlboro-keychain': 'product-images/generated/marlboro-keychain-brand.jpg',
    'diet-coke-keychain': 'product-images/generated/diet-coke-keychain-brand.jpg',
    'chocobee-keychain': 'product-images/generated/chocobee-keychain-brand.jpg',
    'spider-man-couple-keychain': 'product-images/generated/spiderman-couple-keychain-brand.jpg',
    'heart-sword-couple-ring': 'product-images/sword-heart-couple-ring.jpg',
    'red-bull-keychain': 'product-images/generated/red-bull-keychain-brand.jpg',
    '3-piece-y2k-cyber-set': 'product-images/generated/3-piece-y2k-cyber-set-brand.jpg',
}
# Products whose old image is replaced by a new first image even though they already have one.
REPLACE_FIRST = {'red-bull-keychain', '3-piece-y2k-cyber-set', 'monster-keychain', 'marlboro-keychain', 'diet-coke-keychain', 'chocobee-keychain', 'spider-man-couple-keychain', 'heart-sword-couple-ring'}


def fix_mojibake(value):
    """Undo UTF-8 that was re-saved as Latin-1, possibly twice ('Ã¢Â\\x82Â¹' -> '₹')."""
    for _ in range(3):
        if not value or not re.search('[\u00c2\u00c3\u00e2]', value):
            break
        try:
            value = value.encode('latin-1').decode('utf-8')
        except (UnicodeEncodeError, UnicodeDecodeError):
            break
    return value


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
    if handle in SKIP_IMAGES:
        return None
    if handle in OVERRIDE_IMAGES:
        return OVERRIDE_IMAGES[handle]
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
        rows = [{k: fix_mojibake(v) for k, v in row.items()} for row in reader]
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
    # Eight-image galleries: first image replaces the row's image, the rest are extra rows.
    for handle, paths in GALLERY.items():
        idx = [i for i, r in enumerate(out) if r['Handle'] == handle]
        if not idx or len(paths) != 8:
            print('gallery skipped:', handle, len(paths), 'images')
            continue
        title = out[idx[0]].get('Title', '')
        out[idx[0]]['Image Src'] = REPO_RAW + paths[0]
        out[idx[0]]['Image Position'] = '1'
        out[idx[0]]['Image Alt Text'] = title
        extra = []
        for pos, path in enumerate(paths[1:], start=2):
            new_row = {k: '' for k in fields}
            new_row.update({'Handle': handle, 'Image Src': REPO_RAW + path,
                            'Image Position': str(pos), 'Image Alt Text': f'{title} — {pos}'})
            extra.append(new_row)
        for k, row in enumerate(extra):
            out.insert(idx[-1] + 1 + k, row)
    # Model photoshoot: a second image row (Image Position 2) after the handle's last row.
    for handle, path in MODEL_SHOTS.items():
        if handle in GALLERY:
            continue
        idx = [i for i, r in enumerate(out) if r['Handle'] == handle]
        if not idx:
            continue
        title = out[idx[0]].get('Title', '')
        new_row = {k: '' for k in fields}
        new_row.update({'Handle': handle, 'Image Src': REPO_RAW + path,
                        'Image Position': '2', 'Image Alt Text': f'{title} — model'})
        out.insert(idx[-1] + 1, new_row)
    # Variant-level images: one per option value, on the first row for that value.
    if 'Variant Image' not in fields:
        fields = fields + ['Variant Image']
    seen_variant = set()
    for row in out:
        h, value = row['Handle'], row.get('Option1 Value', '')
        if value and value in VARIANT_IMAGES.get(h, {}) and (h, value) not in seen_variant:
            seen_variant.add((h, value))
            row['Variant Image'] = REPO_RAW + VARIANT_IMAGES[h][value]
    with open(dst, 'w', encoding='utf-8-sig', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=fields, lineterminator='\r\n')
        writer.writeheader()
        writer.writerows(out)
    print(f'variant images set: {len(seen_variant)}')
    print(f'images added: {len(done)} ({len(generated)} generated renders)')
    print('generated renders used:', ', '.join(sorted(generated)))
    print('still no image:', ', '.join(sorted(skipped)) or 'none')
    print('held (keep Shopify media):', ', '.join(sorted(HELD)))
    print('withdrawn rows dropped:', ', '.join(sorted(WITHDRAWN)))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
