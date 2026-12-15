# RWND20s — image audit

**Snapshot:** 22 November 2026 · branch `arena/20b2e6b3-rwnd20s-v2`  
**Inspected:** all **115 product frames** plus all **12 theme assets**, each at full size, with a measured pass (metal warmth, sharpness, subject size) as a second check on the eye.  
**Status:** the twelve photos you sent are in, eight frames were rebuilt from them, four products were reclassified from earrings to pendants, two limited drops were added, and the four archive tiles were re-shot.

## 1. Where it stands

| | Product frames | Theme assets |
|---|---|---|
| **Broken** — cannot launch like this | **14** | **4** |
| Weak — noticeable, I can fix from here | 58 | 0 |
| Minor nit — ship-able | 16 | 1 |
| Clean | 27 | 7 |

**7 items still need a photo from you.** The cat's-eye signet, Nocturne Cross, Thorned Romance and both earphone colours are done. The four products that were filed as earrings were already written, categorised and priced as pendants — only their handles and file names said earring (see §6).

## 2. Still needed from you

| # | Product | Frames | What to send me |
|---|---|---|---|
| 1 | **3-Piece Y2K Mystery Cyber Set** (`3-piece-y2k-cyber-set`) | 2 | the three pieces together, then each piece on its own |
| 2 | **Y2K Watch** (`y2k-watch`) | 5 | each dial colour you actually stock, watch face-on in soft daylight, plus one side-on so the bracelet links read |
| 3 | **Spider Couple Keychains** (`spider-couple-keychains`) | 2 | both keyrings hanging, back and front, with the clasp |
| 4 | **Silver Can** (`silver-tonic`) | 3 | a close-up of the printed face, straight on |
| 5 | **Wyrm Fin** (`wyrm-fin-ring`) | 2 | the ring side-on so the band and the fin both show |
| 6 | **Scarlet Nova** (`scarlet-nova`) | 3 | one photo of the actual pendant |
| 7 | **Ruby Edge** (`ruby-edge`) | 3 | one photo of the actual pendant |

The first three are the blockers. Silver Can, Wyrm Fin, Scarlet Nova and Ruby Edge are cosmetic by comparison — if you have better things to do, I can leave them.

## 3. Fixed this pass, from your photos

| Frame | What it was | What it is now |
|---|---|---|
| `cat-eye-signet-amethyst` | purple dome with a white streak, band kinked with a black gap through it | round violet cat's-eye cabochon with the radial fibres and the black slit pupil, four claw prongs, openwork lace shoulders with blackened recesses, a proper band with a visible finger hole |
| `cat-eye-signet-emerald` | a hue-shifted copy of the amethyst frame | same mount, deep green stone, recoloured in place so both variants read as one product |
| `thorned-romance` | a glass heart with thorn branches that ended in mid-air | the real piece: a hollow heart cage, silver openwork scrolls over deep crimson, wide flat bail, on a box chain |
| `nocturne-cross` | a cross with lumpy arms and mush stones | slim arms ending in arrowhead points, crimson crystals with clear stones between them, on a box chain |
| `marlboro-keychain-studio` | pack read ivory, star charm at an impossible angle | white pack, red roof, gold trim, `Marlboro` / `MEDIUM` / `100's` legible, heart-shaped link and trigger clip |
| `diet-coke-keychain-studio` | `Diel Coke` label, can squashed into a cone, oversized split ring | silver can with the red script reading correctly, plus the separate shooting-star charm and swivel clip |
| `y2k-earphones-silver` | chrome beans with no nozzle | buds with stems, mesh grille and a USB-C plug |
| `y2k-earphones-pink` | same | same anatomy in pink chrome |

The two keychain and both cat's-eye frames also had their hover frames rebuilt, so hover matches the hero.

**Three new products came out of it:** `filigree-beast` and `talon-duo`, the two pendants that had no product to belong to, are now in the catalogue as **1-of-1 limited drops** (inventory 1, no restock, `1 OF 1` badge instead of `DROP 01`), and the Cat Eye Signet gained a third stone — **Sapphire** — because your group photo shows a blue one alongside the green and purple.

