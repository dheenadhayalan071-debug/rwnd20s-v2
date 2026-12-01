# Deploy — what goes into Shopify, in order

Branch: `arena/20b2e6b3-rwnd20s-v2` · PR #14. The live store is running rounds 1–3; rounds 4, 5 and 6 are in this branch only.

## 1. Theme files (Online Store → Themes → … → Edit code)

| File | Why |
|---|---|
| `layout/theme.liquid` | scroll reveal no longer blurs sections; threshold 0 + 1.2s failsafe |
| `assets/theme.css` | markup-proof card hover, no blur on product imagery |
| `sections/main-storefront.liquid` | keychain rail, SAVE badge, category tiles |
| `sections/main-collection.liquid` | filter bar, price sort, card markup |
| `sections/main-product.liquid` | variant image swap, size guide, sticky buy bar |
| `sections/main-search.liquid` | card markup parity |
| `sections/header.liquid` | keychains nav entry |
| `assets/tile-chains.webp` | category tile |
| `assets/tile-keychains.webp` | category tile |
| `assets/tile-audio.webp` | category tile |
| `assets/tile-timepieces.webp` | category tile |
| `assets/tile-mystery.webp` | category tile |
| `assets/watch-fallback.webp` | watch card fallback |

## 2. Product images (Content → Files)

Upload every file the CSV points at — 62 files, all in `product-images/`. The list is exactly the `Image Src` / `Variant Image` values in `products_export_fixed.csv`, so uploading the folder covers it. Keep the file names.

## 3. Product data

Products → Import → `products_export_fixed.csv`, **overwrite existing products by handle**. 94 rows, 37 products.

After the import, check three things:
- `Y2K Watch` — 5 dials, each with its own image; Black is the default and the cover.
- Every chain product — `Silver Snake Chain` and `Black Rope Chain` each show their own photo.
- `3-Piece Y2K Mystery Cyber Set` — option reads `Silver`, not `silver`.

## 4. Collections

Create `keychains` (smart collection: product type = `Keychain`, or tag `keychains` — whichever the theme section expects) and add it to the header nav. Categories in use: chains, rings, bracelets, keychains.

## 5. Last step, after merge

Every image URL in the CSV points at
`https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/arena/20b2e6b3-rwnd20s-v2/product-images/…`
Once PR #14 is merged, re-point that path segment to `/main/` before importing — otherwise the import pulls from a branch that may be deleted. One find-and-replace of `arena/20b2e6b3-rwnd20s-v2` → `main`.
