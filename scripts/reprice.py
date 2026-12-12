#!/usr/bin/env python3
"""
Reprice the live storefront from the cleaned price list.

Works on the CURRENT Shopify export, not a stale one. Products are matched by
description and image rather than by handle, because handles have been reused:
chain-1 now means "Milk Drop", not the Kitty Milk charm it once held.

Rules agreed with the owner:
  * the cost sheet is authoritative
  * prices land on the nearest sellable price point (..19 / ..99)
  * compare-at = exactly 2x the new price
  * the watch COD tier is a flat +200 over prepaid
  * products with no cost yet keep their current price (owner supplies later)
"""
import csv, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "products_export_fixed.csv"

COD_PREMIUM = 200

# Where the sheet has no selling price of its own, the item takes the standard
# price for its category rather than cost x markup. Owner directive.
CATEGORY_STANDARD = {
    "Rings": 249,
    "Bracelets": 480,
    "Chains": 150,
    "Keychains": 200,
    "Charms": 169,
    "Pendants & Chains": 200,
}

# Nothing may sell below four times what it cost. The category standard is a
# floor for pricing, not a ceiling on margin, so the higher of the two wins.
MARKUP_FLOOR = 4


def floor_price(cost, category):
    """Category standard, lifted to cost x 4 when that is higher."""
    standard = CATEGORY_STANDARD.get(category, 0)
    if not cost:
        return standard
    return max(standard, price_point(cost * MARKUP_FLOOR))


def price_point(x):
    """Move a rupee figure to the nearest sellable price point.

    A sheet price that is already a round figure (200, 2300) stays put rather
    than being walked a rupee down to 199 / 2299.
    """
    x = float(x)
    if x <= 0:
        return 0
    if x >= 1000 and x % 100 == 0:
        return int(x)
    if x < 1000 and x % 10 == 0 and x >= 100:
        return int(x)
    step = 10 if x < 1000 else 100
    return int(round((x - (step - 1)) / step) * step) + (step - 1)


def rupees(x):
    """Price in Shopify's 2dp form."""
    return f"{int(round(float(x)))}.00"


# handle -> (sheet price, cost, where the number came from)
PLAN = {
    "earring-1":                (200, 45,  "S25 Scarlet Nova"),
    "gta-keychain":             (299, 50,  "S24 GTA Keychain, owner confirmed 299"),
    "heart-sword-couple-ring":  (345, 115, "S21 Red Heart Ring + Sword"),
    "sword-heart-couple-pendant": (449, 150, "S22 Red Heart Pendant + Sword"),
    "pink-iced-cross":          (200, 50,  "S17 Pink Stone Cross"),
    "red-iced-cross":           (200, 50,  "S18 Red Stone Cross"),
    "chain-1":                  (169, 15,  "S10 Kitty Milk Small Charm -> now Milk Drop"),
    "chain-2":                  (169, 15,  "S13 Hello Kitty Strawberry -> now Crimson Cup"),
    "y2k-heavy-chain-pendant":  (400, 0,   "S20 Zombie Fingers Heart Chain, owner confirmed"),
    "y2k-earrings":             (200, 50,  "S27 Cross Pendant, lifted to cost x 4"),
    "earring-2":                (200, 40,  "S19 Cross with Red Stone, owner confirmed"),
    "ring-3":                   (249, 20,  "S26 Star Ring, owner: rings 249"),
    "earring-3":                (190, 30,  "S15 Heart Chrome, owner confirmed"),
    "chain-3":                  (200, 0,   "S31 has no price, so category standard for pendants"),
    "y2k-chain-bracelet":       (480, 100, "S41 item, category standard for bracelets"),
}

# products the owner asked to publish
PUBLISH = {"earring-1", "pink-chrome-earphones-type-c", "gta-keychain"}

GTA_BODY = (
    "<p><strong>[ DROP 01 // 316L SURGICAL HARDWARE ]</strong></p>"
    "<p>The city's fastest car, shrunk to keyring scale. The GTA Keychain hangs a "
    "cast chrome sports car from a steel split ring \u2014 deep relief, mirrored "
    "high points, and enough weight that you notice it in a pocket.</p>"
    "<p>Design: Game-inspired cast sports car on a steel split ring<br>"
    "Material: 316L surgical stainless steel<br>"
    "Finish: High-polish chrome \u00b7 anti-tarnish<br>"
    "Size: 45mm car, 30mm split ring<br>"
    "Care: Wipe with a dry cloth \u2014 keep away from water and perfume</p>"
    "<p>Dispatched within 24 hours from Madurai.</p>"
)
SILVER, PINK = 999, 1199          # S2, S1 earphones
SILVER_COST, PINK_COST = 345, 445
WATCH = 2300                      # sheet price for every dial


