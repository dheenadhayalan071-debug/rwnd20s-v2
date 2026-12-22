# RWND20s — product list and launch report

**Snapshot:** 22 November 2026 · branch `arena/20b2e6b3-rwnd20s-v2` (merged to `main`)  
**Source of truth:** `products_export_fixed.csv` — 146 rows / 56 products / 119 images, 52 columns, Shopify product-import format  
**Images:** `product-images/` — 119 files, 1200×1200 or 1600×1600 q86/q88; 119 referenced, 0 missing, 0 orphans. Every product has a hero **and** a second frame.

## 1. Everything at a glance

| # | Product | Category | Price | Was | Off | Variants | Images | Live in store |
|---|---------|----------|-------|-----|-----|----------|--------|---------------|
| 1 | Monster Keychain | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 2 | Red Bull Keychain | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 3 | Diet Coke Keychain | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 4 | Marlboro Keychain | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 5 | Chocobee | Keychains | ₹249 | ₹499 | −50% | single | 2 | not yet |
| 6 | Mix Wine Bottle | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 7 | Spider Couple Keychains | Keychains | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 8 | GTA VI Keychain | Keychains | ₹299 | ₹599 | −50% | single | 2 | not yet |
| 9 | Thorned Romance | Necklaces | ₹399 | ₹649 | −39% | 2 | 3 | not yet |
| 10 | Nocturne Cross | Necklaces | ₹199 | ₹398 | −50% | 2 | 3 | not yet |
| 11 | Scarlet Nova | Necklaces | ₹299 | ₹598 | −50% | 2 | 3 | not yet |
| 12 | Star Sigil | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 13 | Hello Kitty Strawberry | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 14 | Kitty Milk | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 15 | Ruby Edge | Necklaces | ₹299 | ₹898 | −67% | 2 | 3 | not yet |
| 16 | Bonebound Heart | Necklaces | ₹549 | ₹1,598 | −66% | 2 | 2 | not yet |
| 17 | Silver Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 18 | Cobalt Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 19 | Cherry Can | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 20 | Ivory Carton | Necklaces | ₹549 | ₹1,098 | −50% | 2 | 3 | yes |
| 21 | Pink Iced Cross | Necklaces | ₹299 | ₹598 | −50% | 2 | 2 | not yet |
| 22 | Red Iced Cross | Necklaces | ₹299 | ₹598 | −50% | 2 | 2 | not yet |
| 23 | Iced Serpent Cross | Necklaces | ₹349 | ₹699 | −50% | 2 | 2 | not yet |
| 24 | Heart Claw Choker | Necklaces | ₹449 | ₹899 | −50% | single | 2 | not yet |
| 25 | Sword Heart Couple Pendant | Necklaces | ₹499 | ₹999 | −50% | single | 2 | not yet |
| 26 | Thornbite Choker | Necklaces | ₹449 | ₹899 | −50% | single | 2 | not yet |
| 27 | Static Cross | Necklaces | ₹549 | ₹1,098 | −50% | 1 | 2 | not yet |
| 28 | Paperclip Chain | Necklaces | ₹599 | ₹1,199 | −50% | 1 | 2 | not yet |
| 29 | Curb Chain | Necklaces | ₹599 | ₹1,199 | −50% | 1 | 2 | not yet |
| 30 | Prism Bar | Necklaces | ₹549 | ₹1,098 | −50% | 1 | 2 | not yet |
| 31 | Filigree Beast | Necklaces | ₹399 | ₹649 | −39% | 1 | 2 | not yet |
| 32 | Talon Duo | Necklaces | ₹399 | ₹649 | −39% | 1 | 2 | not yet |
| 33 | Deadbolt | Bracelets | ₹549 | ₹1,098 | −50% | single | 2 | not yet |
| 34 | Static Link | Bracelets | ₹549 | ₹1,098 | −50% | single | 2 | not yet |
| 35 | Chrome Lattice | Bracelets | ₹549 | ₹1,098 | −50% | single | 2 | not yet |
| 36 | Chrome Link | Bracelets | ₹549 | ₹1,598 | −66% | 1 | 2 | not yet |
| 37 | Orbit Star | Rings | ₹349 | ₹698 | −50% | single | 2 | not yet |
| 38 | Crimson Web | Rings | ₹349 | ₹698 | −50% | single | 2 | not yet |
| 39 | Heart Halo | Rings | ₹349 | ₹698 | −50% | single | 2 | yes |
| 40 | Serpent Cross | Rings | ₹349 | ₹998 | −65% | single | 2 | not yet |
| 41 | Heart Sword Couple Ring | Rings | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 42 | Bone Idol | Rings | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 43 | Crown Bolt | Rings | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 44 | Cross Lock | Rings | ₹349 | ₹698 | −50% | single | 2 | not yet |
| 45 | Wyrm Fin | Rings | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 46 | Fang Head | Rings | ₹399 | ₹799 | −50% | single | 2 | not yet |
| 47 | Cat Eye Signet | Rings | ₹449 | ₹899 | −50% | 3 | 3 | not yet |
| 48 | Y2K Watch | Watches | ₹1,999 | ₹4,998 | −60% | 10 | 5 | yes |
| 49 | Chrome Wired Earphones (TYPE-C) | Audio | ₹999 | ₹2,998 | −67% | 2 | 2 | yes |
| 50 | 3-Piece Y2K Mystery Cyber Set | Sets | ₹1,199 | ₹2,894 | −59% | 1 | 2 | yes |
| 51 | Chrome Heart | Necklaces | ₹549 | ₹1598 | −66% | single | 2 | not yet |
| 52 | Skull Cross | Necklaces | ₹549 | ₹1598 | −66% | single | 2 | not yet |
| 53 | Zombie Fingers Heart | Necklaces | ₹549 | ₹1598 | −66% | single | 2 | not yet |
| 54 | Vendetta Cross | Necklaces | ₹549 | ₹1098 | −50% | single | 2 | not yet |
| 55 | Crimson Vow | Necklaces | ₹549 | ₹1098 | −50% | single | 2 | not yet |
| 56 | Heartshard | Necklaces | ₹549 | ₹1098 | −50% | single | 2 | not yet |

