# Changelog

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