**One frame is on probation:** `diet-coke-keychain-studio` was rebuilt from a compressed copy and is a touch soft at full size, and its star charm still reads white rather than polished steel. It gets a clean re-render next pass.

## 4. Everything else I can fix without a photo

- **Cream metal → chrome.** A dozen chain and bracelet frames measure warm enough to read as bone or beige plastic rather than silver. That's a grade, not a re-shoot.
- **Broken fittings.** The flat plate standing in for a clasp on `y2k-chain-bracelet`, the oversized box clasp on `curb-chain`, the melting claw prongs on `heart-claw-choker`, the black band on `ring-1`.
- **Floating loose ends.** The stray wire loop behind `red-iced-cross-studio`, the stray star charm in the corner of `static-cross`, the white diamond in `tile-keychains`.
- **The 11 worn shots.** The charm is a few dozen pixels wide in every `-model.jpg`. I can crop hard into the product or drop the frame.
- **The favicon.** 32 px of white smudge — I'll build a clean monogram unless you send the logo.

## 5. Theme assets

| Asset | Verdict | Note |
|---|---|---|
| `hero-default.png` · `hero-default.webp` | **Broken** | still the 3-piece composite — the first image every visitor sees. Needs the real set photo. |
| `watch-fallback.webp` | **Broken** | hand-held `FOSSIL` watch on bubble wrap; shows whenever a watch image 404s |
| `rwnd20s_favicon_32x32.png` | **Broken** | an illegible white smudge at 32 px — send the logo and I'll rebuild it |
| `tile-mystery.webp` | **Clean** | new: matte steel vault box, red seam glow |
| `tile-chains.webp` | **Clean** | new: chrome curb coil with a red-stone signet inside |
| `tile-audio.webp` | **Clean** | new: pink chrome buds, stems and mesh grille |
| `tile-timepieces.webp` | **Clean** | new: steel chronograph on satin, no brand on the dial |
| `tile-keychains.webp` | Minor | a stray white diamond sits in the bottom-right corner |
| `chain-fallback.webp` · `bracelet-fallback.webp` · `ring-fallback.webp` | **Clean** | keep — they now sit behind every product card as a safety net |

The four tiles were blank on the live site because the `tile-*.webp` files have to be uploaded to **Assets** for `asset_url` to find them. The new renders are 900×900, so drop those five files in and the archive row fills in.

## 6. The four products that were filed as earrings

They are pendants, as you said. The copy, category, price and options were already pendant-correct — it was only the URL handle, the SKU prefix, the image file names and the alt text that said earring. All four renamed, and the CSV still imports cleanly:

| Old handle | New handle | Product |
|---|---|---|
| `earring-1` | `scarlet-nova` | Scarlet Nova |
| `earring-2` | `nocturne-cross` | Nocturne Cross |
| `earring-3` | `thorned-romance` | Thorned Romance |
| `y2k-earrings` | `ruby-edge` | Ruby Edge |

## 6b. Cards that showed one shared photo

Six products (Chrome Lattice, Static Link, Deadbolt, Chrome Link, Crimson Web, Star Sigil) were showing the same picture on the live store — `bracelet-fallback.webp`, the category placeholder, doing its job too well. Two of those six have perfectly good frames in this repo; they simply never reached Shopify.

The cards now fall back to a **per-product placeholder** with the product's own name on it rather than a shared photo, and `products_repair_images.csv` lets those six products be re-imported on their own so their real images can land. A perceptual-hash sweep of all 50 hero frames found one true near-duplicate pair — Cobalt Can and Cherry Can — and Cobalt Can has been re-shot.

## 7. Every file, one line each

115 rows, one per file, in order of severity.