## 2. Every product in detail

Prices in INR. “Was” is the compare-at price behind the SAVE badge.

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

Images: `monster-keychain-studio.jpg`, `monster-keychain-studio-detail.jpg`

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

Images: `red-bull-keychain-studio.jpg`, `red-bull-keychain-studio-detail.jpg`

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

Images: `diet-coke-keychain-studio.jpg`, `diet-coke-keychain-studio-detail.jpg`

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

Images: `marlboro-keychain-studio.jpg`, `marlboro-keychain-studio-detail.jpg`

#### Chocobee  
`choco-chip-keychain` · ₹249 on sale from ₹499 (−50%) · tags: `keychains, charms, under-300`

> A snack pack, shrunk. Chocobee is a sealed packet cast small and hung from a trigger clip — pure Y2K convenience-store nostalgia.

| Spec | Value |
|------|-------|
| Design | Miniature choco-chip snack packet charm with trigger clip |
| Material | 316L surgical stainless steel |
| Hardware | polished trigger clip + split ring, 8cm drop |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `choco-chip-keychain-studio.jpg`, `choco-chip-keychain-studio-detail.jpg`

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

Images: `wine-flight-keychain-studio.jpg`, `wine-flight-keychain-studio-detail.jpg`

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

Images: `spider-couple-keychains-studio.jpg`, `spider-couple-keychains-studio-detail.jpg`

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

Images: `gta-vi-keychain-studio.jpg`, `gta-vi-keychain-studio-detail.jpg`

### Necklaces (30)

#### Thorned Romance  
`thorned-romance` · ₹399 on sale from ₹649 (−39%) · tags: `chains, y2k-chains, under-500`

> A heart with a cage around it. Thorned Romance is a hollow silver heart — openwork scrolls curling across the face with deep crimson showing through the gaps — hung from a wide polished bail on a fine chain. It reads grown-over rather than printed-on, which is the point.

| Spec | Value |
|------|-------|
| Design | Hollow silver heart cage, openwork scrollwork over a crimson core |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹399 | `thorned-romance.jpg` |
| Black Rope Chain | ₹399 | `thorned-romance-rope.jpg` |

Images: `thorned-romance.jpg`, `thorned-romance-model.jpg`, `thorned-romance-rope.jpg`

#### Nocturne Cross  
`nocturne-cross` · ₹199 on sale from ₹398 (−50%) · tags: `chains, y2k-chains, under-300`

> A cross for the hours nobody photographs. Nocturne Cross is a slim steel cross edged with crimson stones, hung from a fine chain — it catches streetlight instead of daylight and reads expensive from across a room.

| Spec | Value |
|------|-------|
| Design | Slim cross pendant edged with crimson stones |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹199 | `nocturne-cross.jpg` |
| Black Rope Chain | ₹199 | `nocturne-cross-rope.jpg` |

Images: `nocturne-cross.jpg`, `nocturne-cross-model.jpg`, `nocturne-cross-rope.jpg`

#### Scarlet Nova  
`scarlet-nova` · ₹299 on sale from ₹598 (−50%) · tags: `chains, y2k-chains, under-300`

> A star caught mid-collapse. Scarlet Nova is a four-point star with a crimson centre on a fine chain — sharp geometry, mirror-polished points, small enough to layer and heavy enough to read as hardware.

| Spec | Value |
|------|-------|
| Design | Four-point star pendant with a crimson centre |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `scarlet-nova.jpg` |
| Black Rope Chain | ₹299 | `scarlet-nova-rope.jpg` |

Images: `scarlet-nova.jpg`, `scarlet-nova-model.jpg`, `scarlet-nova-rope.jpg`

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

#### Hello Kitty Strawberry  
`chain-2` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A cup, cast small and painted red. Hello Kitty Strawberry hangs a miniature tumbler beside a steel four-point star on a fine chain — the loudest little object in the drop.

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

#### Kitty Milk  
`chain-1` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A bottle the size of a thumbnail. Kitty Milk hangs a white milk-bottle charm beside a steel four-point star on a fine chain — the softest object in the drop rendered in the hardest material.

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
`ruby-edge` · ₹299 on sale from ₹898 (−67%) · tags: `chains, y2k-chains, accessories, cod-available, everyday-drop, phase-1, y2k, under-300`

> A blade, worn backwards. Ruby Edge is a dagger silhouette with a crimson stone set at the guard — one hard edge, mirror-polished, hung on a fine chain. The least decorative piece in the drop and the one that gets the most comments.

| Spec | Value |
|------|-------|
| Design | Dagger pendant with a crimson stone at the guard |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain, or black waxed rope cord — both with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹299 | `ruby-edge.jpg` |
| Black Rope Chain | ₹299 | `ruby-edge-rope.jpg` |

