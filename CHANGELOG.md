# Changelog

## Round 23e — five category pages with something on them

`/collections/chains` said "Chains" above a grid. So did the other four. Five thin
pages with the same sentence and a different filter bar is not a category —
it is a query parameter.

### What each page now has

- **An intro paragraph with real numbers**: chains "twenty-seven … ₹199 to ₹599,
  45cm chain with a 5cm extender", rings "eleven, ₹349 to ₹449, every one an open
  band", bracelets "four at ₹549, adjustable 17–21cm", keychains "eight, ₹249 to
  ₹399", watches "one, ₹1,999, analog-digital". Every count and range was measured
  against `products_export_fixed.csv`; re-measure if the catalogue moves.
- **Three buying notes**, because that is what a customer actually needs: no ring
  sizer, this length, this clasp.
- **Cross-links to the other four categories** plus the full archive. Every link
  is guarded — a collection that has not been created yet falls back to
  `/collections/all` rather than 404ing.
- **A three-rung `BreadcrumbList`** (Home → Shop → category). Collection pages had
  none at all, so Google had no name for the middle step.
- **A meta description per category**, used when the collection has none of its
  own. Before this, all five fell back to the same shop-wide sentence.

The copy lives in `snippets/collection-copy.liquid`, keyed on the handle, so it
ships with the theme instead of living in Shopify admin where it can drift. It is
rendered in two modes: `body` prints the markup, `meta` returns the one-liner that
`layout/theme.liquid` captures for `meta_description`.

`DEPLOY.md` §5 gained the admin-side table — which SEO fields to fill for the five
categories, and the warning that renaming a collection in admin drops its copy.

`check-structured-data.mjs` now validates every `BreadcrumbList` in the theme
rather than the first one, since there are two.

---

## Round 23d — the last three designs became products

Three renders had been sitting unmatched since the batch, because nothing in the
catalogue described them. Rather than guess them onto the wrong listing they were
held back; they are now listed as their own products at ₹549.

| Handle | Title | What it is |
|---|---|---|
| `vendetta-cross` | Vendetta Cross | pavé cross, ruby-red stones, a four-point star cut across the face |
| `crimson-vow` | Crimson Vow | the same idea smaller: red-stone cross, bare steel star |
| `heartshard` | Heartshard | faceted crimson heart in a claw-cut pavé frame, three chains at different lengths |

Each got a hero frame and a detail frame, built from the supplied render at
1600×1600 — cropped to the piece, one uniform LUT, no per-channel gamma, grain 0.
These three are the first frames in the catalogue that are **cropped to the
piece** rather than showing the whole chain loop, so the pendant actually reads
on a card.

- `products_export_fixed.csv`: 143 → 146 rows, 113 → 119 images, 56 products.
  Every `Image Src` and `Variant Image` resolves; no orphans.
- `PRODUCT-LIST.md` gained the three new products **and** three that had been
  missing from the doc since they were added — Chrome Heart, Skull Cross and
  Zombie Fingers Heart. The summary table and the per-product sections now both
  carry all 56.
- `SHOOTING-LIST.md` totals re-counted: 16 photographed, 9 rendered, 5
  placeholders, 26 never photographed.
- The storefront's `PIECES` counter default moved 53 → 56.

**These three are renders, not photographs** — marked 🎨 in `SHOOTING-LIST.md`
like the other six. They still need real frames.

---

## Round 23c — no empty review block, and the one-offs marked as one-offs

### Reviews

- **The "FIELD VERIFIED LOGS" section is not rendered until there is at least one
  approved review.** Every one of the 53 products was printing an empty terminal
  with `NO APPROVED REVIEWS YET` in it — the one thing on the page that told a
  first-time buyer nobody had bought this. The section now appears the moment
  `review_count` goes above zero, with no theme editor step.
- **The rating row under the title went with it.** It read `NO TRANSMISSIONS YET —
  BE THE FIRST` and linked to `#reviews`, which would have been a link to nothing.
