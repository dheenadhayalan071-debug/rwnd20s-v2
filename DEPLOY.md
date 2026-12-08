# Deploy — what goes into Shopify, in order

Source of truth: the default branch of this repository. The theme is a standard
Online Store 2.0 theme directory, so deploy it as a theme, not file-by-file.

> **Do not hand-copy files into Online Store → Themes → Edit code.**
> That is how deploys used to be done here, and it is the reason three sections
> carried duplicate copies of the same CSS ("so the grid stays correct even if
> `theme.css` is an older copy") and why `tailwind.css` drifted out of sync with
> the markup. Deploy the whole tree and the ordering problem disappears.

## 0. Before you deploy

```bash
npm ci
npm run check       # structure checks + cart unit tests
npm run check:css   # committed Tailwind build is reproducible
```

CI runs all three on every push (`.github/workflows/theme.yml`) and must be
green. If `check:css` fails, run `npm run build:css` and commit the result.

## 1. Push the theme

```bash
shopify theme push --unpublished   # review first
shopify theme push --live          # promote
```

Or connect the repository in **Online Store → Themes → Add theme → Connect from
GitHub** and let Shopify deploy on merge.

## 2. Theme settings to review after the first push

**Online Store → Themes → Customize → Theme settings**

| Setting | Default | Notes |
| --- | --- | --- |
| Store setup → Free delivery threshold (₹) | `999` | drives the announcement bar, footer notice, cart progress bar and PDP copy |
| Store setup → Support WhatsApp number | `918921946228` | digits only, no `+` |
| Store setup → Support Instagram handle | `rwnd20s` | no `@` |
| Store setup → Ambient page background | bundled hero asset | optional |
| Founder delivery → Founder hand-delivery fee (₹) | `499` | **rupees**; `0` disables the fee row |

## 3. Product images (Content → Files)

Upload every file `products_export_fixed.csv` points at — 115 files, all in
`product-images/`. `npm run check:theme` fails if the CSV references a file that
is not in that directory.

## 4. Product data

Products → Import → `products_export_fixed.csv`, **overwrite existing products by
handle**. 140 rows, 50 products.

After the import, check three things:
- `Y2K Watch` — 5 dials, each with its own image; Black is the default and the cover.
- Every chain product — `Silver Snake Chain` and `Black Rope Chain` each show their own photo.
- `3-Piece Y2K Mystery Cyber Set` — option reads `Silver`, not `silver`.

## 5. Collections

Create these collections and add them to the header nav:

| Handle | Matches |
| --- | --- |
| `rings` | type Ring |
| `chains` | tags `chains` |
| `bracelets` | tags `bracelets` |
| `keychains` | tags `keychains` or type Keychain |
| `earphones` | type Audio |
| `watches` | type Watch |

`keychains` matters: keychain products resolve to the `keychain` category token
in `snippets/product-category.liquid`, and the collection filter bar has a
**KEYCHAINS** tab that matches it. Without the collection the nav link falls back
to `/collections/all` and the tab filters an empty set.

## 6. Pages the theme links to

The theme links to these page handles and falls back to the contact page when a
handle is missing:

`size-guide`, `track-order`, `faq`, `contact`, `shipping`, `returns`,
`cancellation`, `pre-order`, `privacy-policy`, `terms`

**`contact` must exist and must have a working contact form.** The PDP review
form posts to `/contact` and reads success out of the returned HTML. Without a
form there, reviews can never be submitted. The theme intentionally ships no
`templates/page.contact.json` because the merchant owns that form's fields and
spam protection.

## 7. Image URLs

Every image URL in the CSV points at
`https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/product-images/…`
so the import pulls from `main`. Nothing to change.

### Fallbacks already in the theme

So a card can never render as an empty box with just alt text:

1. Every media box carries the category placeholder as a CSS background
   (`bracelet-fallback.webp`, `ring-fallback.webp`, `chain-fallback.webp`,
   `watch-fallback.webp`, `hero-default.webp`).
2. `onerror` on the grid image swaps in the same placeholder for that card.
3. `.rwnd-media-img { color: transparent }` in `theme.css`, so alt text can never
   be painted over a card.

Still to do on your side: make sure the five fallback `.webp` files plus the five
`tile-*.webp` files are present in **Assets** — the archive tiles read them by
`asset_url`, and `npm run check:theme` verifies the files exist in `assets/`.

## 8. Fonts

The headline face previously came from `db.onlinewebfonts.com` — a third-party
host with no SLA, serving a commercial font. That link has been removed; the
display stack falls through to **Syne** (loaded from Google Fonts, licensed) and
then the system stack.

To use a licensed Druk Wide file instead:

1. Upload the `.woff2` to `assets/`.
2. Add an `@font-face` rule in `assets/theme.css` with
   `font-family: 'Druk Wide Bold'`.
3. Nothing else — `theme.css` and `tailwind.config.js` already list
   `'Druk Wide Bold'` first in the display stack.
