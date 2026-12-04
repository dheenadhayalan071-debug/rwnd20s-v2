# RWND20s — product list and launch report

**Snapshot:** 22 November 2026 · branch `arena/20b2e6b3-rwnd20s-v2` (contains everything on `main`)  
**Source of truth:** `products_export_fixed.csv` — 93 rows / 37 products, 52 columns, Shopify product-import format  
**Images:** `product-images/` — 68 files on disk, all 1200×1200 q85 progressive; 68 distinct images referenced by the CSV. Every product has an image and every referenced file exists.

## 1. Everything at a glance

| # | Product | Category | Price | Was | Off | Variants | Images | Live in store |
|---|---------|----------|-------|-----|-----|----------|--------|---------------|
| 1 | Monster Keychain | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 2 | Red Bull Keychain | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 3 | Diet Coke Keychain | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 4 | Marlboro Keychain | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 5 | OG Choco Chip Charm | Keychains | ₹249 | ₹499 | −50% | single | 1 | not yet |
| 6 | Mix Wine Bottle | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 7 | Spider Couple Keychains | Keychains | ₹399 | ₹799 | −50% | single | 1 | not yet |
| 8 | GTA VI Keychain | Keychains | ₹299 | ₹599 | −50% | single | 1 | not yet |
| 9 | Thorned Romance | Necklaces | ₹399 | ₹649 | −39% | 2 | 3 | not yet |
| 10 | Nocturne Cross | Necklaces | ₹199 | ₹398 | −50% | 2 | 3 | not yet |
| 11 | Scarlet Nova | Necklaces | ₹299 | ₹598 | −50% | 2 | 3 | not yet |
| 12 | Star Sigil | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 13 | Crimson Cup | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 14 | Milk Drop | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 15 | Ruby Edge | Necklaces | ₹299 | ₹898 | −67% | 2 | 3 | not yet |
| 16 | Bonebound Heart | Necklaces | ₹549 | ₹1,598 | −66% | 2 | 2 | not yet |
| 17 | Silver Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 18 | Cobalt Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 19 | Cherry Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 20 | Ivory Carton | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 21 | Pink Iced Cross | Necklaces | ₹299 | ₹598 | −50% | 2 | 2 | not yet |
| 22 | Red Iced Cross | Necklaces | ₹299 | ₹598 | −50% | 2 | 2 | not yet |
| 23 | Iced Serpent Cross | Necklaces | ₹349 | ₹699 | −50% | 2 | 2 | not yet |
| 24 | Heart Claw Choker | Necklaces | ₹449 | ₹899 | −50% | single | 1 | not yet |
| 25 | Sword Heart Couple Pendant | Necklaces | ₹499 | ₹999 | −50% | single | 1 | not yet |
| 26 | Deadbolt | Bracelets | ₹549 | ₹1,098 | −50% | single | 1 | not yet |
| 27 | Static Link | Bracelets | ₹549 | ₹1,098 | −50% | single | 1 | not yet |
| 28 | Chrome Lattice | Bracelets | ₹549 | ₹1,098 | −50% | single | 1 | not yet |
| 29 | Chrome Link | Bracelets | ₹549 | ₹1,598 | −66% | 1 | 1 | not yet |
| 30 | Orbit Star | Rings | ₹349 | ₹698 | −50% | single | 1 | not yet |
| 31 | Crimson Web | Rings | ₹349 | ₹698 | −50% | single | 1 | not yet |
| 32 | Heart Halo | Rings | ₹349 | ₹698 | −50% | single | 1 | yes |
| 33 | Serpent Cross | Rings | ₹349 | ₹998 | −65% | single | 1 | not yet |
| 34 | Heart Sword Couple Ring | Rings | ₹399 | ₹799 | −50% | single | 1 | not yet |
| 35 | Y2K Watch | Watches | ₹1,999 | ₹4,998 | −60% | 10 | 5 | not yet |
| 36 | Chrome Wired Earphones (TYPE-C) | Audio | ₹999 | ₹2,998 | −67% | 2 | 2 | not yet |
| 37 | 3-Piece Y2K Mystery Cyber Set | Sets | ₹1,199 | ₹2,894 | −59% | 1 | 1 | not yet |

## 2. Every product in detail

Prices in INR. “Was” is the compare-at price that prints the SAVE badge; the badge shows the deeper of the two amounts on a variant pair.

### Keychains (8)

#### Monster Keychain  
`monster-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> A drinks can the size of a fingertip, on a clip instead of a chain. Monster Keychain hangs a matte-black can with green claw print beside a steel four-point star — the same charm as the necklace, built to ride your keys.

| Spec | Value |
|------|-------|
| Design | Miniature matte-black energy-can charm with green claw print, steel star and trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `monster-keychain-studio.jpg`

#### Red Bull Keychain  
`red-bull-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> Cold cobalt on a clip. Red Bull Keychain pairs a blue-and-red can with a steel four-point star and a trigger clip — pocket hardware, not a pocket charm.

