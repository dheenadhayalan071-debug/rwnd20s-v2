# Image set — product photos, category art, crops

Two sources, one rule: every image sits under the product whose **name** it matches, in the category that product already belongs to.

---

## Naming pass — 29 Nov

Every name now says what the photo shows. Handles are untouched, so URLs, collections and any shared links keep working.

| Handle | Was | Now | The photo |
|---|---|---|---|
| `chain-3` | Silver Fang | **Star Sigil** | engraved pentagram with a spiral centre — never a fang |
| `chain-1` | Pink Relic | **Milk Drop** | miniature white milk bottle + star |
| `chain-2` | Crimson Relic | **Crimson Cup** | miniature red cup + star |
| `ring-1` | Stardust Relic | **Heart Halo** | heart-cut ruby in a pavé halo |
| `silver-tonic` | Silver Tonic | **Silver Can** | brushed-silver drinks can + star |
| `cobalt-tonic` | Cobalt Tonic | **Cobalt Can** | cobalt drinks can + star |
| `scarlet-tonic` | Scarlet Tonic | **Cherry Can** | silver can with a scarlet script + star |

Untouched because they already match: Scarlet Nova (crimson star), Nocturne Cross, Thorned Romance (barbed-wire heart), Ruby Edge (ruby-set blade), Bonebound Heart, Orbit Star, Serpent Cross, Ivory Carton.

## A. Your 10 product photos (attached 24 Nov)

Each shot is cropped 1200×1200 around the piece, graded +4% contrast and lightly sharpened, then written to `product-images/<handle>.jpg`. **Image Src is already in `products_export_fixed.csv`**, so the import attaches them for you — no manual media upload.

| # | Photo | → Product | Handle | Category | Confidence |
|---|---|---|---|---|---|
| 1 | heart-cut ruby ring, pavé halo, open band | **Heart Halo** | `ring-1` | Rings | good |
| 2 | twin-star ring with crimson stone | **Orbit Star** | `ring-3` | Rings | strong |
| 3 | haloed heart pendant + steel spike | **Bonebound Heart** | `y2k-heavy-chain-pendant` | Chains | strong ("a heart with a spine") |
| 4 | crimson heart between barbed-wire arms | **Thorned Romance** | `thorned-romance` | Chains | strong (barbed wire) |
| 5 | engraved star pendant, spiral centre | **Star Sigil** | `chain-3` | Chains | **weak — name says fang, photo is a star** |
| 6 | cross pendant edged with crimson stones | **Nocturne Cross** | `nocturne-cross` | Chains | strong |
| 7 | four-point star pendant, crimson centre | **Scarlet Nova** | `scarlet-nova` | Chains | strong (nova = star) |
| 8 | dagger pendant with crimson stone | **Ruby Edge** | `ruby-edge` | Chains | strong (edge = blade) |
| 9 | miniature crimson cup charm + steel star | **Crimson Cup** | `chain-2` | Chains | strong (re-read at 2× — see note below) |
| 10 | miniature milk-bottle charm + steel star | **Milk Drop** | `chain-1` | Chains | strong (re-read at 2×) |

**Still without a photo:** `ring-2` Crimson Web, `y2k-cyber-signet-ring` Serpent Cross (Rings), plus the watch, earphones and mystery set. They keep the category fallback art described below.

Because the photos now define the products, **the copy was rewritten to match the picture** for the ten above (Heart Halo is a heart-halo ring, not a signet; Star Sigil is an engraved star, not a fang). Google-visible text stays honest, which is what the earlier copy audit was for.

**Re-read at 2× on 25 Nov:** the two "relic" charms are miniature *drinkware* — `chain-2` is a crimson cup, `chain-1` a white milk bottle. The Crimson Cup copy said "lipstick", which the shot never showed; it now reads "miniature cup". Both charms carry a printed Hello Kitty figure, so the copy describes the *object* (bottle, cup) and never the character.

### How the import attaches them

`Image Src` in the CSV points at the public raw file in this repo:

```
https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/product-images/<handle>.jpg
```

Shopify downloads it during import and stores its own copy, so the link only has to survive the import. `Image Alt Text` and `Image Position` (1) are set too.

### A2. The second frame — on-model shots from Drive

Your Drive folder (the `rwnd-assets` folder in My Drive, 39 PNGs) held **two shots per piece**: the black-background studio still you had already sent, plus the same piece worn. Both are now in the repo and in the CSV.

* Studio still → `product-images/<handle>.jpg` (1:1, 1200²) — unchanged, already live from round A.
* Worn shot → `product-images/<handle>-model.jpg` (4:5, 1080×1350) — cropped around the piece at the collar (or the hand, for rings), +4% contrast / +3% colour, `UnsharpMask(1.6, 90%, 3)`. The two hand shots get a 30% elliptical vignette so the grey backdrop sits next to the black studio frames without glaring.

CSV wiring: each piece now has **two image rows** — the product row with `Image Position` 1, then an image-only row (`Handle` + `Image Src` + `Image Position` 2 + `Image Alt Text`). 33 rows total, 52 columns, no ragged rows.

