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


# Real catalog photos, used to fill the real card markup below.
CARD_DATA = [
    ("3-PIECE Y2K MYSTERY CYBER SET", "Rs. 1,199.00", "Rs. 2,894.00", "tile-mystery.webp", "SAVE Rs. 1,695"),
    ("BONEBOUND HEART", "Rs. 549.00", "Rs. 1,598.00", "tile-chains.webp", "SAVE Rs. 1,049"),
    ("CHERRY CAN", "Rs. 549.00", "Rs. 1,098.00", "tile-audio.webp", None),
    ("CHROME LATTICE", "Rs. 549.00", "Rs. 1,098.00", "tile-keychains.webp", None),
]


def build_cards(source: str) -> str:
    """Populate the theme's card classes with labelled sample products.

    A real Liquid render chooses a single image, price and CTA branch. For this
    static preview, construct those branches explicitly rather than stripping
    all Liquid conditionals and displaying all variants at once.
    """
    def classes(pattern: str) -> str:
        match = re.search(pattern, source)
        if not match:
            raise ValueError("Storefront card structure changed; update the preview")
        return match.group(1)

    article = classes(r'<article[^>]*class="([^"]*rwnd-card[^"]*)"')
    media = classes(r'<div class="([^"]*rwnd-media relative[^"]*)"')
    body = classes(r'<div class="([^"]*rwnd-card-body[^"]*)"')
    title_class = classes(r'<h3 class="([^"]*rwnd-card-title[^"]*)"')
    price_class = classes(r'<div class="([^"]*rwnd-price-row[^"]*)"')
    cards = []
    for i, (title, price, was, img, save) in enumerate(CARD_DATA):
        badge = (f'<div class="rwnd-badges"><span class="rwnd-badge rwnd-badge--save">{save}</span></div>' if save else '')
        cards.append(
            f'<article data-reveal style="--i:{i % 4}" class="{article}">'
            f'<div class="{media}"><a href="#!" class="flex h-full w-full items-center justify-center">'
            f'<img src="assets/{img}" alt="{title}" width="600" height="750" loading="lazy" '
            f'class="rwnd-media-img h-full w-full object-contain"></a>{badge}</div>'
            f'<div class="{body}"><div><h3 class="{title_class}"><a href="#!">{title}</a></h3>'
            f'<div class="{price_class}"><span>{price}</span>'
            f'<span class="rwnd-price-was">{was}</span></div></div>'
            '<button type="button" class="rwnd-cta rwnd-cta--sm mt-3">+ ADD TO BAG</button>'
            '</div></article>'
        )
    return "".join(cards)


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

    # Replace the product grid loop with real cards, before the generic stripper.
    #
    # Match the loop that actually *contains* the card. The storefront has
    # several `for product` loops and the first one is a 340-character handle
    # lookup near the top of the file — matching by position replaced that and
    # silently dropped the entire grid.
    def swap_grid(match):
        body = match.group(0)
        return build_cards(body) if "<article" in body else ""

    # No count=1: the grid is the second `for product` loop, and stopping after
    # the first replacement dropped it entirely.
    src = re.sub(
        r"\{%-?\s*for product in [^%]*%\}[\s\S]*?\{%-?\s*endfor\s*-?%\}",
        swap_grid,
        src,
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
