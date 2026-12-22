#!/usr/bin/env node
/**
 * Structured-data syntax check.
 *
 * A single stray comma in a `{% if %}` inside an ld+json block does not break
 * the page — it silently drops the whole graph, and Google reports nothing
 * until you go looking in Search Console weeks later. This renders the JSON-LD
 * blocks in layout/theme.liquid through a tiny Liquid subset (keep every
 * conditional branch's first arm, run each loop once) and JSON.parse()s the
 * result, so a broken graph fails here instead of in production.
 *
 * It is a syntax check, not a schema validator. It also asserts the handful of
 * shapes that were wrong before: a duplicated `logo` key, an Offer carrying
 * lowPrice/highPrice, a two-rung product breadcrumb.
 */

import { readFileSync } from 'node:fs';

const LIQUID = new URL('../layout/theme.liquid', import.meta.url);
const src = readFileSync(LIQUID, 'utf8');

/** Strip comments first — they can contain braces and JSON-looking text. */
function stripComments(text) {
  return text.replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, '');
}

/**
 * Walk tags, keeping the first arm of every if, the *second* arm of every
 * unless (a single-item loop means `forloop.last` is true), and one pass of
 * every for. Values of `{{ ... }}` become a quoted "x", or a bare x when the
 * template already put them inside quotes.
 */
