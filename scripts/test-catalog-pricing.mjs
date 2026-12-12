#!/usr/bin/env node
// Exercise the theme's actual card action branches for products with options.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Liquid } from 'liquidjs';
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const engine = new Liquid();
engine.registerFilter('money_without_trailing_zeros', value => String(value ?? ''));
for (const [file, object] of [
  ['sections/main-storefront.liquid', 'product'],
  ['sections/main-collection.liquid', 'product'],
  ['sections/main-search.liquid', 'item'],
  ['sections/main-storefront.liquid', 'spotlight_product'],
]) {
  const source = read(file);
  const start = source.indexOf(`{% unless ${object}.has_only_default_variant %}`);
  assert(start >= 0, `${file}: option-aware action exists`);
  const tokens = /{%\s*(unless|endunless)\b[^%]*%}/g;
  tokens.lastIndex = start;
  let depth = 0, end = -1, token;
  while ((token = tokens.exec(source))) {
    depth += token[1] === 'unless' ? 1 : -1;
    if (depth === 0) { end = tokens.lastIndex; break; }
  }
  assert(end > start, `${file}: option-aware action closes`);
  const block = source.slice(start, end);
  const context = { routes: { cart_add_url: '/cart/add' } };
  const render = async (props) => engine.parseAndRender(block, { ...context, [object]: { url: '/products/test', available: true, selected_or_first_available_variant: { id: 1 }, ...props } });
  for (const varied of [true, false]) {
    const html = await render({ has_only_default_variant: false, price_varies: varied });
    assert.match(html, /VIEW OPTIONS/, `${file}: options required regardless of price`);
    assert.doesNotMatch(html, /<form/, `${file}: no unselected variant added to cart`);
  }
  const single = await render({ has_only_default_variant: true });
  assert.match(single, /<form/, `${file}: single default variant can be added`);
}
for (const file of ['sections/main-storefront.liquid', 'sections/main-collection.liquid', 'sections/main-search.liquid']) {
  const source = read(file);
  assert.doesNotMatch(source, /compare_at_price_min\s*>\s*(?:product|item)\.price_min/, `${file}: no mismatched-variant discount`);
  assert.match(source, /has_only_default_variant and (?:product|item)\.compare_at_price > (?:product|item)\.price/, `${file}: card discount uses a single variant`);
}
const product = read('sections/main-product.liquid');
assert.match(product, /data-variant-price="\{\{ v_price \| money_without_trailing_zeros \}\}"/);
assert.match(product, /getAttribute\('data-variant-price'\)/);
console.log('✓ option-aware cart actions and variant-safe prices');