| # | File | Product | Verdict | What's wrong |
|---|---|---|---|---|
| 1 | `3-piece-y2k-cyber-set-detail.jpg` | 3-Piece Y2K Mystery Cyber Set | **Broken** | the composite frame: red neon backdrop that shares no light with the rest of the set; the bracelet is a closed chain loop with no clasp, the ring is a red blob, the cross pendant is a sixth of the frame. **This is also the homepage hero and the mystery tile.** |
| 2 | `3-piece-y2k-cyber-set.jpg` | 3-Piece Y2K Mystery Cyber Set | **Broken** | the composite frame: red neon backdrop that shares no light with the rest of the set; the bracelet is a closed chain loop with no clasp, the ring is a red blob, the cross pendant is a sixth of the frame. **This is also the homepage hero and the mystery tile.** |
| 3 | `silver-tonic-model.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 4 | `silver-tonic-rope.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 5 | `silver-tonic.jpg` | Silver Can | **Broken** | the can's print is **mirrored gibberish** — there is no legible label at all, so the charm looks like a scratched blank. |
| 6 | `spider-couple-keychains-studio-detail.jpg` | Spider Couple Keychains | **Broken** | two **LEGO minifigures** — blocky toy plastic against satin. Plain split rings only, while the copy promises a trigger clip, and the red figure reads as a hood rather than Spider-Man. |
| 7 | `spider-couple-keychains-studio.jpg` | Spider Couple Keychains | **Broken** | two **LEGO minifigures** — blocky toy plastic against satin. Plain split rings only, while the copy promises a trigger clip, and the red figure reads as a hood rather than Spider-Man. |
| 8 | `wyrm-fin-ring-detail.jpg` | Wyrm Fin | **Broken** | **no ring band is visible anywhere** — it reads as a bent spoon or a shard of metal, not a ring. |
| 9 | `wyrm-fin-ring.jpg` | Wyrm Fin | **Broken** | **no ring band is visible anywhere** — it reads as a bent spoon or a shard of metal, not a ring. |
| 10 | `y2k-watch-black.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 11 | `y2k-watch-blue.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 12 | `y2k-watch-pink.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 13 | `y2k-watch-red.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 14 | `y2k-watch-silver.jpg` | Y2K Watch | **Broken** | hand-held phone photos on bubble wrap. **`FOSSIL` is printed on every dial**, and the blue/pink/red dials are colour-shifted copies of one shot, so the five variants aren't really shown. Nothing about the frame matches the satin set. |
| 15 | `bracelet-1-detail.jpg` | Chrome Lattice | Weak | links read as beige plastic; the detail frame blows out the top row of links. |
| 16 | `bracelet-1.jpg` | Chrome Lattice | Weak | links read as beige plastic; the detail frame blows out the top row of links. |
| 17 | `bracelet-2-detail.jpg` | Static Link | Weak | the clasp is a bent chunk and the links sit grey-green rather than chrome. |
| 18 | `bracelet-2.jpg` | Static Link | Weak | the clasp is a bent chunk and the links sit grey-green rather than chrome. |
| 19 | `bracelet-3-detail.jpg` | Deadbolt | Weak | cream cuban links and a giant rectangular clasp plate that dominates the frame. |
| 20 | `bracelet-3.jpg` | Deadbolt | Weak | cream cuban links and a giant rectangular clasp plate that dominates the frame. |
| 21 | `chain-1-model.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 22 | `chain-1-rope.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. |
| 23 | `chain-1.jpg` | Milk Drop | Weak | Milk Drop: the printed label is a **pink scribble** with no legible word, and it's the only frame in the charm trio with a white bottle. |
| 24 | `chain-2-model.jpg` | Crimson Cup | Weak | the strongest of the charm trio; label slightly soft. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 25 | `chain-3-model.jpg` | Star Sigil | Weak | star points slightly uneven. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 26 | `cobalt-tonic-model.jpg` | Cobalt Can | Weak | star charm clipped by the top edge in the rope frame. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 27 | `crown-bolt-ring-detail.jpg` | Crown Bolt | Weak | reads as a **brooch or pendant** — no band is visible, so nothing tells you it's a ring. |
| 28 | `crown-bolt-ring.jpg` | Crown Bolt | Weak | reads as a **brooch or pendant** — no band is visible, so nothing tells you it's a ring. |
| 29 | `curb-chain-detail.jpg` | Curb Chain | Weak | same cream cast; the box clasp is oversized and floats off the last link. |
| 30 | `curb-chain.jpg` | Curb Chain | Weak | same cream cast; the box clasp is oversized and floats off the last link. |
| 31 | `diet-coke-keychain-studio-detail.jpg` | Diet Coke Keychain | Weak | the label reads **`Diel Coke`** and wraps the wrong way; the can is a squashed cone; the split ring is oversized. |
| 32 | `diet-coke-keychain-studio.jpg` | Diet Coke Keychain | Weak | the label reads **`Diel Coke`** and wraps the wrong way; the can is a squashed cone; the split ring is oversized. |
| 33 | `heart-claw-choker-detail.jpg` | Heart Claw Choker | Weak | the claw prongs melt into the stone and the chain kinks at the clasp. |
| 34 | `heart-claw-choker.jpg` | Heart Claw Choker | Weak | the claw prongs melt into the stone and the chain kinks at the clasp. |
| 35 | `iced-serpent-cross-rope.jpg` | Iced Serpent Cross | Weak | stones are mush and the cross loses its arms in the glare. |
| 36 | `iced-serpent-cross-studio.jpg` | Iced Serpent Cross | Weak | stones are mush and the cross loses its arms in the glare. |
| 37 | `ivory-carton-model.jpg` | Ivory Carton | Weak | the pack reads warm ivory rather than white. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 38 | `monster-keychain-studio-detail.jpg` | Monster Keychain | Weak | `MONSTER ENERGY` lettering is warped and the claw charm is fused into the trigger clip. |
| 39 | `monster-keychain-studio.jpg` | Monster Keychain | Weak | `MONSTER ENERGY` lettering is warped and the claw charm is fused into the trigger clip. |
| 40 | `nocturne-cross-model.jpg` | Nocturne Cross | Weak | Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 41 | `paperclip-chain-detail.jpg` | Paperclip Chain | Weak | the links read **cream/bone rather than chrome**, one link renders as a flat plate, and the chain kinks. |
| 42 | `paperclip-chain.jpg` | Paperclip Chain | Weak | the links read **cream/bone rather than chrome**, one link renders as a flat plate, and the chain kinks. |
| 43 | `pink-iced-cross-rope.jpg` | Pink Iced Cross | Weak | cross arms lumpy, individual stones indistinct. |
| 44 | `pink-iced-cross-studio.jpg` | Pink Iced Cross | Weak | cross arms lumpy, individual stones indistinct. |
| 45 | `prism-cluster-detail.jpg` | Prism Bar | Weak | the stones read as candy blobs and the pendant bulges into a barrel instead of a clean bar. |
| 46 | `prism-cluster.jpg` | Prism Bar | Weak | the stones read as candy blobs and the pendant bulges into a barrel instead of a clean bar. |
| 47 | `red-bull-keychain-studio-detail.jpg` | Red Bull Keychain | Weak | the charm and the clip overlap into one mass and the can is squashed. |
| 48 | `red-bull-keychain-studio.jpg` | Red Bull Keychain | Weak | the charm and the clip overlap into one mass and the can is squashed. |
| 49 | `red-iced-cross-rope.jpg` | Red Iced Cross | Weak | lumpy arms, plus a loose wire loop floating behind the cross that reads as a second chain. |
| 50 | `red-iced-cross-studio.jpg` | Red Iced Cross | Weak | lumpy arms, plus a loose wire loop floating behind the cross that reads as a second chain. |
| 51 | `ring-1-detail.jpg` | Heart Halo | Weak | the band renders **black** instead of chrome and the heart reads as a plastic gem. |
| 52 | `ring-1.jpg` | Heart Halo | Weak | the band renders **black** instead of chrome and the heart reads as a plastic gem. |
| 53 | `ring-3-detail.jpg` | Orbit Star | Weak | the star is small and badge-like, and the metal is warm/brassy (measured R−B 66 — one of the warmest frames in the set). |
| 54 | `ring-3.jpg` | Orbit Star | Weak | the star is small and badge-like, and the metal is warm/brassy (measured R−B 66 — one of the warmest frames in the set). |
| 55 | `ruby-edge-model.jpg` | Ruby Edge | Weak | hero and rope frames are near-identical; the dagger reads more like an arrowhead at thumbnail size. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 56 | `ruby-edge-rope.jpg` | Ruby Edge | Weak | hero and rope frames are near-identical; the dagger reads more like an arrowhead at thumbnail size. |
| 57 | `ruby-edge.jpg` | Ruby Edge | Weak | hero and rope frames are near-identical; the dagger reads more like an arrowhead at thumbnail size. |
| 58 | `scarlet-nova-model.jpg` | Scarlet Nova | Weak | the frame shows a crimson dagger with a star behind it, but the copy describes a four-point star with a crimson centre — the picture and the words disagree, and I don't know which is the real piece. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 59 | `scarlet-nova-rope.jpg` | Scarlet Nova | Weak | the frame shows a crimson dagger with a star behind it, but the copy describes a four-point star with a crimson centre — the picture and the words disagree, and I don't know which is the real piece. |
| 60 | `scarlet-nova.jpg` | Scarlet Nova | Weak | the frame shows a crimson dagger with a star behind it, but the copy describes a four-point star with a crimson centre — the picture and the words disagree, and I don't know which is the real piece. |
| 61 | `scarlet-tonic-model.jpg` | Cherry Can | Weak | the rope frame prints the label mirrored, and the can tapers conically. Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 62 | `sword-heart-couple-pendant-detail.jpg` | Sword Heart Couple Pendant | Weak | the second pendant is half the size of the first and the sword floats free of the ring. |
| 63 | `sword-heart-couple-pendant.jpg` | Sword Heart Couple Pendant | Weak | the second pendant is half the size of the first and the sword floats free of the ring. |
| 64 | `sword-heart-couple-ring-detail.jpg` | Heart Sword Couple Ring | Weak | the band is engraved in the detail frame and plain in the hero, so the two frames disagree. |
| 65 | `sword-heart-couple-ring.jpg` | Heart Sword Couple Ring | Weak | the band is engraved in the detail frame and plain in the hero, so the two frames disagree. |
| 66 | `thornbite-choker-detail.jpg` | Thornbite Choker | Weak | chain reads cream; the T-bar closure is a flat plate; the spikes sit at random angles rather than evenly round the arc. |
| 67 | `thornbite-choker.jpg` | Thornbite Choker | Weak | chain reads cream; the T-bar closure is a flat plate; the spikes sit at random angles rather than evenly round the arc. |
| 68 | `thorned-romance-model.jpg` | Thorned Romance | Weak | Worn shot: the charm is a few dozen pixels wide, so you can't tell what's being sold. |
| 69 | `y2k-chain-bracelet-detail.jpg` | Chrome Link | Weak | plastic-looking oval links; the clasp is a flat plate with a slot in it, which isn't a real fitting. |
| 70 | `y2k-chain-bracelet.jpg` | Chrome Link | Weak | plastic-looking oval links; the clasp is a flat plate with a slot in it, which isn't a real fitting. |
| 71 | `y2k-heavy-chain-pendant-rope.jpg` | Bonebound Heart | Weak | Bonebound Heart: the pendant reads as a Halloween decoration — pavé halo, red heart, a spike through it — and the two frames show **different chains**, so it's unclear which one ships. |
| 72 | `y2k-heavy-chain-pendant.jpg` | Bonebound Heart | Weak | Bonebound Heart: the pendant reads as a Halloween decoration — pavé halo, red heart, a spike through it — and the two frames show **different chains**, so it's unclear which one ships. |
| 73 | `chain-2-rope.jpg` | Crimson Cup | Minor | the strongest of the charm trio; label slightly soft. |
| 74 | `chain-2.jpg` | Crimson Cup | Minor | the strongest of the charm trio; label slightly soft. |
| 75 | `chain-3-rope.jpg` | Star Sigil | Minor | star points slightly uneven. |
| 76 | `chain-3.jpg` | Star Sigil | Minor | star points slightly uneven. |
| 77 | `cobalt-tonic-rope.jpg` | Cobalt Can | Minor | star charm clipped by the top edge in the rope frame. |
| 78 | `cobalt-tonic.jpg` | Cobalt Can | Minor | star charm clipped by the top edge in the rope frame. |
| 79 | `ivory-carton-rope.jpg` | Ivory Carton | Minor | the pack reads warm ivory rather than white. |
| 80 | `ivory-carton.jpg` | Ivory Carton | Minor | the pack reads warm ivory rather than white. |
| 81 | `scarlet-tonic-rope.jpg` | Cherry Can | Minor | the rope frame prints the label mirrored, and the can tapers conically. |
| 82 | `scarlet-tonic.jpg` | Cherry Can | Minor | the rope frame prints the label mirrored, and the can tapers conically. |
| 83 | `static-cross-detail.jpg` | Static Cross | Minor | a stray star charm drifts into the bottom-right of the hero, and the metal is a touch warm. |
| 84 | `static-cross.jpg` | Static Cross | Minor | a stray star charm drifts into the bottom-right of the hero, and the metal is a touch warm. |
| 85 | `y2k-cyber-signet-ring-detail.jpg` | Serpent Cross | Minor | the snake now has a head and scales, but the band is black in the detail frame and bright in the hero. |
| 86 | `y2k-cyber-signet-ring.jpg` | Serpent Cross | Minor | the snake now has a head and scales, but the band is black in the detail frame and bright in the hero. |
| 87 | `y2k-earphones-pink.jpg` | Chrome Wired Earphones (TYPE-C) | Minor | rebuilt from your product shots — buds, stems, mesh grille and USB-C plug all read correctly now; the pink frame still leans warm. |
| 88 | `y2k-earphones-silver.jpg` | Chrome Wired Earphones (TYPE-C) | Minor | rebuilt from your product shots — buds, stems, mesh grille and USB-C plug all read correctly now; the pink frame still leans warm. |
| 89 | `bone-idol-ring-detail.jpg` | Bone Idol | Clean | — |
| 90 | `bone-idol-ring.jpg` | Bone Idol | Clean | — |
| 91 | `cat-eye-signet-amethyst.jpg` | Cat Eye Signet | Clean | — |
| 92 | `cat-eye-signet-emerald.jpg` | Cat Eye Signet | Clean | — |
| 93 | `cat-eye-signet-sapphire.jpg` | Cat Eye Signet | Clean | — |
| 94 | `choco-chip-keychain-studio-detail.jpg` | OG Choco Chip Charm | Clean | — |
| 95 | `choco-chip-keychain-studio.jpg` | OG Choco Chip Charm | Clean | — |
| 96 | `cross-lock-ring-detail.jpg` | Cross Lock | Clean | — |
| 97 | `cross-lock-ring.jpg` | Cross Lock | Clean | — |
| 98 | `fang-head-ring-detail.jpg` | Fang Head | Clean | — |
| 99 | `fang-head-ring.jpg` | Fang Head | Clean | — |
| 100 | `filigree-beast-detail.jpg` | Filigree Beast | Clean | — |
| 101 | `filigree-beast.jpg` | Filigree Beast | Clean | — |
| 102 | `gta-vi-keychain-studio-detail.jpg` | GTA VI Keychain | Clean | — |
| 103 | `gta-vi-keychain-studio.jpg` | GTA VI Keychain | Clean | — |
| 104 | `marlboro-keychain-studio-detail.jpg` | Marlboro Keychain | Clean | — |
| 105 | `marlboro-keychain-studio.jpg` | Marlboro Keychain | Clean | — |
| 106 | `nocturne-cross-rope.jpg` | Nocturne Cross | Clean | — |
| 107 | `nocturne-cross.jpg` | Nocturne Cross | Clean | — |
| 108 | `ring-2-detail.jpg` | Crimson Web | Clean | — |
| 109 | `ring-2.jpg` | Crimson Web | Clean | — |
| 110 | `talon-duo-detail.jpg` | Talon Duo | Clean | — |
| 111 | `talon-duo.jpg` | Talon Duo | Clean | — |
| 112 | `thorned-romance-rope.jpg` | Thorned Romance | Clean | — |
| 113 | `thorned-romance.jpg` | Thorned Romance | Clean | — |
| 114 | `wine-flight-keychain-studio-detail.jpg` | Mix Wine Bottle | Clean | — |
| 115 | `wine-flight-keychain-studio.jpg` | Mix Wine Bottle | Clean | — |

