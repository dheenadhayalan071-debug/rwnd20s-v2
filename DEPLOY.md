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

### Shopify GitHub sync warnings

Shopify's GitHub theme integration imports theme files, not repository tooling.
Warnings that files such as `package.json`, `scripts/*.mjs`, or Markdown plans
were ignored are expected: those files are for development and CI, not the
storefront. They are not Liquid validation errors. Do not delete the checks to
silence these warnings. A Liquid validation error is different: Shopify can leave
that theme file unchanged while applying others, so correct the error and verify
a subsequent sync succeeds before publishing.

`npm run check:liquid` uses Shopify's Liquid parser on the theme's Liquid files,
and CI runs it with regression fixtures and spotlight-selection tests. These
checks reduce syntax regressions; they do not replace a real Shopify preview.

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
| Store setup → Support WhatsApp number | `917708477194` | digits only, no `+` |
| Store setup → Support Instagram handle | `rwnd20s` | no `@` |
| Store setup → Ambient page background | bundled hero asset | optional |
| Founder delivery → Founder hand-delivery fee (₹) | `499` | **rupees**; `0` disables the fee row |

## 3. Product images (Content → Files)

Nothing to upload by hand. `Image Src` holds an absolute URL to the raw file in
this repo, so Shopify downloads each photo during the import and stores its own
copy:

```
https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/product-images/…
```

Two consequences worth knowing:

* **The photo has to be on `main` before you import.** Raw URLs resolve against
  the default branch, not your working branch. If a new shot was added on a
  branch, merge it first or that product imports with no picture.
* `npm run check:theme` fails if a URL points at a file that is not in
  `product-images/`, so a stale reference is caught before the import, not after.

There are 128 photos: 119 in `product-images/` and 9 generated ones in
`product-images/generated/`.

The CSVs also point at some photographs that are only in this repo and were
never on Shopify's CDN, so a straight re-import is the only way to attach them.

## 4. Product data

Products → Import → `products_export_fixed.csv`, **overwrite existing products by
handle**. 69 rows, 30 products.

After the watch import, confirm six standalone dial-colour products appear, each with two checkout tiers and four gallery images (the original photo first, three generated alternates after it). The `watches` collection should list all six.

## 5. Collections

Create these collections in Shopify. The theme links to their handles from the desktop navbar, mobile drawer, homepage category tiles and footer; no manual navigation-menu entry is needed. The Watches link is a direct top-level desktop nav item. For the watches collection, choose the `collection.watches` theme template after deploying this theme.

| Handle | Matches |
| --- | --- |
| `rings` | type Ring |
| `chains` | tags `chains` |
| `bracelets` | tags `bracelets` |
| `keychains` | tags `keychains` or type Keychain |
| `earphones` | type Audio |
| `watches` | type Watch |

For Watches, create an automated collection with handle `watches` and condition
**Product type is equal to Watch**. Then assign the `collection.watches` template
for the dedicated watch grid. The theme's link fallback targets `/collections/watches`,
not the legacy single-watch product page. Keychains still matters: keychain
products resolve to the `keychain` category token in
`snippets/product-category.liquid`, and the collection filter bar has a
**KEYCHAINS** tab that matches it.

### Category copy and its SEO fields

`chains`, `rings`, `bracelets`, `keychains` and `watches` each render an intro
paragraph, three buying notes and links to the other four, all from
`snippets/collection-copy.liquid`. It is keyed on the handle, so a collection
renamed in admin loses its copy and falls back to whatever description you typed
there — worth knowing before you rename one.

Two things to fill in per collection **in admin**, because the theme cannot:

| Field | What to put |
| --- | --- |
| Description | Leave blank if you like the theme copy — the collection's own description prints above it when present, and takes over the meta description when set. |
| SEO title | `Chains — 316L Steel Pendants & Necklaces | RWND20s` and the equivalent for each category. |
| SEO description | Optional; when blank the theme uses the one-line summary in `collection-copy.liquid`. |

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

### Cards that show one shared photo — fixed

The storefront was showing the *same* ring-and-chain photograph on Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web and Star Sigil. That picture was `bracelet-fallback.webp`: a category placeholder standing in for six products whose own images had never made it onto Shopify, which made six different products look like one duplicate.

That's replaced. Every card now renders a **per-product placeholder**
(`snippets/product-placeholder.liquid`) under the photo — the product's own name,
its category, and `PHOTO PENDING`, on a dark hatched panel. If the photo loads it
covers the placeholder; if it's missing or the CDN URL dies, the card shows that
product's name, so two cards can never look alike again.

