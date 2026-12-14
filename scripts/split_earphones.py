#!/usr/bin/env python3
"""Split the earphones into two products: chrome (₹1099) and pink chrome (₹1299).

The earphones were one product with two colour variants. They sell as two
separate pieces, so they are now two products with their own handle, price,
SKU, photo and copy.

The old handle `pink-chrome-earphones-type-c` is retired. Shopify does not
delete on import, so after importing this file, archive that product in the
admin — otherwise both it and the two new ones are live.

    python3 scripts/split_earphones.py          # rewrite products_export_fixed.csv
    python3 scripts/split_earphones.py --check  # verify without writing

Idempotent: if the two new handles are already present it only re-checks them.
"""
from __future__ import annotations

import csv
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV = os.path.join(ROOT, "products_export_fixed.csv")
RAW = "https://raw.githubusercontent.com/dheenadhayalan071-debug/rwnd20s-v2/main/product-images/"

OLD_HANDLE = "pink-chrome-earphones-type-c"

# handle, title, colour word, sku, price, cost, stock, image, alt
PRODUCTS = [
    {
        "handle": "chrome-earphones-type-c",
        "title": "Chrome Wired Earphones (Type-C)",
        "colour": "Metallic Silver",
        "metal": "chrome silver",
        "sku": "EAR-01-SIL",
        "price": "1099.00",
        "cost": "345.00",
        "stock": "8",
        "image": "earphones-chrome-silver.jpg",
    },
    {
        "handle": "pink-chrome-earphones",
        "title": "Pink Chrome Wired Earphones (Type-C)",
        "colour": "Pink Metallic",
        "metal": "rose-pink chrome",
        "sku": "EAR-01-PNK",
        "price": "1299.00",
        "cost": "445.00",
        "stock": "8",
        "image": "earphones-pink-chrome.jpg",
    },
]

CATEGORY = "Electronics > Audio > Audio Components > Headphones & Headsets > Headphones > In-Ear Headphones"

BODY = """<p>Type-C only. Not compatible with iPhone 14 and older, or with 3.5mm jack phones. Chrome wired earphones in <strong>{colour}</strong> with an in-line mic and a matching carry case, plugging straight into USB-C Android phones and iPhone 15 or newer.</p><ul>
<li>
<strong>Design:</strong> Chrome in-ear wired earphones with an in-line mic and answer button</li>
<li>
<strong>Finish:</strong> {metal} chrome-plated housing, tangle-resistant cord</li>
<li>
<strong>Plug:</strong> Direct USB Type-C (wired, not wireless — no adapter needed)</li>
<li>
<strong>In the box:</strong> Matching carry case</li>
<li>
<strong>Dispatch:</strong> Shipped within 24 hours from Madurai · COD available</li>
</ul><p><strong>Care:</strong> Coil loosely inside the included carry case after use. Avoid sharp bends near the Type-C plug.</p>"""


def main() -> int:
    check_only = "--check" in sys.argv

    with open(CSV, newline="", encoding="utf-8-sig") as fh:
        reader = csv.DictReader(fh)
        fields = reader.fieldnames
        rows = list(reader)

    already = {r["Handle"] for r in rows}
    if all(p["handle"] in already for p in PRODUCTS):
        print("already split — nothing to do")
        return 0

    # the old rows are the template: keep every column we are not deliberately changing
    old = [r for r in rows if r["Handle"] == OLD_HANDLE]
    if not old:
        print(f"ERROR: template rows for {OLD_HANDLE} not found")
        return 1
    template = old[0]

    new_rows = []
    for p in PRODUCTS:
        r = dict(template)
        r["Handle"] = p["handle"]
        r["Title"] = p["title"]
        r["Body (HTML)"] = BODY.format(colour=p["colour"], metal=p["metal"])
        r["Option1 Name"] = "Title"
        r["Option1 Value"] = "Default Title"
        r["Variant SKU"] = p["sku"]
        r["Variant Inventory Qty"] = p["stock"]
        r["Variant Price"] = p["price"]
        r["Variant Compare At Price"] = f"{float(p['price']) * 2:.2f}"
        r["Cost per item"] = p["cost"]
        r["Image Src"] = RAW + p["image"]
        r["Image Position"] = "1"
        r["Image Alt Text"] = f"{p['title']} — {p['metal']} Type-C wired earphones on black satin"
        r["Variant Image"] = RAW + p["image"]
        r["SEO Title"] = f"{p['title']} | RWND20s"
        r["SEO Description"] = (
            f"{p['colour']} Type-C wired earphones with in-line mic and carry case. "
            "COD across India."
        )
        r["Published"] = "true"
        r["Status"] = "active"
        new_rows.append(r)

    # drop every old row, insert the two new products where the old one sat
    out = []
    inserted = False
    for r in rows:
        if r["Handle"] == OLD_HANDLE:
            if not inserted:
                out.extend(new_rows)
                inserted = True
            continue
        out.append(r)

    print(f"{OLD_HANDLE}: {len(old)} row(s) -> 2 products")
    for p in PRODUCTS:
        print(f"   {p['handle']:38} {p['title']:44} Rs {p['price']:>8}  stock {p['stock']}")
    print(f"file: {len(rows)} rows -> {len(out)} rows")

    if check_only:
        return 0

    with open(CSV, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=fields, lineterminator="\n")
        w.writeheader()
        w.writerows(out)
    print("written")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
