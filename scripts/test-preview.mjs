#!/usr/bin/env node
// Guard against missing hero copy and leaked Liquid capture contents in the
// illustrative static preview. This does not claim to render Shopify data.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';
import assert from 'node:assert/strict';

const root = new URL('..', import.meta.url).pathname;
execFileSync('python3', ['scripts/mkpreview.py'], { cwd: root, stdio: 'inherit' });
const html = readFileSync(join(root, 'preview-rwnd20s/index.html'), 'utf8');
const doc = parse(html);
const nodes = [];
function walk(n) { nodes.push(n); for (const child of n.childNodes || []) walk(child); }
walk(doc);
const attr = (n, key) => n.attrs?.find((a) => a.name === key)?.value;
const text = (n) => n.nodeName === '#text' ? n.value : (n.childNodes || []).map(text).join('');
const heading = nodes.find((n) => n.tagName === 'h1');
assert(heading && /Y2K HARDWARE/.test(text(heading)) && /AFTER DARK/.test(text(heading)), 'hero headline must render');
assert(nodes.some((n) => n.tagName === 'a' && attr(n, 'href') === '#shop' && /SHOP DROP 01/.test(text(n))), 'hero CTA must be labelled');
assert(!/assets\/tile-mystery\.webp\s+(?:640|960|1200|1800)w/.test(html), 'Liquid srcset capture leaked into the page');
for (const name of ['mystery', 'chains', 'audio', 'timepieces', 'keychains']) {
  const src = `assets/tile-${name}.webp`;
  assert(nodes.some((n) => n.tagName === 'img' && attr(n, 'src') === src), `missing ${src}`);
  assert(existsSync(join(root, 'preview-rwnd20s', src)), `preview asset missing: ${src}`);
}
const css = readFileSync(join(root, 'assets/theme.css'), 'utf8');
const shimmer = css.match(/\.rwnd-shimmer\s*\{([^}]*)\}/)?.[1] || '';
assert(!/(?:^|[;\n])\s*color\s*:\s*transparent/.test(shimmer), 'shimmer currentColor must not be transparent');
console.log('✓ preview hero copy, CTA, category images and shimmer checked');
