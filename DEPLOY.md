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

### Cards that show one shared photo — fixed

The storefront was showing the *same* ring-and-chain photograph on Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web and Star Sigil. That picture was `bracelet-fallback.webp`: a category placeholder standing in for six products whose own images had never made it onto Shopify, which made six different products look like one duplicate.

That's replaced. Every card now renders a **per-product placeholder** under the photo — the product's own name, its category, and `PHOTO PENDING`, on a dark hatched panel. If the photo loads it covers the placeholder; if it's missing or the CDN URL dies, the card shows that product's name, so two cards can never look alike again. The photo-like fallbacks are no longer used as card art.

**To actually get the six real photos onto the shop**, import `products_repair_images.csv` (Overwrite) — it contains only those six products, so it's a much smaller request than the full 140-row file, which is the likely reason those image fetches failed in the first place:

| Handle | Product | Images to attach |
|---|---|---|
| `bracelet-1` | Chrome Lattice | `bracelet-1.jpg`, `bracelet-1-detail.jpg` |
| `bracelet-2` | Static Link | `bracelet-2.jpg`, `bracelet-2-detail.jpg` |
| `bracelet-3` | Deadbolt | `bracelet-3.jpg`, `bracelet-3-detail.jpg` |
| `y2k-chain-bracelet` | Chrome Link | `y2k-chain-bracelet.jpg`, `y2k-chain-bracelet-detail.jpg` |
| `ring-2` | Crimson Web | `ring-2.jpg`, `ring-2-detail.jpg` |
| `chain-3` | Star Sigil | `chain-3.jpg`, `chain-3-model.jpg`, `chain-3-rope.jpg` |

If the import still refuses, drag those files straight into each product's media panel in Shopify admin — two images per product, six products.

### Older fix — the first "cards with no picture"

Kept from that pass:

1. **`onerror` on every grid image** — a dead URL hides itself instead of printing alt text.
2. **`.rwnd-media-img { color: transparent }`** in `theme.css`, so alt text can never be painted over a card.
3. The per-product placeholder described above sits underneath every card.

Still to do on your side: upload the five `tile-*.webp` files to **Assets** — the archive row reads them by `asset_url`, and if they're missing the tiles come out blank.
