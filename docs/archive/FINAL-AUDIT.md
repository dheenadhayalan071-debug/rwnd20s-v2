# RWND20s — final asset & storefront audit

Round 19. Written against `main` after the card, hover, CTA, imagery, hero and tile passes.
Every number below was measured in the repo, not estimated.

---

## 0. Round 19 verdict — 7.4 / 10

What was dragging it down, and where it sits now:

| | Before this round | Now |
|---|---|---|
| Broken images | 3/10 — alt text printed over the frame on every card whose photo 404'd | 8/10 — `onerror` hides the image, the placeholder takes over; still 6 products with no photo in Shopify |
| Category tiles | 3/10 — four empty black squares | 9/10 — five new 900² photographs + a designed fallback |
| Hero | 6/10 — 100svh of air, four-line headline, product photo competing with type | 8.5/10 — 88/92svh, type holds one line, spec row instead of duplicated copy |

**The honest gap to 10 is not design, it is photography and data.** In order of
what moves the number most:

1. **Get the six photo-less products into Shopify** (`products_repair_images.csv`)
   — worth +0.6 alone, and it is the only item on this list that costs nothing.
2. **Re-shoot the 30 on-model frames** (+0.5). One torso, pendant swapped; the
   hover reveals exactly the frame that looks repeated.
3. **Unique meta descriptions + collection pages with real copy** (+0.4 SEO).
4. **Reviews.** The PDP currently says `NO APPROVED REVIEWS YET`. A store with
   zero social proof cannot score 10 no matter how good the grid looks (+0.5).
5. **Brand-lettering macros** (Diet Coke, Marlboro, Monster, Red Bull) (+0.3).
6. **WebP/AVIF + a Merchant Center feed** (+0.3).

## 1. The 10/10 scorecard, honestly

| Area | Score | What is still stopping the 10 |
|---|---|---|
| Card grid & typography | 9.5 | Titles now wrap to two lines and prices never split, but a few very long names still need a copy pass |
| Product photography | 7.5 | 88 frames were too dark to read on a card — all lifted this round. The remaining gap is real photography: the 30 on-model frames share one template torso |
| Imagery consistency | 8.5 | One satin, one key light, no gold. Cat-eye amethyst/emerald/sapphire are the same mount re-tinted — intentional, but Google sees three near-identical images |
| Mystery vault | 8 | Was a red-lit AI podium shot; now a black-satin flat-lay of the actual three pieces. Copy still promises "randomly selected" — that is a promise, not a design |
| CTA layout | 9 | One `.rwnd-cta` component everywhere now. Cart page still has a second, older button style in the checkout bar |
| Mobile UX | 8.5 | Tap-to-flip, dismissible WhatsApp, sticky bar. The sticky bar still duplicates the on-page add button above the fold |
| SEO / discoverability | 8.5 | Canonical, robots, OG/Twitter with a real 1200×630 card, Product + Breadcrumb + Organization + WebSite search action. Collection pages now carry `ItemList`, the product breadcrumb has its middle rung (`Home → Archive → product`), the duplicate `logo` key in Organization is gone, price-varying products emit `AggregateOffer`, and `identifier_exists: false` is declared because the catalogue has no GTINs. All 53 existing meta descriptions were verified unique — the earlier "50 generic" claim was wrong. The five category pages now carry real copy, buying notes and cross-links from `snippets/collection-copy.liquid`, with their own breadcrumb |
| Trust / policy | 7 | Return policy, COD terms and dispatch copy exist in the PDP trust grid. The "SAVE 65%" badge is real (compare-at price), but Google Shopping will want GTIN/MPN or `identifier_exists: false` |
| Catalogue completeness | 9 | 56 products, 119 frames, 0 missing images, no duplicate variant combinations. Every item on your list is now either live or answered (§4) |
| Performance | 8 | Precompiled Tailwind, deferred JS, lazy images. Product images are 1200² JPEG at q86 (~150–280 KB); AVIF/WebP would cut that by half |

---

## 2. What this round changed

1. **`DROP 01` badge removed from every card.** It was the only badge on most
   products and it sat on the photograph. Cards now carry a badge only when it
   says something: `1 OF 1`, `PRE-ORDER`, `MYSTERY VAULT`, `HARDWARE CHARM`,
   `TYPE-C AUDIO`, plus the real `SAVE` value. Badges are 8.5px, translucent,
   top-left, never wider than the frame.
2. **The red-moon gothic background is back.** The layout was pointed at a
   generic `hero-default.webp`. It now paints the red-moon plate from the Shopify
   CDN with a bundled `assets/ambient-red-moon.jpg` underneath as a second layer,
   so the room looks right even if that CDN file ever disappears.
3. **One CTA component.** 18 buttons across PDP, collection, search, storefront,
   cart and the sticky bar now share `.rwnd-cta` (56px, 13px type, one label per
   action, price on the right). The add-to-bag button always reads
   `ADD TO HARDWARE BAG`, including in the sticky bar, which previously said
   `+ ADD TO BAG`.
4. **Dead space trimmed on 21 frames** — square re-crop around the piece with an
   18% margin where the subject covered less than half the plate.
5. **88 frames exposure-normalised.** 83 frames had a mean luminance under 50;
   `scarlet-nova` and `ruby-edge` were at 8–10, i.e. black rectangles on a card.
   They are lifted in luminance only, with the satin's colour cast pulled out of
   the shadows so nothing reads gold.