**To actually get the six real photos onto the shop**, import
`archive/catalog/products_repair_images.csv` (Overwrite) — it contains only those six products,
so it's a much smaller request than the full 140-row file, which is the likely
reason those image fetches failed in the first place:

| Handle | Product | Images to attach |
|---|---|---|
| `bracelet-1` | Chrome Lattice | `bracelet-1.jpg`, `bracelet-1-detail.jpg` |
| `bracelet-2` | Static Link | `bracelet-2.jpg`, `bracelet-2-detail.jpg` |
| `bracelet-3` | Deadbolt | `bracelet-3.jpg`, `bracelet-3-detail.jpg` |
| `y2k-chain-bracelet` | Chrome Link | `y2k-chain-bracelet.jpg`, `y2k-chain-bracelet-detail.jpg` |
| `ring-2` | Crimson Web | `ring-2.jpg`, `ring-2-detail.jpg` |
| `chain-3` | Star Sigil | `chain-3.jpg`, `chain-3-model.jpg`, `chain-3-rope.jpg` |

If the import still refuses, drag those files straight into each product's media
panel in Shopify admin — two images per product, six products.

### Older fix — the first "cards with no picture"

Kept from that pass:

1. **`onerror` on every grid image** — a dead URL hides itself instead of printing
   alt text.
2. **`.rwnd-media-img { color: transparent }`** in `theme.css`, so alt text can
   never be painted over a card.
3. The per-product placeholder above sits underneath every card.

Still to do on your side: upload the five `tile-*.webp` files to **Assets** — the
archive row reads them by `asset_url`, and `npm run check:theme` verifies the
files exist in `assets/`.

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


## Category links and shipping

In the Shopify theme editor, open **Theme settings → Category links** and select
the intended Chrome Audio, Watches and Keychains collections. Those selections
are shared by the header, homepage and footer. If a selection is empty, the
theme uses a matching conventional collection handle if available. Audio and
watches then fall back to their known product pages; otherwise the theme uses
a category-specific product search. The mystery tile links to the mystery
product, or a search for it if unavailable. Search results depend on published products
and their Shopify search indexing; check each link in a Shopify theme preview.

Shipping prices remain controlled by Shopify's shipping and delivery settings.
The theme no longer displays a free-shipping threshold or progress bar; checkout
is authoritative. Review Shopify-managed checkout text and shipping rates
separately, since the theme cannot change them.


## Temporary product-image repairs

The theme uses reference-based AI artwork for Red Bull Keychain and the
owner-approved Thorned Romance image. Both Sword Heart handles are on mandatory
photo hold after the owner's correction; see the screenshot follow-up below.
The legacy ring listing title and description must be corrected in Shopify.
Generated details may differ from the physical items. Theme repairs do not
change Shopify product media, checkout or other sales channels. Theme-generated
social metadata uses the repaired primary when enabled; cached shares can differ.

For a permanent fix, upload verified photos in **Products → [product] → Media**,
remove incorrect photos, then remove the relevant holds and disable theme
repairs as appropriate. Check listings and checkout afterwards. Theme changes
do not alter descriptions, variants, prices or stock.

Red Bull has no new alternate: the candidate had inaccurate label text.

### Drive reference match — Thorned Romance

The 7 Dec Drive photo `IMG_20261207_223119011.jpg` visually matches the red
openwork heart in `product-images/thorned-romance.jpg` and catalog handle
`earring-3` (legacy alias `thorned-romance`). A new AI-generated macro close-up
is illustrative, not a real angle or a guarantee of the filigree's exact detail.
The owner approved the generated image, which now serves as theme primary.
Remaining Drive photo matches and products are not yet completed.


### Photo refresh — iced cross alternates

Red Iced Cross (`red-iced-cross`) and Pink Iced Cross (`pink-iced-cross`)
now have AI-generated macro alternates based on their existing close-up product
reference images (`product-images/red-iced-cross-studio.jpg` and
`product-images/pink-iced-cross-studio.jpg`). A different online cross was used
for lighting inspiration only, not as proof of product identity:
https://www.etsy.com/listing/1465363024/pink-cross-necklace-iced-out-pink-cubic
These are interpretations, not real alternate-angle photographs: stone counts,
setting and bail detail can differ. Review against the physical products before
publishing. Shopify's featured product photo remains primary; the new images
are theme-only alternates for cards and galleries.

A new Red Bull candidate was rejected because its star and label details do
not reliably match the original. A similar online reference was found at
https://amazon.in/red-bull-keychain/s?k=red+bull+keychain but is not evidence
of the exact item. No third-party images were copied into the theme. The
remaining products still require matching, generation and review.

### Gallery behavior