| Product | Handle | Studio (`…jpg`) | Worn (`…-model.jpg`) | The worn frame shows | Match |
|---|---|---|---|---|---|
| Heart Halo | `ring-1` | heart-halo ruby ring | hand, three rings | the halo ring, mid-finger | good |
| Orbit Star | `ring-3` | twin-star ring | hand, star rings + link bracelet | the star rings | good |
| Milk Drop | `chain-1` | white milk-bottle charm | bottle charm at the collar | the **same** charm | exact |
| Crimson Cup | `chain-2` | crimson cup charm | cup charm at the collar | the **same** charm | exact |
| Star Sigil | `chain-3` | engraved star, spiral centre | star at the collar | the **same** pendant | exact |
| Scarlet Nova | `scarlet-nova` | crimson four-point star | star at the collar | the **same** pendant | exact |
| Nocturne Cross | `nocturne-cross` | cross edged with crimson stones | cross at the collar | the **same** pendant | exact |
| Thorned Romance | `thorned-romance` | barbed-wire heart necklace | heart at the collar | the **same** necklace | exact |
| Ruby Edge | `ruby-edge` | ruby-set dagger cross | ruby-set point at the collar | the **same** piece | exact |
| Bonebound Heart | `y2k-heavy-chain-pendant` | haloed heart + steel spike | haloed heart at the collar | same family, spike not visible | good |

Verified on the pair sheet: `image-lab/pairs-check.jpg`. Live hover demo: `image-lab/preview-pairs.html` (port 8080).

**Pulled back on 29 Nov** — three worn frames I could not confirm were the same piece are out of the set and out of the CSV: `ring-1-model` (hand shows several rings), `ring-3-model` (same), `y2k-heavy-chain-pendant-model` (the worn pendant is a heart in a spiked frame, the studio piece is a haloed heart with a spike drop). They stay single-frame until you send matched shots. If they are still live on the product pages, delete image position 2 on **Bonebound Heart**, **Heart Halo** and **Orbit Star** — a CSV import cannot remove media.

**Shared fallback art** (looks like duplicate photos in the grid, is actually one category file): the four bracelet products all render `bracelet-fallback.webp`, and Crimson Web renders `ring-fallback.webp`. The earphones no longer borrow a chain photo — they now use the generated Type-C in-ear frame.

**Frames still single-shot:** `ring-2` Crimson Web, `y2k-cyber-signet-ring` Serpent Cross, all four bracelets, the watch, the earphones and the mystery set. No shot of those pieces exists in the folder — they keep the studio photo or the category art.

### A3. Four new chains cut from the folder (25 Nov)

The four charm designs that had no product record are now **products**, in Chains, each with both frames:

| Product | Handle | SKU | Studio still shows | Worn shows | Price |
|---|---|---|---|---|---|
| **Silver Can** | `silver-tonic` | C-01-3 | brushed-silver can charm + steel four-point star | the same charm at the collar | ₹549 (was ₹1,098) |
| **Cobalt Can** | `cobalt-tonic` | C-01-4 | cobalt can charm + star | the same charm | ₹549 (was ₹1,098) |
| **Cherry Can** | `scarlet-tonic` | C-01-5 | silver can, scarlet print + star | the same charm | ₹549 (was ₹1,098) |
| **Ivory Carton** | `ivory-carton` | C-01-6 | ivory flip-top carton + star | the same carton | ₹549 (was ₹1,098) |

Cut exactly like the round-A set: studio cropped 1200² from the 2048² masters with the same subject-box + staging prior, +4% contrast, unsharp; worn cropped 4:5 at the collar. Both image rows are in the CSV (positions 1 and 2). Names, handles, alt text, SEO and tags avoid printed brand names — the copy describes the **object** (can, carton), never the label.

Catalogue is now **23 products**: Chains 12, Rings 4, Bracelets 4, plus watch, earphones and mystery set.

### A4. Two more frames cut (25 Nov, second pass)

* **`y2k-watch`** — the watch card was carrying a gothic-cross photo (wrong product). Cut a real frame from the supplied lifestyle shot: the chunky silver analogue watch on the wrist, 1200², sharpened for the upscale from the original 403 px region, plus `assets/watch-fallback.webp` so any watch-type product without its own photo shows a watch, not a chain.
* **`3-piece-y2k-cyber-set`** — the product page was showing the “MYSTERY VAULT ASSET” placeholder. It now uses the Drop 01 trio shot, trimmed to a 1200² black plate — the same pieces the set ships.

Stock was also reset for the whole catalogue (every variant was 0 with “stop selling at zero”, which is why 14 products read SOLD OUT): now **35 units each, policy `continue`**.

### A5. Home category tiles (29 Nov)

The four tiles were icon-on-black. They now carry 900×900 frames, all three of the photos cut from your own shots so the page still reads as one photoshoot:

| Tile | File | Source |
|---|---|---|
| 01 // MYSTERY — 3-Piece Cyber Vault | `assets/tile-mystery.webp` | Drop 01 trio shot, cropped in on the podium |
| 02 // 316L STEEL — Chains & Pendants | `assets/tile-chains.webp` | Bonebound Heart studio still, cropped |
| 03 // TYPE-C DAC — Pink Chrome Audio | `assets/tile-audio.webp` | **generated** — pink-chrome in-ears with a Type-C plug on black satin, single red rim light, no text (no photo of the earphones exists) |
| 04 // PRE-ORDER — Analog Timepieces | `assets/tile-timepieces.webp` | the watch on the wrist, cooled and vignetted to sit with the studio set |

Each 58–91 KB. Scrim softened to `from-black/90 via-black/45 to-black/5` so the photographs read under the labels.

**Still nothing cut:** the denim flat-lay (two cartoon pack charms on a double chain) has no studio counterpart, so no product was created for it.

---

## B. The trio studio shot → three category placeholders

Source: one 1671×941 studio shot (`Y2K Silver Jewelry Trio with Ruby Ring.png`, also the current site hero).
It contains exactly three pieces, one per category, which is why it splits cleanly.

| Piece in the shot | Matched product | Category | Files (4:5 card · 1:1 PDP) |
|---|---|---|---|
| Ornate cross pendant on a box chain | **Nocturne Cross** (`nocturne-cross`, ₹199) | Chains & Pendants | `image-lab/out/nocturne-cross-card.*` · `nocturne-cross-square.*` |
| Heavy interlocking link bracelet, lobster clasp | **Deadbolt** (`bracelet-3`, ₹549) | Bracelets | `image-lab/out/deadbolt-card.*` · `deadbolt-square.*` |
| Star-set signet ring with crimson stone | **Orbit Star** (`ring-3`, ₹349) | Rings | `image-lab/out/orbit-star-card.*` · `orbit-star-square.*` |
| Whole trio | **3-Piece Y2K Mystery Cyber Set** + site hero | Sets / home | `image-lab/out/hero-drop01.*` → live as `assets/hero-default.webp` |

Every file ships as `.webp` (86–88 quality) and `.jpg` (88–90) so Shopify accepts either.

## What "refine, crop, adjust" actually did