| Spec | Value |
|------|-------|
| Design | Miniature cobalt drinks-can charm with a steel star and trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `red-bull-keychain-studio.jpg`

#### Diet Coke Keychain  
`diet-coke-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> A short silver can with a red script band, on a clip. Diet Coke Keychain is the squat Diet Coke mini can — red band, white script — hung from a trigger clip instead of a chain.

| Spec | Value |
|------|-------|
| Design | Miniature squat Diet Coke can charm, red band and white script, with trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `diet-coke-keychain-studio.jpg`

#### Marlboro Keychain  
`marlboro-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> A Marlboro 100's soft pack the size of a thumbnail — white pack, red chevron, gold 100's. Marlboro Keychain hangs it next to a steel four-point star on a trigger clip: the loudest little object on a keyring.

| Spec | Value |
|------|-------|
| Design | Miniature Marlboro 100's soft-pack charm with a steel star and trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `marlboro-keychain-studio.jpg`

#### OG Choco Chip Charm  
`choco-chip-keychain` · ₹249 on sale from ₹499 (−50%) · tags: `keychains, charms, under-300`

> A snack pack, shrunk. OG Choco Chip Charm is a sealed packet cast small and hung from a trigger clip — pure Y2K convenience-store nostalgia.

| Spec | Value |
|------|-------|
| Design | Miniature choco-chip snack packet charm with trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `choco-chip-keychain-studio.jpg`

