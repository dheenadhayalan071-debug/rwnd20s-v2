#!/usr/bin/env python3
"""Catalogue items on the price sheet that are not live on the storefront yet."""
import csv, json, re, statistics
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATEGORY_STANDARD = {"Rings": 249, "Bracelets": 480, "Chains": 150,
                     "Keychains": 200, "Charms": 169, "Pendants & Chains": 200}
MARKUP_FLOOR = 4
LIVE_SNO = {25, 24, 21, 22, 17, 18, 10, 13, 3, 4, 5, 6, 7, 2, 1, 26, 19, 27, 20, 41}
# S41 arrived as the placeholder "Bracelet"; it is a link bracelet in the same
# family as the other plain chains, so it gets a real name.
RENAME = {41: "Chain Reaction"}


def pp(x):
    x = float(x)
    if x <= 0:
        return 0
    if x >= 1000 and x % 100 == 0:
        return int(x)
    if 100 <= x < 1000 and x % 10 == 0:
        return int(x)
    step = 10 if x < 1000 else 100
    return int(round((x - (step - 1)) / step) * step) + (step - 1)


def main():
    sheet = {r["sno"]: r for r in json.loads(Path("/tmp/sheet.json").read_text())}
    sheet[24]["sell"] = 299
    sheet[26]["sell"] = 249
    for s in range(33, 54):                      # the (BLR) block: figure is cost
        sheet[s]["pur"] = sheet[s]["sell"]
        sheet[s]["sell"] = None

    mk = defaultdict(list)
    for s, r in sheet.items():
        if s >= 31:
            continue
        if r["pur"] and r["sell"]:
            mk[r["cat"]].append(r["sell"] / r["pur"])
    overall = statistics.median([v for vs in mk.values() for v in vs])

    def slug(t):
        return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")

    out = []
    for s in sorted(sheet):
        if s in LIVE_SNO:
            continue
        r = sheet[s]
        name = RENAME.get(s) or re.sub(r"\s*\(BLR\)\s*$", "", r["name"], flags=re.I).strip()
        cat = r["cat"]
        if r["sell"]:
            price, basis = pp(r["sell"]), "sheet price"
        elif cat in CATEGORY_STANDARD:
            std = CATEGORY_STANDARD[cat]
            # Rings sit at the flat price the owner set; elsewhere nothing goes
            # under cost x 4, because the category standard can undersell it.
            if cat != "Rings" and r["pur"] and pp(r["pur"] * MARKUP_FLOOR) > std:
                price = pp(r["pur"] * MARKUP_FLOOR)
                basis = f"lifted to cost {r['pur']} x {MARKUP_FLOOR}"
            else:
                price, basis = std, f"category standard for {cat}"
        else:
            price, basis = 0, "NO COST, NO PRICE - needs owner input"
        stock = r["bal"] if r["bal"] is not None else (r["stock"] if r["stock"] is not None else 1)
        out.append({"Handle": slug(name), "Title": name,
                    "Type": "Pendant" if cat == "Pendants & Chains" else cat.rstrip("s"),
                    "Cost": r["pur"] or "", "Price": price or "",
                    "Stock": stock or 1, "Basis": basis})

    with (ROOT / "archive/catalog/new-products.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["Handle", "Title", "Type", "Cost", "Price", "Stock", "Basis"])
        w.writeheader()
        w.writerows(out)

    for o in out:
        print(f"{o['Title'][:32]:32}{o['Type']:11}{str(o['Cost']):>6}{str(o['Price']):>7}{str(o['Stock']):>4}  {o['Basis'][:40]}")
    missing = [o["Title"] for o in out if not o["Price"]]
    print(f"\n{len(out)} rows | no price yet: {missing}")


if __name__ == "__main__":
    main()