Images: `ruby-edge.jpg`, `ruby-edge-model.jpg`, `ruby-edge-rope.jpg`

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

Images: `heart-claw-choker.jpg`, `heart-claw-choker-detail.jpg`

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

Images: `sword-heart-couple-pendant.jpg`, `sword-heart-couple-pendant-detail.jpg`

#### Thornbite Choker  
`thornbite-choker` · ₹449 on sale from ₹899 (−50%) · tags: `chains, chokers, under-500`

> A chain with fangs. Thornbite Choker sets screw-on cone spikes along a polished curb chain, closing at the back with a T-bar — the loudest thing you can wear at the throat.

| Spec | Value |
|------|-------|
| Design | Curb chain with screw-on cone spikes, T-bar toggle |
| Material | 316L surgical stainless steel |
| Fit | 36–41cm choker, T-bar toggle with 5cm extender |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `thornbite-choker.jpg`, `thornbite-choker-detail.jpg`

#### Static Cross  
`static-cross` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A cross on a chain, nothing else. Static Cross hangs a plain steel latin cross from a fine round snake chain, with a small steel star beside the clasp and an extender you can actually reach.

| Spec | Value |
|------|-------|
| Design | Plain steel latin cross on a round snake chain |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `static-cross.jpg` |

Images: `static-cross.jpg`, `static-cross-detail.jpg`

#### Paperclip Chain  
`paperclip-chain` · ₹599 on sale from ₹1,199 (−50%) · tags: `chains, y2k-chains, under-600`

> Elongated links, no ornament. Paperclip Chain runs long polished links the width of a fingernail end to end, the plainest piece in the drop and the one that stacks with everything.

| Spec | Value |
|------|-------|
| Design | Elongated paperclip links, lobster clasp |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹599 | `paperclip-chain.jpg` |

Images: `paperclip-chain.jpg`, `paperclip-chain-detail.jpg`

#### Curb Chain  
`curb-chain` · ₹599 on sale from ₹1,199 (−50%) · tags: `chains, y2k-chains, under-600`

> Weight before detail. Curb Chain is flat-faced curb links at heavy gauge, closed with a solid box clasp — the chain you wear alone, with no pendant to distract from it.

| Spec | Value |
|------|-------|
| Design | Heavy flat-faced curb links, box clasp |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹599 | `curb-chain.jpg` |

Images: `curb-chain.jpg`, `curb-chain-detail.jpg`

#### Prism Bar  
`prism-bar` · ₹549 on sale from ₹1,098 (−50%) · tags: `chains, y2k-chains, under-600`

> A bar of broken colour. Prism Bar paves a rectangular pendant edge to edge with square crystals — ruby red, sapphire blue and clear white — so it throws light in three directions at once.

| Spec | Value |
|------|-------|
| Design | Rectangular pendant paved with red, blue and white square crystals |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `prism-cluster.jpg` |

Images: `prism-cluster.jpg`, `prism-cluster-detail.jpg`

#### Filigree Beast  
`filigree-beast` · ₹399 on sale from ₹649 (−39%) · tags: `chains, y2k-chains, limited-drop, one-of-one, under-500`

> A beast with nothing inside it. Filigree Beast is a wolf's head cut entirely out of silver lace — scrollwork curls for the muzzle, two sharp ears, and open holes straight through the metal so whatever you wear sits behind it. One piece only.

| Spec | Value |
|------|-------|
| Design | Openwork filigree beast-head pendant on an oval-link chain |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) oval paperclip chain with lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant Edition: One piece only — single unit, no restock |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹399 | `filigree-beast.jpg` |

Images: `filigree-beast.jpg`, `filigree-beast-detail.jpg`

#### Talon Duo  
`talon-duo` · ₹399 on sale from ₹649 (−39%) · tags: `chains, y2k-chains, limited-drop, one-of-one, under-500`

> One claw, two stones. Talon Duo curves a polished silver talon over an engraved plinth set with turquoise and coral side by side — the only piece in the archive with colour in the metal. One piece only.

| Spec | Value |
|------|-------|
| Design | Polished silver talon pendant set with turquoise and coral cabochons |
| Material | 316L surgical stainless steel |
| Chain | 45cm (18in) box chain with lobster clasp |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant Edition: One piece only — single unit, no restock |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹399 | `talon-duo.jpg` |

Images: `talon-duo.jpg`, `talon-duo-detail.jpg`

#### Chrome Heart  
`heart-chrome` · ₹549 on sale from ₹1598 (−66%) · tags: `chains, one-of-one, y2k-chains, under-600, drop-01`

> A single mirror-polished chrome heart on a fine snake chain — no stones, no engraving, just the bevel doing the work.

| Spec | Value |
|------|-------|
| Chain | 45 cm surgical-steel snake chain with a lobster clasp and a 5 cm extender, so it sits at the collarbone or lower. |
| Finish | 316L stainless steel, never rusts and never turns skin green. |
| Edition | One piece only — a single unit, no restock. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `heart-chrome.jpg` |

Images: `heart-chrome.jpg`, `heart-chrome-detail.jpg`

#### Skull Cross  
`skull-cross` · ₹549 on sale from ₹1598 (−66%) · tags: `chains, one-of-one, y2k-chains, under-600, drop-01`

> A chrome skull mounted on a slim steel cross, on a snake chain — engraved sockets and teeth, chamfered arms.

