#!/usr/bin/env python3
"""Turn new-products.csv into a file Shopify will actually import.

`new-products.csv` is a working file: it carries the sheet's provenance columns
(Cost, Price, Stock, Basis) and a short header. Shopify ignores columns it does
not recognise and needs `Variant Price` / `Variant Inventory Qty` by name, so
importing that file creates 33 products with no price, no stock and no image —
or refuses them outright, depending on the release.

This builds `new-products-shopify.csv` against the same 54-column header as
`products_export_fixed.csv`, so both import files behave identically.

    python3 scripts/make_new_products_shopify.py
"""
from __future__ import annotations

import csv
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "archive/catalog/new-products.csv")
TEMPLATE = os.path.join(ROOT, "products_export_fixed.csv")
OUT = os.path.join(ROOT, "archive/catalog/new-products-shopify.csv")

# Product Category is deliberately left blank.
# The importer validates this column against the Shopify Product Taxonomy and
# rejects "Apparel & Accessories > Jewelry > Necklaces" as written, warning
# "Your import contains an invalid product category". Those strings are what a
# *theme* uses to place a product in a collection; the import wants the taxonomy
# IDs from Shopify's own export. The live file ships 40 of 69 rows blank for the
# same reason. Set the category per product in the admin after import, or
# re-export from Shopify once the products exist and adopt its format.
CATEGORY: dict[str, str] = {}

# Shopify's CSV importer only detects UTF-8 when the file starts with a BOM.
# Without one it falls back to cp1252 and every em dash / rupee sign turns into
# "â€”" style mojibake in the product description.
BOM = "\ufeff"

TAG_FOR_TYPE = {
    "Pendant": "pendants, under-500",
    "Chain": "chains, under-500",
    "Bracelet": "bracelets, under-500",
    "Ring": "rings, under-500",
    "Keychain": "keychains, under-500",
    "Charm": "charms, under-500",
}

BODY = (
    "<p><strong>[ DROP 02 // 316L SURGICAL HARDWARE ]</strong></p>"
    "<p>{lead}</p>"
    "<p>Mirror-polished 316L stainless steel — hypoallergenic, tarnish-resistant "
    "and built to be worn every day. Ships across India, COD available.</p>"
)

LEAD = {
    "Pendant": "A {title_lower} on a fine steel chain — worn alone or layered.",
    "Chain": "Plain {title_lower} in polished 316L steel, on its own or under a pendant.",
    "Bracelet": "A {title_lower} in polished 316L steel, finished with a secure clasp.",
    "Ring": "A {title_lower} cast in solid 316L steel with a deep, hand-finished relief.",
    "Keychain": "A {title_lower} in polished 316L steel — small, heavy, and built to last.",
    "Charm": "A {title_lower} in polished 316L steel, ready to hang from any chain.",
}


def money(v: str) -> str:
    """'200' -> '200.00'; '' stays empty."""
    v = (v or "").strip()
    if not v:
        return ""
    return f"{float(v):.2f}"


def main() -> int:
    with open(TEMPLATE, newline="", encoding="utf-8-sig") as fh:
        header = next(csv.reader(fh))

    rows = list(csv.DictReader(open(SRC, newline="", encoding="utf-8-sig")))
    out = []
    for r in rows:
        title = r["Title"].strip()
        ptype = r["Type"].strip()
        price = money(r["Price"])
        compare = f"{float(price) * 2:.2f}" if price else ""
        qty = (r["Stock"] or "").strip() or "1"
        lead = LEAD.get(ptype, "{title_lower} in polished 316L steel.").format(
            title_lower=title.lower()
        )

        row = {k: "" for k in header}
        row.update({
            "Handle": r["Handle"].strip(),
            "Title": title,
            "Body (HTML)": BODY.format(lead=lead),
            "Vendor": "RWND20s",
            "Product Category": CATEGORY.get(ptype, ""),
            "Type": ptype,
            "Tags": TAG_FOR_TYPE.get(ptype, ""),
            "Published": "true",
            "Option1 Name": "Title",
            "Option1 Value": "Default Title",
            "Variant SKU": r["Handle"].strip(),
            "Variant Grams": "0.0",
            "Variant Inventory Tracker": "shopify",
            "Variant Inventory Qty": qty,
            "Variant Inventory Policy": "continue",
            "Variant Fulfillment Service": "manual",
            "Variant Price": price,
            "Variant Compare At Price": compare,
            "Variant Requires Shipping": "true",
            "Variant Taxable": "true",
            "Variant Weight Unit": "g",
            "Image Src": r["Image Src"].strip(),
            "Image Position": r["Image Position"].strip() or ("1" if r["Image Src"].strip() else ""),
            "Image Alt Text": r["Image Alt Text"].strip(),
            "Gift Card": "false",
            "SEO Title": f"{title} | RWND20s",
            "SEO Description": (
                f"{title} in mirror-polished 316L stainless steel. "
                "Free shipping across India, COD available."
            ),
            "Color (product.metafields.shopify.color-pattern)": "silver",
            "Jewelry material (product.metafields.shopify.jewelry-material)": "stainless-steel",
            "Target gender (product.metafields.shopify.target-gender)": "unisex",
            "Cost per item": money(r["Cost"]),
            "Status": "active",
        })
        out.append(row)

    with open(OUT, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=header, lineterminator="\n")
        w.writeheader()
        w.writerows(out)

    noprice = [r["Handle"] for r in out if not r["Variant Price"]]
    noimg = [r["Handle"] for r in out if not r["Image Src"]]
    print(f"wrote {OUT}: {len(out)} products, {len(header)} columns")
    print(f"  unpublished/blank price : {len(noprice)} {noprice}")
    print(f"  blank image             : {len(noimg)} {noimg}")
    bad = [r["Handle"] for r in out
           if r["Variant Compare At Price"] and abs(
               float(r["Variant Compare At Price"]) - 2 * float(r["Variant Price"])) > 0.01]
    print(f"  compare-at not 2x       : {len(bad)}")
    return 1 if (noprice or noimg or bad) else 0


if __name__ == "__main__":
    raise SystemExit(main())