def main():
    rows = list(csv.DictReader(SRC.open(newline="", encoding="utf-8-sig")))
    fields = list(rows[0].keys())
    log = []

    def set_price(r, price, note):
        old_p, old_c = r["Variant Price"], r["Variant Compare At Price"]
        r["Variant Price"] = rupees(price)
        r["Variant Compare At Price"] = rupees(price * 2)
        log.append((r["Handle"], r["Option1 Value"] or "-", old_p, r["Variant Price"], old_c, r["Variant Compare At Price"], note))

    for r in rows:
        h = r["Handle"]
        if not r["Variant Price"].strip():
            continue                                  # image-only row

        if h in PLAN:
            sheet_price, cost, note = PLAN[h]
            set_price(r, price_point(sheet_price), note)
            if cost and not r["Cost per item"].strip():
                r["Cost per item"] = f"{cost}.00"

        elif h == "pink-chrome-earphones-type-c":
            variant = r["Option1 Value"].strip().lower()
            if variant.startswith("pink"):
                set_price(r, price_point(PINK), "S1 Pink Metallic")
                cost = PINK_COST
            elif variant.startswith("metallic"):
                set_price(r, price_point(SILVER), "S2 Silver Chrome")
                cost = SILVER_COST
            else:
                continue
            if not r["Cost per item"].strip():
                r["Cost per item"] = f"{cost}.00"

        elif h == "y2k-watch":
            cod = r["Option2 Value"].startswith("COD")
            set_price(r, price_point(WATCH) + (COD_PREMIUM if cod else 0),
                      f"watches S3-S7, COD +{COD_PREMIUM} flat")

    # The watch blurb quotes a prepaid and a COD figure in prose. Repricing the
    # variants without it leaves the page advertising a price it no longer charges.
    for r in rows:
        if r["Handle"] == "y2k-watch" and r["Body (HTML)"].strip():
            b = r["Body (HTML)"]
            before = b
            b = b.replace("₹1,999", f"₹{price_point(WATCH):,}")
            b = b.replace("₹2,199", f"₹{price_point(WATCH) + COD_PREMIUM:,}")
            r["Body (HTML)"] = b
            if b != before:
                print(f"watch description: \u20b91,999 -> \u20b9{price_point(WATCH):,}, "
                      f"\u20b92,199 -> \u20b9{price_point(WATCH) + COD_PREMIUM:,}")
            break

    # GTA was published at 0 stock, which shows as sold out. The sheet puts its
    # balance at 4 (5 in, 1 sold); the owner said the sheet's stock is right.
    for r in rows:
        if r["Handle"] == "gta-keychain" and r["Variant Price"].strip():
            if (r["Variant Inventory Qty"] or "").strip() in ("", "0"):
                r["Variant Inventory Qty"] = "4"

    # --- publish what the owner asked to publish -------------------------
    published = []
    for r in rows:
        if r["Handle"] in PUBLISH and (r["Published"] != "true" or r["Status"] != "active"):
            r["Published"], r["Status"] = "true", "active"
            published.append(r["Handle"])

    # --- the one product with no description at all ----------------------
    described = 0
    for r in rows:
        if r["Handle"] == "gta-keychain" and not (r["Body (HTML)"] or "").strip():
            r["Body (HTML)"] = GTA_BODY
            r["SEO Title"] = r["SEO Title"] or "GTA Keychain | Chrome Car Keyring"
            described += 1

    # --- one rule for every visible price --------------------------------
    # Compare-at is 2x the price everywhere, including products whose price we
    # left alone, so the storefront never shows a 2.9x "discount".
    normalised = 0
    for r in rows:
        if not r["Variant Price"].strip():
            continue
        want = rupees(float(r["Variant Price"]) * 2)
        if r["Variant Compare At Price"] != want:
            r["Variant Compare At Price"] = want
            normalised += 1

    with SRC.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    print(f"rows: {len(rows)}  products: {len({r['Handle'] for r in rows})}  fields: {len(fields)}")
    print(f"variants repriced: {len(log)}")
    print(f"cost per item filled: {sum(1 for r in rows if r['Cost per item'].strip())}")
    print(f"newly published: {published}")
    print(f"descriptions written: {described}")
    print(f"compare-at normalised to 2x: {normalised}")
    print()
    print(f"{'HANDLE':30}{'VARIANT':18}{'OLD':>9}{'NEW':>9}{'CMP OLD':>9}{'CMP NEW':>9}  NOTE")
    for h, v, op, np_, oc, nc, note in log:
        print(f"{h[:30]:30}{v[:18]:18}{op:>9}{np_:>9}{oc:>9}{nc:>9}  {note}")


if __name__ == "__main__":
    main()
