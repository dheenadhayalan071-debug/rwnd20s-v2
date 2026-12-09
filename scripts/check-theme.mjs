#!/usr/bin/env node
/**
 * scripts/check-theme.mjs
 * Dependency-free structural checks for the theme. Run: npm run check:theme
 *
 * Catches, in order of how much pain they caused:
 *   1. Stale/missing Tailwind utilities  -> the hero gradients silently vanished
 *   2. Broken asset_url references       -> blank tiles / 404 CSS
 *   3. Invalid JSON / {% schema %} blocks-> theme upload fails, or silently
 *   4. Duplicate element ids across the   -> getElementById bound the wrong node
 *      global chrome and a page section
 *   5. Images referenced by the CSV that -> cards render with no picture
 *      are not in product-images/
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const problems = [];
const notes = [];

const fail = (msg) => problems.push(msg);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

/* ------------------------------------------------------------------ helpers */
function unescapeCss(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && i + 1 < s.length) {
      const hex = s.slice(i + 1).match(/^[0-9a-fA-F]{1,6}/);
      if (hex) {
        out += String.fromCodePoint(parseInt(hex[0], 16));
        i += hex[0].length;
        if (s[i + 1] === ' ') i++;
      } else {
        out += s[i + 1];
        i++;
      }
    } else out += s[i];
  }
  return out;
}

