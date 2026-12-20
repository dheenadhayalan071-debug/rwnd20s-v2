#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Liquid } from 'liquidjs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const engine = new Liquid({ root: new URL('../snippets/', import.meta.url).pathname, extname: '.liquid' });
engine.registerFilter('asset_url', file => `/assets/${file}`);
const snippet = read('snippets/product-image-repair.liquid');
const fixes = {
  'red-bull-keychain': 'photo-red-bull-keychain-brand.webp',
  'earring-3': 'photo-thorned-romance-chain.webp',
  'thorned-romance': 'photo-thorned-romance-chain.webp',
};
for (const [handle, file] of Object.entries(fixes)) {
  assert(existsSync(new URL(`../assets/${file}`, import.meta.url)));
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: true } })).trim(), `/assets/${file}`);
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: false } })).trim(), '');
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), `/assets/${file}`);
}
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'unrelated', settings: {} })).trim(), '');
// The Y2K Watch shows the owner's Shopify dial photos; the repo must not replace them.
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'y2k-watch', settings: {} })).trim(), '');
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'y2k-watch', image_view: 'alternate', settings: {} })).trim(), '');
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'y2k-watch', settings: { show_repaired_product_images: false } })).trim(), '');
for (const rejected of ['serpent-cross-alt', 'nocturne-cross-oblique', 'ivory-carton-draft', 'watch-black-draft']) {
  assert(!snippet.includes(rejected), `rejected concept ${rejected} must not be mapped`);
}

for (const handle of ['bracelet-1', 'bracelet-2', 'bracelet-3', 'y2k-chain-bracelet', 'heart-chrome', 'sword-heart-couple-pendant']) {
  for (const enabled of [true, false]) {
    assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: enabled } })).trim(), '/assets/photo-pending.svg');
    assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: { show_repaired_product_images: enabled } })).trim(), '');
  }
}
assert(existsSync(new URL('../assets/photo-pending.svg', import.meta.url)));

assert.equal((await engine.parseAndRender(snippet, { product_handle: 'thorned-romance', image_view: 'alternate', settings: {} })).trim(), '', 'do not duplicate the approved image');
// earring-3 hover is the batch 3 pendant-on-chain shot, a different image from the approved macro.
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'earring-3', image_view: 'alternate', settings: {} })).trim(), '/assets/photo-model-earring-3.webp');
// Iced crosses: the raw studio/rope photos are gone; the generated image is the primary. The model hover comes from the photo map.
for (const handle of ['red-iced-cross', 'pink-iced-cross']) {
  assert(readFileSync(new URL('../snippets/product-photo-map.liquid', import.meta.url), 'utf8').includes(`'${handle}' -%}{{- 'photo-model-${handle}.webp'`), `${handle} hover must be the model shot`);
}
for (const [handle, file] of Object.entries({
  'red-iced-cross': 'repair-red-iced-cross-alternate.webp',
  'pink-iced-cross': 'repair-pink-iced-cross-alternate.webp',
})) {
  assert(existsSync(new URL(`../assets/${file}`, import.meta.url)));
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), `/assets/${file}`);
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, image_view: 'alternate', settings: {} })).trim(), `/assets/photo-model-${handle}.webp`);
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: { show_repaired_product_images: false } })).trim(), '');
  assert(!existsSync(new URL(`../product-images/${handle}-studio.jpg`, import.meta.url)), `${handle} raw studio photo must be removed`);
}
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'wyrm-fin-ring', image_view: 'alternate', settings: {} })).trim(), '/assets/repair-wyrm-fin-alternate.webp');
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'wyrm-fin-ring', settings: {} })).trim(), '');

assert.equal((await engine.parseAndRender(snippet, { product_handle: 'red-bull-keychain', image_view: 'alternate', settings: {} })).trim(), '/assets/photo-model-red-bull-keychain.webp');
for (const file of ['sections/main-collection.liquid', 'sections/main-search.liquid', 'sections/main-storefront.liquid', 'sections/main-product.liquid']) {
  assert.match(read(file), /image_view: 'alternate'/, `${file} must request an alternate`);
}

