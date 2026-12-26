#!/usr/bin/env node
// Exercise the shared Liquid destination logic rather than assuming live handles.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { Liquid } from 'liquidjs';
import vm from 'node:vm';
import { parseFragment } from 'parse5';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const snippet = read('snippets/category-url.liquid');
const engine = new Liquid();
async function destination(category, collections = {}, settings = {}, all_products = {}) {
  return (await engine.parseAndRender(snippet, { category, collections, settings, all_products, routes: { search_url: '/en-in/search', collections_url: '/en-in/collections' } })).trim();
}
for (const [cat, handle, query, setting] of [
  ['audio', 'earphones', 'earphone', 'category_audio_collection'],
  ['keychains', 'keychains', 'keychain', 'category_keychains_collection'],
]) {
  assert.equal(await destination(cat, { [handle]: { url: `/en-in/collections/${handle}` } }), `/en-in/collections/${handle}`);
  assert.equal(await destination(cat, { [handle]: { url: '/existing' } }, { [setting]: { url: '/merchant-choice' } }), '/merchant-choice');
  const fallback = new URL(await destination(cat), 'https://example.test');
  assert.equal(fallback.pathname, '/en-in/search');
  assert.equal(fallback.searchParams.get('q'), query);
  assert.equal(fallback.searchParams.get('type'), 'product');
  assert.equal(fallback.searchParams.get('options[prefix]'), 'last');
}
assert.equal(await destination('watches', { watches: { url: '/en-in/collections/watches' } }), '/en-in/collections/watches');
assert.equal(await destination('watches'), '/en-in/collections/watches', 'watches falls back to its dedicated collection route');
const products = {
  '3-piece-y2k-cyber-set': { url: '/en-in/products/mystery' },
  'chrome-earphones-type-c': { url: '/en-in/products/audio' },
  'y2k-watch': { url: '/en-in/products/watch' },
};
assert.equal(await destination('mystery', {}, {}, products), '/en-in/products/mystery');
// The audio link must list every earphone, never open one product page.
const audioFallback = new URL(await destination('audio', {}, {}, products), 'https://example.test');
assert.equal(audioFallback.pathname, '/en-in/search', 'audio falls back to search, not one product');
assert.equal(audioFallback.searchParams.get('q'), 'earphone');
assert.equal(await destination('watches', {}, {}, products), '/en-in/collections/watches', 'watch destination is the collection, never the legacy product');
assert.equal(await destination('audio', { earphones: { url: '/collection' } }, {}, products), '/collection', 'collection takes priority');
assert.equal(await destination('audio', { earphones: { url: '/collection' } }, { category_audio_collection: { url: '/selected' } }, products), '/selected');
const mysteryFallback = new URL(await destination('mystery'), 'https://example.test');
assert.equal(mysteryFallback.searchParams.get('q'), 'cyber set');
const chainsFallback = new URL(await destination('chains'), 'https://example.test');
assert.equal(chainsFallback.searchParams.get('q'), 'chain', 'chains falls back to a plain search, not boolean syntax');
assert.equal(chainsFallback.searchParams.get('type'), 'product');
assert.equal(chainsFallback.searchParams.get('options[prefix]'), 'last');
// Every chains handle the collection copy knows about must be used by the link.
for (const handle of ['chains', 'necklaces', 'y2k-chains', 'chain']) {
  assert.equal(await destination('chains', { [handle]: { url: `/en-in/collections/${handle}` } }), `/en-in/collections/${handle}`, `chains via ${handle}`);
}

// Render the real tile markup and inspect each whole-card anchor, including
// entity-escaped URLs, not just the variables that feed them.
engine.registerFilter('asset_url', x => `/assets/${x}`);
const storefront = read('sections/main-storefront.liquid');
const tileSection = storefront.match(/<section class="w-full bg-card p-0\.5" aria-label="Shop categories">[\s\S]*?<\/section>/)?.[0];
assert(tileSection, 'category tile section exists');
const tileVars = {
  cyber_set_url: await destination('mystery', {}, {}, products),
  chains_url: await destination('chains'),
  earphones_url: await destination('audio', {}, {}, products),
  watches_url: await destination('watches', {}, {}, products),
  keychains_url: await destination('keychains'),
};
const doc = parseFragment(await engine.parseAndRender(tileSection, tileVars));
const nodes = [];
function walk(node) { nodes.push(node); for (const child of node.childNodes || []) walk(child); }
walk(doc);
const attrs = node => Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]));
const tiles = nodes.filter(node => node.tagName === 'a' && (attrs(node).class || '').split(/\s+/).includes('rwnd-tile'));
assert.equal(tiles.length, 5);
assert.deepEqual(tiles.map(node => attrs(node).href), Object.values(tileVars));
assert(tiles.every(tile => tile.childNodes.some(node => node.tagName === 'div')), 'entire tile remains a normal link');