When a theme alternate is present alongside a Shopify featured image, the PDP
gallery keeps the other Shopify product images too. A theme-repaired primary
still intentionally hides Shopify's potentially incorrect original images. Verify
both modes in a Shopify preview before publishing.


### Wyrm Fin alternate

The Wyrm Fin alternate remains unapproved; the band needs owner verification. Its
reference was the fin ring in the 7 Dec Drive photo
`IMG_20261207_223215630.jpg` and `product-images/wyrm-fin-ring.jpg`. It is an
AI interpretation, not a photograph. The override applies to historical
handle `wyrm-fin-ring`; confirm this handle exists in the Shopify store before
relying on it. Shopify product media remains unchanged.


### Withdrawn listing and photo holds

The owner says Crimson Web (`ring-2`) is not sold. The theme excludes it from
collection, search, homepage, recommendations and structured product listings,
and its direct theme product page is non-purchasable. **This does not delete
or unpublish the Shopify product:** remove/unpublish it in Shopify admin (and
remove it from all sales channels, feeds and any existing carts) so it cannot
be ordered through checkout or another channel. Search counts and pagination
may still include it until Shopify is updated. Old CSV exports are historical
and must not be imported without removing this listing.

The owner rejected the bracelet pictures. `bracelet-1`, `bracelet-2`,
`bracelet-3` and `y2k-chain-bracelet` now use the neutral `photo-pending.svg`
in theme cards, PDPs, recommendations and cart. `heart-chrome` is also on
photo hold pending identification. Holds remain active even when the image
repair setting is off. Theme overrides do not remove original Shopify media:
checkout, feeds, cached shares and other channels can still show it. Replace
those Shopify photos with verified ones when available, then remove the handles
from `snippets/product-image-hold.liquid` and update the AJAX cart map. The
import CSV is built by `scripts/make_image_import.py`, which skips held handles
so rejected photos or withdrawn listings are not restored.


### Screenshot follow-up: product-image review

The user clarified that the separate sword does not have a red heart. Both
`sword-heart-couple-pendant` and `heart-sword-couple-ring` now use PHOTO
PENDING, even with theme repairs switched off, and the incorrect theme image
assets were removed. Please supply clear individual photos of both real
pendants and both snake chains before replacing the hold. Shopify product
media, checkout, sales channels, feeds and cached shares are not changed. The
legacy ring listing title and description still need correction in Shopify.

The owner-approved Thorned Romance AI macro is now the theme primary for
`earring-3` and `thorned-romance` (and the cart and theme-generated social
metadata), hiding the raw Shopify gallery while enabled. It is illustrative,
not a real alternate-angle photograph. It has no second image until a suitable
view is verified; disabling theme repairs restores the Shopify image.

Additional AI concepts for the iced crosses, carton, watch, and missing card
alternates were generated for review but not installed: the references do not
confirm exact hardware, markings and fine detail. In particular, the watch
concept invented extra pushers and carton detail is unclear. Existing Shopify
photos remain for those items; ask for owner confirmation and clearer product
photos before replacing them. No Shopify preview or publication was performed.


### Owner rejected three photo concepts

The owner rejected the pictured Serpent Cross ring, Nocturne Cross and Ivory
Carton AI concepts. They were only local drafts, never theme assets or mapped to
products, and have been discarded. This does not remove or alter the original
Shopify product photos or the products themselves. Do not reuse those concepts.

### Y2K Watch split + photo set (prepared; Shopify import still required)

The owner requested six standalone dial-colour products and three generated
brand-style studio treatments per colour. The 18 outputs are in
`product-images/y2k-watch/`, generated from each existing colourway photo and
the owner's three composition references. Product form and dial colour are
preserved; the edits are the setting, angle and lighting.

`scripts/make_watch_split_import.py` builds `y2k-watch-split-import.csv`. The
Black product keeps the existing `y2k-watch` handle for overwrite; five other
colour products receive their own handles. Each preserves the prepaid/COD
checkout tiers, prices, compare-at, SKU and inventory. The accurate current
photo stays first in each gallery, followed by the three generated style
images. Import after the files are on `main`, with **Overwrite existing
products** enabled. The CSV only updates/adds these six watch products; it does
not import the rest of the store.

### Product photos from the repo (theme-only)

`scripts/build_product_photo_map.py` maps every product's repo photo (the
`Image Src` column of `products_export_fixed.csv`) onto the theme. It writes WebP
copies to `assets/photo-*.webp` and regenerates `snippets/product-photo-map.liquid`
and `snippets/product-photo-handles.liquid`. Run it after changing the CSV or
`product-images/`; CI runs `npm run check:photo-map` and fails if the output is stale.