| Spec | Value |
|------|-------|
| Chain | 45 cm surgical-steel snake chain with a lobster clasp and a 5 cm extender, so it sits at the collarbone or lower. |
| Finish | 316L stainless steel, never rusts and never turns skin green. |
| Edition | One piece only — a single unit, no restock. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `skull-cross.jpg` |

Images: `skull-cross.jpg`, `skull-cross-detail.jpg`

#### Zombie Fingers Heart  
`zombie-fingers-heart` · ₹549 on sale from ₹1598 (−66%) · tags: `chains, one-of-one, y2k-chains, under-600, drop-01`

> A small steel heart held by two skeletal hands, with a deep-red enamel centre, on a snake chain.

| Spec | Value |
|------|-------|
| Chain | 45 cm surgical-steel snake chain with a lobster clasp and a 5 cm extender, so it sits at the collarbone or lower. |
| Finish | 316L stainless steel, never rusts and never turns skin green. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `zombie-fingers-heart.jpg` |

Images: `zombie-fingers-heart.jpg`, `zombie-fingers-heart-detail.jpg`

#### Vendetta Cross  
`vendetta-cross` · ₹549 on sale from ₹1098 (−50%) · tags: `chains, y2k-chains, under-600`

> A cross that keeps its grudge. Vendetta Cross is a pavé face with ruby-red stones set through it and a four-point star cut across the middle, so the piece reads as two shapes fighting for the same space. Heavy bail, fine chain, nothing quiet about it.

| Spec | Value |
|------|-------|
| Design | Pavé cross with ruby-red stones and a four-point star across the face. |
| Material | 316L surgical stainless steel. |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp. |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `vendetta-cross.jpg` |

Images: `vendetta-cross.jpg`, `vendetta-cross-detail.jpg`

#### Crimson Vow  
`crimson-vow` · ₹549 on sale from ₹1098 (−50%) · tags: `chains, y2k-chains, under-600`

> A small cross with a star driven through the middle. Crimson Vow keeps the cross in red stones and the star in bare steel, hung close to the collarbone — the quietest thing in the drop until the light finds it.

| Spec | Value |
|------|-------|
| Design | Red-stone cross with a steel four-point star across the face. |
| Material | 316L surgical stainless steel. |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp. |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `crimson-vow.jpg` |

Images: `crimson-vow.jpg`, `crimson-vow-detail.jpg`

#### Heartshard  
`heartshard` · ₹549 on sale from ₹1098 (−50%) · tags: `chains, y2k-chains, under-600`

> One heart, three chains. Heartshard hangs a faceted crimson heart inside a claw-cut pavé frame from three strands at different lengths, so it layers itself before you put anything else on. Romantic from the front, hardware from the side.

| Spec | Value |
|------|-------|
| Design | Faceted crimson heart in a claw-cut pavé frame on a three-strand chain. |
| Material | 316L surgical stainless steel. |
| Chain | 45cm (18in) round snake chain with 5cm extender and lobster clasp. |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant. |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Silver Snake Chain | ₹549 | `heartshard.jpg` |

Images: `heartshard.jpg`, `heartshard-detail.jpg`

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

Images: `bracelet-3.jpg`, `bracelet-3-detail.jpg`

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

Images: `bracelet-2.jpg`, `bracelet-2-detail.jpg`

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

Images: `bracelet-1.jpg`, `bracelet-1-detail.jpg`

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

Images: `y2k-chain-bracelet.jpg`, `y2k-chain-bracelet-detail.jpg`

### Rings (11)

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

Images: `ring-3.jpg`, `ring-3-detail.jpg`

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

Images: `ring-2.jpg`, `ring-2-detail.jpg`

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

Images: `ring-1.jpg`, `ring-1-detail.jpg`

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

Images: `y2k-cyber-signet-ring.jpg`, `y2k-cyber-signet-ring-detail.jpg`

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

Images: `sword-heart-couple-ring.jpg`, `sword-heart-couple-ring-detail.jpg`

#### Bone Idol  
`bone-idol-ring` · ₹399 on sale from ₹799 (−50%) · tags: `rings, y2k-rings, under-500`

> A skull the width of a knuckle. Bone Idol casts a full skull over the finger, two crimson stones sunk in the sockets — the heaviest face in the drop, and the one that catches light in every hollow.

| Spec | Value |
|------|-------|
| Design | Cast skull face with crimson stone eyes, open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `bone-idol-ring.jpg`, `bone-idol-ring-detail.jpg`

#### Crown Bolt  
`crown-bolt-ring` · ₹399 on sale from ₹799 (−50%) · tags: `rings, y2k-rings, under-500`

> A crown on a bared head. Crown Bolt sets a full crown over a snarling beast crest — more metal on the finger than anything else in the drop, and it sits heavy.

| Spec | Value |
|------|-------|
| Design | Crowned beast-head crest, sculpted band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `crown-bolt-ring.jpg`, `crown-bolt-ring-detail.jpg`

#### Cross Lock  
`cross-lock-ring` · ₹349 on sale from ₹698 (−50%) · tags: `rings, y2k-rings, under-500`

> A cross that never leaves your hand. Cross Lock casts a latin cross across the face of an open band, rope-edge finished so the outline stays sharp from every angle.

| Spec | Value |
|------|-------|
| Design | Latin cross across the face, rope-edge band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `cross-lock-ring.jpg`, `cross-lock-ring-detail.jpg`

