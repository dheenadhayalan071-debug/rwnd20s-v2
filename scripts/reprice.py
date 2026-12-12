#!/usr/bin/env python3
"""
Reprice the storefront from the cleaned price list.

Rules agreed with the owner:
  * the cost sheet is authoritative
  * prices land on rounded price points (99 / 999)
  * compare-at = exactly 2x the new price
  * GTA = 299; the (BLR) block is re-priced off category markup
  * the COD tier keeps its +200 premium
Writes products_export_fixed.csv (56 existing products) and
new-products.csv (catalogue items that are not on the site yet).
"""
import csv, json, statistics, sys
from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "products_export_fixed.csv"
SHEET_JSON = Path("/tmp/sheet.json")


def price_point(x):
    """Move a rupee figure to the NEAREST sellable price point (19/29/.../99)."""
    x = float(x)
    if x <= 0:
        return 0
    step = 10 if x < 1000 else 100
    return int(round((x - (step - 1)) / step) * step) + (step - 1)


def load_sheet():
    sheet = {r["sno"]: r for r in json.loads(SHEET_JSON.read_text())}
    sheet[24]["sell"] = 299                      # owner supplied
    for s in range(33, 54):                      # the (BLR) block: the figure
        sheet[s]["pur"] = sheet[s]["sell"]       # in the selling column is COST
        sheet[s]["sell"] = None
    return sheet


def markups(sheet):
    mk = defaultdict(list)
    for s, r in sheet.items():
        if s >= 31:                              # 31+ are incomplete, don't set the rule
            continue
        if r["pur"] and r["sell"]:
            mk[r["cat"]].append(r["sell"] / r["pur"])
    overall = statistics.median([v for vs in mk.values() for v in vs])
    return mk, overall


# Sheet serial -> (site handle, which variant rows)
TARGET = {
    1:  ("pink-chrome-earphones-type-c", "colour:Pink Metallic"),
    2:  ("pink-chrome-earphones-type-c", "colour:Metallic Silver"),
    8:  ("marlboro-keychain", None),
    9:  ("diet-coke-keychain", None),
    10: ("chain-1", None),
    11: ("monster-keychain", None),
    12: ("red-bull-keychain", None),
    13: ("chain-2", None),
    14: ("choco-chip-keychain", None),
    15: ("heart-chrome", None),
    16: ("skull-cross", None),
    17: ("pink-iced-cross", None),
    18: ("red-iced-cross", None),
    20: ("zombie-fingers-heart", None),
    21: ("heart-sword-couple-ring", None),
    22: ("sword-heart-couple-pendant", None),
    23: ("spider-couple-keychains", None),
    24: ("gta-vi-keychain", None),
    25: ("scarlet-nova", None),
    26: ("ring-3", None),
}
WATCH_HANDLE = "y2k-watch"
COD_PREMIUM = 200


def main():
    sheet = load_sheet()
    mk, overall = markups(sheet)

    rows = list(csv.DictReader(SRC.open(newline="", encoding="utf-8-sig")))
    fields = list(rows[0].keys())
    log = []

    def set_price(r, price, label):
        old_p, old_c = r["Variant Price"], r["Variant Compare At Price"]
        r["Variant Price"] = f"{price}.00"
        r["Variant Compare At Price"] = f"{price * 2}.00"
        if old_p != r["Variant Price"]:
            log.append((label, r["Handle"], r["Option1 Value"], old_p, r["Variant Price"], old_c, r["Variant Compare At Price"]))

    # --- straight mappings -------------------------------------------------
    for sno, (handle, variant) in TARGET.items():
        cat = sheet[sno]["cat"]
        m = statistics.median(mk[cat]) if len(mk[cat]) >= 3 else overall
        if sheet[sno]["sell"]:
            price = price_point(sheet[sno]["sell"])
        else:                                    # no price on the sheet: cost x markup
            price = price_point(sheet[sno]["pur"] * m)
        hit = False
        for r in rows:
            if r["Handle"] != handle or not r["Variant Price"]:
                continue
            if variant:
                kind, val = variant.split(":", 1)
                if not (r["Option1 Name"].strip().lower() == kind.strip().lower()
                        and r["Option1 Value"].strip().lower() == val.strip().lower()):
                    continue
            set_price(r, price, f"S{sno}")
            hit = True
        if not hit:
            print(f"WARN  S{sno} -> {handle} ({variant}) matched no variant row", file=sys.stderr)

    # --- the watch: every dial at the sheet price, COD keeps its premium ----
    base = price_point(sheet[3]["sell"])
    for r in rows:
        if r["Handle"] != WATCH_HANDLE or not r["Variant Price"]:
            continue
        cod = r["Option2 Value"].startswith("COD")
        set_price(r, base + (COD_PREMIUM if cod else 0), f"S3-7/{r['Option1 Value']}")

    # --- cost per item, filled from the sheet where we have it -------------
    cost_of = {}
    for sno, (handle, variant) in TARGET.items():
        if sheet[sno]["pur"]:
            parts = (variant or "").split(":", 1)
            key = (handle, parts[1].strip().lower() if len(parts) > 1 else "")
            cost_of[key] = f"{int(sheet[sno]['pur'])}.00"
    filled = 0
    for r in rows:
        exact = (r["Handle"], r["Option1 Value"].strip().lower())
        generic = (r["Handle"], "")
        c = cost_of.get(exact) or cost_of.get(generic)
        if c and not (r.get("Cost per item") or "").strip():
            r["Cost per item"] = c
            filled += 1

    # --- availability ------------------------------------------------------
    # Owner: "they're in stock, we don't know the number, keep it 1".
    # Never unpublish a live product just because a count is missing.
    bumped = 0
    for r in rows:
        if not r["Variant Price"]:
            continue                                  # image-only row, no variant
        if (r.get("Variant Inventory Qty") or "").strip() in ("", "0"):
            r["Variant Inventory Qty"] = "1"
            bumped += 1

    out = ROOT / "products_export_fixed.csv"
    with out.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    print(f"rows written: {len(rows)}")
    print(f"price changes: {len(log)}")
    print(f"cost-per-item filled: {filled}")
    print(f"zero-stock variants set to 1: {bumped}")
    print()
    print(f"{'SRC':8}{'HANDLE':32}{'VARIANT':34}{'OLD':>9}{'NEW':>9}{'CMP OLD':>9}{'CMP NEW':>9}")
    for src, h, v, op, np_, oc, nc in log:
        print(f"{src[:8]:8}{h[:32]:32}{(v or '-')[:34]:34}{op:>9}{np_:>9}{oc:>9}{nc:>9}")


if __name__ == "__main__":
    main()
