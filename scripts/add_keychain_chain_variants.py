#!/usr/bin/env python3
"""Give selected keychains a Chain option with two variants, for a Shopify CSV.

Each keychain's default variant becomes "Silver Snake Chain" and a second
"Black Rope Chain" variant is added. Variant price = keychain price + chain
price (owner decision). Chain photos are on hold, so no variant images are set.

Usage: python3 scripts/add_keychain_chain_variants.py <input.csv> <output.csv>
"""
import csv
import sys

CHAIN_PRICE = 150.00
CHAIN_OPTIONS = ('Silver Snake Chain', 'Black Rope Chain')
# Spider-Man couple keychain has no chain variant (owner decision).
KEYCHAINS = {
    'chocobee-keychain',
    'red-bull-keychain',
    'monster-keychain',
    'diet-coke-keychain',
    'marlboro-keychain',
    'gta-keychain',
}


def main(src, dst):
    with open(src, encoding='utf-8-sig', newline='') as fh:
        reader = csv.DictReader(fh)
        fields = reader.fieldnames
        rows = list(reader)

    out = []
    for r in rows:
        handle = r['Handle']
        if handle not in KEYCHAINS or not r['Title']:
            out.append(r)
            continue
        base_price = float(r['Variant Price'])
        price = f'{base_price + CHAIN_PRICE:.2f}'
        # Default variant becomes the first chain option (the primary product).
        r['Option1 Name'] = 'Chain'
        r['Option1 Value'] = CHAIN_OPTIONS[0]
        r['Variant Price'] = price
        r['Variant SKU'] = f'{handle}-SSC'
        out.append(r)
        # Second chain variant: same settings, no image (chain photos on hold).
        second = {k: '' for k in fields}
        second.update({
            'Handle': handle,
            'Option1 Name': 'Chain',
            'Option1 Value': CHAIN_OPTIONS[1],
            'Variant Price': price,
            'Variant SKU': f'{handle}-BRC',
            'Variant Inventory Tracker': r['Variant Inventory Tracker'],
            'Variant Inventory Qty': r['Variant Inventory Qty'],
            'Variant Inventory Policy': r['Variant Inventory Policy'],
            'Variant Fulfillment Service': r['Variant Fulfillment Service'],
            'Variant Requires Shipping': r['Variant Requires Shipping'],
            'Variant Taxable': r['Variant Taxable'],
            'Variant Grams': r['Variant Grams'],
            'Gift Card': r['Gift Card'],
            'Variant Weight Unit': r['Variant Weight Unit'],
        })
        out.append(second)

    with open(dst, 'w', encoding='utf-8', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=fields)
        writer.writeheader()
        writer.writerows(out)
    print(f'wrote {dst}: {len(out)} rows, {len(KEYCHAINS)} keychains with chain variants')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
