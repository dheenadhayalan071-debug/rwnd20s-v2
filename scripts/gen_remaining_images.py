#!/usr/bin/env python3
"""Generate the last 14 products that have no photo.

Run this once per turn until it reports 0 remaining — image generation is capped
at 10 per turn, so the first run does 10 and the rest wait for the next turn.

    python3 scripts/gen_remaining_images.py            # generate up to --limit
    python3 scripts/gen_remaining_images.py --limit 4  # top up
    python3 scripts/gen_remaining_images.py --list     # just show the queue

The image tool is not reachable from Python, so this script prints the exact
job list (prompt + output path) instead of calling it. Paste each one into a
generate_image call; the prompts are already in brand style.
"""
from __future__ import annotations

import csv
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "product-images", "generated")

STYLE = (
    "Professional jewellery product photograph, one item centred on draped black silk "
    "fabric, mirror-polished 316L stainless steel, hard specular highlights, one softbox "
    "from the upper left, moody after-dark lighting, deep shadows, photorealistic macro "
    "detail, square 1:1 composition."
)

# handle -> (prompt subject, alt text)
JOBS = {
    # ---- pendants (5)
    "serpent-pendant": (
        "A single large silver serpent pendant: a coiled snake with detailed scales, a "
        "raised head and fangs, hanging from a fine silver chain.",
        "Serpent Pendant",
    ),
    "star-swirl-pendant": (
        "A single silver star-swirl pendant: a polished five-point star with swirling "
        "spiral arms curling around it, hanging on a fine silver chain.",
        "Star Swirl Pendant",
    ),
    "red-cross-with-red-heart": (
        "A single silver cross pendant with a glossy deep-red heart of red enamel set at "
        "its centre, small ruby-red stones, hanging on a fine silver chain.",
        "Red Cross with Red Heart",
    ),
    "y2k-heart-pendant": (
        "A single chunky Y2K-style silver heart pendant: a puffed three-dimensional heart "
        "with a thick bail and clear crystal stones, on a chunky silver ball chain.",
        "Y2K Heart Pendant",
    ),
    "silver-cross-with-black-stone": (
        "A single silver cross pendant set with one large faceted black onyx stone at its "
        "centre, polished bevels, hanging on a fine silver chain.",
        "Silver Cross with Black Stone",
    ),
    # ---- chains (4)
    "silver-chain-thin": (
        "A single very fine thin silver chain necklace, delicate 1.5 mm cable links, laid "
        "in soft loops, small lobster clasp.",
        "Silver Chain (Thin)",
    ),
    "black-chain": (
        "A single black PVD-coated stainless steel chain necklace, polished black links "
        "with a subtle steel shine, laid in soft loops.",
        "Black Chain",
    ),
    "snake-chain": (
        "A single silver snake chain necklace, smooth rounded close-fitting links forming "
        "a liquid metallic tube, laid in soft loops.",
        "Snake Chain",
    ),
    "black-rectangle-chain": (
        "A single black stainless steel chain necklace with flat rectangular bar links, "
        "polished black finish with steel edges, laid in soft loops.",
        "Black Rectangle Chain",
    ),
    # ---- bracelets (2)
    "silver-feather-bracelet": (
        "A single silver bracelet of overlapping curved feather links, each feather "
        "engraved with a central quill, polished, with a lobster clasp.",
        "Silver Feather Bracelet",
    ),
    "star-with-stone-bracelet": (
        "A single silver chain bracelet with a large five-point star charm set with one "
        "faceted purple crystal stone at its centre, beaded edge.",
        "Star with Stone Bracelet",
    ),
    # ---- rings (4)
    "red-eye-monkey-ring": (
        "A single chunky silver monkey-head ring, sculpted angry monkey face with bared "
        "teeth and two glowing red cubic-zirconia eyes, thick band.",
        "Red Eye Monkey Ring",
    ),
    "evil-skull-ring": (
        "A single chunky silver evil-skull ring, menacing skull face with grinning teeth, "
        "two small pointed horns and deep dark eye sockets, heavy band.",
        "Evil Skull Ring",
    ),
    "thick-black-silver-bracelet": (
        "A single thick two-tone bracelet: heavy polished silver curb links alternating "
        "with black PVD-coated links, chunky statement proportions, fold-over clasp.",
        "Thick Black Silver Bracelet",
    ),
    "fox-huge-ring": (
        "A single oversized chunky silver fox-head ring, sculpted angular fox face with "
        "pointed ears and a textured fur mane, very heavy wide band.",
        "Fox Huge Ring",
    ),
}


# Shots that exist but are wrong and must be regenerated. These have an Image Src
# already, so missing() will not surface them.
REDO = {
    "black-rectangle-chain": (
        "A single necklace chain made of flat rectangular bar links finished in "
        "MATTE BLACK — every link is black, not silver. Only the link edges catch a "
        "thin bright steel highlight. The piece must read as black jewellery at a "
        "glance, blacker than the black silk beneath it.",
        "Black Rectangle Chain",
    ),
}


def missing() -> list[str]:
    rows = list(csv.DictReader(open(os.path.join(ROOT, "archive/catalog/new-products.csv"), newline="", encoding="utf-8-sig")))
    out = []
    for r in rows:
        if (r.get("Image Src") or "").strip():
            continue
        out.append(r["Handle"])
    return out


def main() -> int:
    want = missing()
    todo = [h for h in want if h in JOBS]
    unknown = [h for h in want if h not in JOBS]

    redo = list(REDO)

    if "--list" in sys.argv:
        for h in todo:
            print(f"{h:32} {JOBS[h][1]}")
        if unknown:
            print("\nneeds a prompt written (not in JOBS):", ", ".join(unknown))
        for h in redo:
            print(f"{h:32} REDO {REDO[h][1]}")
        print(f"\n{len(todo)} queued, {len(redo)} redo, {len(want)} without an image")
        return 0

    limit = 10
    if "--limit" in sys.argv:
        limit = int(sys.argv[sys.argv.index("--limit") + 1])

    batch = todo[:limit]
    print(f"# {len(batch)} of {len(todo)} remaining — generate each with generate_image")
    print(f"# save to: product-images/generated/<handle>.jpg\n")
    for h in batch:
        subject, alt = JOBS[h]
        print(f"## {h}  ({alt})")
        print(f"path:   product-images/generated/{h}.jpg")
        print(f"prompt: {subject} {STYLE}\n")
    if len(todo) > limit:
        rest = ", ".join(todo[limit:])
        print(f"# still queued for the next turn: {rest}")
    if unknown:
        print(f"# no prompt yet: {', '.join(unknown)}")
    if redo:
        print("# ---- redo: already has a photo, but the current one is wrong ----\n")
        for h in redo:
            subject, alt = REDO[h]
            print(f"## {h}  ({alt})  REDO")
            print(f"path:   product-images/generated/{h}.jpg")
            print(f"prompt: {subject} {STYLE}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