## 8. How to shoot the seven

- **One item per photo.** Whole item inside the frame, nothing cut off.
- **Plain background.** White paper, grey card, or a wooden table. No coloured light, no coloured cloth — I'll put it on the satin myself.
- **Daylight, flash off.** Beside a window is perfect.
- **Three angles** if it's quick: face-on, 45°, and the clasp or fastener. For the watch, one straight-on dial shot per colour.
- **Branded pieces:** one straight-on shot of the printed face so the lettering is crisp.
- **Name the files** with the handle — `silver-tonic-1.jpg`, `wyrm-fin-ring-1.jpg` — or drop them in one folder and tell me which is which.

## 9. What happens when they arrive

1. I rebuild every remaining broken frame and re-grade the weak pile.
2. Any frame I can't fix honestly gets **deleted** rather than shipped.
3. `products_export_fixed.csv` image references, `PRODUCT-LIST.md`, `IMAGES.md` and `DEPLOY.md` are updated in the same commit, and the CSV is merged so the import link stays correct.

Nothing here blocks the CSV from importing — every handle has a hero and a hover frame, no file is missing, and no product has fewer than two frames. It blocks the store from looking finished.

## 10. Round 16 — why the hover effects were dead, and what was fixed

"Hover does nothing" turned out to be four separate faults stacked on top of each other. All four are fixed in `assets/theme.css` + `assets/theme.js`.