- The first CSV image becomes the primary photo and the second becomes the hover
  alternate. Shopify media stays unchanged and still serves checkout and other
  channels.
- Held products, the withdrawn Crimson Web ring, and the three products whose
  photoshoots the owner asked to remove (Serpent Cross signet, Nocturne Cross,
  Ivory Carton) keep Shopify media. Edit the `EXCLUDED` set in the script to change this.
- Most generated photos are illustrative studio renders, not photographs of the
  item. Check them before publishing.
- Earphones are two separate products: Chrome Wired Earphones (Type-C), ₹1,099,
  and Pink Chrome Wired Earphones (Type-C), ₹1,299. The old combined product
  `pink-chrome-earphones-type-c` must be archived in Shopify admin; the theme cannot do this.


### Catalogue clean-up (removed products)

Removed from the storefront and the active catalogue (archive or delete each in Shopify admin; the theme hides them in the meantime through `snippets/product-withdrawn.liquid`):

- **Ivory Carton** (`ivory-carton`): replaced by the Marlboro Keychain, which stays.
- **Cobalt Can** (`cobalt-tonic`): this was the Red Bull can; the Red Bull Keychain (`red-bull-keychain`) stays.
- **Serpent Cross** (`y2k-cyber-signet-ring`): replaced by the Iced Serpent Cross (`iced-serpent-cross`), which stays.
- **Pink Chrome Wired Earphones (TYPE-C) at ₹999** (`pink-chrome-earphones-type-c`): replaced by the ₹1,299 Pink Chrome Wired Earphones (`pink-chrome-earphones`). The ₹1,099 Chrome earphones (`chrome-earphones-type-c`) stay.
- **Ring-2 Crimson Web** (`ring-2`): withdrawn earlier; still hidden.

Duplicates removed from the draft and history files: `scarlet-nova` (kept `earring-1`), `gta-vi-keychain` (kept `gta-keychain`) and `choco-chip-keychain` (kept `chocobee-keychain`).

Raw studio and rope photos for Red Iced Cross and Pink Iced Cross were deleted. The generated image is the only photo shown for those two.

### Silver Can removed; off-brand photos held

- **Silver Can** (`silver-tonic`) is removed. It duplicated the Diet Coke can photo.
- **Wine Bottle Chain** and **Spider-Man Couple Keychain** show the "photo pending" placeholder until brand-matched photos are supplied.
- The desktop nav now has a top-level **Earphones** link. The audio links say "Earphones" everywhere.

## Repository layout (after the clean-up)

- `products_export_fixed.csv` is the only live catalogue file. Everything else is history.
- `archive/catalog/` holds the old import and repair CSVs. The generators that still read them point there.
- `docs/archive/` holds the old audit and planning documents. Current guidance is in this file and `README.md`.
- Price lists (`RWND20S-PRICE-LIST.*`) are generated locally and are Git-ignored. They include purchase cost and markup.
- `npm run check` runs every structural, Liquid, JSON-LD, photo-map, Python-compile and unit test. CI runs it.
- Regenerating photos needs ImageMagick (`convert`).

## Manual Shopify to-do list

Nothing here can be done from the repository. Work top to bottom and tick each box.

### A. Remove these products (archive or delete, then check they are gone from search and the cart)

- [ ] Ivory Carton (`ivory-carton`)
- [ ] Cobalt Can (`cobalt-tonic`), the Red Bull can. Keep the Red Bull Keychain.
- [ ] Serpent Cross (`y2k-cyber-signet-ring`). Keep Iced Serpent Cross.
- [ ] Pink Chrome Wired Earphones (TYPE-C) at ₹999 (`pink-chrome-earphones-type-c`), the old combined product with variants
- [ ] Silver Can (`silver-tonic`), a duplicate of the Diet Coke can
- [ ] Any live duplicates of Scarlet Nova, GTA VI Keychain or the Chocobee draft. Keep `earring-1`, `gta-keychain` and `chocobee-keychain`.

### B. Import the new product CSV

The current import file is `products-export-with-images-v9.csv`. It is built locally by `scripts/make_image_import.py` followed by `scripts/add_keychain_chain_variants.py`, and is also uploaded to the Drive folder "RWND20s Shopify Import - Dec 2026". Older v1, v2, v5, v6, v7 and v8 files are superseded; do not import them. v8 adds 8-image galleries for Chrome Wired Earphones (Type-C) and Pink Chrome Wired Earphones (Type-C); delete their old Shopify images in admin before importing.

