#!/usr/bin/env python3
"""Build the downloadable Excel price list."""
import csv
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
INK = "FF04050A"
RED = "FFFF0033"
HEAD_FILL = PatternFill("solid", fgColor="FFF4F4F5")
THIN = Side(style="thin", color="FFE4E4E7")
BORDER = Border(bottom=THIN)


def collect():
    live = list(csv.DictReader((ROOT / "products_export_fixed.csv").open(newline="", encoding="utf-8-sig")))
    new = list(csv.DictReader((ROOT / "archive/catalog/new-products.csv").open(newline="", encoding="utf-8-sig")))

    seen, rows = {}, []
    for r in live:
        seen.setdefault(r["Handle"], r)
    for h, r in seen.items():
        variants = [x for x in live if x["Handle"] == h and x["Variant Price"].strip()]
        if not variants:
            continue
        prices = sorted({float(x["Variant Price"]) for x in variants})
        stock = sum(int(float(x["Variant Inventory Qty"] or 0)) for x in variants)
        cost = float(r["Cost per item"]) if r["Cost per item"].strip() else None
        rows.append([r["Title"] or h, r["Type"] or "", min(prices),
                     max(prices) if len(prices) > 1 else None,
                     min(prices) * 2, stock, cost,
                     (min(prices) / cost) if cost else None,
                     "Live"])
    for r in new:
        price = float(r["Price"])
        cost = float(r["Cost"]) if r["Cost"] else None
        rows.append([r["Title"], r["Type"], price, None, price * 2,
                     int(r["Stock"] or 0), cost, (price / cost) if cost else None,
                     "Not listed"])
    return rows


def main():
    rows = collect()
    wb = Workbook()
    ws = wb.active
    ws.title = "Price List"

    ws["A1"] = "RWND20S \u2014 PRICE LIST"
    ws["A1"].font = Font(name="Calibri", size=16, bold=True, color=INK)
    ws["A2"] = (f"{sum(1 for r in rows if r[8] == 'Live')} live products \u00b7 "
                f"{sum(1 for r in rows if r[8] == 'Not listed')} catalogue items not yet listed "
                f"\u00b7 all prices in INR \u00b7 generated {date.today():%d %B %Y}")
    ws["A2"].font = Font(name="Calibri", size=9, color="FF6B7280")

    headers = ["Product", "Type", "Price", "Price (high variant)", "Compare at", "Stock", "Cost", "Markup", "Status"]
    for i, h in enumerate(headers, start=1):
        c = ws.cell(row=4, column=i, value=h)
        c.font = Font(bold=True, size=9)
        c.fill = HEAD_FILL

    for j, row in enumerate(rows, start=5):
        for i, v in enumerate(row, start=1):
            c = ws.cell(row=j, column=i, value=v)
            c.font = Font(size=9)
            c.border = BORDER
            if i in (3, 4, 5, 7):
                c.number_format = '"\u20b9"#,##0'
            if i == 8:
                c.number_format = '0.00"x"'
        ws.cell(row=j, column=1).alignment = Alignment(vertical="center")

    widths = [38, 14, 12, 18, 12, 8, 11, 10, 12]
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A5"
    ws.auto_filter.ref = f"A4:{get_column_letter(len(headers))}{4 + len(rows)}"

    out = ROOT / "RWND20S-PRICE-LIST.xlsx"
    wb.save(out)
    print(f"wrote {out.name}: {len(rows)} rows")


if __name__ == "__main__":
    main()
