#!/usr/bin/env python3
"""
mkpreview.py — build a static, scrollable preview of sections/main-storefront.liquid.

Not a Shopify renderer. It resolves the handful of Liquid constructs the
storefront uses so the output is real HTML with real image paths, because a
preview with src="" is a preview of nothing.

Resolve order matters:
  1. asset_url / stylesheet_tag / file_url  -> real local path
  2. settings.* / section.settings.*        -> the default from the file
  3. any remaining {{ }}                    -> empty string
Then control tags are dropped and their contents kept.
"""
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "preview-rwnd20s"
ASSETS = OUT / "assets"

COPY = [
    "assets/tailwind.css", "assets/theme.css", "assets/theme.js", "assets/cart.js",
    "assets/lenis.css", "assets/lenis.min.js", "assets/motion.js",
    "assets/ambient-red-moon.jpg", "assets/hero-layer-far.webp", "assets/hero-layer-near.webp", "assets/hero-layer-foreground.webp",
    "assets/tile-mystery.webp", "assets/tile-chains.webp", "assets/tile-audio.webp",
    "assets/tile-timepieces.webp", "assets/tile-keychains.webp",
]

# Which generated plate belongs to which reel card, in document order.
TILE_ORDER = ["tile-mystery", "tile-chains", "tile-audio", "tile-timepieces", "tile-keychains"]


def default_of(body: str) -> str:
    """Return the `default:` value of a Liquid filter chain, else ''."""
    m = re.search(r"default:\s*'([^']*)'", body) or re.search(r'default:\s*"([^"]*)"', body)
    return m.group(1) if m else ""


def resolve_assets(src: str) -> str:
    """Turn {{ 'x.webp' | asset_url }} into assets/x.webp."""

    def asset(m):
        name = m.group(1)
        return f"assets/{name}"

    src = re.sub(
        r"\{\{-?\s*'([^']+\.(?:webp|png|jpg|jpeg|svg|css|js))'\s*\|\s*asset_url\s*-?\}\}",
        asset,
        src,
    )
    src = re.sub(
        r"\{\{-?\s*\"([^\"]+\.(?:webp|png|jpg|jpeg|svg|css|js))\"\s*\|\s*asset_url\s*-?\}\}",
        asset,
        src,
    )
    return src


def resolve_images(src: str) -> str:
    """Shopify image_url filters -> a bundled placeholder of the right ratio."""
    src = re.sub(r"\{\{-?\s*[^{}]*?\|\s*image_url[^{}]*?-?\}\}", "assets/tile-mystery.webp", src)
    return src


def resolve_settings(src: str) -> str:
    """section.settings.x | default: 'y'  ->  y"""
    src = re.sub(
        r"\{\{-?\s*[^{}]*?(?:section\.settings|settings)\.[a-z_][a-z_0-9]*\s*\|\s*default:\s*'([^']*)'\s*-?\}\}",
        lambda m: m.group(1),
        src,
    )
    # Any settings reference with no default: blank, but never leave the braces.
    src = re.sub(r"\{\{-?\s*[^{}]*?(?:section\.settings|settings)\.[a-z_][a-z_0-9]*[^{}]*?-?\}\}", "", src)
    return src


def strip_control(src: str) -> str:
    """Drop control tags, keep their contents. Never delete a whole branch."""
    src = re.sub(r"\{%-?\s*schema\s*-?%\}[\s\S]*?\{%-?\s*endschema\s*-?%\}", "", src)
    src = re.sub(r"\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}", "", src)
    # Captures are assignments, not visible page content (for example srcset).
    src = re.sub(r"\{%-?\s*capture\b[^%]*%\}[\s\S]*?\{%-?\s*endcapture\s*-?%\}", "", src)
    # for-loops: there is no data in a static preview, so drop the loop body
    # rather than emit one card with empty fields repeated zero times.
    src = re.sub(r"\{%-?\s*for\b[^%]*%\}[\s\S]*?\{%-?\s*endfor\s*-?%\}", "", src)
    src = re.sub(
        r"\{%-?\s*(if|elsif|else|endif|unless|endunless|case|when|endcase|capture|endcapture"
        r"|paginate|endpaginate|form|endform|assign|cycle|increment|decrement)\b[^%]*%\}",
        "",
        src,
    )
    src = re.sub(r"\{\{[\s\S]*?\}\}", "", src)  # anything left
    src = re.sub(r"\{[\{%][\s\S]*?[%\}]\}", "", src)
    return src