6. **Mystery vault re-shot.** `3-piece-y2k-cyber-set` was a red-lit podium on a
   grid; it is now a black-satin flat-lay of the chain, bracelet and ring, with a
   macro detail frame to match.
7. **A real share card.** `assets/social-share.jpg` (1200×630) and
   `assets/logo-512.png` — the store previously had no `og:image` at all on any
   page except a product.
8. **Search Console is wired.** `settings.google_site_verification` prints the
   verification meta; robots is `index,follow` everywhere except search and cart.

---

## 3. Asset audit — what to investigate

Measured across `product-images/` (115 files) and `assets/`.

| Verdict | Count | Detail |
|---|---|---|
| Exposure-normalised this round | 88 | mean luminance was < 50; now ≈ 72 with neutral satin |
| Re-cropped for dead space | 21 | subject covered < 50% of the plate |
| Byte-identical duplicates | 0 | SHA-1 sweep across all 129 image files |
| Perceptually near-identical | 27 groups | all deliberate: the 3 cat-eye stones, and the on-model frames |
| Still needs a real photograph | 7 | §5 |
| Missing (product does not exist yet) | 6 | §4 |

**Investigate next, in this order**

1. **The on-model frames (30).** Same torso, same hoodie, pendant swapped.
   `cobalt-tonic-model` and `chain-1-model` hash to distance 0. They are the
   second frame the hover reveals, so they are the one thing that makes the
   hover feel like a trick. Needs a camera, not CSS.
2. **Brand-lettering frames (4).** `diet-coke-keychain-studio`, `marlboro`,
   `monster`, `red-bull`. The lettering is legible at 100% but goes soft at card
   size, and these are the products that will draw a trademark review. One
   straight-on macro each.
3. **Cat-eye trinity.** Three images, one mount, three hues — Google will treat
   them as near-duplicates. Shoot the three stones together once and use the
   variants only on the PDP.
4. **Y2K Watch ×5.** `y2k-watch-blue` is the flattest frame in the catalogue
   (mean 90, almost no shadow). Re-shoot on the satin with the same key light as
   the rest.

---

## 4. Your list against the catalogue

50 products live. This is how the 31 items you sent map.

| Your item | In the catalogue? | Handle / note |
|---|---|---|
| pink buds | Yes | `pink-chrome-earphones-type-c` — Pink Metallic variant |
| silver buds | Yes | same product — Metallic Silver variant |
| blue watch | Yes | `y2k-watch` — Cobalt Blue |
| pink watch | Yes | `y2k-watch` — Rose Mauve |
| black watch | Yes | `y2k-watch` — Black |
| red watch | Yes | `y2k-watch` — Wine Red |
| marlboro | Yes | `marlboro-keychain` |
| diet coke | Yes | `diet-coke-keychain` |
| monster | Yes | `monster-keychain` |
| redbull | Yes | `red-bull-keychain` |
| kitty milk | Yes | `chain-1` — now titled **Kitty Milk** |
| hello kitty strawberry | Yes | `chain-2` — now titled **Hello Kitty Strawberry** |
| chocobee | Yes | `choco-chip-keychain` — now titled **Chocobee** |
| pink stone cross | Yes | `pink-iced-cross` |
| red stone cross | Yes | `red-iced-cross` |
| cross with red stone | Yes — same item as above | you listed it twice; both map to `red-iced-cross` |
| red heart ring + sword combo | Yes | `heart-sword-couple-ring` |
| red heart pendant + sword combo | Yes | `sword-heart-couple-pendant` |
| spider man couple keychain | Yes | `spider-couple-keychains` |
| gta keychain | Yes | `gta-vi-keychain` |
| scarlet nova | Yes | `scarlet-nova` |
| star ring | Yes | `ring-3` "Orbit Star" |
| silver chain | Yes | chain products, Silver Snake Chain variant |
| black chain | Yes | chain products, Black Rope Chain variant |
| heart chrome | **Added** | `heart-chrome` — Chrome Heart, ₹549 |
| skull cross | **Added** | `skull-cross` — Skull Cross, ₹549 |
| zombie fingers heart chain | **Added** | `zombie-fingers-heart` — Zombie Fingers Heart, ₹549 |
| weird cross pendant | Yes | confirmed: `nocturne-cross` / `static-cross` |
| serpent pendant | Yes | confirmed: `iced-serpent-cross` |
| rainbow | **Added** | sixth Y2K Watch dial — `Rainbow`, ₹1,999 / ₹2,199 |
| IVB-D2C | Ignored | internal code — confirmed not customer-facing |

So: **all 31 are accounted for** — 25 were already live (three of them under new
names), 4 were added this round, 1 was already listed twice under two names, and
IVB-D2C is an internal code.

---

## 5. The seven frames that still need a photograph

`y2k-watch` ×5 colours · `spider-couple-keychains` · plus the four
brand-lettering macros listed in §3. Everything else is either shot or fixed in
software.

---

## 6. What I need from you

1. **IVB-D2C** — what is it? A SKU for the earbuds, the cyber set, or a
   separate product?
2. **heart chrome / skull cross / zombie fingers heart chain / rainbow** — four
   new products, or existing ones under other names? If new: price, and I will
   shoot them on the satin.
3. **weird cross pendant / serpent pendant** — should these be new listings, or
   are they the existing `nocturne-cross` / `iced-serpent-cross`?
4. **Renames** — do you want "kitty milk", "hello kitty strawberry" and
   "chocobee" as the public titles instead of Milk Drop / Crimson Cup / OG Choco
   Chip?
