#!/usr/bin/env python3
"""Build the downloadable price list PDF: live prices plus the new catalogue."""
import csv
from datetime import date
from pathlib import Path

from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (Paragraph, SimpleDocTemplate, Spacer, Table,
                                TableStyle)

ROOT = Path(__file__).resolve().parent.parent

RUPEES = "\u20b9"
INK = colors.HexColor("#04050a")
RED = colors.HexColor("#ff0033")
GREY = colors.HexColor("#6b7280")
PALE = colors.HexColor("#f4f4f5")

# Helvetica has no rupee glyph and prints it as a stray "n", so the body text
# is set in DejaVu Sans, which covers U+20B9.
_FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("Body", str(_FONT_DIR / "DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("Body-Bold", str(_FONT_DIR / "DejaVuSans-Bold.ttf")))
pdfmetrics.registerFontFamily("Body", normal="Body", bold="Body-Bold")

H = ParagraphStyle("h", fontName="Body-Bold", fontSize=16, textColor=INK, leading=21)
SUB = ParagraphStyle("s", fontName="Body", fontSize=8, textColor=GREY, leading=12)
SEC = ParagraphStyle("sec", fontName="Body-Bold", fontSize=9, textColor=RED,
                     leading=13, spaceBefore=4)
CELL = ParagraphStyle("c", fontName="Body", fontSize=7.5, textColor=INK, leading=9.5)


def money(v):
    try:
        return f"{RUPEES}{int(round(float(v))):,}"
    except (TypeError, ValueError):
        return "\u2014"


def table(headers, rows, widths, align_right_from=3):
    data = [[Paragraph(f"<b>{h}</b>", CELL) for h in headers]]
    for row in rows:
        data.append([Paragraph(str(c), CELL) for c in row])
    t = Table(data, colWidths=widths, repeatRows=1)
    style = [
        ("BACKGROUND", (0, 0), (-1, 0), PALE),
        ("TEXTCOLOR", (0, 0), (-1, 0), INK),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("LINEBELOW", (0, 0), (-1, -1), 0.25, colors.HexColor("#e4e4e7")),
        ("LINEBELOW", (0, 0), (-1, 0), 0.75, INK),
    ]
    for i in range(align_right_from, len(headers)):
        style.append(("ALIGN", (i, 1), (i, -1), "RIGHT"))
    t.setStyle(TableStyle(style))
    return t


def main():
    live = list(csv.DictReader((ROOT / "products_export_fixed.csv").open(newline="", encoding="utf-8-sig")))
    new = list(csv.DictReader((ROOT / "archive/catalog/new-products.csv").open(newline="", encoding="utf-8-sig")))

    # one row per live product, showing its price or range
    seen, live_rows = {}, []
    for r in live:
        seen.setdefault(r["Handle"], r)
    for h, r in seen.items():
        prices = sorted({float(x["Variant Price"]) for x in live
                         if x["Handle"] == h and x["Variant Price"].strip()})
        if not prices:
            continue
        price = money(prices[0]) if len(prices) == 1 else f"{money(min(prices))} \u2013 {money(max(prices))}"
        stock = sum(int(float(x["Variant Inventory Qty"] or 0))
                    for x in live if x["Handle"] == h and x["Variant Price"].strip())
        live_rows.append([r["Title"] or h, r["Type"] or "\u2014", price, money(prices[0] * 2), stock,
                          money(r["Cost per item"]) if r["Cost per item"].strip() else "\u2014"])

    new_rows = [[r["Title"], r["Type"], money(r["Price"]), money(float(r["Price"]) * 2),
                 r["Stock"], money(r["Cost"]) if r["Cost"] else "\u2014"] for r in new]

    out = ROOT / "RWND20S-PRICE-LIST.pdf"
    doc = SimpleDocTemplate(str(out), pagesize=landscape(A4),
                            leftMargin=14 * mm, rightMargin=14 * mm,
                            topMargin=12 * mm, bottomMargin=12 * mm,
                            title="RWND20S Price List", author="RWND20S")
    story = [
        Paragraph("RWND20S \u2014 PRICE LIST", H),
        Paragraph(f"{len(live_rows)} live products \u00b7 {len(new_rows)} catalogue items not yet listed "
                  f"\u00b7 all prices in INR \u00b7 generated {date.today():%d %B %Y}", SUB),
        Spacer(1, 8),
    ]
    widths = [78 * mm, 26 * mm, 30 * mm, 30 * mm, 16 * mm, 26 * mm]
    headers = ["Product", "Type", "Price", "Compare at", "Stock", "Cost"]

    story.append(Paragraph("LIVE ON THE STORE", SEC))
    story.append(table(headers, live_rows, widths))

    story.append(Spacer(1, 12))
    story.append(Paragraph("NOT YET LISTED", SEC))
    story.append(table(headers, new_rows, widths))

    def footer(canvas, _doc):
        canvas.saveState()
        canvas.setFont("Body", 7)
        canvas.setFillColor(GREY)
        canvas.drawRightString(landscape(A4)[0] - 14 * mm, 7 * mm, f"RWND20S \u00b7 page {_doc.page}")
        canvas.restoreState()

    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    print(f"wrote {out.name}: {len(live_rows)} live + {len(new_rows)} new rows")


if __name__ == "__main__":
    main()