function render(text) {
  // The collection list skips a withdrawn item and prefixes commas only after
  // an emitted item. This one-pass syntax smoke test represents its first
  // visible item; full multi-item/skip behavior is tested using LiquidJS.
  text = text.replace(/\{%\s*if item\.handle == 'ring-2'[^%]*%\}\{%\s*continue\s*%\}\{%\s*endif\s*%\}/g, '')
    .replace(/\{%\s*if listed_items > 0\s*%\},\{%\s*endif\s*%\}/g, '');
  const out = [];
  let quotes = 0; // unescaped double quotes emitted so far; odd means we are inside a JSON string
  const stack = [];

  const token = /\{%-?\s*([\s\S]*?)\s*-?%\}|\{\{[\s\S]*?\}\}/g;
  let last = 0;

  const keeping = () => stack.every((f) => f.keeping);
  const emit = (chunk) => {
    if (!chunk) return;
    if (keeping()) {
      out.push(chunk);
      quotes += (chunk.match(/"/g) || []).length;
    }
  };

  let m;
  while ((m = token.exec(text)) !== null) {
    emit(text.slice(last, m.index));
    last = token.lastIndex;

    const raw = m[0];
    if (raw.startsWith('{{')) {
      const inQuotes = quotes % 2 === 1;
      emit(inQuotes ? 'x' : '"x"');
      continue;
    }

    const tag = m[1].trim();
    if (/^if\b/.test(tag)) {
      stack.push({ kind: 'if', keeping: keeping() });
      continue;
    }
    if (/^unless\b/.test(tag)) {
      // A one-item loop means forloop.last is true, so the first arm is skipped.
      stack.push({ kind: 'unless', keeping: false });
      continue;
    }
    if (/^elsif\b/.test(tag)) {
      const frame = stack[stack.length - 1];
      if (!frame || frame.kind !== 'if') throw new Error(`stray ${tag}`);
      frame.keeping = false; // the first if arm was already selected
      continue;
    }
    if (/^else\b/.test(tag)) {
      const frame = stack[stack.length - 1];
      if (!frame || (frame.kind !== 'if' && frame.kind !== 'unless')) {
        throw new Error(`stray ${tag}`);
      }
      frame.keeping = frame.kind === 'unless';
      continue;
    }
    if (/^endif\b/.test(tag) || /^endunless\b/.test(tag)) {
      const frame = stack.pop();
      if (!frame || (frame.kind !== 'if' && frame.kind !== 'unless')) {
        throw new Error(`stray ${tag}`);
      }
      continue;
    }
    if (/^for\b/.test(tag)) {
      stack.push({ kind: 'for', keeping: keeping() });
      continue;
    }
    if (/^endfor\b/.test(tag)) {
      const frame = stack.pop();
      if (!frame || frame.kind !== 'for') throw new Error(`stray ${tag}`);
      continue;
    }
    if (/^assign\b/.test(tag)) continue;
    throw new Error(`unsupported tag in a JSON-LD block: {% ${tag} %}`);
  }
  emit(text.slice(last));

  if (stack.length) throw new Error('unclosed {% if %} / {% for %}');
  return out.join('');
}

const body = stripComments(src);
const blocks = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
  (b) => b[1]
);

if (blocks.length < 3) {
  throw new Error(`expected at least 3 JSON-LD blocks, found ${blocks.length}`);
}

const failures = [];
const parsed = [];

blocks.forEach((block, i) => {
  const rendered = render(block);
  try {
    parsed.push(JSON.parse(rendered));
  } catch (err) {
    failures.push(`block ${i + 1}: ${err.message}\n---\n${rendered.trim()}\n---`);
  }
});

function check(label, condition, detail) {
  if (!condition) failures.push(`${label}: ${detail}`);
}

// Block 1 is an @graph, so organization/website nodes live one level down.
const nodes = parsed.flatMap((p) => (Array.isArray(p?.['@graph']) ? p['@graph'] : [p]));
const byType = (type) => nodes.find((n) => n?.['@type'] === type);

const flat = JSON.stringify(parsed);

// The graph must be recoverable as objects, and these shapes must hold.
const org = byType('Organization');
check('Organization', Boolean(org), 'no Organization node parsed');

if (org) {
  check(
    'Organization.logo',
    org.logo && typeof org.logo === 'object' && org.logo['@type'] === 'ImageObject',
    'logo must be an ImageObject, not a bare string'
  );
}

// Product / BreadcrumbList only exist on the product template, which is the
// first arm, so they are always rendered here.
const product = byType('Product');
check('Product', Boolean(product), 'no Product node parsed');

if (product) {
  check(
    'Product.description',
    typeof product.description === 'string' && product.description.trim().length > 0,
    'every product JSON-LD node must have a non-empty description (fall back to the page meta description)'
  );
  check(
    'Product.identifier_exists',
    product.identifier_exists === false,
    'catalogue has no GTIN/MPN, so identifier_exists must be false'
  );
  const offers = product.offers;
  check('Product.offers', Boolean(offers), 'no offers node');
  if (offers) {
    check(
      'Product.offers.shape',
      offers['@type'] === 'Offer' || offers['@type'] === 'AggregateOffer',
      `offers @type is ${offers['@type']}`
    );
    if (offers['@type'] === 'Offer') {
      check(
        'Product.offers.single',
        offers.lowPrice === undefined && offers.highPrice === undefined,
        'lowPrice/highPrice belong on AggregateOffer, not Offer'
      );
      check('Product.offers.price', typeof offers.price === 'string', 'Offer needs a price');
    } else {
      check(
        'Product.offers.aggregate',
        offers.lowPrice !== undefined &&
          offers.highPrice !== undefined &&
          offers.offerCount !== undefined,
        'AggregateOffer needs lowPrice, highPrice and offerCount'
      );
    }
  }
}

// Two breadcrumbs: the product's (Home / Archive / product) and the
// collection's (Home / Shop / category). Every one must be three rungs deep
// with positions in order.
const crumbSets = nodes.filter((n) => n?.['@type'] === 'BreadcrumbList');
check('BreadcrumbList', crumbSets.length >= 2, `found ${crumbSets.length}, expected product + collection`);

crumbSets.forEach((crumbs, setIdx) => {
  const items = crumbs.itemListElement ?? [];
  check(
    `BreadcrumbList[${setIdx}].depth`,
    items.length === 3,
    `expected three rungs, got ${items.length}`
  );
  items.forEach((item, idx) => {
    check(
      `BreadcrumbList[${setIdx}][${idx}].position`,
      item.position === idx + 1,
      `position ${item.position} out of order`
    );
    check(`BreadcrumbList[${setIdx}][${idx}].item`, Boolean(item.item), 'missing absolute item URL');
  });
});

check(
  'ItemList',
  flat.includes('"ItemList"'),
  'collection pages have no ItemList markup'
);

if (failures.length) {
  console.error(`✗ structured data: ${failures.length} problem(s)\n`);
  for (const f of failures) console.error(`  · ${f}\n`);
  process.exit(1);
}

console.log(`✓ structured data: ${blocks.length} JSON-LD blocks parse, shapes hold`);