#### Wyrm Fin  
`wyrm-fin-ring` · ₹399 on sale from ₹799 (−50%) · tags: `rings, y2k-rings, under-500`

> A dragon fin, mid-rise. Wyrm Fin sweeps a scaled crest up off the finger in cast filigree, a clawed foot gripping the band — the sharpest silhouette in the ring line.

| Spec | Value |
|------|-------|
| Design | Filigree dragon fin sweeping over the band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `wyrm-fin-ring.jpg`, `wyrm-fin-ring-detail.jpg`

#### Fang Head  
`fang-head-ring` · ₹399 on sale from ₹799 (−50%) · tags: `rings, y2k-rings, under-500`

> A wolf's head, mid-snarl. Fang Head wraps a chased beast face over the finger, ears laid back and two crimson stones in the eyes — animal hardware, not a charm.

| Spec | Value |
|------|-------|
| Design | Chased wolf-head face with crimson stone eyes, open band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

_Single variant — no option picker on the product page._

Images: `fang-head-ring.jpg`, `fang-head-ring-detail.jpg`

#### Cat Eye Signet  
`cat-eye-signet` · ₹449 on sale from ₹899 (−50%) · tags: `rings, y2k-rings, under-500`

> One stone, held like it might escape. Cat Eye Signet crowns an oval cat's-eye cabochon in eight claws over an engraved band — the light moves through the stone as you move your hand.

| Spec | Value |
|------|-------|
| Design | Claw-set oval cat's-eye cabochon, engraved band |
| Material | 316L surgical stainless steel |
| Fit | Open-band, free size (adjustable — no sizing chart) |
| Finish | High-polish PVD chrome · anti-tarnish, sweat &amp; water resistant |

| Variant | Price | Variant image |
|---------|-------|---------------|
| Amethyst | ₹449 | `cat-eye-signet-amethyst.jpg` |
| Emerald | ₹449 | `cat-eye-signet-emerald.jpg` |
| Sapphire | ₹449 | `—` |

Images: `cat-eye-signet-amethyst.jpg`, `cat-eye-signet-emerald.jpg`, `cat-eye-signet-sapphire.jpg`

### Watches (6)

Each dial is a standalone product (the Black product keeps the existing `y2k-watch` handle so the import overwrites that product). Checkout remains two variants per product: Prepaid Dispatch (Free Shipping) ₹2,300 / compare-at ₹4,600 and COD (₹150 advance) ₹2,500 / compare-at ₹5,000. The six products appear in the existing `/collections/watches` collection because all keep Type `Watch` and the `watch` tag.

| Product | Handle | SKU (prepaid) | Gallery assets |
|---|---|---|---|
| Y2K Watch — Black | `y2k-watch` | W-01-1P | `black-angle.jpg`, `black-motion.jpg`, `black-box.jpg` |
| Y2K Watch — Cobalt Blue | `y2k-watch-cobalt-blue` | W-01-2P | `cobalt-blue-angle.jpg`, `cobalt-blue-motion.jpg`, `cobalt-blue-box.jpg` |
| Y2K Watch — Rose Mauve | `y2k-watch-rose-mauve` | W-01-3P | `rose-mauve-angle.jpg`, `rose-mauve-motion.jpg`, `rose-mauve-box.jpg` |
| Y2K Watch — Silver Grid | `y2k-watch-silver-grid` | W-01-4P | `silver-grid-angle.jpg`, `silver-grid-motion.jpg`, `silver-grid-box.jpg` |
| Y2K Watch — Wine Red | `y2k-watch-wine-red` | W-01-5P | `wine-red-angle.jpg`, `wine-red-motion.jpg`, `wine-red-box.jpg` |
| Y2K Watch — Rainbow | `y2k-watch-rainbow` | — (source has no SKU) | `rainbow-angle.jpg`, `rainbow-motion.jpg`, `rainbow-box.jpg` |

All 18 generated gallery assets are in `product-images/y2k-watch/`. The three treatments per colour are the cool angled studio view, dark motion-light view, and overhead black presentation-box view. Generated from each existing colourway photo and the owner's three composition references. The accurate existing product photo remains the first gallery image; generated treatments follow it so the true watch stays the lead image.

Import file: `y2k-watch-split-import.csv` (30 rows, 6 products, 12 checkout-tier variants, 6 original lead photos + 18 generated alternates). Set **overwrite products with matching handles**. Wait until the image files are merged to `main` before importing so Shopify can fetch all gallery URLs. This file only changes watch records; it does not import the rest of the catalogue.

### Audio (2)

#### Chrome Wired Earphones (Type-C)
`chrome-earphones-type-c` · ₹1,099 · tags: `earphones, type-c-earphones, premium-drop, type-c-only`

> Type-C only. Not compatible with iPhone 14 and older, or with 3.5mm jack phones. Mirror-polished chrome silver wired earphones with an in-line mic and a matching carry case, plugging straight into USB-C Android phones and iPhone 15 or newer.

#### Pink Chrome Wired Earphones (Type-C)
`pink-chrome-earphones` · ₹1,299 · tags: `earphones, type-c-earphones, premium-drop, type-c-only, pink`

> Type-C only. Not compatible with iPhone 14 and older, or with 3.5mm jack phones. Rose-pink chrome wired earphones with an in-line mic and a matching carry case, plugging straight into USB-C Android phones and iPhone 15 or newer.

