# RWND20S — Motion & Component Upgrade Plan

**Status:** draft for approval. Nothing in this document has been implemented yet.
**Branch:** `arena/3f207734-rwnd20s-v2`
**Date:** 2026-12-09

---

## 0. The one thing that decides everything else

You asked me to "fetch everything" from these six sites. **I can't, and you shouldn't want me to.** Two reasons, and the second is the important one.

**Legal.** Each source has different terms, and three of them explicitly forbid what was asked:

| Source | Can I copy the code? | Why |
|---|---|---|
| **Magic UI** | ✅ Yes, fully | MIT licence, 150+ free components, source on GitHub |
| **Scrolltide** (free skill) | ⚠️ Patterns yes, builds no | Instructions/patterns/house-style are MIT. The library builds and their assets are © Scrolltide — "use them for your own and your clients' sites, but don't redistribute them as templates" |
| **Scrolltide** (paid library) | ❌ No | 177 templates, 140 components, 177 shaders behind $39/mo–$299. Licence forbids redistribution "as a whole, in part, or modified — as its own product, template, theme, or prompt pack" |
| **Aceternity UI** | ⚠️ Into end products only | 111 free components. May build unlimited client sites; may **not** "make themes, templates or component libraries for sale" |
| **Landbook** | ❌ No | ToS: "You may not use Landbook's content or data for machine learning, AI training, or commercial reuse without written consent." It's a gallery — there is no code to fetch anyway |
| **21st.dev** | ⚠️ Per-component | 12,000+ components, each under its own licence. Installs need a paid membership ($6/mo+) |

**Technical — and this is the real problem.** Every one of the five component sources ships **React + TypeScript + Motion (Framer Motion)**. Aceternity says it plainly: "built for React 18+, Next.js 14+, Tailwind CSS v3 and v4". Magic UI: "Not supported: WordPress, plain HTML/CSS pages". 21st.dev installs via the **shadcn CLI into a React project**.

**RWND20S is a Shopify Online Store 2.0 theme.** It is Liquid + precompiled Tailwind + ~240 lines of vanilla JS. There is no React runtime, no build step for components, and no `components/` directory. Pasting a `.tsx` file into this repo would produce a file that never executes.

So there are two honest paths, and you have to pick one before I write a line of code.

---

## 1. The decision you're actually making

### Route A — Stay on Liquid, port the *motion*, not the components ⭐ recommended

Take the **techniques** from Scrolltide's free MIT patterns and re-implement them in the stack you already ship. Lift the measured design data from Scrolltide's house style (317 builds analysed). Take shader *ideas* from Aceternity/Magic UI and write the GLSL ourselves as vanilla WebGL.

- **Cost:** £0 in licences. Roughly 6–8 focused sessions of work.
- **Upside:** no React runtime (~40KB+), no new build pipeline, keeps CI green, keeps Lighthouse fast, keeps Shopify checkout untouched, keeps the theme uploadable as-is.
- **Downside:** we write the components. A "bento grid" takes an hour instead of a paste.

### Route B — Rebuild the storefront as headless React/Next.js

Then every component from all five sources drops in natively.

- **Cost:** a full re-platform. New hosting, Shopify Storefront API, rebuild cart/checkout/PDP/collection/search, re-do all SEO, re-do the 18 money assertions. Weeks, not sessions.
- **Upside:** access to essentially all 12,000+ 21st.dev components and the full Scrolltide library as-is.
- **Downside:** you lose the theme repo entirely, and the money rules I spent a whole PR hardening have to be rebuilt from scratch.

### Route C — Hybrid: Liquid pages + Web Component islands

Keep Liquid for pages, load React only inside isolated custom elements where a specific component earns it.

- **Cost:** adds a second build step (esbuild/vite) and a hydration boundary per island.
- **Upside:** can run an Aceternity component verbatim on one section.
- **Downside:** two styling systems, two motion systems, and the heaviest parts of a store (PDP, cart) are the worst candidates for islands. This is the option that sounds clever and becomes unmaintainable.

**My recommendation is Route A**, and the rest of this plan assumes it. It's also the only route where every single source still contributes something real — see §2.

---

## 2. What each source actually gives us under Route A

### Scrolltide → the scroll engine (this is the big win)

Their free skill is genuinely, carefully good, and the parts that matter are **vanilla JS under MIT**. I've read `engine.md`, `reveals.md`, `layers.md`, and `house-style.md`.

What we take:

1. **One rAF loop for the whole page.** Lenis advances first, then each section reads its own progress and writes styles directly. Nothing goes through framework state. This replaces the ad-hoc `IntersectionObserver` currently in `layout/theme.liquid:459`.
2. **`pinProgress()` + `drive()`** — progress through a tall section with a `position: sticky` child, guarded so render only runs when progress actually moved and the section is on screen.
3. **Beats as windows** — choreography written as `{ title: [0.08, 0.24], exit: [0.42, 0.52] }` with a comment per beat, so changing one window tells you exactly which beat moved.
4. **The layered stage** — one render cut into N transparent layers, pinned over 440svh, far layers moving slowly and near layers fast. This is the single highest-impact technique available to us.
5. **The reveal system** — visible without JS (`.js` class gate), `IntersectionObserver` with a `MutationObserver` to catch later-rendered nodes, and a 2s failsafe.

What we take from **house-style.md** (measured from 317 published builds, not invented):

- Motion curves: `cubic-bezier(0.16, 1, 0.3, 1)` for entrances (52 builds), `cubic-bezier(0.22, 1, 0.36, 1)` softer (44), `cubic-bezier(0.34, 1.56, 0.64, 1)` for pops (27). Durations: 200ms hovers, 250–400ms UI state, 600–800ms entrances, 1.2–1.6s big reveals.
- **"Dark ground is ink, not black"** — 38 of 61 dark builds tint their near-black cool (`#04050a`, `#05070c`). We currently use `#050505` and `#000000`. Small change, real difference.
- Stage lengths: full scroll film 600vh, single pinned beat 200–450vh. Use `svh`, never `vh`.
- Radius language: actions are pills (999px), cards at 28px, technical parts crisp at 2–6px. **This conflicts with our current 0px brutalist look** — a decision for you.