- **The way in still exists.** A quiet `+ OWN THIS PIECE? LOG A TRANSMISSION`
  button sits under the trust grid while there are no reviews, opening the same
  review terminal. Hiding the block without that would have meant no review could
  ever arrive — the empty state would have been permanent.

### One-of-one

- **`heart-chrome`, `skull-cross` and `zombie-fingers-heart` are tagged
  `one-of-one`** in the export, so the `1 OF 1` chip appears on the card and the
  PDP. Both carry a real single unit, so the chip is a fact, not a device.
- Chrome Heart and Skull Cross gained the `Edition: One piece only — a single
  unit, no restock.` line that Filigree Beast, Talon Duo and Zombie Fingers Heart
  already had. Two products made in one piece only were the only two not saying so.
- Five products now carry the tag: those three plus the two that already did.

---

## Round 23b — structured data that actually validates

The theme emitted four JSON-LD blocks, and three of them were wrong in ways that
never show up on the page.

### Fixed

- **`Organization` had two `logo` keys.** The first was a bare string
  (`favicon_32x32`), the second an `ImageObject` at 512×512. Last-one-wins parsing
  hid it, but it is invalid JSON and it is the one node Google reads for the brand
  panel. The string is gone; the 512 logo remains.
- **`lowPrice`/`highPrice` were sitting on a plain `Offer`.** Those are
  `AggregateOffer` properties. Price-varying products now emit a real
  `AggregateOffer` with an `offerCount`; single-price products keep a plain
  `Offer`. Availability on the aggregate follows the product, not one variant.
- **The product breadcrumb had two rungs** (`Home → product`). It now has the
  middle rung the PDP already links to — `Home → Archive → product` — using
  `routes.all_products_collection_url`, so the markup and the visible "← ARCHIVE"
  link agree.
- **`identifier_exists: false`** is declared. The pieces are made in small batches
  and carry no GTIN or MPN; saying so stops Merchant Center flagging all 53.
- **`sku` is omitted when blank** instead of emitting `"sku": ""`.
- **`image` is now the gallery** (up to four frames, the same four the PDP shows)
  rather than the lead shot alone, so a product can be indexed on its detail and
  alt frames.
- **Collection pages had no `ItemList`.** They now emit one in grid order, first
  page only, capped at the 24 the template renders — no paginated duplicates.

### Added

- `scripts/check-structured-data.mjs` (`npm run check:schema`) renders those
  blocks through a small Liquid subset — first arm of each conditional, one pass
  of each loop — and `JSON.parse()`s each one. A stray comma inside an `{% if %}`
  does not break the page, it silently drops the whole graph, and Search Console
  leaves you guessing for weeks. The check is wired into `npm run check` and into
  CI. Verified by breaking a comma on purpose and watching it fail.

---

## Round 21 — real photography only, and a shoot order

### Imagery

- **`chain-1` (Kitty Milk) is now the actual necklace.** The generated stand-in
  is gone; the frame is the owner's own photograph of the piece on black satin,
  cropped and graded only — no compositing, no invented pixels. Same for the
  second frame, a native-resolution close-up of the bottle charm and star.
- **The cut-out approach was tried, measured and abandoned.** Four variants
  (luminance key, saturation rescue, edge closing, flat-field darkening) were
  built against the real 4–7 Dec frames. Every one fragments: a white-silver
  charm on white paper has no luminance edge to matte on, and this toolchain has
  no background-removal model. Nothing from that experiment shipped, and the
  script was deleted rather than left in `scripts/` where it could be run over
  live product images.
- **`scripts/satin_frame.py` is the production path**: a photo shot on dark cloth
  becomes a 1600×1600 catalogue frame — auto-centred on the subject, squared on
  the cloth, single uniform LUT (never per-channel gamma), mild shadow lift so
  the folds survive compression, vignette. `--review` builds a contact sheet.