#### Mix Wine Bottle  
`wine-flight-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> Ten bottles on one ring. Mix Wine Bottle is a flight of miniature wine bottles hung together from a trigger clip — bar-cart energy for your keys.

| Spec | Value |
|------|-------|
| Design | Mixed miniature wine-bottle charms on a trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `wine-flight-keychain-studio.jpg`

#### Spider Couple Keychains  
`spider-couple-keychains` · ₹399 on sale from ₹799 (−50%) · tags: `keychains, couple, under-500`

> A matched pair. Spider Couple Keychains is two hero charms — one red, one black — on separate split rings, built to be split between two people.

| Spec | Value |
|------|-------|
| Design | Matched red-and-black hero charm pair on a trigger clip and split ring |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `spider-couple-keychains-studio.jpg`

#### GTA VI Keychain  
`gta-vi-keychain` · ₹299 on sale from ₹599 (−50%) · tags: `keychains, charms, under-400`

> A game case, shrunk to keyring scale. GTA VI Keychain hangs a printed cover from a trigger clip — the piece that starts conversations at the counter.

| Spec | Value |
|------|-------|
| Design | Miniature game-cover charm with trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `gta-vi-keychain-studio.jpg`

### Necklaces (17)

#### Thorned Romance  
`earring-3` · ₹399 on sale from ₹649 (−39%) · tags: `chains, y2k-chains, under-500`

> Barbed wire, softened just enough. Thorned Romance strings a crimson heart between two lengths of steel barb — thorns outward, polish inward. It looks like it was pulled off a fence and cleaned up, which is the point.

| Spec | Value |
|------|-------|
| Design | Crimson heart flanked by steel barbed-wire arms |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹399 | `earring-3.jpg` |
| Black Rope Chain | ₹399 | `earring-3-rope.jpg` |

Images: `earring-3.jpg`, `earring-3-model.jpg`, `earring-3-rope.jpg`

#### Nocturne Cross  
`earring-2` · ₹199 on sale from ₹398 (−50%) · tags: `chains, y2k-chains, under-300`

> A cross for the hours nobody photographs. Nocturne Cross is a slim steel cross edged with crimson stones, hung from a fine chain — it catches streetlight instead of daylight and reads expensive from across a room.

| Spec | Value |
|------|-------|
| Design | Slim cross pendant edged with crimson stones |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹199 | `earring-2.jpg` |
| Black Rope Chain | ₹199 | `earring-2-rope.jpg` |

Images: `earring-2.jpg`, `earring-2-model.jpg`, `earring-2-rope.jpg`

#### Scarlet Nova  
`earring-1` · ₹299 on sale from ₹598 (−50%) · tags: `chains, y2k-chains, under-300`

> A star caught mid-collapse. Scarlet Nova is a four-point star with a crimson centre on a fine chain — sharp geometry, mirror-polished points, small enough to layer and heavy enough to read as hardware.

| Spec | Value |
|------|-------|
| Design | Four-point star pendant with a crimson centre |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `earring-1.jpg` |
| Black Rope Chain | ₹299 | `earring-1-rope.jpg` |

Images: `earring-1.jpg`, `earring-1-model.jpg`, `earring-1-rope.jpg`

#### Star Sigil  
`chain-3` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A five-point star cut into a circle. Star Sigil is an engraved pentagram with a spiral at its centre, hung on a fine box chain — folk-talisman energy, mirror-polished, small enough to layer under everything else.

| Spec | Value |
|------|-------|
| Design | Engraved pentagram pendant with a spiral centre |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `chain-3.jpg` |
| Black Rope Chain | ₹549 | `chain-3-rope.jpg` |

Images: `chain-3.jpg`, `chain-3-model.jpg`, `chain-3-rope.jpg`

#### Crimson Cup  
`chain-2` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A cup, cast small and painted red. Crimson Cup hangs a miniature tumbler beside a steel four-point star on a fine chain — the loudest little object in the drop.

| Spec | Value |
|------|-------|
| Design | Miniature crimson cup charm with a steel four-point star |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `chain-2.jpg` |
| Black Rope Chain | ₹549 | `chain-2-rope.jpg` |

Images: `chain-2.jpg`, `chain-2-model.jpg`, `chain-2-rope.jpg`

#### Milk Drop  
`chain-1` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A bottle the size of a thumbnail. Milk Drop hangs a white milk-bottle charm beside a steel four-point star on a fine chain — the softest object in the drop rendered in the hardest material.

| Spec | Value |
|------|-------|
| Design | Miniature milk-bottle charm with a steel four-point star |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `chain-1.jpg` |
| Black Rope Chain | ₹549 | `chain-1-rope.jpg` |

Images: `chain-1.jpg`, `chain-1-model.jpg`, `chain-1-rope.jpg`

#### Ruby Edge  
`y2k-earrings` · ₹299 on sale from ₹898 (−67%) · tags: `chains, y2k-chains, accessories, cod-available, everyday-drop, phase-1, y2k, under-300`

> A blade, worn backwards. Ruby Edge is a dagger silhouette with a crimson stone set at the guard — one hard edge, mirror-polished, hung on a fine chain. The least decorative piece in the drop and the one that gets the most comments.

| Spec | Value |
|------|-------|
| Design | Dagger pendant with a crimson stone at the guard |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `y2k-earrings.jpg` |
| Black Rope Chain | ₹299 | `y2k-earrings-rope.jpg` |

Images: `y2k-earrings.jpg`, `y2k-earrings-model.jpg`, `y2k-earrings-rope.jpg`

#### Bonebound Heart  
`y2k-heavy-chain-pendant` · ₹549 on sale from ₹1,598 (−66%) · tags: `chains, y2k-chains, accessories, cod-available, everyday-drop, phase-1, y2k, under-600`

> A heart with a spine. Bonebound Heart sets a heart-shaped crimson stone inside a halo of white stones, then finishes the bail with a steel spike — romantic from one angle, weaponised from the other. Double curb chain, lobster clasp.

| Spec | Value |
|------|-------|
| Design | Haloed heart pendant with a steel spike drop |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Packaging | Ships in the custom zip pouch with care card |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `y2k-heavy-chain-pendant.jpg` |
| Black Rope Chain | ₹549 | `y2k-heavy-chain-pendant-rope.jpg` |

Images: `y2k-heavy-chain-pendant.jpg`, `y2k-heavy-chain-pendant-rope.jpg`

#### Silver Can  
`silver-tonic` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A can the size of a fingertip. Silver Can hangs a brushed-silver drinks can beside a steel four-point star on a fine chain — the sort of object that reads as a mistake until you notice the polish.

| Spec | Value |
|------|-------|
| Design | Miniature silver drinks-can charm with a steel four-point star |
| Material | 316L surgical stainless steel + enamel print |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `silver-tonic.jpg` |
| Black Rope Chain | ₹549 | `silver-tonic-rope.jpg` |

Images: `silver-tonic.jpg`, `silver-tonic-model.jpg`, `silver-tonic-rope.jpg`

#### Cobalt Can  
`cobalt-tonic` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> Cold cobalt, cast small. Cobalt Can pairs a blue drinks can with a steel four-point star — the loudest colour in the drop sitting on the quietest chain, which is exactly why it works.

| Spec | Value |
|------|-------|
| Design | Miniature cobalt drinks-can charm with a steel four-point star |
| Material | 316L surgical stainless steel + enamel print |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `cobalt-tonic.jpg` |
| Black Rope Chain | ₹549 | `cobalt-tonic-rope.jpg` |

Images: `cobalt-tonic.jpg`, `cobalt-tonic-model.jpg`, `cobalt-tonic-rope.jpg`

#### Cherry Can  
`scarlet-tonic` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A silver can with a scarlet script. Cherry Can sets a printed drinks can next to a steel four-point star on a fine chain — small, bright, and completely unbothered by the rest of the stack.

| Spec | Value |
|------|-------|
| Design | Miniature silver drinks-can charm with scarlet print and a steel four-point star |
| Material | 316L surgical stainless steel + enamel print |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `scarlet-tonic.jpg` |
| Black Rope Chain | ₹549 | `scarlet-tonic-rope.jpg` |

Images: `scarlet-tonic.jpg`, `scarlet-tonic-model.jpg`, `scarlet-tonic-rope.jpg`

#### Ivory Carton  
`ivory-carton` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A flip-top carton, shrunk to charm scale. Ivory Carton is white with a red band and a steel four-point star clipped alongside — the most ordinary object in the drop, and the one people pick up first.

| Spec | Value |
|------|-------|
| Design | Miniature ivory flip-top carton charm with a steel four-point star |
| Material | 316L surgical stainless steel + enamel print |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `ivory-carton.jpg` |
| Black Rope Chain | ₹549 | `ivory-carton-rope.jpg` |

Images: `ivory-carton.jpg`, `ivory-carton-model.jpg`, `ivory-carton-rope.jpg`

#### Pink Iced Cross  
`pink-iced-cross` · ₹299 on sale from ₹598 (−50%) · tags: `chains, y2k-chains, under-400`

> A cross built like chain-link, iced in pink. Pink Iced Cross is a straight-armed steel cross on an open grid face, with a row of square pink crystals running down each arm — hung on the chain you pick.

| Spec | Value |
|------|-------|
| Design | Grid-mesh steel cross pendant, square pink crystals along each arm |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `pink-iced-cross-studio.jpg` |
| Black Rope Chain | ₹299 | `pink-iced-cross-rope.jpg` |

Images: `pink-iced-cross-studio.jpg`, `pink-iced-cross-rope.jpg`

#### Red Iced Cross  
`red-iced-cross` · ₹299 on sale from ₹598 (−50%) · tags: `chains, y2k-chains, under-400`

> The same grid-mesh cross, cut in red. Red Iced Cross sets rows of square ruby-red crystals down each arm of a steel cross and hangs it on the chain you pick — night-out hardware, nothing subtle about it.

| Spec | Value |
|------|-------|
| Design | Grid-mesh steel cross pendant, square ruby-red crystals along each arm |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `red-iced-cross-studio.jpg` |
| Black Rope Chain | ₹299 | `red-iced-cross-rope.jpg` |

Images: `red-iced-cross-studio.jpg`, `red-iced-cross-rope.jpg`

#### Iced Serpent Cross  
`iced-serpent-cross` · ₹349 on sale from ₹699 (−50%) · tags: `chains, y2k-chains, under-400`

> A serpent coiled through a stone-set cross. Iced Serpent Cross is the heaviest pendant in the drop — a thick bail, red stones and a snake wrapped around the whole face.

| Spec | Value |
|------|-------|
| Design | Serpent-wrapped stone-set cross pendant |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹349 | `iced-serpent-cross-studio.jpg` |
| Black Rope Chain | ₹349 | `iced-serpent-cross-rope.jpg` |

Images: `iced-serpent-cross-studio.jpg`, `iced-serpent-cross-rope.jpg`

#### Heart Claw Choker  
`heart-claw-choker` · ₹449 on sale from ₹899 (−50%) · tags: `chains, chokers, under-500`

> A clawed heart on a short chain. Heart Claw Choker sits at the throat with a crimson heart held in steel talons — built to be the only thing you wear.

| Spec | Value |
|------|-------|
| Design | Crimson heart in a claw setting |
| Material | 316L surgical stainless steel |
| Fit | 36–41cm choker with 5cm extender, lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `heart-claw-choker.jpg`

#### Sword Heart Couple Pendant  
`sword-heart-couple-pendant` · ₹499 on sale from ₹999 (−50%) · tags: `charms, couple, under-600`

> A sword through a red enamel heart, twice over. The Sword Heart couple set is the heart pendant — smooth red enamel pierced by a polished steel sword — plus its companion sword charm with a crimson crystal in the hilt. One for each of you. Pendants only, chains sold separately.

| Spec | Value |
|------|-------|
| Design | Red enamel heart pierced by a steel sword, plus a sword charm with crimson crystal — sold as a matching pair |
| Material | 316L surgical stainless steel |
| Note | Pendants only — chains are not included |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `sword-heart-couple-pendant.jpg`

### Bracelets (4)

#### Deadbolt  
`bracelet-3` · ₹549 on sale from ₹1,098 (−50%) · tags: `bracelets, y2k-bracelets, under-600`

> The archive's heaviest link bracelet and the closest this drop gets to a weapon. Deadbolt sits low on the wrist, 17–21cm adjustable, high-polish chrome over 316L — the same steel family as the Mystery Set pieces.

| Spec | Value |
|------|-------|
| Design | Heavy uniform links, 17–21cm adjustable |
| Material | 316L surgical stainless steel |
| Fit | 17–21cm adjustable link bracelet, secure clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `bracelet-3.jpg`

#### Static Link  
`bracelet-2` · ₹549 on sale from ₹1,098 (−50%) · tags: `bracelets, y2k-bracelets, under-600`

> Signal noise, cast in steel. Static Link runs chunky rectangular links in a staggered rhythm — sits heavier on the wrist than the photos suggest, with a clasp that holds under a jacket sleeve.

| Spec | Value |
|------|-------|
| Design | Staggered rectangular links, heavy gauge |
| Material | 316L surgical stainless steel |
| Fit | 17–21cm adjustable link bracelet, secure clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `bracelet-2.jpg`

#### Chrome Lattice  
`bracelet-1` · ₹549 on sale from ₹1,098 (−50%) · tags: `bracelets, y2k-bracelets, under-600`

> Interlocking links that read as a lattice instead of a chain. Chrome Lattice pairs a secure clasp with an adjustable tail, high-polish so the pattern catches light from every angle. The quietest of the four, and the one people ask about.

| Spec | Value |
|------|-------|
| Design | Interlocking lattice links, adjustable tail |
| Material | 316L surgical stainless steel |
| Fit | 17–21cm adjustable link bracelet, secure clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `bracelet-1.jpg`

#### Chrome Link  
`y2k-chain-bracelet` · ₹549 on sale from ₹1,598 (−66%) · tags: `bracelets, y2k-bracelets, accessories, cod-available, everyday-drop, phase-1, y2k, under-600`

> A clean, uniform link bracelet — the plainest piece in the drop and the easiest to stack. High-polish 316L, adjustable tail, secure clasp. This is the one that goes with the watch and never comes off.

| Spec | Value |
|------|-------|
| Design | Uniform polished links, adjustable tail |
| Material | 316L surgical stainless steel |
| Fit | 17–21cm adjustable link bracelet, secure clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Adjustable (17–21cm) | ₹549 | `—` |

Images: `y2k-chain-bracelet.jpg`

### Rings (5)

#### Orbit Star  
`ring-3` · ₹349 on sale from ₹698 (−50%) · tags: `rings, y2k-rings, under-500`

> One small star, set with a single crimson stone. Orbit Star is the quietest ring in the drop — a slim open band that never closes, with a lone five-point star sitting just off the knuckle. Slide it on, squeeze it to fit, wear it on whichever finger you like.

| Spec | Value |
|------|-------|
| Design | Single five-point star with a crimson star-cut stone, slim open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `ring-3.jpg`

#### Crimson Web  
`ring-2` · ₹349 on sale from ₹698 (−50%) · tags: `rings, y2k-rings, under-500`

> A web pulled tight across a signet face. Crimson Web wears flat and heavy, mirror-polished so the web lines flash every time you type, pay or punch in. Crimson in name, chrome in hand.

| Spec | Value |
|------|-------|
| Design | Web-relief signet face, open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `ring-2.jpg`

#### Heart Halo  
`ring-1` · ₹349 on sale from ₹698 (−50%) · tags: `rings, y2k-rings, under-500`

> A heart-cut ruby inside a halo of stones. Heart Halo sets a crimson heart in a pavé ring on an open adjustable band — the sparkle does the talking, the 316L does the rest.

| Spec | Value |
|------|-------|
| Design | Heart-cut crimson stone with a pavé halo, open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `ring-1.jpg`

#### Serpent Cross  
`y2k-cyber-signet-ring` · ₹349 on sale from ₹998 (−65%) · tags: `rings, y2k-rings, accessories, cod-available, everyday-drop, phase-1, y2k, under-500`

> A serpent wound once around a cross, then flattened into a signet. Serpent Cross is the archive's loudest ring: deep relief, mirrored high points, open band so it moves to whichever finger you switch it to.

| Spec | Value |
|------|-------|
| Design | Serpent-and-cross relief signet, open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `y2k-cyber-signet-ring.jpg`

#### Heart Sword Couple Ring  
`heart-sword-couple-ring` · ₹399 on sale from ₹799 (−50%) · tags: `rings, y2k-rings, couple, under-500`

> Two rings, one blade. The Heart Sword couple set pairs a sword-crossed band with a ruby heart — one for each hand, sold as a matching pair.

| Spec | Value |
|------|-------|
| Design | Sword-crossed band with a ruby heart stone |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) · sold as a pair |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `sword-heart-couple-ring.jpg`

### Watches (1)

#### Y2K Watch  
`y2k-watch` · ₹1,999 on sale from ₹4,998 (−60%) · tags: `watch, y2k-watch, cod-advance, phase-2, premium-drop, prepaid-discount`

> A steel Y2K watch with a printed grid dial, in five colours — Black, Cobalt Blue, Rose Mauve, Silver Grid and Wine Red. Chunky stainless bracelet, luminous hands, and the kind of dial that reads vintage at arm's length. Prepaid ₹1,999 or COD ₹2,199 (requires a ₹150 non-refundable UPI advance before dispatch).

| Spec | Value |
|------|-------|
| Design | Chunky grid-dial Y2K analogue watch |
| Material | 316L surgical stainless steel case and link bracelet |
| Dials | Black · Cobalt Blue · Rose Mauve · Silver Grid · Wine Red Prepaid: ₹1,999 with free shipping · COD: ₹2,199 with ₹150 UPI advance Build: Stainless-steel case and link bracelet, 38mm case, quartz movement Care: Not water resistant — keep away from water and moisture |
| Note | 48-hour 1-for-1 replacement with unboxing video proof. |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Black | ₹1,999 | `y2k-watch-black.jpg` |
| Black | ₹2,199 | `y2k-watch-black.jpg` |
| Cobalt Blue | ₹1,999 | `y2k-watch-blue.jpg` |
| Cobalt Blue | ₹2,199 | `y2k-watch-blue.jpg` |
| Rose Mauve | ₹1,999 | `y2k-watch-pink.jpg` |
| Rose Mauve | ₹2,199 | `y2k-watch-pink.jpg` |
| Silver Grid | ₹1,999 | `y2k-watch-silver.jpg` |
| Silver Grid | ₹2,199 | `y2k-watch-silver.jpg` |
| Wine Red | ₹1,999 | `y2k-watch-red.jpg` |
| Wine Red | ₹2,199 | `y2k-watch-red.jpg` |

Images: `y2k-watch-black.jpg`, `y2k-watch-blue.jpg`, `y2k-watch-pink.jpg`, `y2k-watch-silver.jpg`, `y2k-watch-red.jpg`

### Audio (1)

#### Chrome Wired Earphones (TYPE-C)  
`pink-chrome-earphones-type-c` · ₹999 on sale from ₹2,998 (−67%) · tags: `earphones, type-c-earphones, phase-1, premium-drop, type-c-only, under-1000`

> Type-C only. Not compatible with iPhone 14 and older, or with 3.5mm jack phones. Chrome wired earphones in two metals — Metallic Silver and Pink Metallic — with an in-line mic and a matching carry case, plugging straight into USB-C Android phones and iPhone 15 or newer.

| Spec | Value |
|------|-------|
| Design | Chrome in-ear wired earphones with an in-line mic and answer button |
| Material | Chrome-plated housing, tangle-resistant cord, USB Type-C plug |
| Colours | Metallic Silver · Pink Metallic (pick at checkout) |
| Plug | Direct USB Type-C (wired, not wireless — no adapter needed) |
| Finish | Chrome-plated in-ears, tangle-resistant cord, in-line mic + answer button In the box: Matching carry case |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Metallic Silver | ₹999 | `y2k-earphones-silver.jpg` |
| Pink Metallic | ₹999 | `y2k-earphones-pink.jpg` |

Images: `y2k-earphones-silver.jpg`, `y2k-earphones-pink.jpg`

### Sets (1)

#### 3-Piece Y2K Mystery Cyber Set  
`3-piece-y2k-cyber-set` · ₹1,199 on sale from ₹2,894 (−59%) · tags: `bundle, cyber-set, accessories, best-value, cod-available, combo, everyday-drop, phase-1, y2k`

> [ CLASSIFIED DROP 01 LOADOUT // DISPATCHED FROM MADURAI ] Three heavy-gauge 316L stainless steel pieces selected at random from the RWND20s archive vault. No design selection—every box is a blind drop curated for after-dark operators. INSIDE THE SEALED BOX: 1× Mystery 316L Chain + Pendant (45cm / 18in) 1× Mystery Heavyweight Link Bracelet (Adjustable) 1× Mystery Industrial Chrome Ring (Free Size / Adjustable) HARDWARE SPECIFICATIONS &amp; POLICY:

| Spec | Value |
|------|-------|
| Design | Mystery bundle — one random chain + pendant, one bracelet, one ring |
| Material | Anti-tarnish, sweat-proof 316L surgical stainless steel |
| Fit | Universal free-size / adjustable engineering across all three pieces |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver | ₹1,199 | `—` |

Images: `3-piece-y2k-cyber-set.jpg`

## 3. Image inventory

68 distinct images, each used by exactly one product unless noted.

| File | Used by |
|------|---------|
| `earring-3.jpg` | Thorned Romance |
| `earring-3-model.jpg` | Thorned Romance |
| `earring-3-rope.jpg` | Thorned Romance |
| `earring-2.jpg` | Nocturne Cross |
| `earring-2-model.jpg` | Nocturne Cross |
| `earring-2-rope.jpg` | Nocturne Cross |
| `earring-1.jpg` | Scarlet Nova |
| `earring-1-model.jpg` | Scarlet Nova |
| `earring-1-rope.jpg` | Scarlet Nova |
| `bracelet-3.jpg` | Deadbolt |
| `bracelet-2.jpg` | Static Link |
| `bracelet-1.jpg` | Chrome Lattice |
| `ring-3.jpg` | Orbit Star |
| `ring-2.jpg` | Crimson Web |
| `ring-1.jpg` | Heart Halo |
| `chain-3.jpg` | Star Sigil |
| `chain-3-model.jpg` | Star Sigil |
| `chain-3-rope.jpg` | Star Sigil |
| `chain-2.jpg` | Crimson Cup |
| `chain-2-model.jpg` | Crimson Cup |
| `chain-2-rope.jpg` | Crimson Cup |
| `chain-1.jpg` | Milk Drop |
| `chain-1-model.jpg` | Milk Drop |
| `chain-1-rope.jpg` | Milk Drop |
| `y2k-watch-black.jpg` | Y2K Watch |
| `y2k-watch-blue.jpg` | Y2K Watch |
| `y2k-watch-pink.jpg` | Y2K Watch |
| `y2k-watch-silver.jpg` | Y2K Watch |
| `y2k-watch-red.jpg` | Y2K Watch |
| `y2k-earrings.jpg` | Ruby Edge |
| `y2k-earrings-model.jpg` | Ruby Edge |
| `y2k-earrings-rope.jpg` | Ruby Edge |
| `y2k-earphones-silver.jpg` | Chrome Wired Earphones (TYPE-C) |
| `y2k-earphones-pink.jpg` | Chrome Wired Earphones (TYPE-C) |
| `y2k-chain-bracelet.jpg` | Chrome Link |
| `y2k-heavy-chain-pendant.jpg` | Bonebound Heart |
| `y2k-heavy-chain-pendant-rope.jpg` | Bonebound Heart |
| `y2k-cyber-signet-ring.jpg` | Serpent Cross |
| `3-piece-y2k-cyber-set.jpg` | 3-Piece Y2K Mystery Cyber Set |
| `silver-tonic.jpg` | Silver Can |
| `silver-tonic-model.jpg` | Silver Can |
| `silver-tonic-rope.jpg` | Silver Can |
| `cobalt-tonic.jpg` | Cobalt Can |
| `cobalt-tonic-model.jpg` | Cobalt Can |
| `cobalt-tonic-rope.jpg` | Cobalt Can |
| `scarlet-tonic.jpg` | Cherry Can |
| `scarlet-tonic-model.jpg` | Cherry Can |
| `scarlet-tonic-rope.jpg` | Cherry Can |
| `ivory-carton.jpg` | Ivory Carton |
| `ivory-carton-model.jpg` | Ivory Carton |
| `ivory-carton-rope.jpg` | Ivory Carton |
| `pink-iced-cross-studio.jpg` | Pink Iced Cross |
| `pink-iced-cross-rope.jpg` | Pink Iced Cross |
| `red-iced-cross-studio.jpg` | Red Iced Cross |
| `red-iced-cross-rope.jpg` | Red Iced Cross |
| `iced-serpent-cross-studio.jpg` | Iced Serpent Cross |
| `iced-serpent-cross-rope.jpg` | Iced Serpent Cross |
| `heart-claw-choker.jpg` | Heart Claw Choker |
| `sword-heart-couple-ring.jpg` | Heart Sword Couple Ring |
| `sword-heart-couple-pendant.jpg` | Sword Heart Couple Pendant |
| `monster-keychain-studio.jpg` | Monster Keychain |
| `red-bull-keychain-studio.jpg` | Red Bull Keychain |
| `diet-coke-keychain-studio.jpg` | Diet Coke Keychain |
| `marlboro-keychain-studio.jpg` | Marlboro Keychain |
| `choco-chip-keychain-studio.jpg` | OG Choco Chip Charm |
| `wine-flight-keychain-studio.jpg` | Mix Wine Bottle |
| `spider-couple-keychains-studio.jpg` | Spider Couple Keychains |
| `gta-vi-keychain-studio.jpg` | GTA VI Keychain |


## 4. Where the store stands

| | |
|---|---|
| Products in this build | 37 products in 93 CSV rows (variants + image rows) |
| Products live on rwnd20s.in today | 7 from the first drop — Star Sigil · Milk Drop · Crimson Cup · Cherry Can · Silver Can · Ivory Carton · Heart Halo — plus the watch, the Type-C earphones and the mystery set |
| Not live yet | everything added in rounds 4–10: 5 watch dials as variants, 2 earphone colours, 4 bracelets, 3 rings, all 8 keychains, both couple sets, the choker, Ruby Edge earrings, Bonebound Heart |
| Theme | new `layout/theme.liquid` + `assets/theme.css` + 5 sections + tile images still have to be pasted into the live theme |
| Images | 68 files ready; **every product now has at least one image**, none referenced but missing |

## 5. Steps to finish the site

Do these in order. Nothing else is pending on my side except the 6 images in §6.

**A. Theme files (10 min) — Online Store → Themes → ⋯ → Edit code**
1. `layout/theme.liquid` → replace the whole file.
2. `assets/theme.css` → create/replace. Do not hand-edit it afterwards (it is generated).
3. `sections/` → add the five section files exactly as named.
4. `assets/` → upload `tile-1.webp … tile-6.webp` and `watch-fallback.webp`.
5. Save, then hard-refresh the storefront. Scroll the homepage once: sections should fade in and stay visible. If anything stays invisible, tell me the page and I will re-check the reveal script.

**B. Product images (5 min) — Content → Files**
The CSV already points every image at a stable URL on this repo, so the import will pull them in by itself. Uploading the 68 files to Content → Files is only needed if you want them served from Shopify's CDN instead of GitHub.

**C. Import the catalogue (5 min) — Products → Import**
1. Download `products_export_fixed.csv` (`https://github.com/dheenadhayalan071-debug/rwnd20s-v2/raw/main/products_export_fixed.csv`).
2. Tick **Overwrite any current products that have the same handle**.
3. Import and wait for the summary — expect 37 products updated/created.