| Spec | Value |
|------|-------|
| Design | Chrome in-ear wired earphones with an in-line mic and answer button |
| Material | Chrome-plated housing, tangle-resistant cord, USB Type-C plug |
| Plug | Direct USB Type-C (wired, not wireless — no adapter needed) |
| Finish | Chrome-plated in-ears, tangle-resistant cord, in-line mic + answer button In the box: Matching carry case |

Split into two standalone products (was one product with two colour variants):

| Product | Handle | Price | Image |
|---------|--------|-------|-------|
| Chrome Wired Earphones (Type-C) | `chrome-earphones-type-c` | ₹1,099 | `earphones-chrome-silver.jpg` |
| Pink Chrome Wired Earphones (Type-C) | `pink-chrome-earphones` | ₹1,299 | `earphones-pink-chrome.jpg` |

Both are Type-C only with an in-line mic and a matching carry case.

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

Images: `3-piece-y2k-cyber-set.jpg`, `3-piece-y2k-cyber-set-detail.jpg`

## 3. Image inventory

115 distinct images in use.

| File | Used by |
|------|---------|
| `thorned-romance.jpg` | Thorned Romance |
| `thorned-romance-model.jpg` | Thorned Romance |
| `thorned-romance-rope.jpg` | Thorned Romance |
| `nocturne-cross.jpg` | Nocturne Cross |
| `nocturne-cross-model.jpg` | Nocturne Cross |
| `nocturne-cross-rope.jpg` | Nocturne Cross |
| `scarlet-nova.jpg` | Scarlet Nova |
| `scarlet-nova-model.jpg` | Scarlet Nova |
| `scarlet-nova-rope.jpg` | Scarlet Nova |
| `bracelet-3.jpg` | Deadbolt |
| `bracelet-3-detail.jpg` | Deadbolt |
| `bracelet-2.jpg` | Static Link |
| `bracelet-2-detail.jpg` | Static Link |
| `bracelet-1.jpg` | Chrome Lattice |
| `bracelet-1-detail.jpg` | Chrome Lattice |
| `ring-3.jpg` | Orbit Star |
| `ring-3-detail.jpg` | Orbit Star |
| `ring-2.jpg` | Crimson Web |
| `ring-2-detail.jpg` | Crimson Web |
| `ring-1.jpg` | Heart Halo |
| `ring-1-detail.jpg` | Heart Halo |
| `chain-3.jpg` | Star Sigil |
| `chain-3-model.jpg` | Star Sigil |
| `chain-3-rope.jpg` | Star Sigil |
| `chain-2.jpg` | Hello Kitty Strawberry |
| `chain-2-model.jpg` | Hello Kitty Strawberry |
| `chain-2-rope.jpg` | Hello Kitty Strawberry |
| `chain-1.jpg` | Kitty Milk |
| `chain-1-model.jpg` | Kitty Milk |
| `chain-1-rope.jpg` | Kitty Milk |
| `y2k-watch-black.jpg` | Y2K Watch |
| `y2k-watch-blue.jpg` | Y2K Watch |
| `y2k-watch-pink.jpg` | Y2K Watch |
| `y2k-watch-silver.jpg` | Y2K Watch |
| `y2k-watch-red.jpg` | Y2K Watch |
| `ruby-edge.jpg` | Ruby Edge |
| `ruby-edge-model.jpg` | Ruby Edge |
| `ruby-edge-rope.jpg` | Ruby Edge |
| `earphones-chrome-silver.jpg` | Chrome Wired Earphones (Type-C) |
| `earphones-pink-chrome.jpg` | Pink Chrome Wired Earphones (Type-C) |
| `y2k-chain-bracelet.jpg` | Chrome Link |
| `y2k-chain-bracelet-detail.jpg` | Chrome Link |
| `y2k-heavy-chain-pendant.jpg` | Bonebound Heart |
| `y2k-heavy-chain-pendant-rope.jpg` | Bonebound Heart |
| `y2k-cyber-signet-ring.jpg` | Serpent Cross |
| `y2k-cyber-signet-ring-detail.jpg` | Serpent Cross |
| `3-piece-y2k-cyber-set.jpg` | 3-Piece Y2K Mystery Cyber Set |
| `3-piece-y2k-cyber-set-detail.jpg` | 3-Piece Y2K Mystery Cyber Set |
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
| `heart-claw-choker-detail.jpg` | Heart Claw Choker |
| `sword-heart-couple-ring.jpg` | Heart Sword Couple Ring |
| `sword-heart-couple-ring-detail.jpg` | Heart Sword Couple Ring |
| `sword-heart-couple-pendant.jpg` | Sword Heart Couple Pendant |
| `sword-heart-couple-pendant-detail.jpg` | Sword Heart Couple Pendant |
| `monster-keychain-studio.jpg` | Monster Keychain |
| `monster-keychain-studio-detail.jpg` | Monster Keychain |
| `red-bull-keychain-studio.jpg` | Red Bull Keychain |
| `red-bull-keychain-studio-detail.jpg` | Red Bull Keychain |
| `diet-coke-keychain-studio.jpg` | Diet Coke Keychain |
| `diet-coke-keychain-studio-detail.jpg` | Diet Coke Keychain |
| `marlboro-keychain-studio.jpg` | Marlboro Keychain |
| `marlboro-keychain-studio-detail.jpg` | Marlboro Keychain |
| `choco-chip-keychain-studio.jpg` | Chocobee |
| `choco-chip-keychain-studio-detail.jpg` | Chocobee |
| `wine-flight-keychain-studio.jpg` | Mix Wine Bottle |
| `wine-flight-keychain-studio-detail.jpg` | Mix Wine Bottle |
| `spider-couple-keychains-studio.jpg` | Spider Couple Keychains |
| `spider-couple-keychains-studio-detail.jpg` | Spider Couple Keychains |
| `gta-vi-keychain-studio.jpg` | GTA VI Keychain |
| `gta-vi-keychain-studio-detail.jpg` | GTA VI Keychain |
| `bone-idol-ring.jpg` | Bone Idol |
| `bone-idol-ring-detail.jpg` | Bone Idol |
| `crown-bolt-ring.jpg` | Crown Bolt |
| `crown-bolt-ring-detail.jpg` | Crown Bolt |
| `cross-lock-ring.jpg` | Cross Lock |
| `cross-lock-ring-detail.jpg` | Cross Lock |
| `wyrm-fin-ring.jpg` | Wyrm Fin |
| `wyrm-fin-ring-detail.jpg` | Wyrm Fin |
| `fang-head-ring.jpg` | Fang Head |
| `fang-head-ring-detail.jpg` | Fang Head |
| `cat-eye-signet-amethyst.jpg` | Cat Eye Signet |
| `cat-eye-signet-emerald.jpg` | Cat Eye Signet |
| `cat-eye-signet-sapphire.jpg` | Cat Eye Signet |
| `thornbite-choker.jpg` | Thornbite Choker |
| `thornbite-choker-detail.jpg` | Thornbite Choker |
| `static-cross.jpg` | Static Cross |
| `static-cross-detail.jpg` | Static Cross |
| `paperclip-chain.jpg` | Paperclip Chain |
| `paperclip-chain-detail.jpg` | Paperclip Chain |
| `curb-chain.jpg` | Curb Chain |
| `curb-chain-detail.jpg` | Curb Chain |
| `prism-cluster.jpg` | Prism Bar |
| `prism-cluster-detail.jpg` | Prism Bar |
| `filigree-beast.jpg` | Filigree Beast |
| `filigree-beast-detail.jpg` | Filigree Beast |
| `talon-duo.jpg` | Talon Duo |
| `talon-duo-detail.jpg` | Talon Duo |

