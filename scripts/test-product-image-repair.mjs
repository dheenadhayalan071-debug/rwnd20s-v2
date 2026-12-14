#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Liquid } from 'liquidjs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const engine = new Liquid();
engine.registerFilter('asset_url', file => `/assets/${file}`);
const snippet = read('snippets/product-image-repair.liquid');
const fixes = {
  'red-bull-keychain': 'repair-red-bull.webp',
  'sword-heart-couple-pendant': 'repair-sword-heart-pendant.webp',
  'heart-sword-couple-ring': 'repair-sword-heart-pendant.webp',
};
for (const [handle, file] of Object.entries(fixes)) {
  assert(existsSync(new URL(`../assets/${file}`, import.meta.url)));
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: true } })).trim(), `/assets/${file}`);
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: false } })).trim(), '');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), `/assets/${file}`);
}
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'unrelated', settings: {} })).trim(), '');
for (const handle of ['sword-heart-couple-pendant', 'heart-sword-couple-ring']) {
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: {} })).trim(), '/assets/repair-sword-heart-alternate.webp');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: { show_repaired_product_images: false } })).trim(), '');
}
assert(existsSync(new URL('../assets/repair-sword-heart-alternate.webp', import.meta.url)));
for (const handle of ['earring-3', 'thorned-romance']) {
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: {} })).trim(), '/assets/repair-thorned-romance-alternate.webp');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: { show_repaired_product_images: false } })).trim(), '');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), '');
}
assert(existsSync(new URL('../assets/repair-thorned-romance-alternate.webp', import.meta.url)));
for (const [handle, file] of Object.entries({
  'red-iced-cross': 'repair-red-iced-cross-alternate.webp',
  'pink-iced-cross': 'repair-pink-iced-cross-alternate.webp',
})) {
  assert(existsSync(new URL(`../assets/${file}`, import.meta.url)));
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: {} })).trim(), `/assets/${file}`);
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: { show_repaired_product_images: false } })).trim(), '');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), '');
}

assert.equal((await engine.parseAndRender(snippet, { product_handle: 'red-bull-keychain', image_view: 'alternate', settings: {} })).trim(), '');
for (const file of ['sections/main-collection.liquid', 'sections/main-search.liquid', 'sections/main-storefront.liquid', 'sections/main-product.liquid']) {
  assert.match(read(file), /image_view: 'alternate'/, `${file} must request an alternate`);
}

const schema = JSON.parse(read('config/settings_schema.json'));
assert(schema.flatMap(x => x.settings || []).some(x => x.id === 'show_repaired_product_images' && x.type === 'checkbox' && x.default === true));
for (const file of ['sections/main-cart.liquid', 'sections/main-collection.liquid', 'sections/main-product.liquid', 'sections/main-search.liquid', 'sections/main-storefront.liquid']) {
  assert.match(read(file), /render 'product-image-repair'/, `${file} must use the shared mapping`);
}
assert.match(read('sections/main-product.liquid'), /product\.images\.size > 1 and repaired_image == blank/, 'outdated thumbnails are hidden when the repair is active');

// Exercise the real AJAX cart redraw, including the disabled / unrelated fallbacks.
async function cartImage(handle, repairs) {
  const element = { innerHTML: '' };
  const doc = {
    addEventListener() {}, dispatchEvent() {}, querySelector: () => null, querySelectorAll: () => [],
    getElementById: id => id === 'rwnd-main-cart-items' ? element : null,
  };
  const win = { RWND_REPAIRED_IMAGES: repairs, RWND_FOUNDER_FEE: 499, addEventListener() {}, location: {}, setTimeout() {}, clearTimeout() {} };
  const cart = { items: [{ handle, image: '/original.jpg', product_title: 'Test', title: 'Test', key: 'key', quantity: 1, final_line_price: 100 }], item_count: 1, total_price: 100, currency: 'INR' };
  const sandbox = { window: win, document: doc, fetch: async () => ({ ok: true, json: async () => cart }), CustomEvent: class {}, FormData: class {}, URLSearchParams, console };
  new Function(...Object.keys(sandbox), read('assets/cart.js'))(...Object.values(sandbox));
  await win.RWND_CART.refresh();
  return element.innerHTML;
}
assert.match(await cartImage('red-bull-keychain', { 'red-bull-keychain': '/fixed.webp' }), /src="\/fixed\.webp"/);
assert.match(await cartImage('red-bull-keychain', { 'red-bull-keychain': '' }), /src="\/original\.jpg"/);
assert.match(await cartImage('other', { 'red-bull-keychain': '/fixed.webp' }), /src="\/original\.jpg"/);
console.log('✓ corrected image mapping, opt-out, storefront use and AJAX cart fallback');