const schema = JSON.parse(read('config/settings_schema.json'));
assert(schema.flatMap(x => x.settings || []).some(x => x.id === 'show_repaired_product_images' && x.type === 'checkbox' && x.default === true));
for (const file of ['sections/main-cart.liquid', 'sections/main-collection.liquid', 'sections/main-product.liquid', 'sections/main-search.liquid', 'sections/main-storefront.liquid']) {
  assert.match(read(file), /render 'product-image-repair'/, `${file} must use the shared mapping`);
}
// Render the actual gallery fragment to ensure a new alternate never hides
// merchant-uploaded photos, while repaired primaries still hide stale media.
engine.registerFilter('image_url', image => image.url);
engine.registerFilter('json', value => JSON.stringify(value));
const productSection = read('sections/main-product.liquid');
const galleryStart = productSection.indexOf('{% if gallery_primary != blank %}');
const galleryEnd = productSection.indexOf('\n\n      <div class="rwnd-media relative aspect-square', galleryStart);
assert(galleryStart >= 0 && galleryEnd > galleryStart);
const gallery = productSection.slice(galleryStart, galleryEnd);
const images = [
  { id: 1, url: '/first.jpg', alt: 'Front' },
  { id: 2, url: '/second.jpg', alt: 'Side' },
  { id: 3, url: '/third.jpg', alt: 'Back' },
];
async function renderGallery(primary, alternate, repaired, photos = images, featured = images[0]) {
  return engine.parseAndRender(gallery, {
    gallery_primary: primary, gallery_featured: featured, repaired_alt: alternate,
    repaired_image: repaired, product: { images: photos, title: 'Test' },
  });
}
let html = await renderGallery('/first.jpg', '/alternate.webp', '');
assert.match(html, /first\.jpg/);
assert.match(html, /second\.jpg/);
assert.match(html, /third\.jpg/);
assert.match(html, /alternate\.webp/);
assert.equal((html.match(/class="rwnd-thumb/g) || []).length, 4);
html = await renderGallery('/second.jpg', '/alternate.webp', '', images, images[1]);
assert.equal((html.match(/class="rwnd-thumb/g) || []).length, 4, 'featured photo is not duplicated');
html = await renderGallery('/fixed.webp', '/alternate.webp', '/fixed.webp');
assert.match(html, /fixed\.webp/);
assert.match(html, /alternate\.webp/);
assert.doesNotMatch(html, /first\.jpg|second\.jpg|third\.jpg/, 'repaired primary hides outdated Shopify photos');
html = await renderGallery('/first.jpg', '', '');
assert.equal((html.match(/class="rwnd-thumb/g) || []).length, 3, 'Shopify-only gallery retains all photos');
html = await renderGallery('/first.jpg', '', '', [images[0]]);
assert.doesNotMatch(html, /rwnd-thumb/, 'single image without alternate needs no gallery');


// Collection JSON-LD must remain valid when the removed ring occurs anywhere.
const layout = read('layout/theme.liquid');
const listStart = layout.indexOf('{% assign listed_items = 0 %}');
const listEnd = layout.indexOf('{% endfor %}', listStart) + '{% endfor %}'.length;
assert(listStart >= 0 && listEnd > listStart);
const listMarkup = layout.slice(listStart, listEnd);
for (const handles of [[], ['ring-2'], ['ring-2', 'other'], ['other', 'ring-2', 'third'], ['other', 'ring-2']]) {
  const collection = { products: handles.map(handle => ({ handle, title: handle, url: `/products/${handle}` })) };
  const result = JSON.parse(`[${await engine.parseAndRender(listMarkup, { collection, shop: { url: 'https://example.test' } })}]`);
  assert.deepEqual(result.map(x => x.name), handles.filter(h => h !== 'ring-2'));
  assert.deepEqual(result.map(x => x.position), result.map((_, i) => i + 1));
}
for (const [file, pattern] of [
  ['sections/main-collection.liquid', /withdrawn_product == 'true'/],
  ['sections/main-storefront.liquid', /withdrawn_product == 'true'/],
  ['sections/main-search.liquid', /withdrawn_item == 'true'/],
  ['sections/main-product.liquid', /withdrawn_complementary == 'true'/],
  ['sections/main-product.liquid', /withdrawn_product == 'true'[\s\S]*?This product is unavailable/],
]) assert.match(read(file), pattern, `${file} must hide the withdrawn listing`);
// The AJAX cart map is built from every mapped handle, not a hard-coded list.
const handleList = read('snippets/product-photo-handles.liquid');
for (const handle of ['bracelet-1', 'bracelet-2', 'bracelet-3', 'y2k-chain-bracelet', 'heart-chrome', 'sword-heart-couple-pendant', 'heart-sword-couple-ring', 'earring-3', 'thorned-romance', 'red-bull-keychain', 'chrome-earphones-type-c', 'pink-chrome-earphones']) {
  assert(handleList.split(',').includes(handle), `AJAX cart map must include ${handle}`);
}
assert.match(layout, /render 'product-photo-handles'/);
assert.match(layout, /for handle in handle_list/);
assert.match(layout, /'product-image-repair', product_handle: handle/);
assert.match(layout, /layout_repaired_image != blank and layout_image_hold != 'true'/);

// Render the product image JSON-LD branch in its real three states.
const ldStart = layout.indexOf("{% if layout_repaired_image != blank and layout_image_hold != 'true' %}\"image\"");
const ldEnd = layout.indexOf('{% endif %}', layout.indexOf('{% endfor %}', ldStart)) + '{% endif %}'.length;
assert(ldStart >= 0 && ldEnd > ldStart);
const ldImage = layout.slice(ldStart, ldEnd);
for (const [repair, hold, expected] of [
  ['//cdn.example.test/approved.webp', '', 'https://cdn.example.test/approved.webp'],
  ['', '', 'https:/first.jpg'],
  ['/assets/photo-pending.svg', 'true', null],
]) {
  const rendered = await engine.parseAndRender(ldImage, { layout_repaired_image: repair, layout_image_hold: hold, product: { images } });
  const parsed = JSON.parse(`{${rendered} "name": "Test"}`);
  assert.equal(parsed.image?.[0] ?? null, expected);
  if (hold) assert(!rendered.includes('first.jpg'));
}

// Run the real card touch listener; keyboard and failed/absent alternates navigate.
const js = read('assets/theme.js');
const touchStart = js.indexOf('(function () {', js.indexOf('Two-photo product cards'));
const touchEnd = js.indexOf('})();', touchStart) + '})();'.length;
assert(touchStart >= 0 && touchEnd > touchStart);
let click;
const classes = new Set();
let hasAlt = true;
const link = {};
const media = {
  classList: { contains: c => classes.has(c), add: c => classes.add(c), remove: c => classes.delete(c) },
  querySelector: () => hasAlt ? {} : null,
  contains: item => item === link,
};
const target = { closest: selector => selector === '.rwnd-media' ? media : link };
const doc = { addEventListener: (name, fn) => { if (name === 'click') click = fn; }, querySelectorAll: () => [] };
const win = { matchMedia: () => ({ matches: false, addEventListener() {} }) };
new Function('window', 'document', js.slice(touchStart, touchEnd))(win, doc);
function tap(detail = 1) {
  let prevented = false;
  click({ detail, target, cancelable: true, preventDefault() { prevented = true; }, stopPropagation() {} });
  return prevented;
}
assert.equal(tap(0), false, 'keyboard activation navigates');
assert.equal(tap(), true, 'first touch reveals alternate');
assert.equal(tap(), false, 'second touch navigates');
classes.clear(); hasAlt = false;
assert.equal(tap(), false, 'missing alternate does not block navigation');
const css = read('assets/theme.css');
assert.match(css, /\.rwnd-media:focus-within \.rwnd-media-alt/);
assert.match(css, /\.rwnd-media\.rwnd-alt-failed \.rwnd-photo-dots/);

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
assert.match(await cartImage('sword-heart-couple-pendant', { 'sword-heart-couple-pendant': '/photo-pending.svg' }), /src="\/photo-pending\.svg"/);
assert.match(await cartImage('other', { 'red-bull-keychain': '/fixed.webp' }), /src="\/original\.jpg"/);
// Two separate earphone products, each with its own photo.
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'chrome-earphones-type-c', settings: {} })).trim(), '/assets/photo-earphones-chrome-silver.webp');
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'pink-chrome-earphones', settings: {} })).trim(), '/assets/photo-earphones-pink-chrome.webp');
// Removed products are hidden by the withdrawn snippet, not by a string match on the live product.
const withdrawn = async handle => (await engine.parseAndRender(read('snippets/product-withdrawn.liquid'), { product_handle: handle })).trim() === 'true';
for (const handle of ['ring-2', 'ivory-carton', 'cobalt-tonic', 'y2k-cyber-signet-ring', 'pink-chrome-earphones-type-c']) {
  assert(await withdrawn(handle), `${handle} must be withdrawn`);
}
for (const handle of ['pink-chrome-earphones', 'chrome-earphones-type-c', 'iced-serpent-cross', 'marlboro-keychain', 'red-bull-keychain', 'earring-1']) {
  assert(!(await withdrawn(handle)), `${handle} must stay visible`);
}
// Products the owner asked to remove photoshoots from, and withdrawn ring-2, keep Shopify media.
for (const handle of ['ivory-carton', 'y2k-cyber-signet-ring', 'earring-2', 'ring-2']) {
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), '', `${handle} must not use a repo photo`);
}
// Every generated photo must exist in assets/ so the theme never links a 404.
const mapped = [...read('snippets/product-photo-map.liquid').matchAll(/asset_url/g)].length;
assert(mapped >= 20, 'generated map should cover the catalogue');
for (const [, file] of read('snippets/product-photo-map.liquid').matchAll(/'(photo-[a-z0-9-]+\.webp)' \| asset_url/g)) {
  assert(existsSync(new URL(`../assets/${file}`, import.meta.url)), `missing asset ${file}`);
}
// Off-brand photos are held until real photos are supplied; the silver can is withdrawn.
for (const handle of ['wine-bottle-chain']) {
  assert.equal((await engine.parseAndRender(snippet, { product_handle: handle, settings: {} })).trim(), '/assets/photo-pending.svg', `${handle} must be held`);
}
// Heart Sword Couple Ring uses the clean product photo (no heart), not the heart render.
assert.match((await engine.parseAndRender(snippet, { product_handle: 'heart-sword-couple-ring', settings: {} })).trim(), /photo-sword-heart-couple-ring\.webp$/);
// Spider-Man keychain uses the owner's uploaded reference, regenerated in brand style.
assert.match((await engine.parseAndRender(snippet, { product_handle: 'spider-man-couple-keychain', settings: {} })).trim(), /photo-spiderman-couple-keychain-brand\.webp$/);
assert(await withdrawn('silver-tonic'), 'silver-tonic must be withdrawn');
assert.equal((await engine.parseAndRender(snippet, { product_handle: 'silver-tonic', settings: {} })).trim(), '', 'silver can has no repo photo');
console.log('✓ corrected image mapping, opt-out, storefront use and AJAX cart fallback');