What we do **not** take: the nine library builds (© Scrolltide, and they're React/Vite anyway). We build our own scenes.

Dependency cost: **Lenis, MIT, 24KB minified, zero dependencies.** I verified this from the npm registry myself. We can vendor it into `assets/` for Shopify.

### Aceternity UI → shader and effect vocabulary

Cannot ship their TSX. Can use them as the reference for *which* effects exist and what they should feel like, then write our own. Our port targets, in priority order:

| Their component | Ours in Liquid/CSS | Where |
|---|---|---|
| `background-beams` | SVG gradient beams, CSS-only | PDP ambient |
| `spotlight` | Cursor-tracked radial gradient on a wrapper div | Product cards |
| `moving-border` | `conic-gradient` + `@property` rotation on a mask | Primary CTA (only place) |
| `3d-card` | CSS `transform: perspective()` + pointer offset | Category tiles |
| `infinite-moving-cards` | We already have `.rwnd-marquee-track` — just upgrade it | Trust bar |
| `lamp` / `glowing-stars` | Skip. Both are dated and cost canvas | — |

### Magic UI → the genuinely free one

MIT, so this is the one source we can port faithfully without asking anyone. Relevant:

- `marquee` — our marquee exists, theirs has better easing and pause-on-hover
- `number-ticker` — for the cart subtotal and the "N pieces" counter
- `animated-list` — for the review/dispatch list
- `meteors`, `flickering-grid`, `retro-grid` — background textures, replace our current CSS mesh
- `border-beam` — cheaper alternative to Aceternity's moving border
- `text-animate` / `morphing-text` — for the hero headline

### 21st.dev → a catalogue to browse, not a dependency

Treat it as the searchable index of what exists across 12,000+ components. Useful for finding one specific interaction. Not useful as an install path. No subscription unless you want to install from it directly.

### Landbook → inspiration only, by hand

It's a gallery of live websites, not code. It's useful for exactly one thing: **you** look at it and tell me "make the hero feel like this one". I will not scrape it — the ToS forbids machine use and there's nothing to extract anyway.

**Also: submit RWND20S to Landbook.** It's free, curated, and it's a real traffic and credibility source for a brand this visual. That's worth more than any component.

---

## 3. Implementation plan

Sequenced so that every phase ships something you can look at, and nothing is half-done.

### Phase 0 — Foundations (no visual change, prerequisite for everything)

- `assets/motion.js`: the scroll engine. One rAF loop, Lenis behind a `prefers-reduced-motion` gate, `clamp/lerp/range/smoothstep/easeOutCubic`, `pinProgress()`, `drive()`, `scrollToTarget()`.
- `assets/motion.css` (or a new block in `theme.css`): motion tokens as custom properties — the five curves and four durations above — plus `[data-reveal]` with the `.js` gate and the reduced-motion collapse.
- Add `document.documentElement.classList.add('js')` inline in `<head>`, **before** any stylesheet, so nothing flashes.
- Replace the inline reveal IIFE in `layout/theme.liquid` with `watchReveals()`.
- **Budget gate:** a `scripts/check-motion.mjs` that fails CI if any element with `data-reveal` is hidden without the `.js` class, or if a `transition` is declared on a property the scroll loop writes.

Risk: Lenis intercepts wheel on some setups and fights `position: sticky`. Their own docs flag it: sticky dies under `overflow: hidden` — we must use `overflow-x: clip` on `html, body` instead. I'll verify against the existing sticky mobile checkout bar.

### Phase 1 — Hero becomes a pinned stage ⭐ the marquee moment

Your hero, which we just restored and you rated, stays recognisable — same type, same badge, same one CTA. It gains **one scroll moment**: the red-moon plate splits into 4–5 layers and the camera pushes through them as you scroll.

- Layers cut from `ambient-red-moon.jpg`: sky/emoji glow, moon, mid haze, the jewellery plinth, foreground smoke.
- Stage height ~340svh (bottom of the recommended range — this is a shop, not a portfolio).
- Beat windows: `{ enter: [0, 0.18], push: [0.1, 0.62], title: [0.08, 0.3], handoff: [0.78, 1] }`.
- Apron at the bottom carries the marquee's red so the handoff has no seam.
- Mobile gets an `m/` portrait crop set, not a centre crop — their rule, and the reason most layered heroes break on phones.

**Acceptance:** the pinned stage visibly moves between 25% and 75% scroll (Scrolltide's own checkpoint rule: "a pinned stage that stops moving between checkpoints can't pass on a good first screen"). No sideways scroll at 390/768/1280/1920. Reduced motion shows the composed still.

### Phase 2 — Category tiles become a sideways reel

The five *generated* tiles we just shot, in a horizontal reel with a focus line, driven by vertical scroll (no horizontal scrollbar, no swipe hijack).

- Stage ~280svh. Cards scale/fade by distance from centre.
- Keeps the existing pressed-state and `touch-action: manipulation` — the instant feedback you asked for last round does not regress.
- Keyboard and swipe still work; the scroll mapping is progressive enhancement.

### Phase 3 — PDP gets a pinned product stage

The highest-commercial-value page. Hero image pins, the specs/price column scrolls past it, the buy bar stays reachable.

- Stage ~200svh. Product image scrubs through its gallery frames as you scroll (index-based, **not** `video.currentTime` — their explicit warning: writing `currentTime` every tick drops frames under fast scroll).
- The buy box must remain a real form posting to `/cart/add` throughout. Shopify checkout stays authoritative.
- **Never animate a price.** Money is printed by Shopify and never interpolated.

### Phase 4 — Grids and reveals

- `main-collection`, `main-search`, `main-storefront` grid: `data-reveal` with `--i` stagger (70ms), `rootMargin: 0px 0px -10% 0px`.
- Filter/sort transitions use the "quick settle" curve rather than a page reload flash.
- The `.rwnd-cta` press contract from last round is unchanged.

## Build status

All six phases are shipped. Two of them changed shape once they were built, and
those changes are noted rather than quietly dropped.

| Phase | Status |
|---|---|
| 0 — Foundations | ✅ Lenis + `motion.js`, one rAF loop, `.js` gate, motion check script |
| 1 — Hero stage | ✅ Pinned 320svh, three alpha layers + apron, copy beats |
| 2 — Category reel | ✅ 240svh sideways reel, all five tiles kept |
| 3 — PDP stage | ✅ Bare pin + scale settle (no frame-swapping) |
| 4 — Grids and reveals | ✅ Every page, not just the storefront |
| 5 — Ambient shader | ✅ One WebGL wash on the mystery vault, CSS fallback |
| 6 — Polish | ✅ Marquee, money ticker, empty and sold-out states |

### Where the build departed from the plan

**The shader is Chromium-only in effect, and that is fine.** One instance, on the
vault, behind `Save-Data`, reduced-motion and a ≥768px gate, with a painted CSS
gradient underneath so a failure to compile costs nothing but the animation.
Rendering at half resolution and capping at ~30fps keeps it off the long-task
budget. It never runs on a phone: a red wash you cannot see behind a headline is
not worth a mid-range Android's battery.

**The "frame sequence" idea was dropped for the PDP.** The house style calls for
scrubbing frames on `<video>` or an image sequence. On a real product page with
thumbnails, swapping `src` per frame fights the thumbnail buttons and produces
visible flicker on slow connections. The gallery settles on scale instead, which
delivers the same sense of weight with no second source of truth for "which
image is showing".

**The marquee was rebuilt, not restyled.** It was translating a 200%-wide track
by `-50%`, which only works if both copies are exactly the same width. They are
not, at every breakpoint. It now measures a real group and clones until the run
covers the viewport, holding a constant 80px/s. `scripts/test-marquee.mjs`
asserts that across three widths.

**A structural checker was added because regex was not enough.** Four real
defects on live pages were invisible to every existing check and to me:
a duplicate `id` in the welcome popup (two `h2`s both claiming
`rwnd-welcome-title`, so `aria-labelledby` could bind to the hidden one), an
`h1 → h3` skip on collection cards and again in the cart, a sort `<select>` and
the quantity input with no label at all, and the header search field carrying a
placeholder but no label. `scripts/check-structure.mjs` now parses the Liquid as
HTML with parse5 and checks ids, nesting, heading order, accessible names and
form labels across ~1,360 elements. Its analyzer is verified against ten inline
fixtures on every run.

**Tap targets were audited, not assumed.** Five controls were below the 44px
minimum — including four modal close buttons at 32×32 and the PDP quantity
buttons at 32px wide inside a 100px box, where a real share of taps landed on
the number instead of the button. All are now 44px, and the structure check
fails the build if one shrinks again.

**The money ticker interpolates, never computes.** It reads the string Shopify
already returned and counts towards it, replacing only the numeric run so
grouping and currency survive. Under reduced motion, or with frames that never
fire, it snaps to the server's string rather than hanging mid-count.

### Phase 5 — Ambient shaders (optional, last)

One GPU background, not five. Written as vanilla WebGL, not a React component. Candidates: an ember wash behind the mystery vault, or a dithered grain on the manifesto.

- Capped to one instance per viewport — their rule: "one heavy thing per viewport".
- Paused when off-screen via `IntersectionObserver`.
- Full static fallback under reduced motion and `Save-Data`.

### Phase 6 — Polish ✅

- Marquee: pause on hover **and** on focus-within, so a keyboard user tabbing
  through does not have to chase a moving line. Distance and speed are measured,
  not assumed (see below).
- Number ticker on cart subtotal, which counts to the value Shopify returned and
  never computes one.
- Empty and sold-out states carry the same reveal treatment as everything else:
  404, no search results, empty cart, and the filtered-collection empty state.
- Sold-out remains honest at every level — a disabled `SOLD OUT` button where a
  variant is gone, never a buy button that fails on submit.

---

## 4. Performance budget — the constraint nobody mentions

This is a mobile-first Indian store. Your buyers are on 5G with mid-range Androids. A 481-frame scroll film (Scrolltide's NAÏADE) is **tens of megabytes**. That is not going on this site.

Hard limits I'll hold to:

| Budget | Ceiling |
|---|---|
| Added JS (gzip) | **≤ 45KB total** — Lenis 24KB + our engine ≈12KB |
| Scroll film frames | ≤ 60 frames, ≤ 900px wide, WebP, desktop **and** phone cuts |
| Layers on a hero | ≤ 5, each ≤ 90KB WebP |
| Shaders | 1 per viewport, 0 on mobile unless `Save-Data` is off |
| LCP | must not regress from current |
| Long tasks during scroll | 0 tasks > 50ms |
| `prefers-reduced-motion` | honoured everywhere, no exceptions |
| No-JS | every price, title and CTA still renders and works |

If a phase can't fit the budget, it gets cut, not shipped heavy.

---

## 5. What I'd start on the moment you approve

Phase 0 and Phase 1. They're self-contained, they carry no licence risk at all (engine + our own hero layers), and the hero is the thing you've already told me you care most about twice.

I'd ship it as one PR, with:
- `scripts/check-motion.mjs` wired into CI alongside the existing checks
- the markup-balance check that caught last round's orphan `<div>` still in place
- a preview page you can open and scroll on your own phone

---

## 6. Open questions

All four were answered before the build started, and the answers are now part of
the record rather than an open list:

| Question | Answer | Consequence |
|---|---|---|
| Route A, B or C? | **Route A** | Theme repo kept; no React migration |
| Paid licences? | **None** | Free/MIT only; no library builds copied; Landbook not scraped |
| Which surface first? | **All phases in one pass** | Shipped as #43 then #44 |
| Performance vs spectacle? | Performance wins | 17.2 KB gzip of JS against a 45 KB ceiling; no shader on phones |

The one thing still genuinely open is not a decision, it is a measurement:
**nobody has scrolled this on a real phone yet.** The hero pin is 320svh, chosen
at the bottom of the 200–450 range. That number is a judgement call made from
code, and it is the single most likely thing to feel wrong in the hand. If it
drags, it becomes 260 and nothing else changes.
