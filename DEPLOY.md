# Deploy — what goes into Shopify, in order

Source of truth: `main`. Rounds 1–6 are merged; the live store is still running rounds 1–3, so everything below is what brings it up to date.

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

Upload every file the CSV points at — 115 files, all in `product-images/`. The list is exactly the `Image Src` / `Variant Image` values in `products_export_fixed.csv`, so uploading the folder covers it. Keep the file names.

## 3. Product data

Products → Import → `products_export_fixed.csv`, **overwrite existing products by handle**. 94 rows, 37 products.

After the import, check three things:
- `Y2K Watch` — 5 dials, each with its own image; Black is the default and the cover.
- Every chain product — `Silver Snake Chain` and `Black Rope Chain` each show their own photo.
- `3-Piece Y2K Mystery Cyber Set` — option reads `Silver`, not `silver`.

## 4. Collections

Create `keychains` (smart collection: product type = `Keychain`, or tag `keychains` — whichever the theme section expects) and add it to the header nav. Categories in use: chains, rings, bracelets, keychains.

## 5. Image URLs

Every image URL in the CSV already points at
`https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/product-images/…`
so the import pulls from `main`. Nothing to change.

### Two fixes for "cards with no picture"

The live collection showed two cards with only their title where the photo should be (Chrome Lattice, Chrome Link) — the image URL had died on Shopify's side, so the browser printed the alt text instead. Three things are now in the theme to stop that happening again:

1. **Every media box carries the category placeholder as a CSS background** (`bracelet-fallback.webp`, `ring-fallback.webp`, `chain-fallback.webp`, `watch-fallback.webp`, `hero-default.webp`), so a dead image still shows hardware, never an empty box.
2. **`onerror` on the grid image** swaps in the same placeholder for the current card.
3. **`.rwnd-media-img { color: transparent }`** in `theme.css`, so alt text can never be painted over a card again.

Still to do on your side: **re-upload those two product images** (Chrome Lattice and Chrome Link), and make sure the five fallback `.webp` files plus the five `tile-*.webp` files are uploaded to **Assets** — the archive tiles read them by `asset_url`, and if they're missing the tiles come out blank.