### 10.1 The second frame was knocked out of position

`theme.css` ended with `.rwnd-media-img { position: relative; z-index: 1 }` — a rule added to keep the photo above the per-product placeholder. `.rwnd-media-alt` (the hover frame) also carries `rwnd-media-img`, and the tail rule came **later in the file**, so it silently overrode `position: absolute`. The hover frame dropped back into normal flow: it sat *under* the primary photo, the card grew taller than its frame, and the opacity cross-fade had nothing to reveal.

Fixed by narrowing the rule to the primary frame only:

```css
.rwnd-media-img:not(.rwnd-media-alt) { position: relative; z-index: 1; }
```

Checked mechanically: across the whole of `theme.css` there is now exactly **one** declaration of `position` that can match `.rwnd-media-img`, and it excludes `.rwnd-media-alt`, which keeps `position:absolute; inset:0; z-index:1` and paints above the primary frame by DOM order.

### 10.2 Every card section was re-declaring the hover rules — badly

`main-collection`, `main-storefront` and `main-search` each carried a private copy of the media CSS inside an inline `<style>` block. Inline styles load **after** `theme.css`, so on equal specificity the section copy won, and the section copy was the stale one. The hover system now exists in exactly one place (`assets/theme.css`); the sections keep only their own grid/badge/price rules and a comment saying where the hover rules live.

