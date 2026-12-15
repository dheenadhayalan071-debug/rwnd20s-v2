#!/usr/bin/env python3
"""Write valid Shopify product categories into the import files.

The importer validates `Product Category` against the Shopify Product Taxonomy
and warns "Your import contains an invalid product category" on anything it does
not recognise. The path alone is not enough — Shopify's own export writes the
taxonomy GID followed by the path:

    gid://shopify/TaxonomyCategory/aa-6-8 : Apparel & Accessories > Jewelry > Necklaces

Every value below is verified against the published taxonomy
(Shopify/product-taxonomy, dist/en/categories.txt) before it is written, so a
typo fails here instead of turning into a warning in the admin.

    python3 scripts/fix_product_categories.py --verify-taxonomy /tmp/tax/categories.txt
    python3 scripts/fix_product_categories.py            # rewrite the CSVs

Idempotent.
"""
from __future__ import annotations

import csv
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# taxonomy GID -> exact path, all confirmed present in the published taxonomy
TAXONOMY = {
    "aa-6-9": "Apparel & Accessories > Jewelry > Rings",
    "aa-6-8": "Apparel & Accessories > Jewelry > Necklaces",
    "aa-6-3": "Apparel & Accessories > Jewelry > Bracelets",
    "aa-6-5-1": "Apparel & Accessories > Jewelry > Charms & Pendants > Pendants",
    "aa-6-11": "Apparel & Accessories > Jewelry > Watches",
    "aa-6-7": "Apparel & Accessories > Jewelry > Jewelry Sets",
    "aa-4-1": "Apparel & Accessories > Handbag & Wallet Accessories > Keychains",
    "el-2-2-7-1-3": "Electronics > Audio > Audio Components > Headphones & Headsets > Headphones > In-Ear Headphones",
}


def gid(key: str) -> str:
    return f"gid://shopify/TaxonomyCategory/{key}"


def value(key: str) -> str:
    return f"{gid(key)} : {TAXONOMY[key]}"


# Which category each product type should land in.
TYPE_TO_KEY = {
    "Ring": "aa-6-9",
    "Pendant": "aa-6-5-1",
    "Charm": "aa-6-5-1",
    "Chain": "aa-6-8",
    "Necklace": "aa-6-8",
    "Bracelet": "aa-6-3",
    "Keychain": "aa-4-1",
    "Set": "aa-6-7",
    "Audio": "el-2-2-7-1-3",
    "Watch": "aa-6-11",
    "Choker": "aa-6-8",
}

# Handles whose Type is not the right signal, or that need a specific node.
HANDLE_OVERRIDE = {
    "gta-keychain": "aa-4-1",               # Type is blank on this row
    "3-piece-y2k-cyber-set": "aa-6-7",       # a bundle, sold as a set
    "y2k-watch": "aa-6-11",
    "chrome-earphones-type-c": "el-2-2-7-1-3",
    "pink-chrome-earphones": "el-2-2-7-1-3",
}

FILES = ["products_export_fixed.csv", "archive/catalog/new-products-shopify.csv"]


def verify(tax_file: str) -> int:
    """Every value we are about to write must exist in the published taxonomy."""
    # the published file pads the GID to a column, so compare normalised pairs
    valid = set()
    with open(tax_file, encoding="utf-8") as fh:
        for line in fh:
            if not line.startswith("gid://"):
                continue
            gid_part, _, path = line.partition(" : ")
            valid.add((gid_part.strip(), path.strip()))

    bad = 0
    for key, path in TAXONOMY.items():
        want = f"{gid(key)} : {path}"
        ok = (gid(key), path) in valid
        print(f"  {'OK ' if ok else 'BAD'} {want[:110]}")
        if not ok:
            bad += 1
    print(f"\n{len(TAXONOMY) - bad}/{len(TAXONOMY)} values verified against the taxonomy")
    return 1 if bad else 0


def main() -> int:
    if "--verify-taxonomy" in sys.argv:
        tax_file = sys.argv[sys.argv.index("--verify-taxonomy") + 1]
        return verify(tax_file)

    total_changed = 0
    for name in FILES:
        path = os.path.join(ROOT, name)
        if not os.path.exists(path):
            continue
        with open(path, newline="", encoding="utf-8-sig") as fh:
            reader = csv.DictReader(fh)
            fields = reader.fieldnames
            rows = list(reader)
        if "Product Category" not in fields:
            print(f"{name}: no Product Category column, skipped")
            continue

        changed = unmatched = 0
        for r in rows:
            handle = r["Handle"].strip()
            key = HANDLE_OVERRIDE.get(handle) or TYPE_TO_KEY.get(r.get("Type", "").strip())
            if not key:
                continue
            want = value(key)
            if r["Product Category"].strip() != want:
                r["Product Category"] = want
                changed += 1

        # rows whose Type we do not map yet
        types = {r.get("Type", "").strip() for r in rows}
        unmatched = sorted(t for t in types if t and t not in TYPE_TO_KEY)
        total_changed += changed

        if changed:
            with open(path, "w", newline="", encoding="utf-8-sig") as fh:
                w = csv.DictWriter(fh, fieldnames=fields, lineterminator="\n")
                w.writeheader()
                w.writerows(rows)
        print(f"{name}: {changed} category cell(s) set"
              + (f"  | unmapped types: {unmatched}" if unmatched else ""))

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