## 4. Where the store stands

| | |
|---|---|
| Products in this build | 50 |
| Live on rwnd20s.in today | the 7 from the first drop, the watch, the Type-C earphones and the mystery set |
| Not live yet | everything from rounds 4–13: 5 watch dials, 2 earphone colours, 4 bracelets, 9 rings, all 8 keychains, both couple sets, 2 chokers, 4 chain-only pieces (Static Cross, Paperclip Chain, Curb Chain, Prism Bar), Ruby Edge earrings, Bonebound Heart |
| Theme | new `layout/theme.liquid` + `assets/theme.css` + 5 sections + tile art still have to be pasted into the live theme |
| Images | every product has a hero + hover frame; placeholder art rebuilt |

## 5. Steps to finish the site

**A. Theme files (10 min) — Online Store → Themes → ⋯ → Edit code**
1. `layout/theme.liquid` → replace the whole file.
2. `assets/theme.css` → create/replace. Do not hand-edit it afterwards.
3. `sections/` → add the five section files exactly as named.
4. `assets/` → upload `tile-1…6.webp`, `watch-fallback.webp`, `chain-fallback.webp`, `ring-fallback.webp`, `bracelet-fallback.webp` (the three fallbacks were rebuilt today).
5. Save, hard-refresh, scroll the homepage once to confirm the reveal runs.

**B. Import the catalogue (5 min) — Products → Import**
1. Download `products_export_fixed.csv`.
2. Tick **Overwrite any current products that have the same handle**.
3. Expect 50 products created or updated.

**C. Collections (3 min)** — `chains`, `rings`, `bracelets` exist; add **`keychains`** (tag = `keychains`). The new chokers carry `chokers` so they land in `chains` too.

**D. Spot-check after import (5 min)**
- Y2K Watch → 5 dials, Black as the card image, ₹1,999 / ₹2,199.
- Any chain → Silver Snake Chain + Black Rope Chain, each with its own image.
- Cat Eye Signet → Amethyst + Emerald, each with its own stone.
- Hover any card → the detail frame swaps in.
- SAVE badge prints a number.

**E. Store settings (your side)** — payments + COD with the ₹150 watch advance, India shipping zone, legal pages, domain, favicon, announcement bar.

## 6. Known gaps

1. **Four necklaces have one chain option** — Static Cross, Paperclip Chain, Curb Chain and Prism Bar ship on the silver snake chain only; the Black Rope frames do not exist yet, so each imports as a single variant.
2. **Four frames still read cheap** — the two earphone frames (a coiled cable rather than in-ear chrome), Static Link's clasp and the 3-piece set's red podium. Flagged, not yet re-shot.
3. **Spider Couple Keychains** show two split rings while every other keychain lists trigger clip + split ring.
4. **Chrome Link bracelet** is ₹549 from ₹1,598 (−66%) where its three siblings are from ₹1,098 (−50%).
5. Three frames (Heart Claw Choker, Iced Serpent Cross, Sword Heart Couple Ring) run warmer than the rest.
6. Rounds 4–13 exist only in this repo until step B is done.

## 7. Limited drops added

Two pendants from the customer's lineup photo, both single units — inventory 1, no restock, and the storefront shows a **1 OF 1** badge instead of `DROP 01`:

| Handle | Title | Price | Note |
|---|---|---|---|
| `filigree-beast` | Filigree Beast | ₹399 from ₹649 | openwork wolf head cut out of silver lace, oval paperclip chain |
| `talon-duo` | Talon Duo | ₹399 from ₹649 | silver talon over an engraved plinth with turquoise and coral stones |

The Cat Eye Signet also gained a third stone — **Sapphire** beside Amethyst and Emerald — because the group photo shows a blue one.

## 7b. Renamed in the pass before

Four products were filed as earrings but are pendants — the copy, category and price were already pendant-correct, only the handles and image names said earring.

| Old handle | New handle | Product |
|---|---|---|
| `earring-1` | `scarlet-nova` | Scarlet Nova |
| `earring-2` | `nocturne-cross` | Nocturne Cross |
| `earring-3` | `thorned-romance` | Thorned Romance |
| `y2k-earrings` | `ruby-edge` | Ruby Edge |

## 7c. What changed in the pass before that

**Three more chains from the photo drop** — Paperclip Chain (`paperclip-chain`, ₹599 from ₹1,199), Curb Chain (`curb-chain`, ₹599 from ₹1,199) and Prism Bar (`prism-bar`, ₹549 from ₹1,098), a rectangular pendant paved in red, blue and white crystals.

**Five broken frames rebuilt:**

| Product | What was wrong | Now |
|---|---|---|
| Crimson Web (`ring-2`) | the band rendered as a black blob under a floating face | clean chrome shank, engraved web face, both lit |
| Serpent Cross ring | the serpent relief read as a dollar sign | snake with a visible head coiled around the cross |
| GTA VI Keychain | the cover art was mush, title illegible | "grand theft auto" script and the VI badge legible on the palm-tree artwork |
| Mix Wine Bottle | flat cartoon bottles | five real glass bottles with labels and foil capsules |
| Heart Sword Couple Ring | two mangled rings, sword reduced to antennae | two clean chrome bands, one wrapped by a sword, one crowned by a ruby heart |

Two renders were rejected outright — a skull-charm necklace that came back as a plain cross chain and a ruby cluster that came back as a paved heart — so they were deleted rather than shipped, and they are queued for a re-shoot.

## 8. Earlier in this build

**Eight new products, built from your 22 photos.** Five ring designs, a two-stone signet, a spiked choker and a cross necklace — each rendered on the same black satin in the same chrome language as the rest of the catalogue:

| Product | Handle | Price | From |
|---|---|---|---|
| Bone Idol (skull ring, crimson eyes) | `bone-idol-ring` | ₹399 | ₹799 |
| Crown Bolt (crowned beast crest) | `crown-bolt-ring` | ₹399 | ₹799 |
| Cross Lock (crucifix ring) | `cross-lock-ring` | ₹349 | ₹698 |
| Wyrm Fin (dragon-fin filigree) | `wyrm-fin-ring` | ₹399 | ₹799 |
| Fang Head (wolf-head ring) | `fang-head-ring` | ₹399 | ₹799 |
| Cat Eye Signet — Amethyst · Emerald | `cat-eye-signet` | ₹449 | ₹899 |
| Thornbite Choker (cone spikes, T-bar) | `thornbite-choker` | ₹449 | ₹899 |
| Static Cross (steel cross necklace) | `static-cross` | ₹549 | ₹1,098 |

**Chains no longer read small.** Nine necklaces were re-framed around the charm instead of the full length of chain — Kitty Milk, Hello Kitty Strawberry, Star Sigil, Silver Can, Cobalt Can, Cherry Can, Ivory Carton, Static Cross and Iced Serpent Cross. The pendant is now the subject of the frame rather than a detail lost in the corner.

**Hover works on every product.** Twenty single-frame products got a `-detail` frame — a centred crop on the piece itself, sharpened to hold up at card size. Every card now swaps to a closer view on hover, and the nine re-framed chains got theirs rebuilt from the new crop.

**Placeholders rebuilt.** `image-lab/collection-preview.jpg` is a new editorial still life (snake chain, signet with a crimson stone, curb bracelet, star charm), and the three category fallbacks — `chain-`, `ring-`, `bracelet-fallback.webp` — are crops of it, so a product with no image now falls back to a real photograph instead of old AI art.


---

## Round 18 additions

Three pieces from the brand list that had no listing, plus a sixth watch dial. All
three are 45 cm snake chain, ₹549 from ₹1,598, stock 5, tags
`chains, y2k-chains, under-600, drop-01`, with a hero and a detail frame.

| Product | Handle | Frames | Note |
|---|---|---|---|
| Chrome Heart | `heart-chrome` | `heart-chrome.jpg`, `-detail` | solid mirror-polished heart, no stones |
| Skull Cross | `skull-cross` | `skull-cross.jpg`, `-detail` | chrome skull on a slim steel cross |
| Zombie Fingers Heart | `zombie-fingers-heart` | `zombie-fingers-heart.jpg`, `-detail` | steel heart in skeletal hands, red enamel centre |

**Y2K Watch** gained a sixth dial, `Rainbow` (`y2k-watch-rainbow.jpg`), with the
same two checkout tiers as the other five (`W-01-6P` prepaid ₹1,999 /
`W-01-6C` COD ₹2,199).

**Renamed to the brand's own words:** Kitty Milk (was Milk Drop), Hello Kitty
Strawberry (was Crimson Cup), Chocobee (was OG Choco Chip Charm). Handles are
unchanged so no existing link breaks.