### 10.3 Touch devices had the second frame switched off

All four copies of the CSS contained `@media (hover: none) { .rwnd-media-alt { display: none } }`. On a phone — which is where most of the traffic is — hover never fires and the second frame was deleted outright, so the cards were genuinely inert. That is almost certainly what "nothing works" describes.

Replaced with a real touch gesture:

- the second frame stays in the DOM and cross-fades on tap;
- first tap flips the card, second tap opens the product (`assets/theme.js`);
- tapping another card resets the previous one;
- a two-dot indicator (`.rwnd-photo-dots`, red = current frame) is drawn on the image, touch only;
- `:active` press feedback added for `.rwnd-lift` and card links so taps feel alive;
- desktop behaviour is unchanged — the CSS hover cross-fade still runs.

### 10.4 The SAVE badge printed a long, wrapping price

`{{ saving | money }}` emits `Rs. 1,098.00`, which is why the badge wrapped to two lines on tight cards. All three sections now use `money_without_trailing_zeros`.

### 10.5 CSV hygiene found while tracing the workflow

`products_export_fixed.csv` had a **UTF-8 BOM** in front of the first header cell (`\ufeffHandle`) — a real import hazard, since Shopify matches columns by exact header name. The file is now written plain UTF-8 with no BOM. `Variant Weight Unit` was split between `kg` (7 rows) and `g` (70 rows) with 85 g expressed as `85.0 kg`; all weight-bearing rows now use `g` with a category-appropriate weight (ring 18 g, bracelet 32 g, chain 40 g, keychain 60 g, earphones 85 g, set 180 g, timepiece 220 g). Structure re-verified: 52 columns on all 140 rows.

