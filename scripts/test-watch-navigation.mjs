#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const header = readFileSync(new URL('../sections/header.liquid', import.meta.url), 'utf8');
const footer = readFileSync(new URL('../sections/footer.liquid', import.meta.url), 'utf8');
const category = readFileSync(new URL('../snippets/category-url.liquid', import.meta.url), 'utf8');
const template = JSON.parse(readFileSync(new URL('../templates/collection.watches.json', import.meta.url), 'utf8'));

assert.match(header, /href="\{\{ watches_url \| escape \}\}" class="hover:text-brand transition-colors">Watches<\/a>/,
  'desktop primary nav must expose Watches directly on every template');
assert.match(header, /↳ Watches/, 'mobile drawer must link to Watches');
assert.match(header, /Shop all six colourways/, 'Shop mega menu must label the six-product watch destination');
assert.match(footer, /href="\{\{ watches_url \| escape \}\}"[^>]*>Watches<\/a>/,
  'footer must expose Watches');
assert.match(category, /routes\.collections_url \| append: '\/watches'/,
  'watch fallback must target the collection, not the legacy single product');
assert.doesNotMatch(category, /all_products\['y2k-watch'\]/,
  'watch navigation must never fall back to one product detail page');
assert.equal(template.sections.main.type, 'main-collection');
assert.equal(template.sections.main.settings.show_category_tabs, false,
  'watch collection template must show a focused watch grid, not unrelated category filters');
console.log('✓ Watches is a direct, global destination in desktop/mobile navigation, footer and collection template');
