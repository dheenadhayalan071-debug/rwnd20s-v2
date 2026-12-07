# RWND20s — final image audit

**Snapshot:** 22 November 2026 · branch `arena/20b2e6b3-rwnd20s-v2`  
**Inspected:** all **110 product frames** in `product-images/` plus all **12 theme assets** in `assets/` — every file at full size, one by one, and each one measured (metal warmth, sharpness, subject size) as a second check on the eye.

## 1. The short version

| | Product frames | Theme assets |
|---|---|---|
| **Broken** — cannot launch like this | **28** | **6** |
| Weak — noticeable, I can fix from here | 54 | 1 |
| Minor nit — ship-able | 14 | 2 |
| Clean | 14 | 3 |

**11 items need a clear photo from you.** Everything else I can rebuild from the existing set. The list is in §2, the shooting instructions are in §7, and the full per-file verdicts are in §5.

The three biggest problems are structural, not cosmetic:

1. **The watch frames aren't studio images at all.** All five are hand-held phone photos on bubble wrap with `FOSSIL` printed on the dial, and `y2k-watch-pink.jpg` even has a **white rounded UI card baked into the bottom-right corner**. They're also used for the homepage *Timepieces* tile and the watch fallback.
2. **Four earring products are photographed as necklaces.** Scarlet Nova, Nocturne Cross, Thorned Romance and Ruby Edge are all sold as earrings, but every frame shows the charm hanging from a 45 cm chain. Nothing in frame says earring, and on Thorned Romance the side branches end in mid-air.
3. **The homepage hero is the weakest image I own.** `assets/hero-default.png/.webp` and `tile-mystery.webp` are the 3-piece set composite: red neon backdrop, no clasp on the bracelet, a red blob for the ring.

## 2. What I need you to photograph

Eleven items. One photo each is enough — a phone photo in daylight beats any AI render, because it's the real product.

| # | Product | Frames | What to send me |
|---|---|---|---|
| 1 | **3-Piece Y2K Mystery Cyber Set** (`3-piece-y2k-cyber-set`) | 2 | the three pieces together, then each piece on its own |
| 2 | **Y2K Watch** (`y2k-watch`) | 5 | each dial colour you actually stock, watch face-on in soft daylight, plus one side-on so the bracelet links read |
| 3 | **Spider Couple Keychains** (`spider-couple-keychains`) | 2 | both keyrings hanging, back and front, with the clasp |
| 4 | **Scarlet Nova** (`earring-1`) | 3 | the pair of earrings, and one held next to a coin or ruler for scale |
| 5 | **Nocturne Cross** (`earring-2`) | 3 | the pair on a plain surface, plus one worn so I can see how it fastens |
| 6 | **Thorned Romance** (`earring-3`) | 3 | the pair, and one close enough to see where the thorn branches join |
| 7 | **Ruby Edge** (`y2k-earrings`) | 3 | the pair, and one close-up of the dagger |
| 8 | **Silver Can** (`silver-tonic`) | 3 | a close-up of the printed face, straight on |
| 9 | **Wyrm Fin** (`wyrm-fin-ring`) | 2 | the ring side-on so the band and the fin both show |
| 10 | **Cat Eye Signet** (`cat-eye-signet`) | 2 | amethyst and emerald photographed separately |
| 11 | **Chrome Wired Earphones (TYPE-C)** (`pink-chrome-earphones-type-c`) | 2 | the buds close up, and the cable + plug |

**One question that goes with items 4–7:** are those four actually earrings? The catalogue lists them as earrings with length copy, but every frame I have shows a pendant on a 45 cm chain. If they're earrings I'll shoot and write them as earrings; if they're pendants then four handles need re-typing before import, and that's a five-minute fix on my side. Either answer is fine — I just can't tell from the photos, and I don't want to label a pendant "earring" on a live product page.

If you'd rather not re-shoot everything, **do the first four** (3-piece set, watch, spider keychains, earrings) — those are the ones where I genuinely can't guess what the product is, so no amount of re-rendering fixes them. The rest I can get close without you.

## 3. Everything else I can fix without a photo

I have a queue of re-renders and colour corrections that need nothing from you:

- **Cream metal → chrome.** Twelve chain and bracelet frames measure warm enough to read as bone or beige plastic rather than silver (R−B between 32 and 60 on the highlight pixels). That's a grade, not a re-shoot: `paperclip-chain`, `curb-chain`, `y2k-chain-bracelet`, `bracelet-1`, `bracelet-3`, `thornbite-choker`, `ring-3`, `marlboro-keychain`, `monster-keychain`.
- **Broken fittings.** The flat plate standing in for a clasp on `y2k-chain-bracelet`, the oversized box clasp on `curb-chain`, the melting claw prongs on `heart-claw-choker`, the black band on `ring-1`.
- **Floating loose ends.** The thorn branches on `earring-3`, the stray wire loop behind `red-iced-cross-studio`, the stray star charm in the bottom-right of `static-cross`, the white diamond in `tile-keychains`.
- **The 11 worn shots.** The charm is a few dozen pixels wide in every `-model.jpg`. I can crop hard into the product or drop the frame entirely.
- **The favicon.** 32 px of white smudge — I'll build a clean monogram unless you'd rather send the logo.

## 4. Theme assets

| Asset | Verdict | Note |
|---|---|---|
| `hero-default.png` · `hero-default.webp` | **Broken** | the 3-piece composite — the first image every visitor sees |
| `tile-mystery.webp` | **Broken** | same composite, red curtain, items mushy |
| `tile-timepieces.webp` | **Broken** | hand-held `FOSSIL` watch on bubble wrap |
| `watch-fallback.webp` | **Broken** | same hand photo; it's what shows when a product image 404s |
| `rwnd20s_favicon_32x32.png` | **Broken** | an illegible white smudge at 32 px |
| `tile-audio.webp` | Weak | buds are chrome beans without a nozzle; better exposure than the product frames though |
| `tile-keychains.webp` | Minor | a stray white diamond sits in the bottom-right corner |
| `tile-chains.webp` | Minor | reads more Halloween than fine jewellery, but it's sharp and on-style |
| `chain-fallback.webp` · `bracelet-fallback.webp` · `ring-fallback.webp` | Clean | keep |

## 5. Every file, one line each

110 rows, one per file, in order of severity.