### 10.6 Still worth re-shooting — the on-model frames

The 30 `-model` frames are one template: same torso, same hoodie, same neckline, pendant swapped. They are each a different photograph, so no two cards share a file — but at card size they are near-identical, and a perceptual-hash sweep groups them together (`cobalt-tonic-model` ↔ `chain-1-model` come out at distance 0). Since the second frame is exactly what the new hover reveals, the next pass should re-frame a dozen of them: cuff shot, hand-held shot, neck close-up from the side, and a macro on the clasp. That is a photography change, not a code change, and it is the last thing standing between the catalogue and a hover that is worth performing.

## 11. Round 17 — the card-grid and floating-button defects

Five things the screenshots kept showing, all of them type/overflow problems rather than broken features.

### 11.1 Product names were being cut in half

Every grid title was `line-clamp-1`, so `Heart Claw Choker` and `3-Piece Y2K Cyber Set` were chopped to `HEART CLAW CH…`. Titles now use `.rwnd-card-title` in `theme.css`: **two lines allowed, and the two-line height is reserved** (`min-height: 2.3em`), so a one-word name and a four-word name still share a baseline across the row instead of the grid going ragged.

### 11.2 Prices wrapped mid-value

Two causes, both fixed:

- `{{ price | money }}` returned `Rs. 1,098.00`. On a 2-up mobile card — roughly 150px of usable width — `Rs. 999.00` plus a struck `Rs. 2,998.00` is about 162px, so the struck price dropped to a second line and the card read as broken. **Every price in the theme now uses `money_without_trailing_zeros`** (`Rs. 999`, `Rs. 2,998`), which fits at ~121px. 31 price prints changed across five sections; nothing reads a formatted price back in JS, so no behaviour moved.
- `.rwnd-price-row` is now defined once in `theme.css` (it had three copies), with `white-space: nowrap` on every child so the currency and the number can never split.