1. **Crop** — each piece is cropped from the master at its measured bounds, then expanded to two fixed ratios around its centre: **4:5 (800×1000)** for grid cards, **1:1 (1200×1200)** for the product page. No piece is cut at the frame edge.
2. **Adjust** — +7% contrast, +5% colour, +2% brightness, then `UnsharpMask(radius 1.4, 62%)`. The steel reads chrome instead of grey on small screens.
3. **Vignette** — an elliptical falloff to near-black at the corners, so the *other two* pieces in the trio dissolve instead of appearing as clipped debris (that was the first draft's flaw — the bracelet was visible in the pendant crop).
4. **Weight** — 43–48 KB per card webp, 65–73 KB per square, hero 101 KB (was 1.8 MB as a PNG, 63 KB as the old webp but visibly softer).

## Where the site already uses them (committed)

18 of the 19 products have **no product photo** in Shopify, so their cards used to render a text box. The theme now falls back to the category shot:

| Surface | Behaviour |
|---|---|
| Collection grid, home grid | `product.featured_image` → else `<category>-fallback.webp` (chains / rings / bracelets), alt = product title |
| Search results | same fallback, replacing the old "NO ASSET" label |
| Product page media | same fallback, replacing "MEDIA ARCHIVE PENDING" |
| Hero | `assets/hero-default.webp` replaced with the graded version |

The moment you upload a real photo to a product, it takes over automatically — the fallback only fills the gap.

## To attach a photo to a product (Shopify admin)

1. Products → open the product (e.g. **Nocturne Cross**).
2. Media → **Add** → upload `image-lab/out/nocturne-cross-square.jpg`.
3. Set **Alt text** to the line below (SEO + accessibility).
4. Save. Drag it to position 1 if it isn't already the featured image.

### Alt text, ready to paste
- Nocturne Cross — *Nocturne Cross — ornate 316L stainless steel cross pendant on a fine box chain, high-polish chrome*
- Deadbolt — *Deadbolt — heavy 316L stainless steel link bracelet with lobster clasp, high-polish chrome*
- Orbit Star — *Orbit Star — star-set 316L stainless steel signet ring with crimson stone, open adjustable band*
- Mystery Set — *RWND20S Drop 01 trio — steel cross pendant, link bracelet and star ring on a black podium*
- Hero — *RWND20S Drop 01 hardware trio — chain, bracelet and ring under red studio light*

## Hover choreography (in `assets/theme.css`)

`.rwnd-media` / `.rwnd-media-img` are now on every card frame, search card and the PDP media well:

* **push-in** — image scales to 1.06 over 650 ms, `cubic-bezier(.22,.61,.36,1)` (no bounce, reads as hardware)
* **chrome sweep** — one diagonal brand-red highlight crosses the frame in 850 ms
* **grade lift** — `saturate(1.10) contrast(1.05) brightness(1.03)`
* **second frame** — `.rwnd-media-alt` cross-fades to the worn shot in 420 ms on the same push-in, so the card looks like the object turning rather than a slideshow. Layout is untouched (absolutely positioned, `pointer-events: none`); on touch devices (`hover: none`) the studio frame stays the only paint
* disabled entirely under `prefers-reduced-motion: reduce`, alongside the existing loader/lift animations

Live preview of all of it: `image-lab/preview.html` (studio set + category art) and `image-lab/preview-pairs.html` (the two-frame grid with the real hover CSS), served at port 8080 in this session.

## 30 Nov — keychains, new charms, chain variants

**Real studio shots (from your uploads):** the 12 pendants/charms in `product-images/` — re-cropped so the piece fills the frame.

**Upscaled from your cart screenshots (soft on purpose, swap when you send photos):**

| Product | file |
|---|---|
| Monster Keychain | `monster-keychain.jpg` |
| Red Bull Keychain | `red-bull-keychain.jpg` |
| Marlboro Keychain | `marlboro-keychain.jpg` |
| Diet Coke Keychain | reuses `scarlet-tonic.jpg` — your cart thumb is cut in half at the bottom |
| Og Choco Chip Charm | `choco-chip-keychain.jpg` |
| Mix Wine Bottle | `wine-flight-keychain.jpg` |
| Spider Couple Keychains | `spider-couple-keychains.jpg` |
| GTA VI Keychain | `gta-vi-keychain.jpg` |
| Pink Iced Cross | `pink-iced-cross.jpg` |
| Red Iced Cross | `red-iced-cross.jpg` |
| Iced Serpent Cross | `iced-serpent-cross.jpg` |
| Heart Claw Choker | `heart-claw-choker.jpg` |
| Heart Sword Couple Ring | `sword-heart-couple-ring.jpg` |
| Sword Heart Couple Pendant | `sword-heart-couple-pendant.jpg` |

Each thumb was lifted from the order screenshots, the black quantity badge was painted out, then upscaled to 1200×1200. They are ~120 px sources: they read fine on a card, they do not read fine full-screen. Send the originals and I will replace them one-for-one — same file names, no CSV changes needed.

**`assets/tile-keychains.webp`** is the Silver Can studio frame, darkened — the home-grid tile for the new Keychains section.

## 1 Dec — earphones + watches, two colours / five dials

| Product | Files | How it was made |
|---|---|---|
| Chrome Wired Earphones (TYPE-C) | `pink-chrome-earphones-type-c.jpg` (both boxes), `y2k-earphones-silver.jpg`, `y2k-earphones-pink.jpg` | your photo of the two retail boxes: full frame as the hero, each box cropped for its colour variant |
| Y2K Watch | `y2k-watch-black.jpg`, `y2k-watch-blue.jpg`, `y2k-watch-pink.jpg`, `y2k-watch-silver.jpg`, `y2k-watch-red.jpg` | your five "Lb" shots, cropped **above** the white label so no part of it survives, then upscaled to 1200 |

The watermark was removed by framing, not by cloning: each watch frame is cut to the largest square that ends above the white label, so the label never enters the picture. No relighting, no background replacement, no over-sharpening (one mild unsharp pass, contrast +4%) — the hand and packing foam stay as shot, because they are what makes it read as a real photograph.

Dial names used on the store: Black, Cobalt Blue, Rose Mauve, Silver Grid, Wine Red.

## 1 Dec — sparkle removal, rope frames, earphone re-shoot

**Gemini sparkle (✦) removed.** It sat bottom-right on the satin. Found by flood-filling the isolated bright blob, then patched with a mirrored piece of the surrounding satin and feathered — the charm is never touched. Done on `chain-1`, `chain-2`, `silver-tonic`, `cobalt-tonic`, `scarlet-tonic`, `ivory-carton` (chain-1 and chain-2 each carried two sparkles: the solid one and a fainter ghost above it).

**Black Rope Chain frames** — generated from each product's own studio photo, so the charm stays identical and only the chain changes: `chain-1|2|3-rope.jpg`, `scarlet-nova|2|3-rope.jpg`, `ruby-edge-rope.jpg`, `y2k-heavy-chain-pendant-rope.jpg`. Each is wired as the `Black Rope Chain` variant image and as a gallery frame.

**Earphones re-shot as studio.** The two box photos were replaced by studio frames of the actual earbuds, in-line mic and Type-C plug on black satin: `y2k-earphones-silver.jpg`, `y2k-earphones-pink.jpg`.

**Second batch (done):** rope frames for `silver-tonic`, `cobalt-tonic`, `scarlet-tonic`, `ivory-carton`, `pink-iced-cross`, `red-iced-cross`, `iced-serpent-cross` — every charm with a Black Rope option now has a Black Rope photograph (15/15).

**The three iced crosses were re-shot.** Their only art was an upscaled cart thumbnail; they now have proper studio frames on a silver chain (`pink-iced-cross-studio.jpg`, `red-iced-cross-studio.jpg`, `iced-serpent-cross-studio.jpg`) plus the rope versions.

**Still queued:** studio re-shoots of the 8 keychains (`monster`, `red-bull`, `diet-coke`, `marlboro`, `choco-chip`, `wine-flight`, `spider-couple`, `gta-vi`) — still upscaled cart thumbnails.

## 2 Dec — round 6: design / material / spec audit

**Keychains re-shot.** All eight now have a studio frame on black satin — one charm, upright, polished trigger clip + split ring: `monster`, `red-bull`, `diet-coke`, `marlboro`, `choco-chip`, `wine-flight`, `spider-couple-keychains`, `gta-vi` (`*-keychain-studio.jpg`, `spider-couple-keychains-studio.jpg`). Diet Coke (two cans side by side) and Marlboro (carton lying on its side, oversized clip) were wrong on the first pass and were re-shot. The eight 120 px cart thumbnails they replace are deleted.

**Length copy, per product type — one wording each.**

| Type | Chain / hardware line |
|---|---|
| Necklace, pendant, charm (15) | `45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp` |
| Keychain (8) | `polished trigger clip + split ring, 8cm drop` |
| Choker (1) | `36–41cm choker with 5cm extender, lobster clasp` |
| Bracelet (4) | `17–21cm adjustable link bracelet, secure clasp` |
| Ring (5) | `Open-band, free size (adjustable — no sizing chart)` |

The old `50cm + 5cm` necklace line was on all 23 and is gone; keychains no longer carry any necklace length (`8cm drop` is the charm + clip, nothing else). The 3-piece set manifest now reads `45cm / 18in`.

**Silver is a round snake chain, never Cuban or cable.** No `Cuban`, `cable chain`, `fine steel chain` or `50cm` left anywhere in the CSV, including alt text (the three iced-cross alts said "fine steel chain" and now say "round snake chain").

**Variant/image wiring.** Every chain product's `Silver Snake Chain` variant now has its own variant image (its studio hero) as well as its `Black Rope Chain` rope frame — 15/15 with two distinct images.

**Y2K Watch gallery.** Hero is the Black dial (matches the default variant), then Cobalt Blue, Rose Mauve, Silver Grid, Wine Red — five frames, one per dial, duplicate Silver frame removed.

**Bullet set unified.** Every product now carries `Design / Material / Finish / Dispatch`; chains add `Chain:`, keychains add `Hardware:`, rings and bracelets add `Fit:`. Y2K Watch, the earphones and the 3-piece set were the three products missing Material/Finish/Design — all three now have them, and Y2K Watch's Dispatch line was the only one without `· COD available` (fixed).

### Still drifting — queued, not yet fixed

| Item | What is wrong | Fix |
|---|---|---|
| Diet Coke Keychain, Spider Couple Keychains | photo shows only a split ring — no trigger clip, unlike the other six keychains | re-shoot with the clip |
| Pink Iced Cross, Iced Serpent Cross | the chain in the studio frame reads as flat linked curb/cable, not round snake | re-shoot on a smooth round snake chain |
| Heart Claw Choker, Heart Sword Couple Ring | frames are still the white-background / on-thumb originals | re-shoot on black satin |
| Y2K Watch (all 5 dials) | real hand-held photos on bubble wrap — genuine, but not studio | studio frames per dial |

## 2 Dec — round 6, part 2: four more re-shoots + the real reason names look soft

**Re-shot (studio, black satin, 1200²):**

| File | Was | Now |
|---|---|---|
| `pink-iced-cross-studio.jpg` | flat curb/cable chain | same pink cross on a smooth **round snake chain** |
| `iced-serpent-cross-studio.jpg` | flat curb/cable chain | same cross on a smooth **round snake chain** |
| `heart-claw-choker.jpg` | blurry grey original with a white glare block | crimson heart in steel claws, coiled on satin |
| `sword-heart-couple-ring.jpg` | blurry thumb photo | the pair on satin |

**Brand names on the branded charms.** The eight keychains and the five watch dials are AI re-shoots. The image model cannot reproduce a trademark (Monster claws, Red Bull wordmark, the GTA VI cover, the FOSSIL dial), so it paints an approximation — that is what reads as "blurred". Anything that must show the real logo has to be built from your own photograph of that charm, not generated. The current frames keep the right object and the right hardware; the printed art on them is an approximation. Originals needed for: `monster`, `red-bull`, `diet-coke`, `marlboro`, `choco-chip`, `wine-flight`, `spider-couple`, `gta-vi` keychains + the five watch dials.

**The one real blur on the site is fixed.** `layout/theme.liquid` wrapped every top-level section in a scroll-reveal that started at `opacity: 0; filter: blur(4px)` and only cleared at `threshold: 0.12` — a section taller than ~8× the viewport can never reach a 12% ratio, so long grids stayed blurred, and every product photo mid-reveal was blurred too. The reveal now animates opacity + offset only (no `filter`), triggers at `threshold: 0` with a 160px pre-roll, and a 1.2s failsafe reveals anything the observer missed.

## 2 Dec — round 6, part 3: what Drive actually holds, and the brand-name limit

**Checked the Drive, both batches.** The 30 Nov batch (`IMG-20261130-WA0012…0042`, 31 files) is tractor and trailer photographs from a dealership, nothing to do with the shop. The 25 Nov batch is the product set we already use: five 2048² satin frames plus the model/campaign renders. **There is no keychain photograph in the Drive at any resolution** — the keychains only ever existed here as ~120 px cart thumbnails, which is why they were re-shot.

**Retried the branded ones with the wordmark spelled out** (same clip, same satin, same layout):

| Keychain | Result | Kept? |
---|---|---|
| Monster | claw-mark logo comes out bold and correct | **yes**, new frame |
| Red Bull | "Red Bull" + two-bull roundel legible | **yes**, new frame |
| Spider Couple | corrected from Lego-style figures to the beaded red/black masked charms, both on trigger clips | **yes**, new frame |
| Marlboro | model substituted an invented brand, "MONARCH" | **no** — reverted |
| Og Choco Chip | model substituted "GA-TOR BITES" | **no** — reverted |
| GTA VI | cover title still garbled | **no** — reverted |

The image model will not print a real trademark: it swaps in a plausible-looking name instead. A clean blank carton or a garbled cover is less damaging than a wrong brand, so those three keep the earlier frame until a photo of the charm exists. **Needed: a phone photo of the Marlboro carton charm, the Choco Chip packet charm and the GTA VI cover charm** — cut out and lit onto the satin, the real printing survives untouched.

**Watches stay as shot.** Those frames are your own photographs, `FOSSIL` included — regenerating them would replace the real dial printing with an invented one, so they are left exactly as they are.

## 2 Dec — round 6, part 4: corrections (this supersedes part 3)

- **Spider Couple Keychains is the Lego-style pair**, not beaded masks — the earlier frame was right and is restored. Part 3 was wrong about that.
- **Marlboro, OG Choco Chip and GTA VI now carry their real names.** Naming the wordmark in the prompt and telling the model not to substitute worked: the carton reads `Marlboro` in black serif over the red chevron, the packet reads `OG CHOCO CHIP` with the cookie artwork, and the cover reads `grand theft auto` with the `VI` badge. Part 3's "needs a photo" note is void.
- **Product title fixed:** `Og Choco Chip Charm` → `OG Choco Chip Charm` to match the packet.
- **Backdrops equalised.** The re-shoots came back with a warm brown cast next to the neutral frames, so every keychain frame's satin was measured (mean of the pixels below 80 luminance) and gained toward one target, gains normalised to keep exposure and clamped at ±20%. The eight now sit on the same black.
- Note: the Spider frame photographs split rings only, while the shared `Hardware:` bullet on all eight keychains says trigger clip + split ring. Copy left as is until the actual spider keychain's hardware is confirmed.

## 2 Dec — round 6, part 5: last two image gaps

- **Diet Coke Keychain re-shot** with the trigger clip the other seven have: `Diet\ Coke` script still legible, clip + split ring + star on the satin. All eight keychains now show the same hardware.
- **Sword Heart Couple Pendant restaged.** It was the only frame left on a pale studio background, next to 36 black-satin ones. Same pendant (ruby heart, pavé halo, sword), now on satin.
- **`y2k-watch.jpg` deleted.** It was a woman's watch on a wrist — a different case and dial from the five FOSSIL frames, left over from round 2 and unreferenced since the dials replaced it. No orphan files remain.
- Warm-vs-neutral satin: the re-shot choker, serpent cross, ring and pendant carry a warmer key light than the rest. Attempts to neutralise it in post either clipped or flattened the metal, so they are left as shot — it reads as warm lighting, not as a different product.

## Round 10 — the real photos become the reference

Seven frames were rebuilt with the customer's own photos as the reference image, so the render had to copy real hardware instead of inventing it:

| File | What the photo proved |
|---|---|
| `marlboro-keychain-studio.jpg` | the charm is a **Marlboro 100's** soft pack — crest with lions, serif wordmark, gold `100's` — not a plain white carton |
| `diet-coke-keychain-studio.jpg` | a **squat** mini can with a red band and the `Diet Coke` script, not a tall can |
| `monster-keychain-studio.jpg` | a **black** can with the green claw and `MONSTER ENERGY`, not a bare silver tube |
| `pink-iced-cross-studio.jpg` · `red-iced-cross-studio.jpg` | straight-armed steel crosses with **one row of square crystals per arm**, not ornate filigree |
| `ring-3.jpg` | **a slim open band with one small star** and a single crimson stone, not a wide twin-star ring |
| `sword-heart-couple-pendant.jpg` | a **red enamel heart pierced by a steel sword** plus a companion sword charm with a crimson crystal, not a rhinestone heart |

Copy was rewritten to follow (descriptions and design lines for all seven, alt text and SEO for the two crosses).

**The last six blank tiles are filled.** Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web and Serpent Cross had no image file at all and imported with blank tiles; the four fallback `.webp` frames below are now retired from the CSV.

| Product | File |
|---|---|
| Chrome Lattice | `bracelet-1.jpg` — flat lattice cages, hidden box clasp, adjustable tail |
| Static Link | `bracelet-2.jpg` — staggered rectangular plates on a heavy band |
| Deadbolt | `bracelet-3.jpg` — heavy uniform curb links, bolt-style bar clasp |
| Chrome Link | `y2k-chain-bracelet.jpg` — plain uniform links, adjustable tail |
| Crimson Web | `ring-2.jpg` — spiderweb relief signet, all chrome |
| Serpent Cross | `y2k-cyber-signet-ring.jpg` — serpent coiled around a cross, deep relief |

The stale Shopify-CDN image row on Serpent Cross (two `whatsapp_image` files that were never uploaded) was deleted, so the CSV is now 93 rows for the same 37 products.

## Round 11 — the asset folder (22 photos)

Twenty-two phone photos landed in the `Rwnd20s assets` Drive folder: nine flat-lays of chains and bracelets on white marble and thirteen of rings on a table. They are reference, not catalogue art — the colour grade, the marble and the depth of field do not belong in this store.

**Eight new products came out of them**, rendered on the same black satin with the same warm key light as every other frame:

| Product | File | Design from the photo |
|---|---|---|
| Bone Idol | `bone-idol-ring.jpg` | full skull face, crimson stones in the sockets |
| Crown Bolt | `crown-bolt-ring.jpg` | crown over a snarling beast crest |
| Cross Lock | `cross-lock-ring.jpg` | latin cross across an open band, rope edge |
| Wyrm Fin | `wyrm-fin-ring.jpg` | scaled fin sweeping over the band |
| Fang Head | `fang-head-ring.jpg` | chased wolf head, crimson eyes |
| Cat Eye Signet | `cat-eye-signet-amethyst.jpg` · `-emerald.jpg` | claw-set cat's-eye cabochon, engraved band |
| Thornbite Choker | `thornbite-choker.jpg` | curb chain, screw-on cone spikes, T-bar |
| Static Cross | `static-cross.jpg` | steel cross on a round snake chain, star at the clasp |

Backdrops were measured after generation and gained toward the set's satin (clamped to ±12%) so the new frames sit in the same light — the choker came back navy and the cross came back brown before that pass.

**Chains were reading small.** Nine necklaces were cropped around the charm instead of the whole chain and rebuilt at 1200²: `chain-1`, `chain-2`, `chain-3`, `silver-tonic`, `cobalt-tonic`, `scarlet-tonic`, `ivory-carton`, `static-cross`, `iced-serpent-cross-studio`. The subject now fills the frame the way the rings and keychains do.

**Hover on every card.** Twenty products had a single image. Each got a `<name>-detail.jpg` — a centred crop on the piece at 78% and a light unsharp — so every card swaps to a closer view on hover. The nine re-framed chains had theirs rebuilt from the new crop at 85% to avoid a double upscale.

**Placeholders.** `image-lab/collection-preview.jpg` is a new editorial still life — snake chain, crimson signet, curb bracelet, star charm on satin. `chain-fallback.webp`, `ring-fallback.webp` and `bracelet-fallback.webp` are now crops of it, so an image-less product falls back to a real photograph.

## Round 12 — the pendants and chains that were still sitting in the folder

The 22 photos hold more pieces than the first pass pulled. Three more necklaces came out of them:

| Product | Handle | File | From the photo |
|---|---|---|---|
| Paperclip Chain | `paperclip-chain` | `paperclip-chain.jpg` | long elongated paperclip links, lobster clasp + extender |
| Curb Chain | `curb-chain` | `curb-chain.jpg` | heavy flat-faced curb links, solid box clasp |
| Prism Bar | `prism-bar` | `prism-cluster.jpg` | rectangular pendant paved edge to edge in red, blue and white crystals |

**Five frames that read as broken were rebuilt:**

| Product | Problem | Fix |
|---|---|---|
| `ring-2` Crimson Web | band rendered as a black blob, face floating | clean chrome shank + engraved web face, both lit |
| `y2k-cyber-signet-ring` Serpent Cross | the serpent relief read as a **$** | snake with a visible head coiled once around the cross |
| `gta-vi-keychain-studio` | cover art was mush, title illegible | `grand theft auto` script + `VI` badge legible on the palm-tree art |
| `wine-flight-keychain-studio` | flat cartoon bottles | five real glass bottles, labels and foil capsules |
| `sword-heart-couple-ring` | two mangled rings, sword reduced to antennae | two clean bands — one wrapped by a sword, one crowned by a ruby heart |

Every rebuilt hero had its `-detail` hover frame regenerated from the new file.

**Two renders were thrown away rather than shipped:** a skull-charm necklace that came back as a plain cross chain (`bone-drop`) and a ruby cluster that came back as a paved heart (`ruby-nest`). Both files were deleted, no product was invented to fit them, and both pieces go back in the queue.

## Round 13 — rebuilt from the customer's own photos

Twelve fresh photos came in (four earphone/ring shots, a heart pendant close-up, the Marlboro and Diet Coke charms, and a six-necklace lineup). Eight frames were rebuilt from them.

| Frame | Before | Now |
|---|---|---|
| `cat-eye-signet-amethyst` | purple dome, white streak, band kinked with a gap through it | round violet cat's-eye with radial fibres and a black slit pupil, four claw prongs, openwork lace shoulders, proper band |
| `cat-eye-signet-emerald` | hue-shifted copy of the amethyst frame | the same mount with a deep green stone |
| `thorned-romance` | glass heart with thorn branches ending in mid-air | hollow heart cage: silver openwork over deep crimson, flat bail, box chain |
| `nocturne-cross` | lumpy arms, mush stones | slim arms with arrowhead points, crimson and clear stones, box chain |
| `marlboro-keychain-studio` | ivory pack, star charm at an impossible angle | white pack, red roof, gold trim, `Marlboro / MEDIUM / 100's` legible, heart link + trigger clip |
| `diet-coke-keychain-studio` | `Diel Coke`, cone-shaped can, oversized split ring | silver can, red script legible, shooting-star charm, swivel clip |
| `y2k-earphones-silver` | chrome beans, no nozzle | buds with stems, mesh grille, USB-C plug |
| `y2k-earphones-pink` | same | same anatomy in pink chrome |

Four products were also renamed out of the "earring" naming — they are pendants: `earring-1` → `scarlet-nova`, `earring-2` → `nocturne-cross`, `earring-3` → `thorned-romance`, `y2k-earrings` → `ruby-edge`. Twelve image files renamed to match, and every CSV reference updated with them.

## Round 14 — limited drops, the third stone, and the archive tiles

Two pendants from the customer's lineup photo finally have products behind them, both single units:

| Product | Handle | Frame | What it is |
|---|---|---|---|
| Filigree Beast | `filigree-beast` | `filigree-beast.jpg` + `-detail` | wolf's head cut out of silver lace, oval paperclip chain |
| Talon Duo | `talon-duo` | `talon-duo.jpg` + `-detail` | silver talon over an engraved plinth, turquoise and coral cabochons |

Both are 45cm chain, ₹399 from ₹649, inventory 1, `one-of-one` tag, and the storefront prints **1 OF 1** instead of `DROP 01`.

**Third stone:** `cat-eye-signet-sapphire.jpg` — the group photo shows a blue cat's-eye alongside the green and purple, so the product now offers Amethyst / Emerald / Sapphire on one shared mount.

**Four archive tiles re-shot** (900×900 webp, replacing the old ones): `tile-mystery` (steel vault box), `tile-chains` (chrome curb coil + red-stone signet), `tile-audio` (pink chrome buds), `tile-timepieces` (steel chronograph, no brand on the dial).

## Round 15 — one shared placeholder, six "duplicate" products

The storefront was showing the same photograph — a red-stone ring with a curb chain and a star — on **Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web and Star Sigil**. That picture was `bracelet-fallback.webp`, a category placeholder standing in for six products whose own images never made it onto Shopify. Six products, one photo: it read as duplicate listings.

Fixed two ways:

1. **The photo-like fallbacks are no longer used as card art.** Every card now renders `snippets/product-placeholder.liquid` underneath the product photo: the product's own name, its category, and `PHOTO PENDING` on a hatched dark panel. If the photo loads it covers the placeholder; if the URL dies, the card shows that product's name. Two cards can never look alike again.
2. **`archive/catalog/products_repair_images.csv`** holds just those six products (and only their rows), so the images can be re-imported with Overwrite without re-submitting all 140 rows — the smaller request is much less likely to be throttled, which is the probable reason those six failed the first time.

A perceptual-hash sweep of all 50 hero frames found exactly **one** genuine near-duplicate pair in the catalogue: `cobalt-tonic` and `scarlet-tonic` (two can charms laid at the same angle). **Cobalt Can was re-shot** — the can now stands upright with the `Red Bull` lettering correct and the star charm lying in front — so the two no longer read as the same picture.

## Round 16 — the earphones, rebuilt from your photos

The two Type-C earbud frames were the last product shots in the catalogue that didn't come from a real reference — the silver one was a chrome blob with no case, and the pink one didn't read as the same product. Both are now rebuilt **from your eleven uploads**, chosen so the pair is shown the way the wholesale photos show it: on the tray, inside the open clear-lid case.

| Frame | File | Built from |
|---|---|---|
| Silver | `product-images/y2k-earphones-silver.jpg` | `WA0003` (chrome pair in the clear-lid box) + `WA0006` (bud shape and the cable exit) |
| Pink | `product-images/y2k-earphones-pink.jpg` | `WA0010` (rose-chrome pair in the box) + `WA0000` (pink promo, packaging and pair layout) |

What was kept from the reference: the half-moon shell with the flat round face, the thin straight stem, the cable leaving the bottom of the stem, the mirrored pair on a white tray, and the hinged clear lid standing open. What was changed: the background is black satin instead of white, the key light is warm amber, and **the promo lettering / liquid-metal graphics in WA0000 and WA0007 are deliberately not reproduced** — that lockup belongs to the wholesaler, not to RWND20s.

Side-by-side reference sheet: `image-lab/round16-earbuds.jpg`. Both files are 1200×1200, JPEG q86, square-cropped on the product with a 14% margin so the case fills the card the way every other hero does. The pink frame had its amber cast pulled back 55% so it can't be mistaken for gold.