| # | File | Product | Verdict | What's wrong |
|---|---|---|---|---|
| 1 | `3-piece-y2k-cyber-set-detail.jpg` | 3-Piece Y2K Mystery Cyber Set | **Broken** | the composite frame (and its tight crop in the second file): red neon backdrop that shares no light with the rest of the set; the bracelet is a closed chain loop with no clasp, the ring is a red blob, the cross pendant is a sixth of the frame. **`assets/hero-default` and `tile-mystery` use this composition as the homepage hero.** |
| 2 | `3-piece-y2k-cyber-set.jpg` | 3-Piece Y2K Mystery Cyber Set | **Broken** | the composite frame (and its tight crop in the second file): red neon backdrop that shares no light with the rest of the set; the bracelet is a closed chain loop with no clasp, the ring is a red blob, the cross pendant is a sixth of the frame. **`assets/hero-default` and `tile-mystery` use this composition as the homepage hero.** |
| 3 | `cat-eye-signet-amethyst.jpg` | Cat Eye Signet | **Broken** | the shank is kinked where it meets the shoulder and there is a **black gap straight through the band**; the emerald frame is a hue-shifted copy of the amethyst one rather than a second stone. |
| 4 | `cat-eye-signet-emerald.jpg` | Cat Eye Signet | **Broken** | the shank is kinked where it meets the shoulder and there is a **black gap straight through the band**; the emerald frame is a hue-shifted copy of the amethyst one rather than a second stone. |
| 5 | `earring-1-model.jpg` | Scarlet Nova | **Broken** | an **earring** product photographed as a necklace: the charm hangs off a 45 cm chain and nothing in frame says earring. The dagger's tip also has melty drip artefacts. |
| 6 | `earring-1-rope.jpg` | Scarlet Nova | **Broken** | an **earring** product photographed as a necklace: the charm hangs off a 45 cm chain and nothing in frame says earring. The dagger's tip also has melty drip artefacts. |
| 7 | `earring-1.jpg` | Scarlet Nova | **Broken** | an **earring** product photographed as a necklace: the charm hangs off a 45 cm chain and nothing in frame says earring. The dagger's tip also has melty drip artefacts. |
| 8 | `earring-2-model.jpg` | Nocturne Cross | **Broken** | same necklace presentation. The pavé stones are mush and the cross arms read as lumps. |
| 9 | `earring-2-rope.jpg` | Nocturne Cross | **Broken** | same necklace presentation. The pavé stones are mush and the cross arms read as lumps. |
| 10 | `earring-2.jpg` | Nocturne Cross | **Broken** | same necklace presentation. The pavé stones are mush and the cross arms read as lumps. |
| 11 | `earring-3-model.jpg` | Thorned Romance | **Broken** | same necklace presentation. The thorn branches **end in mid-air**, and octagonal links are mixed into the cable chain. |
| 12 | `earring-3-rope.jpg` | Thorned Romance | **Broken** | same necklace presentation. The thorn branches **end in mid-air**, and octagonal links are mixed into the cable chain. |
| 13 | `earring-3.jpg` | Thorned Romance | **Broken** | same necklace presentation. The thorn branches **end in mid-air**, and octagonal links are mixed into the cable chain. |
| 14 | `silver-tonic-model.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 15 | `silver-tonic-rope.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 16 | `silver-tonic.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 17 | `spider-couple-keychains-studio-detail.jpg` | Spider Couple Keychains | **Broken** | two **LEGO minifigures** — blocky toy plastic against satin. Plain split rings only, while the copy promises a trigger clip, and the red figure reads as a hood rather than Spider-Man. |
| 18 | `spider-couple-keychains-studio.jpg` | Spider Couple Keychains | **Broken** | two **LEGO minifigures** — blocky toy plastic against satin. Plain split rings only, while the copy promises a trigger clip, and the red figure reads as a hood rather than Spider-Man. |
| 19 | `wyrm-fin-ring-detail.jpg` | Wyrm Fin | **Broken** | **no ring band is visible anywhere** — it reads as a bent spoon or a shard of metal, not a ring. |
| 20 | `wyrm-fin-ring.jpg` | Wyrm Fin | **Broken** | **no ring band is visible anywhere** — it reads as a bent spoon or a shard of metal, not a ring. |
| 21 | `y2k-earrings-model.jpg` | Ruby Edge | **Broken** | same necklace presentation (Ruby Edge), and the hero and rope frames are near-identical. |
| 22 | `y2k-earrings-rope.jpg` | Ruby Edge | **Broken** | same necklace presentation (Ruby Edge), and the hero and rope frames are near-identical. |
| 23 | `y2k-earrings.jpg` | Ruby Edge | **Broken** | same necklace presentation (Ruby Edge), and the hero and rope frames are near-identical. |
| 24 | `y2k-watch-black.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 25 | `y2k-watch-blue.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 26 | `y2k-watch-pink.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 27 | `y2k-watch-red.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 28 | `y2k-watch-silver.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 29 | `bracelet-1-detail.jpg` | Chrome Lattice | Weak | links read as beige plastic; the detail frame blows out the top row of links. |
| 30 | `bracelet-1.jpg` | Chrome Lattice | Weak | links read as beige plastic; the detail frame blows out the top row of links. |
| 31 | `bracelet-2-detail.jpg` | Static Link | Weak | the clasp is a bent chunk and the links sit grey-green rather than chrome. |
| 32 | `bracelet-2.jpg` | Static Link | Weak | the clasp is a bent chunk and the links sit grey-green rather than chrome. |
| 33 | `bracelet-3-detail.jpg` | Deadbolt | Weak | cream cuban links and a giant rectangular clasp plate that dominates the frame. |
| 34 | `bracelet-3.jpg` | Deadbolt | Weak | cream cuban links and a giant rectangular clasp plate that dominates the frame. |
| 35 | `chain-1-model.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 36 | `chain-1-rope.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. |
| 37 | `chain-1.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. |
| 38 | `chain-2-model.jpg` | Crimson Cup | Weak | the strongest of the charm trio; label slightly soft. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 39 | `chain-3-model.jpg` | Star Sigil | Weak | star points slightly uneven. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 40 | `cobalt-tonic-model.jpg` | Cobalt Can | Weak | star charm clipped by the top edge in the rope frame. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 41 | `crown-bolt-ring-detail.jpg` | Crown Bolt | Weak | reads as a **brooch or pendant** — no band is visible, so nothing tells you it's a ring. |
| 42 | `crown-bolt-ring.jpg` | Crown Bolt | Weak | reads as a **brooch or pendant** — no band is visible, so nothing tells you it's a ring. |
| 43 | `curb-chain-detail.jpg` | Curb Chain | Weak | same cream cast; the box clasp is oversized and floats off the last link. |
| 44 | `curb-chain.jpg` | Curb Chain | Weak | same cream cast; the box clasp is oversized and floats off the last link. |
| 45 | `diet-coke-keychain-studio-detail.jpg` | Diet Coke Keychain | Weak | the label reads **`Diel Coke`** and wraps the wrong way; the can is a squashed cone; the split ring is oversized. |
| 46 | `diet-coke-keychain-studio.jpg` | Diet Coke Keychain | Weak | the label reads **`Diel Coke`** and wraps the wrong way; the can is a squashed cone; the split ring is oversized. |
| 47 | `heart-claw-choker-detail.jpg` | Heart Claw Choker | Weak | the claw prongs melt into the stone and the chain kinks at the clasp. |
| 48 | `heart-claw-choker.jpg` | Heart Claw Choker | Weak | the claw prongs melt into the stone and the chain kinks at the clasp. |
| 49 | `iced-serpent-cross-rope.jpg` | Iced Serpent Cross | Weak | stones are mush and the cross loses its arms in the glare. |
| 50 | `iced-serpent-cross-studio.jpg` | Iced Serpent Cross | Weak | stones are mush and the cross loses its arms in the glare. |
| 51 | `ivory-carton-model.jpg` | Ivory Carton | Weak | the pack reads warm ivory rather than white. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 52 | `marlboro-keychain-studio-detail.jpg` | Marlboro Keychain | Weak | the pack reads **ivory rather than white**, and the star charm attaches at an impossible angle. Warmest frame in the catalogue (R−B 79). |
| 53 | `marlboro-keychain-studio.jpg` | Marlboro Keychain | Weak | the pack reads **ivory rather than white**, and the star charm attaches at an impossible angle. Warmest frame in the catalogue (R−B 79). |
| 54 | `monster-keychain-studio-detail.jpg` | Monster Keychain | Weak | `MONSTER ENERGY` lettering is warped and the claw charm is fused into the trigger clip. |
| 55 | `monster-keychain-studio.jpg` | Monster Keychain | Weak | `MONSTER ENERGY` lettering is warped and the claw charm is fused into the trigger clip. |
| 56 | `paperclip-chain-detail.jpg` | Paperclip Chain | Weak | the links read **cream/bone rather than chrome**, one link renders as a flat plate, and the chain kinks. |
| 57 | `paperclip-chain.jpg` | Paperclip Chain | Weak | the links read **cream/bone rather than chrome**, one link renders as a flat plate, and the chain kinks. |
| 58 | `pink-iced-cross-rope.jpg` | Pink Iced Cross | Weak | cross arms lumpy, individual stones indistinct. |
| 59 | `pink-iced-cross-studio.jpg` | Pink Iced Cross | Weak | cross arms lumpy, individual stones indistinct. |
| 60 | `prism-cluster-detail.jpg` | Prism Bar | Weak | the stones read as candy blobs and the pendant bulges into a barrel instead of a clean bar. |
| 61 | `prism-cluster.jpg` | Prism Bar | Weak | the stones read as candy blobs and the pendant bulges into a barrel instead of a clean bar. |
| 62 | `red-bull-keychain-studio-detail.jpg` | Red Bull Keychain | Weak | the charm and the clip overlap into one mass and the can is squashed. |
| 63 | `red-bull-keychain-studio.jpg` | Red Bull Keychain | Weak | the charm and the clip overlap into one mass and the can is squashed. |
| 64 | `red-iced-cross-rope.jpg` | Red Iced Cross | Weak | lumpy arms, plus a loose wire loop floating behind the cross that reads as a second chain. |
| 65 | `red-iced-cross-studio.jpg` | Red Iced Cross | Weak | lumpy arms, plus a loose wire loop floating behind the cross that reads as a second chain. |
| 66 | `ring-1-detail.jpg` | Heart Halo | Weak | the band renders **black** instead of chrome and the heart reads as a plastic gem. |
| 67 | `ring-1.jpg` | Heart Halo | Weak | the band renders **black** instead of chrome and the heart reads as a plastic gem. |
| 68 | `ring-3-detail.jpg` | Orbit Star | Weak | the star is small and badge-like, and the metal is warm/brassy (measured R−B 66 — one of the warmest frames in the set). |
| 69 | `ring-3.jpg` | Orbit Star | Weak | the star is small and badge-like, and the metal is warm/brassy (measured R−B 66 — one of the warmest frames in the set). |
| 70 | `scarlet-tonic-model.jpg` | Cherry Can | Weak | the rope frame prints the label mirrored, and the can tapers conically. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 71 | `sword-heart-couple-pendant-detail.jpg` | Sword Heart Couple Pendant | Weak | the second pendant is half the size of the first and the sword floats free of the ring. |
| 72 | `sword-heart-couple-pendant.jpg` | Sword Heart Couple Pendant | Weak | the second pendant is half the size of the first and the sword floats free of the ring. |
| 73 | `sword-heart-couple-ring-detail.jpg` | Heart Sword Couple Ring | Weak | the band is engraved in the detail frame and plain in the hero, so the two frames disagree. |
| 74 | `sword-heart-couple-ring.jpg` | Heart Sword Couple Ring | Weak | the band is engraved in the detail frame and plain in the hero, so the two frames disagree. |
| 75 | `thornbite-choker-detail.jpg` | Thornbite Choker | Weak | chain reads cream; the T-bar closure is a flat plate; the spikes sit at random angles rather than evenly round the arc. |
| 76 | `thornbite-choker.jpg` | Thornbite Choker | Weak | chain reads cream; the T-bar closure is a flat plate; the spikes sit at random angles rather than evenly round the arc. |
| 77 | `y2k-chain-bracelet-detail.jpg` | Chrome Link | Weak | plastic-looking oval links; the clasp is a flat plate with a slot in it, which isn't a real fitting. |
| 78 | `y2k-chain-bracelet.jpg` | Chrome Link | Weak | plastic-looking oval links; the clasp is a flat plate with a slot in it, which isn't a real fitting. |
| 79 | `y2k-earphones-pink.jpg` | Chrome Wired Earphones (TYPE-C) | Weak | the buds are chrome beans with **no nozzle and no speaker mesh**; the Type-C plug is a flat slab and the cable is flat plastic. ₹999–₹2,998 product on the weakest frame in its price band. |
| 80 | `y2k-earphones-silver.jpg` | Chrome Wired Earphones (TYPE-C) | Weak | the buds are chrome beans with **no nozzle and no speaker mesh**; the Type-C plug is a flat slab and the cable is flat plastic. ₹999–₹2,998 product on the weakest frame in its price band. |
| 81 | `y2k-heavy-chain-pendant-rope.jpg` | Bonebound Heart | Weak | Bonebound Heart: the pendant reads as a Halloween decoration — pavé halo, red heart, a spike through it — and the two frames show **different chains**, so it's unclear which one ships. |
| 82 | `y2k-heavy-chain-pendant.jpg` | Bonebound Heart | Weak | Bonebound Heart: the pendant reads as a Halloween decoration — pavé halo, red heart, a spike through it — and the two frames show **different chains**, so it's unclear which one ships. |
| 83 | `chain-2-rope.jpg` | Crimson Cup | Minor | the strongest of the charm trio; label slightly soft. |
| 84 | `chain-2.jpg` | Crimson Cup | Minor | the strongest of the charm trio; label slightly soft. |
| 85 | `chain-3-rope.jpg` | Star Sigil | Minor | star points slightly uneven. |
| 86 | `chain-3.jpg` | Star Sigil | Minor | star points slightly uneven. |
| 87 | `cobalt-tonic-rope.jpg` | Cobalt Can | Minor | star charm clipped by the top edge in the rope frame. |
| 88 | `cobalt-tonic.jpg` | Cobalt Can | Minor | star charm clipped by the top edge in the rope frame. |
| 89 | `ivory-carton-rope.jpg` | Ivory Carton | Minor | the pack reads warm ivory rather than white. |
| 90 | `ivory-carton.jpg` | Ivory Carton | Minor | the pack reads warm ivory rather than white. |
| 91 | `scarlet-tonic-rope.jpg` | Cherry Can | Minor | the rope frame prints the label mirrored, and the can tapers conically. |
| 92 | `scarlet-tonic.jpg` | Cherry Can | Minor | the rope frame prints the label mirrored, and the can tapers conically. |
| 93 | `static-cross-detail.jpg` | Static Cross | Minor | a stray star charm drifts into the bottom-right of the hero, and the metal is a touch warm. |
| 94 | `static-cross.jpg` | Static Cross | Minor | a stray star charm drifts into the bottom-right of the hero, and the metal is a touch warm. |
| 95 | `y2k-cyber-signet-ring-detail.jpg` | Serpent Cross | Minor | the snake now has a head and scales, but the band is black in the detail frame and bright in the hero. |
| 96 | `y2k-cyber-signet-ring.jpg` | Serpent Cross | Minor | the snake now has a head and scales, but the band is black in the detail frame and bright in the hero. |
| 97 | `bone-idol-ring-detail.jpg` | Bone Idol | Clean | — |
| 98 | `bone-idol-ring.jpg` | Bone Idol | Clean | — |
| 99 | `choco-chip-keychain-studio-detail.jpg` | OG Choco Chip Charm | Clean | — |
| 100 | `choco-chip-keychain-studio.jpg` | OG Choco Chip Charm | Clean | — |
| 101 | `cross-lock-ring-detail.jpg` | Cross Lock | Clean | — |
| 102 | `cross-lock-ring.jpg` | Cross Lock | Clean | — |
| 103 | `fang-head-ring-detail.jpg` | Fang Head | Clean | — |
| 104 | `fang-head-ring.jpg` | Fang Head | Clean | — |
| 105 | `gta-vi-keychain-studio-detail.jpg` | GTA VI Keychain | Clean | — |
| 106 | `gta-vi-keychain-studio.jpg` | GTA VI Keychain | Clean | — |
| 107 | `ring-2-detail.jpg` | Crimson Web | Clean | — |
| 108 | `ring-2.jpg` | Crimson Web | Clean | — |
| 109 | `wine-flight-keychain-studio-detail.jpg` | Mix Wine Bottle | Clean | — |
| 110 | `wine-flight-keychain-studio.jpg` | Mix Wine Bottle | Clean | — |

## 6. Why the "weak" pile is bigger than you'd expect

Most of it is one systematic thing: the warm amber key light pushes the silver far enough that it reads cream in flat areas. It looked fine per-frame and only shows up when you flip through all 110 side by side. It's a single grade pass plus about a dozen targeted re-renders, not 54 separate problems.

## 7. How to shoot the eleven

- **One item per photo.** Whole item inside the frame, nothing cut off at the edges.
- **Plain background.** White paper, grey card, or a wooden table. No coloured light, no coloured cloth — I'll put it on the satin myself.
- **Daylight, flash off.** Beside a window is perfect. No overhead tungsten, no ring light.
- **Three angles per item** if it's quick: face-on, 45°, and the clasp or fastener. For the watch, one straight-on dial shot per colour.
- **Chains:** lay them out full length rather than coiled, so I can count links and see the link profile. Include the clasp end.
- **Branded charms:** one straight-on shot of the printed face, so the lettering is crisp enough to reproduce.
- **Name the files** with the handle — `paperclip-chain-1.jpg`, `y2k-watch-blue-1.jpg` — or just drop them all in one folder and tell me which is which. Original files, not screenshots of the phone gallery.

Drop them in the same Drive folder and I'll take it from there.

## 8. What happens when they arrive

1. I re-grade or re-render every frame the audit calls broken or weak — 82 product files plus the theme assets.
2. Any frame I can't fix honestly gets **deleted** rather than shipped, the same way the skull charm and ruby cluster were dropped this round.
3. `products_export_fixed.csv` image references, `PRODUCT-LIST.md`, `IMAGES.md` and `DEPLOY.md` get updated in the same commit, then the CSV is merged so the import link stays correct.

Nothing in this audit blocks the CSV from importing — every handle has a hero and a hover frame, and no file is missing. It blocks the store from *looking* finished.