for (const file of ['sections/header.liquid', 'sections/footer.liquid', 'sections/main-storefront.liquid']) {
  const src = read(file);
  for (const cat of ['mystery', 'audio', 'watches', 'keychains']) assert(src.includes(`render 'category-url', category: '${cat}'`), `${file}: ${cat}`);
}
const schema = JSON.parse(read('config/settings_schema.json'));
const settings = schema.flatMap(group => group.settings || []);
assert.equal(settings.length, new Set(settings.map(s => s.id)).size, 'settings IDs must be unique');
for (const id of ['category_audio_collection', 'category_watches_collection', 'category_keychains_collection']) assert(settings.some(s => s.id === id && s.type === 'collection'));
for (const dir of ['layout', 'sections', 'snippets', 'assets', 'locales']) {
  for (const name of readdirSync(new URL(`../${dir}/`, import.meta.url))) {
    if (!/\.(liquid|js|json)$/.test(name)) continue;
    const src = read(`${dir}/${name}`);
    assert(!/\bfree[\s-]+(?:shipping|delivery)\b|(?:shipping|delivery)\s*\/\s*free\b/i.test(src), `free-shipping claim in ${dir}/${name}`);
  }
}
assert.match(read('sections/main-search.liquid'), /name="type" value="product"/);
assert.match(read('sections/main-search.liquid'), /\{% else %\}[\s\S]*?item\.object_type \| escape/, 'mixed search results remain visible');
for (const file of ['sections/main-collection.liquid', 'sections/main-storefront.liquid', 'sections/main-search.liquid', 'sections/main-product.liquid']) {
  assert.doesNotMatch(read(file), /when 'chain'.*ph_cat/, `${file} must use classifier token necklace`);
}

// Ensure the locale-aware return bar script is valid JavaScript after Liquid renders.
const layout = read('layout/theme.liquid');
const backScript = layout.match(/\/\/ System Return-To-Base Bar Visibility([\s\S]*?)<\/script>/)[1].replace('{{ routes.root_url | json }}', '"/en-in/"');
for (const [pathname, visible] of [['/en-in/', false], ['/en-in/collections/all', true]]) {
  let shown = false;
  vm.runInNewContext(backScript, { document: { getElementById: () => ({ classList: { remove: () => { shown = true; } } }) }, window: { location: { pathname } } });
  assert.equal(shown, visible, `back bar visibility: ${pathname}`);
}

// Run the actual collection script with an in-memory grid; Featured restores
// original order after price sorting, and works with an initially absent grid.
const section = read('sections/main-collection.liquid');
const script = section.match(/<!-- FILTER, SORT & LOAD MORE SCRIPTS -->\s*<script>([\s\S]*?)<\/script>/)[1];
const listeners = {};
const cards = [30, 10, 20].map(price => ({ dataset: { price: String(price), category: 'ring' }, style: {} }));
const grid = { cards: [...cards], querySelectorAll: () => grid.cards, appendChild(card) { this.cards = this.cards.filter(x => x !== card); this.cards.push(card); } };
const select = { value: 'featured', addEventListener(type, cb) { listeners[type] = cb; } };
const document = { querySelectorAll: () => [], getElementById(id) { return id === 'rwnd-collection-grid' ? grid : id === 'rwnd-archive-sort' ? select : null; } };
vm.runInNewContext(script, { document, console });
select.value = 'price-asc'; listeners.change();
assert.deepEqual(grid.cards.map(c => +c.dataset.price), [10, 20, 30]);
select.value = 'featured'; listeners.change();
assert.deepEqual(grid.cards.map(c => +c.dataset.price), [30, 10, 20]);
vm.runInNewContext(script, { document: { querySelectorAll: () => [], getElementById: () => null }, console });
// Signal Check is a lightweight mood-to-category shortcut: ordinary links,
// correct category routes, and no quiz script/tracking dependency.
const signalSection = storefront.match(/<section class="rwnd-signal-check"[\s\S]*?<\/section>/)?.[0];
assert(signalSection, 'Signal Check section exists');
assert.match(signalSection, /aria-label="Shop by mood"/);
const signalDoc = parseFragment(await engine.parseAndRender(signalSection, tileVars));
const signalLinks = nodesFor(signalDoc).filter(node => node.tagName === 'a' && (attrs(node).class || '').split(/\s+/).includes('rwnd-signal-link'));
assert.equal(signalLinks.length, 4);
assert.deepEqual(signalLinks.map(node => attrs(node).href), [tileVars.chains_url, tileVars.watches_url, tileVars.earphones_url, tileVars.keychains_url]);
assert.match(signalSection, /No quiz\. No data saved\./);
function nodesFor(root) { const result = []; const visit = node => { result.push(node); for (const child of node.childNodes || []) visit(child); }; visit(root); return result; }
console.log('✓ category destinations, mood shortcuts, shipping claims, search, and collection sorting');
