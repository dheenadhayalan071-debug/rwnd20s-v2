#!/usr/bin/env node
// Exercise the actual selection block with an independent Liquid interpreter.
// LiquidJS does not treat an assigned `blank` sentinel like Shopify, so only
// the test's initial value is replaced with an empty string; the conditions,
// product selection and fallback are the theme's unchanged source.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Liquid } from 'liquidjs';

const source = readFileSync(new URL('../sections/main-storefront.liquid', import.meta.url), 'utf8');
const start = source.indexOf('{% assign spotlight_product = blank %}');
const end = source.indexOf('{%- comment -%} Category destinations', start);
assert(start >= 0 && end > start, 'spotlight selection block must exist');
const selection = source.slice(start, end).replace('{% assign spotlight_product = blank %}', "{% assign spotlight_product = '' %}").replace('{% assign spotlight_fallback = blank %}', "{% assign spotlight_fallback = '' %}") + '{{ spotlight_product.handle }}';
const engine = new Liquid({ root: new URL('../snippets/', import.meta.url).pathname, extname: '.liquid' });

async function select(products) {
  return (await engine.parseAndRender(selection, { archive_collection: { products } })).trim();
}

const ordinary = { handle: 'other', title: 'Other Product' };
const handleMatch = { handle: '3-piece-cyber-set', title: 'Mystery' };
const titleMatch = { handle: 'mystery-vault', title: 'Y2K Cyber Set' };
assert.equal(await select([ordinary, handleMatch]), handleMatch.handle, 'later matching handle beats fallback');
assert.equal(await select([ordinary, titleMatch]), titleMatch.handle, 'title matching ignores case');
assert.equal(await select([handleMatch, titleMatch]), handleMatch.handle, 'first match wins');
assert.equal(await select([ordinary]), ordinary.handle, 'first product is the fallback');
assert.equal(await select([]), '', 'empty collection has no spotlight');
assert.equal(await select([{ handle: 'ring-2', title: 'Web Ring' }, ordinary]), 'other', 'hidden product cannot become spotlight');
assert.equal(await select([{ handle: 'ring-2', title: 'Web Ring' }]), '', 'hidden-only collection has no spotlight');
console.log('✓ spotlight selection: handle, title, first match and empty/fallback cases');
