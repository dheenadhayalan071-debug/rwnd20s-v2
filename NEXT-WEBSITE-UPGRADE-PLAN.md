# RWND20s — next website upgrade: research and implementation plan

**Status:** first implementation pass in progress · **Research date:** 9 December 2026

This is a new proposal, not a record of completed upgrades. The older `UPGRADE-PLAN.md` contains historical assumptions and a status that do not reflect all the code now in the repository; use this document for the next phase.

## Latest owner direction: cinematic hero and photographic categories

Keep the classic storefront below the hero, but restore the red-moon layered scroll hero and red ticker from the newer reference. Use the five photographic category tiles in a static two-column mobile grid rather than the icon grid or horizontal scroll reel. The headline and CTA remain visible; the static preview is illustrative and Shopify rendering still requires an unpublished store preview.

## Earlier owner direction: restore the classic homepage

The nine mobile screenshots supplied by the owner are now the visual reference. They show a centered, dark hero with boxed dispatch copy and two actions; a four-tile, 2-by-2 mobile category grid with line icons; a mystery-product spotlight; framed two-column product cards; manifesto, verified reviews, six community slots and newsletter; and a four-column footer that becomes two columns on mobile. The palette is near-black, white and red, with sharp borders and bold uppercase type.

The classic layout takes precedence over the earlier cinematic-first proposal below. The homepage hero and category grid have been restored without rolling back the Shopify cart, money, product media, editor settings or review logic. The screenshot's overlapping/missing image text is treated as a defect, not a design feature. The older Shopify-rendered reference and the current theme may differ depending on store settings, media and product data; review the unpublished theme in Shopify on a phone before publishing.

## Owner decisions

Full website scope; preserve the dark Y2K identity with cinematic motion; use free references only; stay on the existing Shopify Liquid theme. Start with a cohesive implementation pass, followed by Shopify preview review and targeted refinement. No paid resources or replatforming are authorized.

## Implementation progress

- First pass: shared cinematic header, mastheads, product-card and product-detail atmosphere, homepage reel heading, oversized footer signature, and dark journal/article treatment. The existing scroll and shader systems are reused; no external assets, additional renderer, or third-party components were added.
- New homepage pass: added **Signal Check**, a playful, static mood-to-category shortcut (four standard links for chains, watches, audio, and keychains) between the photo tiles and featured product. It reduces browse friction without a quiz script, tracking, fake scarcity, or extra animation. Keyboard focus and reduced-motion are covered; a regression test checks the routes.
- Shopify preview and real device testing remain outstanding. Further page-by-page refinements depend on visual review. This is not a claim that every component or visual treatment on every page has been redesigned.

## Current baseline

RWND20s is a Shopify Online Store 2.0 theme: Liquid, CSS and vanilla JavaScript, with a precompiled Tailwind stylesheet. It is not a React application. Shopify remains the source of truth for products, prices, cart and checkout. The existing homepage already has a layered, scroll-driven hero, a marquee, a horizontal reel, reveal animations and a WebGL shader with a CSS fallback. `assets/motion.js` provides a shared motion engine and `assets/lenis.min.js` is already included. We should extend or replace those deliberately, not add a second scrolling engine or describe them as missing.

## Sources and research approach

- [Scrolltide](https://www.scrolltide.co/), [components](https://www.scrolltide.co/components), [shaders](https://www.scrolltide.co/shaders), [sections](https://www.scrolltide.co/sections): reference scroll storytelling, cards, navigation, footers and background treatments. Its site offers both free and premium material. Choose specific examples before deciding whether an effect is worthwhile. Confirm availability and applicable rights for each selection.
- [Landbook](https://land-book.com/) and its [ecommerce gallery](https://land-book.com/design/ecommerce): reference hierarchy, product storytelling, mobile layouts and page composition. It is a gallery, not an installable component library; use examples as inspiration rather than copying site designs or assets.
- [21st.dev](https://21st.dev/): browse component and shader ideas, then check the original author's terms and dependencies for each candidate. Do not assume every community item shares a licence.
- [Aceternity UI](https://ui.aceternity.com/): reference selective card, spotlight, hero and navigation interactions. Its components are React/Tailwind/Motion, not directly installable in this Liquid theme; some content is paid.
- [Magic UI](https://magicui.design/): reference restrained micro-interactions, marquees and grids. Its free components are React/TypeScript/Tailwind/Motion; Pro templates are separate. Check the exact licence and dependencies if reusing code.

### Fetching and selection

1. Survey the public listings and documentation, then record a shortlist of exact URLs, screenshots or descriptions, intended page, interaction, mobile behavior, dependencies, access tier and applicable licence.
2. Ask the owner to provide links or licensed source/assets for any premium items they already own. Do not bypass accounts, paywalls or usage restrictions, bulk-copy entire catalogs, or scrape private content. No purchase or account connection without permission.
3. Use Landbook as visual research; create original brand-specific layouts, copy and assets. Copy third-party code or media only when its applicable terms allow the intended use, and retain any required notices.
4. Translate chosen ideas into Shopify-compatible Liquid/CSS/vanilla JS where practical. Do not add React, a new build system or a headless migration merely to install a library.

## Proposed phases

### 1. Direction and shortlist — direction chosen

The owner chose cinematic dark Y2K, free references, Liquid and full-site scope. Assemble a small reference board with exact public links; identify what to preserve, what to change, and measurable goals. The names supplied appear to mean **Scrolltide**, **Scrolltide shaders**, **21st.dev**, and **Aceternity UI**; confirm if different.

### 2. Audit and design system

Inventory current header/footer, homepage, collection and product pages, search, cart and content templates. Identify duplicated effects and interaction problems. Specify typography, colors, spacing, focus states, motion curves and mobile behavior without discarding RWND20s' Y2K identity unless approved. Keep existing content and commerce behavior intact.

### 3. Homepage prototype

Start with a small, reversible pilot, subject to the selected references: refine the existing hero and product hierarchy; develop one original scroll moment; add one lightweight shader or CSS atmosphere only if it improves readability; and consider a restrained card or CTA interaction. Reuse the current engine and Shopify theme settings. Provide a static/no-JS and reduced-motion experience. Review on mobile and desktop before expanding.

### 4. Extend to the rest of the storefront

After prototype approval, carry the agreed visual system to collection and search, product details, header/footer, cart and informational pages. Preserve product/variant forms, availability, filtering, prices, cart state, checkout hand-off, SEO and editor configurability. Where an animation conflicts with shopping, accessibility or performance, favor the shopping flow.

### 5. Verification and release

- Run `npm run check`, `npm run check:css`, and the CSS build if Tailwind source classes change; add targeted automated tests for changed behavior.
- Test keyboard/focus, screen readers where feasible, contrast, reduced-motion and no-JS fallbacks; check touch, small screens and desktop.
- Measure Lighthouse / Core Web Vitals against a recorded baseline on a Shopify preview, including LCP, CLS and interaction responsiveness. Avoid heavy effects on low-power devices and stop offscreen GPU work.
- Test real Shopify products/variants, cart and checkout hand-off on an unpublished preview theme. A local static preview cannot verify real Liquid data or checkout.
- Review changes before publishing; deployment to the live store is a separate approval.

## Optional refinement input

Share links to favorite free examples, any must-keep assets or functions, and a deadline if relevant. No passwords, tokens or paid access are needed for the agreed approach.

## Completion criteria

A phase is complete only after the chosen page designs are approved, theme checks pass, shopping functionality remains intact, accessible fallbacks work, and a Shopify preview has been tested. Final scope, timeline and cost depend on the decisions above; the research does not imply that all third-party components have been fetched or implemented.