- **`SHOOTING-LIST.md`** is the work order for the remaining 52 products: the one
  cloth-and-window setup, six products on placeholder frames to shoot first, then
  one session per family. 13 products have a real photograph (1 live, 12 shot on
  white and needing a reshoot); 6 sit on placeholders; 34 have never been
  photographed.

### Real frames, batch 1

- **Eleven products now show a photograph of the actual piece**: Kitty Milk
  (satin), plus Marlboro, Diet Coke, Red Bull, Pink Iced Cross, Red Iced Cross,
  Thorned Romance, Zombie Fingers Heart, Sword Heart Couple Pendant, Ivory
  Carton and Cat Eye Signet (amethyst) — nineteen frames, all cut from the
  owner's own 4–7 Dec photographs, none generated.
- **`scripts/satin_frame.py` gained a light-field path** for photos shot on paper
  or a white wall: the piece is framed from the image itself, the paper is
  flat-fielded to its own sampled colour so the square canvas joins invisibly,
  and the grade is a single uniform LUT. Nothing is composited, mirrored or
  invented, so there is no seam and no clipped edge.
- The white-background frames sit on a light field, not the black satin of the
  drop. They are the honest interim; `SHOOTING-LIST.md` has the reshoot that puts
  them on satin, and the file names never change when it lands.
- `thorned-romance` and `ivory-carton` still carry a generated worn frame — the
  only AI images left on an otherwise real product.

### Real frames, batch 2

- **Watches, earphones, two can pendants and a ring now show the real piece.**
  `y2k-watch-black/blue/pink/silver/red` (the five dials from the 30 Nov set),
  `y2k-earphones-silver` and `y2k-earphones-pink`, `silver-tonic` and
  `cobalt-tonic`, and `crown-bolt-ring` with its detail frame — eleven more
  frames, all from photographs.
- The earphone frames are cropped clear of the wholesaler's promo lettering and
  liquid-metal graphics; only the buds are used.
- **Sixteen of 53 products now show a real photograph.** Six are still on
  placeholder frames, 31 have never been photographed.
- `_field_colour` now samples the four corners of the frame and takes the
  brighter half. A fixed band was tinting whole cards skin-brown, because the
  bottom of a hand-held phone shot is usually a hand.
- Can mapping settled: `silver-tonic` = the silver cola can, `cobalt-tonic` =
  the blue Red Bull can. `scarlet-tonic` needs a red can that doesn't exist yet.
- `crown-bolt-ring` was my call for the ornate silver ring; flagged in
  `SHOOTING-LIST.md` so it can be moved if it's a different piece.

### Generated frames removed from real products

- Six generated images deleted, with their CSV rows: the worn/model and
  second-angle slots on `thorned-romance`, `ivory-carton`, `silver-tonic` and
  `cobalt-tonic`. A shorter gallery is better than a fake one.
- `thorned-romance` and `ivory-carton` keep a real close-up as their second
  frame; the two can pendants drop to one image each until they are shot again.
- Two `Variant Image` values pointed at a deleted file (`silver-tonic-rope`,
  `cobalt-tonic-rope`) and were repointed at the real main frame, so no variant
  thumbnail can 404.
- Catalogue is now 143 rows / 116 images, every reference present on disk and no
  orphan files.
- Checked and found no issue: the 53 SEO descriptions are already unique per
  product, contrary to the note in `FINAL-AUDIT.md`.

### Batch from the owner's supplied renders

- Ten images uploaded by the owner were converted into 1600×1600 catalogue frames
  (centred, graded, uniform LUT) — `scripts/satin_frame.py`, no compositing.