**D. Collections (3 min) — Products → Collections**
`chains`, `rings`, `bracelets` should already exist; add a **`keychains`** collection (smart collection, condition *Tag equals* `keychains`). The header links resolve as soon as the four collection handles exist — until then the keychain link falls back to `/collections/all`.

**E. Spot-check after import (5 min)**
- Y2K Watch → 5 dial variants, Black dial set as the card image, ₹1,999 prepaid / ₹2,199 COD.
- Any chain → two variants, *Silver Snake Chain* and *Black Rope Chain*, each with its own image, same price.
- 3-Piece Mystery Set → single `Silver` variant at ₹1,199.
- A sale product on the collection grid → SAVE badge prints a number, not a blank pill.
- Hover a product card → the second image swaps in.

**F. Store settings to confirm (your side)**
- Payments: UPI + cards live; COD enabled with the ₹150 advance rule for the watch (tag `cod-advance`).
- Shipping: India-only zone, free over the prepaid threshold (currently free on prepaid, ₹99 COD fee).
- Legal pages: shipping, returns, privacy, terms — required by Razorpay/Stripe for live payments.
- Domain, favicon, and the announcement bar text (`Free shipping on prepaid · COD available`).

## 6. Known gaps

1. **The four bracelets and two rings are single-frame** — Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web and Serpent Cross now each have a studio hero, but only one image, so their cards will not swap on hover the way the chains do. A second angle per piece is the next thing to shoot or render if the hover effect matters on those six.
2. **Spider Couple Keychains** show two split rings while every other keychain lists a trigger clip + split ring. Either the copy loosens for that one or the photo needs the clips — tell me which.
3. **Chrome Link bracelet is priced differently from its siblings** — ₹549 from ₹1,598 (a −66% badge) where Chrome Lattice, Static Link and Deadbolt are ₹549 from ₹1,098 (−50%). Its variant was also labelled "Standard Fit (19cm)" against the 17–21cm adjustable copy for the other three; I renamed it to "Adjustable (17–21cm)" so the four read the same. Say the word if you want the compare-at price matched to ₹1,098 as well.
4. Three frames (Heart Claw Choker, Iced Serpent Cross, Sword Heart Couple Ring) are still lit warmer than the rest. They read as a set with each other but sit a shade apart from the cool-black group.
5. Rounds 4–10 exist only in this repo until step C is done — the live store is still running the round-3 catalogue.

