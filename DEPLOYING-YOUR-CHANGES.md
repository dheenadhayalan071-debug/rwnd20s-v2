# Getting this onto your live store

Short version: **merging on GitHub does not change your Shopify store.** The repo
is the source of the theme, but Shopify only shows a theme after it has been
uploaded or connected. Nothing I merged is on your site yet.

There are two ways. Pick one.

---

## Option A — Connect the repo (do this once, then it is automatic)

Shopify will deploy on every merge to `main` from then on.

1. Shopify admin → **Online Store → Themes**
2. Scroll to the bottom → **Add theme → Connect from GitHub**
3. Authorise, then pick `dheenadhayalan071-debug/rwnd20s-v2`, branch `main`
4. Shopify creates the theme and pulls it. It arrives **unpublished**.
5. **Preview** it, then **Publish** when you are happy.

After this, every merge to `main` updates that theme automatically. You still
press Publish; Shopify does not promote for you.

> If the GitHub app asks which branch to track, choose `main`, not the
> `arena/...` branch. That branch is scratch work and will be deleted.

---

## Option B — Push it by hand, once

Needs the Shopify CLI on your machine (not in this sandbox — it is not installed
here, and there are no store credentials here, which is why I cannot do this
step for you).

```bash
npm install -g @shopify/cli
cd rwnd20s-v2
shopify theme push --unpublished    # uploads as a new, hidden theme
shopify theme push --live           # only when you are ready
```

It will ask you to log in and pick your store the first time. No password goes
near this chat.

If you would rather not use a CLI: **Online Store → Themes → Add theme →
Upload zip**. Zip the repository folder — but exclude `node_modules`,
`preview-rwnd20s`, `product-images` and `.git` first, because the zip limit is
50 MB and those are most of it.

---

## How to tell it actually worked

Check these three things on the live site, in this order. If the first one is
true, the deploy landed.

1. **The hero is tall and pinned.** Scroll down and the moon, the spire and the
   rooftop band should move at different speeds while the headline stays put.
   The old hero stops dead after one screen.
2. **The category row scrolls sideways as you scroll down.** Five generated
   plates, not icon tiles.
3. **The red ticker bar under the hero has no visible gap** where it loops.

If the hero is still one screen tall, the old theme is still live — the deploy
has not been published, or a different theme is published.

---

## The one thing I still cannot check for you

There is no browser in this environment. Everything so far is verified by unit
tests, an HTML parser and static reasoning — not by watching it scroll.

So: open it on your phone and scroll the hero. It is pinned for 320svh, which is
three-and-a-bit screens. **If that drags, tell me and it becomes 260** — one
number in `sections/main-storefront.liquid`, nothing else changes.

A static preview is at `preview-rwnd20s/index.html`, rebuilt with
`npm run preview`. It runs the real CSS and the real motion engine, so the pin,
the reel and the reveals all work in it — but it is a single page with fake
product data, so use it to judge how it *feels*, not what it says.
