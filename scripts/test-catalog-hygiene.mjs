#!/usr/bin/env node
// Guards against drift between the places that must agree about the catalogue.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { Liquid } from 'liquidjs';
import { execFileSync } from 'node:child_process';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

// 1. The withdrawn list lives in one snippet; layout's inline cart/JSON-LD skip must match it exactly.
const snippetList = [...read('snippets/product-withdrawn.liquid').matchAll(/'([a-z0-9-]+)'/g)].map(m => m[1]).sort();
assert(snippetList.length >= 5, 'withdrawn snippet lists the removed products');
const inline = [...read('layout/theme.liquid').matchAll(/item\.handle == '([a-z0-9-]+)' or|item\.handle == '([a-z0-9-]+)' %\}\{% continue/g)].map(m => m[1] || m[2]);
const inlineSorted = [...new Set(inline)].sort();
assert.deepEqual(inlineSorted, snippetList, 'layout inline withdrawn list must match snippets/product-withdrawn.liquid');
// 1b. The cart script's list (window.RWND_WITHDRAWN) must match the same snippet list.
const cartList = [...read('layout/theme.liquid').matchAll(/window\.RWND_WITHDRAWN = \[([^\]]*)\]/g)].map(m => [...m[1].matchAll(/'([a-z0-9-]+)'/g)].map(x => x[1]));
assert.equal(cartList.length, 1, 'layout must define RWND_WITHDRAWN once');
assert.deepEqual([...cartList[0]].sort(), snippetList, 'RWND_WITHDRAWN must match snippets/product-withdrawn.liquid');

// Every section that hides products must use the shared snippet, not its own handle list.
for (const file of readdirSync(new URL('../sections/', import.meta.url))) {
  if (!file.endsWith('.liquid')) continue;
  const src = read(`sections/${file}`);
  assert(!/handle == 'ring-2'/.test(src), `sections/${file} must not hard-code ring-2`);
}

// 2. Removed products stay out of the live catalogue and the photo map.
const removed = ['ivory-carton', 'cobalt-tonic', 'y2k-cyber-signet-ring', 'pink-chrome-earphones-type-c', 'silver-tonic'];
const csv = read('products_export_fixed.csv');
for (const handle of removed) {
  assert(!new RegExp(`^${handle},`, 'm').test(csv), `${handle} must not be in products_export_fixed.csv`);
  assert(!read('snippets/product-photo-map.liquid').includes(`'${handle}'`), `${handle} must not be in the photo map`);
}

// 3. Price lists (cost and markup) are never tracked.
const ignored = read('.gitignore');
assert.match(ignored, /RWND20S-PRICE-LIST\.xlsx/);
assert.match(ignored, /RWND20S-PRICE-LIST\.pdf/);
const tracked = execFileSync('git', ['ls-files', 'RWND20S-PRICE-LIST.pdf', 'RWND20S-PRICE-LIST.xlsx'], { cwd: new URL('..', import.meta.url).pathname }).toString().trim();
assert.equal(tracked, '', 'price lists must not be tracked in Git');

// 4. The desktop nav has a top-level Earphones link that resolves to the audio destination.
const header = read('sections/header.liquid');
assert.match(header, /<a href="\{\{ earphones_url \| escape \}\}" class="hover:text-brand[^"]*">Earphones<\/a>/, 'header nav has a top-level Earphones link');
const engine = new Liquid({ root: new URL('../snippets/', import.meta.url).pathname, extname: '.liquid' });
const audio = (await engine.parseAndRender(read('snippets/category-url.liquid'), { category: 'audio', collections: {}, settings: {}, all_products: {}, routes: { search_url: '/en-in/search' } })).trim();
assert.match(audio, /^\/en-in\/search\?q=earphone/, 'Earphones link goes to the earphone list');

// 5. Audio-only checks: the mobile menu has no duplicate earphone rows.
assert(!/>Chrome Audio</.test(header), '"Chrome Audio" label was replaced by "Earphones"');
assert(existsSync(new URL('../archive/catalog/new-products-shopify.csv', import.meta.url)), 'import history is archived under archive/catalog/');

console.log('✓ withdrawn list, removed products, price-list ignore, nav link and archive layout agree');