What v5 changes:
- Adds a hover (second) model photo to the products in `scripts/model_shots.py`, including the GTA VI keychain.
- Adds hover model shots for eight more products (batch 3): heart claw choker, iced serpent cross, scarlet tonic, ring 3, chain 3, Y2K heavy chain pendant, Thorned Romance (pendant on chain) and Ruby Edge (pendant on chain).
- Adds hover model shots for the pink and red iced crosses (on thin snake chains). Heart Sword Couple Ring now uses the clean product photo, not the heart render.
- Gives six keychains a Chain option with two variants, Silver Snake Chain and Black Rope Chain, priced at keychain price + ₹150 (`chocobee-keychain`, `red-bull-keychain`, `monster-keychain`, `diet-coke-keychain`, `marlboro-keychain`, `gta-keychain`). Spider-Man Couple Keychain has no chain variant.
- The chain variants have no photo yet, because chain photos are on hold until you supply them.

Steps:
- [ ] Download `products-export-with-images-v9.csv` from the Drive folder.
- [ ] Shopify admin → Products → Import → upload the file, set to **Overwrite existing products**. Read the preview before confirming.
- [ ] Open each of the six keychains above. Confirm the Chain option shows both variants at the expected prices.
- [ ] Check the Black Rope Chain variant on each of the six keychains is priced at keychain + ₹150. The owner confirmed this price.
- [ ] The import adds photos; it does not remove old ones. Do step C next.

### C. Delete old photos so only the new ones show

- [ ] **Y2K Watch:** import `y2k-watch-split-import.csv` with overwrite enabled after its 18 image URLs are available on `main`. Confirm six standalone colour products, two checkout tiers each, and four gallery images per product (original lead + three generated alternates). The file retains the existing `y2k-watch` handle for Black and creates five new colour handles.
- [ ] **Diet Coke Keychain, Monster Keychain, Red Bull Keychain, 3-piece Y2K set:** delete the older photos.
- [ ] **Red Iced Cross and Pink Iced Cross:** delete the raw photos from the product media.

### D. Held products: keep current photos until verified replacements exist

These handles are on photo hold in `snippets/product-image-hold.liquid`. Do not replace their photos from the CSV.

- `bracelet-1`, `bracelet-2`, `bracelet-3`, `y2k-chain-bracelet`, `heart-chrome`, `sword-heart-couple-pendant`, `wine-bottle-chain`

When you upload verified photos for one of these, remove its handle from `snippets/product-image-hold.liquid` in the repo.

### E. Earphones

- [ ] Chrome Wired Earphones (Type-C) at ₹1,099 and Pink Chrome Wired Earphones (Type-C) at ₹1,299 are separate, published products, each with its own photos.

### F. Collections and navigation

- [ ] Create an `earphones` collection. The Earphones menu link uses it once it exists.
- [ ] Ensure the automated `watches` collection (Product type = Watch) exists and assign `collection.watches`; then the global Watches links resolve to the dedicated six-product listing.
- [ ] Ensure `keychains`, `chains`, `rings` and `bracelets` collections exist.
- [ ] Online Store → Navigation: check the menus match the header.

### G. Theme, checkout and final checks

- [ ] Connect the theme to `main`, confirm the latest sync, then preview and publish.
- [ ] Decide whether repo photos should show on the store. The theme setting `show_repaired_product_images` shows them when on and Shopify media when off.
- [ ] After publishing, hover a product card. The second photo should appear where a product has one.
- [ ] Products with only one photo and no model shoot: Red Stone Ring, Cheetah Ring, Evil Skull Ring, Fox Huge Ring, Eagle Ring, Feather Ring, Red Eye Monkey Ring, Tiger Ring, Skull Ring, Silver Feather Bracelet, Earring 2.
- [ ] Checkout: move the payment gateway out of test mode before taking real orders.

### H. Confirm before you act

- [ ] Serpent Pendant and Y2K Heart Pendant may duplicate other products. Keep one of each pair.
- [ ] Price list: the spreadsheet in Git history includes purchase cost and markup. Share only a copy without those columns, and decide whether to rewrite Git history.

## C. Disable Shopify checkout (manual, Shopify admin)

The theme no longer links to `/checkout` anywhere. Shopify does not allow a theme or URL redirect to turn off `/checkout`, so disable it in admin:

- [ ] Shopify admin → Settings → Payments: deactivate every payment provider (Razorpay, Shopify Payments, manual/COD). With no provider active, `/checkout` cannot take an order.
- [ ] Confirm `/checkout` shows no payable method. Do not pause the online store: that takes the whole storefront offline.
- [ ] Re-enable the provider when Razorpay is fixed, then reconnect the theme's checkout links.