def build_cards() -> str:
    rows = [
        ("CHROME LINK", "Rs. 549.00", "Rs. 1,598.00", "tile-chains.webp"),
        ("COBALT CAN", "Rs. 549.00", "Rs. 1,098.00", "tile-keychains.webp"),
        ("CRIMSON CUP", "Rs. 549.00", "Rs. 1,098.00", "tile-mystery.webp"),
        ("CHROME WIRED EARPHONES", "Rs. 999.00", "Rs. 2,998.00", "tile-audio.webp"),
    ]
    out = [
        '<div class="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-3 py-8 sm:grid-cols-4">'
    ]
    for title, price, was, img in rows:
        out.append(
            f'<article data-reveal style="--i:0" class="border border-line bg-surface p-3">'
            f'<a href="#!" class="block"><div class="aspect-[4/5] w-full overflow-hidden border '
            f'border-line bg-card flex items-center justify-center">'
            f'<img src="assets/{img}" alt="{title}" class="h-full w-full object-contain"></div></a>'
            f'<p class="mt-3 text-[9px] uppercase tracking-wider text-muted">'
            f'<span class="text-brand">MYSTERY VAULT · </span>CHAIN + PENDANT</p>'
            f'<h3 class="font-display text-xs font-bold uppercase text-white sm:text-sm">'
            f'<a href="#!">{title}</a></h3>'
            f'<div class="mt-1 font-mono-tech text-xs font-bold text-white sm:text-sm">'
            f'<span>{price}</span> <span class="text-[10px] text-muted line-through">{was}</span></div>'
            f'<form action="#!" method="post" class="mt-3"><input type="hidden" name="id" value="1">'
            f'<button type="submit" class="rwnd-cta rwnd-cta--sm" data-rwnd-ripple>+ ADD TO BAG</button>'
            f"</form></article>"
        )
    out.append("</div>")
    return "".join(out)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    ASSETS.mkdir(exist_ok=True)
    for rel in COPY:
        shutil.copy(ROOT / rel, OUT / rel)

    src = (ROOT / "sections/main-storefront.liquid").read_text()

    # The preview has no merchant image or video setting: render exactly the
    # default layered hero, not every Liquid branch simultaneously.
    video_start = src.index('{% if section.settings.hero_video_url != blank %}')
    default_start = src.index('<!-- FAR:', video_start)
    hero_branch_end = src.index('{% endif %}', default_start) + len('{% endif %}')
    src = src[:video_start] + src[default_start:hero_branch_end - len('{% endif %}')] + src[hero_branch_end:]
    src = src.replace('{{ archive_collection.products.size | default: 56 }}', 'SAMPLE')
    src = resolve_assets(src)
    src = resolve_images(src)
    src = resolve_settings(src)

    # Replace the product grid loop with real cards before the generic stripper.
    src = re.sub(
        r"\{%-?\s*for product in [^%]*%\}[\s\S]*?\{%-?\s*endfor\s*-?%\}",
        lambda m: build_cards() if "product" in m.group(0)[:80] else "",
        src,
        count=1,
    )

    src = strip_control(src)

    # The hero layers and reel tiles are written with asset_url, which the
    # resolver already turned into assets/__.webp. Fill any survivors by
    # position so a preview never ships a blank <img>.
    layers = ["assets/hero-layer-far.webp", "assets/hero-layer-near.webp", "assets/hero-layer-foreground.webp"]
    li = 0
    lines = src.split("\n")
    for i, line in enumerate(lines):
        if 'src=""' in line and li < len(layers):
            lines[i] = line.replace('src=""', f'src="{layers[li]}"', 1)
            li += 1
    src = "\n".join(lines)

    ti = 0
    lines = src.split("\n")
    for i, line in enumerate(lines):
        if 'src=""' in line and 'width="900"' in line and ti < len(TILE_ORDER):
            lines[i] = line.replace('src=""', f'src="assets/{TILE_ORDER[ti]}.webp"', 1)
            ti += 1
    src = "\n".join(lines)

    html = f"""<!doctype html><html lang="en" class="no-js"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>RWND20S — homepage design preview</title>
<script>(function(d){{var e=d.documentElement;e.classList.remove('no-js');e.classList.add('js');}})(document);</script>
<link rel="stylesheet" href="assets/theme.css"><link rel="stylesheet" href="assets/tailwind.css">
<link rel="stylesheet" href="assets/lenis.css">
<style>body{{background:#050505;margin:0;font-family:Inter,system-ui,sans-serif}}
.font-display{{font-family:Syne,'Inter',sans-serif;letter-spacing:-.02em}}
.demo-note{{position:fixed;left:12px;bottom:12px;z-index:999;background:#111;border:1px solid #333;color:#aaa;
font:600 10px/1.5 ui-monospace,monospace;padding:8px 10px;max-width:240px}}</style>
</head><body class="rwnd-cinematic">{src}
<div class="demo-note">STATIC HOMEPAGE PREVIEW · sample content; Shopify data and checkout are not rendered</div>
<script src="assets/lenis.min.js"></script>
<script src="assets/motion.js"></script>
</body></html>"""
    (OUT / "index.html").write_text(html)

    imgs = re.findall(r'<img[^>]*>', html)
    empty = sum(1 for i in imgs if 'src=""' in i)
    print(f"preview written: {len(html)} bytes, {len(imgs)} images, {empty} with empty src")
    if empty:
        raise SystemExit("preview has blank images — fix the resolver, do not ship it")


if __name__ == "__main__":
    main()