/** Every class name that appears in a stylesheet's selectors. */
function classesIn(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const found = new Set();
  const ruleRe = /([^{}@]+)\{/g;
  let m;
  while ((m = ruleRe.exec(clean))) {
    const sel = m[1];
    const clsRe = /\.((?:\\[0-9a-fA-F]{1,6} ?|\\.|[^\s,:.>+~[\]()#\\])+)/g;
    let c;
    while ((c = clsRe.exec(sel))) found.add(unescapeCss(c[1]).trim());
  }
  return found;
}

const liquidFiles = (dir) =>
  existsSync(join(ROOT, dir)) ? readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.liquid')).map((f) => join(dir, f)) : [];

const themeLiquid = [
  'layout/theme.liquid',
  ...liquidFiles('sections'),
  ...liquidFiles('snippets'),
  ...liquidFiles('templates'),
];

/* ------------------------------------------------- 1. JSON + schema validity */
const jsonFiles = [
  ...liquidFiles('templates').filter((f) => f.endsWith('.json')),
  ...(existsSync(join(ROOT, 'templates')) ? readdirSync(join(ROOT, 'templates')).filter((f) => f.endsWith('.json')).map((f) => 'templates/' + f) : []),
  ...(existsSync(join(ROOT, 'config')) ? readdirSync(join(ROOT, 'config')).filter((f) => f.endsWith('.json')).map((f) => 'config/' + f) : []),
  ...(existsSync(join(ROOT, 'locales')) ? readdirSync(join(ROOT, 'locales')).filter((f) => f.endsWith('.json')).map((f) => 'locales/' + f) : []),
];
for (const f of [...new Set(jsonFiles)]) {
  try {
    JSON.parse(read(f));
  } catch (e) {
    fail(`invalid JSON: ${f} — ${e.message}`);
  }
}

for (const f of liquidFiles('sections')) {
  const m = read(f).match(/\{%\s*schema\s*%\}([\s\S]*?)\{%\s*endschema\s*%\}/);
  if (!m) continue;
  try {
    const schema = JSON.parse(m[1]);
    for (const block of schema.blocks || []) {
      if (!block.type) fail(`${f}: schema block without a type`);
    }
    for (const s of [...(schema.settings || []), ...(schema.blocks || []).flatMap((b) => b.settings || [])]) {
      if (!s.type || !s.id) fail(`${f}: schema setting missing type/id (${JSON.stringify(s).slice(0, 60)})`);
    }
  } catch (e) {
    fail(`invalid {% schema %} JSON: ${f} — ${e.message}`);
  }
}

/* ---------------------------------------- 2. markup is structurally balanced */
/*
 * Liquid will happily render an orphan </div>: the page loads, the section
 * checker passes, and the only symptom is a grid that sits a little too far
 * to the left. That is exactly how a wrapper got dropped out of a product
 * card while a badge block was being rewritten.
 *
 * This strips comments, <script> and <style> (their contents legitimately
 * contain angle brackets), then diffs open/close counts per tag. Liquid
 * conditionals are removed first, so `{% if %}…{% endif %}` pairs that only
 * render one branch do not read as an imbalance.
 */
const VOID_TAGS = new Set([
  'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'area', 'base', 'col',
  'embed', 'param', 'track', 'wbr', 'path', 'circle', 'rect', 'polyline',
  'line', 'polygon', 'use', 'stop',
]);
for (const f of themeLiquid) {
  if (f.endsWith('gift_card.liquid')) continue;
  const src = read(f)
    .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\{%[\s\S]*?%\}/g, '');

  const open = [];
  const close = [];
  for (const m of src.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g)) {
    const tag = m[2].toLowerCase();
    if (VOID_TAGS.has(tag) || m[4] === '/') continue;
    (m[1] ? close : open).push(tag);
  }
  const tally = (arr) => arr.reduce((acc, t) => acc.set(t, (acc.get(t) || 0) + 1), new Map());
  const o = tally(open);
  const c = tally(close);
  for (const tag of new Set([...o.keys(), ...c.keys()])) {
    const diff = (o.get(tag) || 0) - (c.get(tag) || 0);
    if (diff > 0) fail(`${f}: ${diff} unclosed <${tag}> (open ${o.get(tag)}, close ${c.get(tag) || 0})`);
    if (diff < 0) fail(`${f}: ${-diff} stray </${tag}> (open ${o.get(tag) || 0}, close ${c.get(tag)})`);
  }
}

/* ---------------------------------------------- 3. asset_url references exist */
const assets = new Set(existsSync(join(ROOT, 'assets')) ? readdirSync(join(ROOT, 'assets')) : []);
for (const f of themeLiquid) {
  const src = read(f);
  const re = /['"]([\w.-]+\.(?:css|js|webp|png|jpg|jpeg|svg|woff2|avif))['"]\s*\|\s*asset_url/g;
  let m;
  while ((m = re.exec(src))) {
    if (!assets.has(m[1])) fail(`${f}: asset_url('${m[1]}') has no file in assets/`);
  }
}

/* ---------------------------------------- 3. no duplicate ids on a rendered page */
const idRe = /\bid="([^"{$%][^"]*)"/g;
const idsOf = (f) => [...read(f).matchAll(idRe)].map((m) => m[1]);
const globalIds = new Map();
for (const f of ['layout/theme.liquid', ...liquidFiles('sections').filter((f) => /header|footer/.test(f)), ...liquidFiles('snippets')]) {
  for (const id of idsOf(f)) {
    if (globalIds.has(id) && globalIds.get(id) !== f) {
      fail(`duplicate global id="${id}" in ${globalIds.get(id)} and ${f}`);
    }
    globalIds.set(id, f);
  }
}
const templateToSection = {
  'templates/index.json': 'main-storefront',
  'templates/product.json': 'main-product',
  'templates/collection.json': 'main-collection',
  'templates/cart.json': 'main-cart',
  'templates/search.liquid': 'main-search',
  'templates/page.json': 'main-page',
  'templates/blog.json': 'main-blog',
  'templates/article.json': 'main-article',
};
for (const [tpl, sectionName] of Object.entries(templateToSection)) {
  const sectionPath = `sections/${sectionName}.liquid`;
  if (!existsSync(join(ROOT, sectionPath))) continue;
  for (const id of new Set(idsOf(sectionPath))) {
    if (globalIds.has(id) && globalIds.get(id) !== sectionPath) {
      fail(`${tpl} renders ${sectionPath}, whose id="${id}" collides with ${globalIds.get(id)}`);
    }
  }
}

/* ------------------------------- 4. every Tailwind utility used is compiled in */
const themeCssPath = 'assets/tailwind.css';
if (!existsSync(join(ROOT, themeCssPath))) {
  fail(`missing ${themeCssPath} — run npm run build:css`);
} else {
  const compiled = classesIn(read(themeCssPath));
  const themeOwn = existsSync(join(ROOT, 'assets/theme.css')) ? classesIn(read('assets/theme.css')) : new Set();
  // classes defined in an inline <style> inside a section are legitimate too
  const inline = new Set();
  for (const f of themeLiquid) {
    const styleBlocks = read(f).matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g);
    for (const block of styleBlocks) for (const c of classesIn(block[1])) inline.add(c);
  }
  const known = new Set([...compiled, ...themeOwn, ...inline]);

  const used = new Map();
  const scan = (file, text) => {
    for (const m of text.matchAll(/class="([^"]*)"/g)) {
      if (/\{\{|\{%/.test(m[1])) continue;
      for (const tok of m[1].split(/\s+/)) if (tok) used.set(tok, file);
    }
    for (const m of text.matchAll(/class(?:Name)?:\s*[`'"]([^`'"]*)/g)) {
      for (const tok of m[1].split(/\s+/)) if (tok) used.set(tok, file);
    }
  };
  // gift_card.liquid is the stock Shopify scaffold and styles itself from
  // Shopify's hosted gift-card.css, so its classes are not ours to compile.
  for (const f of themeLiquid.filter((f) => !f.endsWith('gift_card.liquid'))) scan(f, read(f));
  for (const f of ['assets/cart.js', 'assets/theme.js']) if (existsSync(join(ROOT, f))) scan(f, read(f));

  // Only Tailwind-shaped utilities are failures; project-specific class names
  // (pdp-shell, cyber-chip, …) are expected to be defined by the sections.
  const looksLikeTailwind = (t) =>
    /^(?:[a-z-]+:)*[-a-z]+(?:-\[|-?\d|\/)/.test(t) &&
    /-/.test(t) &&
    !/^rwnd-|^pdp-|^cyber-|^tech-chip|^badge-|^variant-|^trust-|^chip-|^score-|^review-|^entry-|^qty-|^specs-|^loadout-|^manifest-|^action-|^header-|^announcement-|^menu-|^burger-|^cart-pill|^brand-logo|^logo|^site-header|^mono-tag|^pulse-pip|^no-js|^prose$|^active$|^disabled$|^errors$/.test(t);

  const missing = [...used.entries()].filter(([t]) => looksLikeTailwind(t) && !known.has(t));
  for (const [tok, file] of missing) {
    fail(`class "${tok}" (${file}) is not in ${themeCssPath} — stale build, run npm run build:css`);
  }
  if (!missing.length) notes.push(`all ${used.size} class tokens resolve`);
}

/* ----------------------------------------------------- 5. CSV ↔ product-images */
const csvPath = 'products_export_fixed.csv';
if (existsSync(join(ROOT, csvPath))) {
  const imageDir = 'product-images';
  const images = new Set(existsSync(join(ROOT, imageDir)) ? readdirSync(join(ROOT, imageDir)) : []);
  const lines = read(csvPath).split('\n');
  const header = lines[0].split(',');
  const srcIdx = header.indexOf('Image Src');
  const varImgIdx = header.indexOf('Variant Image');
  const missingImages = new Set();
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    for (const idx of [srcIdx, varImgIdx]) {
      if (idx < 0) continue;
      const cell = line.split(',')[idx] || '';
      if (!cell.startsWith('http')) continue;
      const name = decodeURIComponent(cell.split('/').pop());
      if (name && !images.has(name)) missingImages.add(name);
    }
  }
  for (const n of missingImages) fail(`${csvPath} references ${imageDir}/${n}, which does not exist`);
}

/* ------------------------------------------------------------------ reporting */
if (problems.length) {
  console.error(`\n✕ ${problems.length} problem(s):\n`);
  for (const p of problems) console.error('  - ' + p);
  console.error('');
  process.exit(1);
}
console.log('✓ theme checks passed');
for (const n of notes) console.log('  · ' + n);
