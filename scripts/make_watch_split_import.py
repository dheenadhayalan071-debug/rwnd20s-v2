#!/usr/bin/env python3
"""Create a Shopify overwrite import that splits Y2K Watch into six products.

The source Y2K Watch currently has six dial values and two checkout tiers per
dial. This import keeps the two checkout-tier variants on each product, but
makes the dial colour a separate product. The existing handle `y2k-watch` is
retained for Black so that Shopify's "overwrite products with matching handles"
replaces the current product; the other five handles create separate products.

Generated gallery images must already be merged to main before importing,
because Shopify fetches the public raw GitHub URLs below.
"""
from __future__ import annotations

import csv
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "products_export_fixed.csv")
OUTPUT = os.path.join(ROOT, "y2k-watch-split-import.csv")
RAW = "https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/"

COLOURS = [
    ("Black", "y2k-watch", "black", "y2k-watch-black.jpg", "y2k-watch-black.jpg"),
    ("Cobalt Blue", "y2k-watch-cobalt-blue", "cobalt-blue", "y2k-watch-blue.jpg", "y2k-watch-blue.jpg"),
    ("Rose Mauve", "y2k-watch-rose-mauve", "rose-mauve", "y2k-watch-pink.jpg", "y2k-watch-pink.jpg"),
    ("Silver Grid", "y2k-watch-silver-grid", "silver-grid", "y2k-watch-silver.jpg", "y2k-watch-silver.jpg"),
    ("Wine Red", "y2k-watch-wine-red", "wine-red", "y2k-watch-red.jpg", "y2k-watch-red.jpg"),
    ("Rainbow", "y2k-watch-rainbow", "rainbow", "y2k-watch-rainbow.jpg", "y2k-watch-rainbow.jpg"),
]
PREPAID = "Prepaid Dispatch (Free Shipping)"
COD = "COD (₹150 advance)"


def image_url(name: str) -> str:
    return RAW + "product-images/y2k-watch/" + name


def main() -> None:
    with open(SOURCE, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        fields = reader.fieldnames
        source_rows = list(reader)
    source = next(r for r in source_rows if r["Handle"] == "y2k-watch" and r["Title"].strip())
    source_variants = {}
    for r in source_rows:
        if r["Handle"] != "y2k-watch":
            continue
        tier = r.get("Option2 Value", "").strip()
        colour = r.get("Option1 Value", "").strip()
        # This source export predates BOM cleanup and carries the COD label as
        # cp1252 mojibake; match its prefix, then emit the correct UTF-8 label.
        if tier == PREPAID:
            source_variants[(colour, PREPAID)] = r
        elif tier.startswith("COD"):
            source_variants[(colour, COD)] = r
    expected_colours = {colour for colour, *_ in COLOURS}
    missing = [(colour, tier) for colour in expected_colours for tier in (PREPAID, COD)
               if (colour, tier) not in source_variants]
    if missing:
        raise SystemExit(f"Missing source variant rows: {missing}")

    rows = []
    for colour, handle, slug, base_photo, current_photo in COLOURS:
        gallery = [f"{slug}-angle.jpg", f"{slug}-motion.jpg", f"{slug}-box.jpg"]
        urls = [RAW + "product-images/" + current_photo] + [image_url(n) for n in gallery]
        product_title = f"Y2K Watch — {colour}"
        body = source["Body (HTML)"]
        # Remove the old multi-colour claim; keep specs, policy and fulfillment copy.
        body = body.replace(
            "in five colours — Black, Cobalt Blue, Rose Mauve, Silver Grid and Wine Red",
            f"in {colour}",
        )
        body = body.replace(
            "<li>\n<strong>Dials:</strong> Black · Cobalt Blue · Rose Mauve · Silver Grid · Wine Red</li>",
            f"<li>\n<strong>Dial:</strong> {colour}</li>",
        )
        seo = f"Y2K Watch — {colour} | RWND20s"
        seo_desc = f"Y2K stainless-steel watch with a {colour.lower()} dial, quartz movement and linked steel bracelet. Prepaid ₹2,300 or COD ₹2,500 with ₹150 UPI advance."

        for idx, tier in enumerate((PREPAID, COD)):
            row = {k: "" for k in fields}
            variant = source_variants[(colour, tier)]
            # Product-level fields are populated on the first row only.
            row["Handle"] = handle
            if idx == 0:
                for key in ("Vendor", "Product Category", "Type", "Tags", "Published", "Gift Card"):
                    row[key] = source.get(key, "")
                row["Title"] = product_title
                row["Body (HTML)"] = body
                row["SEO Title"] = seo
                row["SEO Description"] = seo_desc
                row["Status"] = source.get("Status", "active")
                row["Image Src"] = urls[0]
                row["Image Position"] = "1"
                row["Image Alt Text"] = f"{product_title} — original product photo"
            row["Option1 Name"] = "Checkout Tier"
            row["Option1 Value"] = tier
            row["Variant SKU"] = variant.get("Variant SKU", "")
            for key in (
                "Variant Grams", "Variant Inventory Tracker", "Variant Inventory Qty",
                "Variant Inventory Policy", "Variant Fulfillment Service", "Variant Price",
                "Variant Compare At Price", "Variant Requires Shipping", "Variant Taxable",
                "Unit Price Total Measure", "Unit Price Total Measure Unit",
                "Unit Price Base Measure", "Unit Price Base Measure Unit", "Variant Barcodes",
                "Variant Weight Unit", "Variant Tax Code", "Cost per item",
                "Variant Packed Length", "Variant Packed Width", "Variant Packed Height",
                "Variant Packed Dimension Unit",
            ):
                row[key] = variant.get(key, "")
            row["Variant Image"] = urls[0]
            rows.append(row)

        # Three generated treatments follow the original, truthful product photo.
        labels = ("angled studio", "motion-light", "black presentation-box")
        for pos, (url, label) in enumerate(zip(urls[1:], labels), start=2):
            row = {k: "" for k in fields}
            row["Handle"] = handle
            row["Image Src"] = url
            row["Image Position"] = str(pos)
            row["Image Alt Text"] = f"{product_title} — generated {label} view"
            rows.append(row)

    with open(OUTPUT, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    print(f"Wrote {OUTPUT}: {len(COLOURS)} products, {len(rows)} rows, 18 generated images + 6 original lead photos")
    print("Importer setting: overwrite products with matching handles = ON")
    print("Import only after these image URLs exist on main.")


if __name__ == "__main__":
    main()