- **Six placed, each matched against its own catalogue description:**
  `chain-3` Star Sigil ("five-point star cut into a circle… spiral at its
  centre"), `ring-3` Orbit Star ("slim open band… a lone five-point star"),
  `ring-1` Heart Halo ("heart-cut crimson stone with a pavé halo"), `ruby-edge`
  Ruby Edge ("dagger silhouette with a crimson stone at the guard"),
  `scarlet-tonic` Cherry Can ("a printed drinks can next to a steel four-point
  star") and `3-piece-y2k-cyber-set`.
- Each got a second frame from a different crop. The three `-model` slots on
  `chain-3`, `ruby-edge` and `scarlet-tonic` were deleted — no worn shot exists
  for them and a generated worn frame is the thing we keep removing. Catalogue is
  now 140 rows / 113 images with every reference present and no orphans.
- **These are rendered images, not photographs.** They are marked 🎨 in
  `SHOOTING-LIST.md` and still have to be replaced by real frames. Four of the
  ten could not be matched to a product with any confidence and were left out
  rather than guessed onto the wrong item: a red heart pendant, a cross crossed
  with a sword, a small crimson cross, and a multi-strand heart necklace.

### Not changed

- No Liquid, CSS or Tailwind change this round; `product-images/` is the only
  shipped directory touched apart from the script and the two docs.

## Round 18 — badges, background, CTA system, imagery, SEO

### Storefront

- **`DROP 01` removed from every product card.** It was decorative, it sat on
  the photograph, and it was the only badge most products had. Cards now show a
  badge only when it carries meaning (`1 OF 1`, `PRE-ORDER`, `MYSTERY VAULT`,
  `HARDWARE CHARM`, `TYPE-C AUDIO`, and the real `SAVE` amount); badges are
  smaller (8.5px), translucent, and capped to the frame width.
- **The red-moon gothic background is restored.** The layout had fallen back to
  a generic `hero-default.webp`. The red-moon plate is the default again, painted
  over a bundled `assets/ambient-red-moon.jpg` so the room survives a missing CDN
  file.
- **One CTA component on every page.** `.rwnd-cta` (56px, 13px, one label per
  action) replaces 18 ad-hoc buttons across PDP, collection, search, storefront,
  cart and the sticky mobile bar. The sticky bar no longer says `+ ADD TO BAG`
  while the page says `ADD TO HARDWARE BAG`.
- **`sections/main-storefront.liquid` no longer re-declares card CSS.** The last
  stale copy of the badge/price rules is gone; `assets/theme.css` is the only
  source.

### Catalogue (round 18b)

- **Three missing pieces added**, all 45 cm snake chain, ₹549 from ₹1,598:
  `heart-chrome` (Chrome Heart), `skull-cross` (Skull Cross),
  `zombie-fingers-heart` (Zombie Fingers Heart) — hero + detail frame each, shot
  on the same satin as the rest of the drop.
- **Y2K Watch gained a sixth dial, `Rainbow`**, with both checkout tiers
  (`W-01-6P` ₹1,999 prepaid, `W-01-6C` ₹2,199 COD) — the first version of this
  row shipped with only the prepaid tier, which would have made the dial
  unbuyable on COD.
- **Renamed to the brand's own words:** Milk Drop → **Kitty Milk**,
  Crimson Cup → **Hello Kitty Strawberry**, OG Choco Chip Charm → **Chocobee**.
  Titles, SEO titles and alt text updated; handles untouched so no URL breaks.
- `products_export_fixed.csv`: **149 rows / 53 products / 122 images**, 52
  columns on every row, 0 missing files, 0 unreferenced files, 0 duplicate
  variant combinations.

### Round 19 — broken-image alt text, hero reframe, tile artwork

- **Broken product images no longer print their alt text over the card.** The
  `Chrome Lattice` / `Chrome Link` cards were showing a browser broken-image icon
  with the product name set over the frame, because those two products' photos
  never reached Shopify. Every card image in the storefront, collection and
  search grids now carries `onerror="this.style.display='none'"`, so a dead URL
  reveals the per-product placeholder instead of white text on black.
  `assets/theme.css` already sets `color: transparent` on `.rwnd-media-img` as a
  second line of defence.
- **Category tiles rebuilt.** All five `tile-*.webp` were re-shot at 900² in the
  house grade (satin, chrome, amber key, no gold): vault box, chain coil +
  pendant, pink chrome buds, two steel watches on blank dials, charm cluster.
  Each tile also gained `.rwnd-tile-fallback` — a hatched panel with the category
  word in outline — so a tile whose artwork is missing still looks designed.
- **Hero reframed.** The section was 100svh of mostly air with a four-line
  headline. It now sits at 88/92svh, the type scale is down (`Y2K HARDWARE` holds
  one line at 390px), the duplicated "dispatched from Madurai" pill became a
  factual spec row (`316L STEEL · 53 PIECES · COD AVAILABLE`), and the backdrop
  is the red-moon plate rather than a cropped product photo behind four lines of
  type.
- **`products_repair_images.csv` regenerated** from the current catalogue: 14
  rows covering the six products whose images never reached Shopify
  (Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web, Star Sigil).


- 21 frames re-cropped: square re-frame around the piece with an 18% margin when
  the subject covered under half the plate.
- 88 frames exposure-normalised (83 had a mean luminance under 50; `scarlet-nova`
  and `ruby-edge` were at 8–10 and read as black rectangles on a card). Luminance
  lift only, with the satin's colour cast suppressed in the shadows so nothing
  reads gold.
- `3-piece-y2k-cyber-set` and its detail frame re-shot: black-satin flat-lay of
  the chain, bracelet and ring, replacing a red-lit podium on a grid.
- `assets/social-share.jpg` (1200×630) and `assets/logo-512.png` added — the
  store had no `og:image` outside product pages.

### SEO

- `og:image` / `twitter:image` on **every** template, with width, height and alt.
- `og:locale=en_IN`, `twitter:site`.
- `robots`: `index,follow,max-image-preview:large` everywhere except search and
  cart, which are `noindex,follow`.
- `WebSite` gains a `SearchAction` (sitelinks searchbox); `Organization` gains
  logo, image, slogan, areaServed, currenciesAccepted, paymentAccepted and a
  `ContactPoint`.
- New theme setting `SEO & search`: Google Search Console verification token,
  support WhatsApp number, optional share image.


## Unreleased — correctness, reproducibility and CI

Everything here was found in a full-repo review. Ordered by how much it affects
customers, then by developer experience.

### Customer-facing fixes

- **Cart `−` button at quantity 1 did nothing.** `assets/cart.js` clamped the
  decrement to a minimum of `1`, so the request was a no-op `/cart/change.js`
  round-trip with no feedback. It now removes the line at the floor, is labelled
  "Remove item", and the button state changes. The no-JS Liquid fallback in
  `sections/main-cart.liquid` got the same treatment.
- **Keychains and chokers were categorised as necklaces.**
  `snippets/product-category.liquid` had no `keychain` token, so all eight
  keychain products (tagged `keychains`) fell through to `necklace` and rendered
  as "CHAIN + PENDANT" under a `DROP 01` badge — even though the header, mobile
  drawer and footer all link to a "Keychains" collection. Added the `keychain`
  branch (positioned before `bracelet`/`necklace` so the `chains` substring
  cannot swallow it), a **KEYCHAINS** filter tab, a `FILTER_SYNONYMS` entry, and
  the `HARDWARE CHARM` subtitle/badge in the collection, search and home grids.
- **The hero image and its gradient scrims were not styled.**
  `assets/tailwind.css` was stale: `opacity-[0.78]`, `from-black/35`,
  `via-black/45`, `to-black/75`, `to-black/5`, `opacity-80` and
  `group-hover:opacity-80` were all in the markup but absent from the compiled
  stylesheet. The hero photo therefore rendered at full opacity with no gradient.
  Rebuilt from a now-committed config (`tailwind.config.js`, `input.css`,
  `package.json`, `package-lock.json`).
- **The founder hand-delivery fee could render 100× too low.** `cart.js` guessed
  "anything ≥ 1000 is already paise", so a ₹1000 setting showed as ₹10 (the
  setting's own max is 9999). The unit is now unambiguous: always rupees,
  multiplied by 100 exactly once.
- **A search page could not focus its own search box.** `sections/main-search.liquid`
  reused `id="rwnd-search-input"`, which `sections/header.liquid` already owns on
  every page, so `getElementById` bound the hidden overlay input and the label
  pointed at the wrong element. Renamed to `rwnd-search-page-input`.
- **Review submissions could report false success.** Shopify answers `/contact`
  with HTTP 200 regardless, so success is read from the returned HTML. The
  matcher now covers several error shapes instead of two exact strings, and a
  failure offers a pre-filled WhatsApp fallback rather than a dead end.

### Correctness / robustness

- JSON-LD `aggregateRating` used `divided_by` on integers (which truncates) and
  reported `4` where the real average was `4.7`. Scaled ×10 like the PDP does.
- `has_only_default_variant` PDP chips now carry the same `data-*` contract as
  multi-variant chips so price/stock/CTA synchronisation cannot desync.
- Collection headings use an explicit `strip`-based fallback instead of relying
  on `default` semantics for an empty title.
- The gift card's outbound link gained the `rel="noopener noreferrer"` it was
  missing (the only `_blank` in the repo without it).

### Merchant-editable values (no more hardcoded copy)

New **Settings → Theme settings → Store setup**:

| Setting | Was hardcoded in |
| --- | --- |
| Free delivery threshold (₹) | 9 places across 4 sections + `cart.js` |
| Support WhatsApp number | 6 files |
| Support Instagram handle | 5 files + the Organization JSON-LD |
| Ambient page background | an absolute `cdn.shopify.com/...?v=1793812649` URL that 404s when the file is replaced |

`config/settings_data.json` also no longer carries a stale `releasit-cod-fee`
app-embed block.

### Asset and dependency hygiene

- Removed `assets/hero-default.png` (1.8 MB, unreferenced — only the `.webp` is
  used) and added `srcset`/`sizes` to the hero image.
- Removed the `db.onlinewebfonts.com` stylesheet. It was a third-party host with
  no SLA serving a commercial font; the display stack now falls through to Syne
  (already licensed and loaded) and then the system stack. `DEPLOY.md` documents
  how to self-host a licensed Druk Wide instead.
- Dropped the two duplicated 22-line inline `<style>` blocks in
  `main-collection.liquid` / `main-search.liquid` and the third copy in
  `main-storefront.liquid`. They existed because deploys used to copy files one
  at a time. The newer *stacked* badge model was ported into `theme.css` first,
  so nothing regressed.
- `image-lab/` (6.3 MB of audit composites and preview HTML) is now gitignored
  and removed from the tree; it was never referenced by the theme.

### Developer experience

- `npm run check:css` — fails if `assets/tailwind.css` does not match
  `tailwind.config.js` + the markup, and prints the exact selectors that differ.
- `npm run check:theme` — `scripts/check-theme.mjs`, dependency-free structural
  checks: JSON/template/`{% schema %}` validity, every `asset_url` target exists,
  no duplicate ids across the global chrome and the rendered section, every
  Tailwind class used is compiled, and CSV ↔ `product-images/` parity.
- `npm test` — `scripts/test-cart-money.mjs`, 18 assertions covering the founder
  fee units, the Madurai PIN range and the free-delivery threshold. It boots the
  real `assets/cart.js`, so it cannot drift from the implementation.
- `.github/workflows/theme.yml` runs all three on every push and PR.
- `README.md` and `DEPLOY.md` rewritten to match the code: documented settings,
  the keychain category, the `/contact` prerequisite, the font situation, and a
  `shopify theme push` deploy flow instead of hand-copying files.
