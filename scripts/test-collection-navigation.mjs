#!/usr/bin/env node
// Protect the mobile header and the collection-copy fallback from regressions.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Liquid } from 'liquidjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const snippet = read('snippets/collection-copy.liquid');
const engine = new Liquid();
for (const handle of ['necklaces', 'chains', 'rings', 'bracelets', 'keychains', 'watches', 'earphones']) {
  const result = await engine.parseAndRender(snippet, { mode: 'has_copy', collection: { handle } });
  assert.equal(result.trim(), 'true', `${handle} uses curated collection copy`);
}
assert.equal((await engine.parseAndRender(snippet, { mode: 'has_copy', collection: { handle: 'custom' } })).trim(), '', 'custom collections keep merchant copy');
const collection = read('sections/main-collection.liquid');
assert.match(collection, /collection\.description != blank and has_curated_copy != 'true'/, 'merchant copy is the fallback for unknown collections');
assert.match(collection, /class="rwnd-filter-tabs[^\"]*overflow-x-auto/, 'filter tabs scroll horizontally');
assert.match(collection, /Filters and sorting apply to loaded items/, 'pagination limitation is clear');
const css = read('assets/theme.css');
assert.match(css, /#rwnd-sticky-filter-bar\s*\{\s*position:\s*static/, 'filters are not sticky on mobile');
assert.match(css, /\.rwnd-cinematic \.rwnd-masthead h1\s*\{\s*overflow-wrap:\s*break-word/, 'titles avoid unnecessary word breaks');
const header = read('sections/header.liquid');
assert.match(header, /\.header-actions \.action-btn--account\s*\{\s*display:\s*none/, 'account button is hidden on mobile');
assert.match(header, /\.header-actions \.action-btn--menu\s*\{\s*display:\s*none/, 'menu button is hidden on desktop');
assert.match(header, /id="mobile-drawer-overlay" aria-hidden="true" inert/, 'closed mobile navigation is not focusable');
assert.match(header, /id="fullscreen-search-overlay" aria-hidden="true" inert/, 'closed search is not focusable');
console.log('✓ collection copy fallback and responsive navigation safeguards');