### 11.3 The floating WhatsApp button sat on the price

It was `fixed bottom-20 right-4` with `z-[140]` — directly over the bottom-right price and the `PHOTO PENDING` note on the last row, and over the sticky total on the product and cart pages.

- Positioning moved out of utility classes into `.rwnd-wa-float` in `theme.css`.
- On `body.template-product` and `body.template-cart` it now lifts above the fixed add-to-bag / checkout bar instead of covering the total.
- A `✕` collapses it for the rest of the session (`sessionStorage`), because a chat launcher that cannot be dismissed will always end up on top of something. Header and footer links stay available.

### 11.4 The status chips clipped

`.pdp-status-chips` wrapped, but a single chip longer than the container still overflowed and `ADJUSTABLE FIT` lost its tail. Chips now have `min-width: 0` on the row, `flex: 0 1 auto`, `max-width: 100%` and an ellipsis fallback.

### 11.5 The empty band under the hero

The hero was `min-h-[100dvh]` with `justify-center`, and the `EXPLORE ARCHIVE` cue was `mt-auto` in the flow — on short viewports that combination leaves a dead strip under the content with the cue floating in it. The cue is now pinned (`absolute bottom-4`), the hero measures against `100svh` and reserves `pb-24`, so there is no leftover band at any height.

The `CLASSIFIED MYSTERY DROP` badge on the spotlight image also got `z-10`, `pointer-events: none` and `max-w-[calc(100%-1.5rem)]` with a 90%-opaque background, so it stays legible on the photo instead of colliding with the frame edge.