## 7. What changed today

Seven studio images were rebuilt from your photos so the catalogue shows the object you actually sell:

| Product | Before | Now |
|---|---|---|
| Marlboro Keychain | generic white carton with a red chevron | Marlboro **100's** soft pack — crest, serif wordmark, gold 100's, on the swivel clip with the star |
| Diet Coke Keychain | tall can, red script label | the **squat** mini can, red band, "Diet Coke" script legible |
| Monster Keychain | plain silver tube, no branding | matte **black** can, green claw, MONSTER ENERGY legible |
| Pink Iced Cross | ornate gothic filigree cross | straight-armed steel cross with a row of **square pink crystals** per arm |
| Red Iced Cross | ornate gothic filigree cross | straight-armed steel cross with **square ruby-red crystals** per arm |
| Orbit Star ring | wide twin-star ring | **slim open band with one small star** and a single crimson stone |
| Sword Heart Couple Pendant | rhinestone heart | **red enamel heart pierced by a steel sword** + companion sword charm with a crimson crystal |

The six products that had no image at all — Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web, Serpent Cross — now have studio heroes in the same black satin and chrome, and the stale Shopify-CDN image row on Serpent Cross (pointing at a file that was never uploaded) was removed. The CSV is now 93 rows for the same 37 products.

Copy was rewritten to match for all seven products — description and design line — plus the image alt text and SEO description of the two crosses, so the words and the photographs no longer disagree. Compare them side by side in `image-lab/round10-refresh.jpg`.
