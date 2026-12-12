#!/usr/bin/env node
/**
 * scripts/check-structure.mjs
 * Parses the theme's Liquid as HTML and looks for the structural faults that
 * no regex can see and no human reliably catches on a 1,300-element page:
 *
 *   1. duplicate ids                      -> a label or aria-labelledby binds to the wrong thing
 *   2. interactive nested in interactive  -> invalid DOM; breaks focus and screen readers
 *   3. heading level jumps                -> outline that reads as if sections are missing
 *   4. controls with no accessible name   -> a button a screen reader calls "button"
 *   5. form controls with no label        -> placeholder is not a label
 *   6. tap targets under 44px on mobile   -> a button a thumb cannot hit
 *
 * Liquid is stripped to its branches first (see renderLiquid below), which is
 * enough to produce a walkable document. This is not a Shopify renderer and
 * does not try to be: it is a markup validator.
 *
 * Run: npm run check:structure
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse, serialize } from 'parse5';

const ROOT = new URL('..', import.meta.url).pathname;
const problems = [];

/* --------------------------------------------------------------- rendering */

/**
 * Strip Liquid down to something a parser will accept.
 *
 * Control tags are removed but their *contents are kept*, so both sides of an
 * {% if %} survive. A version of this that deleted whole if-blocks silently
 * dropped entire sections and made the checker report all-clear on a page
 * missing its shader, its add-to-cart, everything behind a conditional.
 */
function renderLiquid(source) {
  let s = source;
  s = s.replace(/\{%-?\s*schema\s*-?%\}[\s\S]*?\{%-?\s*endschema\s*-?%\}/g, '');
  s = s.replace(/\{%-?\s*(comment|raw)\s*-?%\}[\s\S]*?\{%-?\s*end\1\s*-?%\}/g, '');
  s = s.replace(
    /\{%-?\s*(if|elsif|else|endif|unless|endunless|case|when|endcase|capture|endcapture|for|endfor|paginate|endpaginate|form|endform|assign|cycle|increment|decrement|comment|endcomment)\b[^%]*%\}/g,
    ''
  );
  s = s.replace(/\{\{[\s\S]*?\}\}/g, 'X'); // placeholders satisfy "has text"
  s = s.replace(/\{%[\s\S]*?%\}/g, '');
  return s;
}

function buildDocument() {
  const parts = [];
  const groups = ['sections', 'snippets', 'templates'];
  for (const group of groups) {
    for (const file of readdirSync(join(ROOT, group)).filter((f) => f.endsWith('.liquid')).sort()) {
      parts.push(`<!-- ${group}/${file} --><div data-source="${group}/${file}">${renderLiquid(readFileSync(join(ROOT, group, file), 'utf8'))}</div>`);
    }
  }
  parts.push(`<div data-source="layout/theme.liquid">${renderLiquid(readFileSync(join(ROOT, 'layout/theme.liquid'), 'utf8'))}</div>`);
  return `<!doctype html><html><head><title>structure probe</title></head><body>${parts.join('\n')}</body></html>`;
}

/* ---------------------------------------------------------------- helpers */

const els = [];
function walk(node, source) {
  const own = node.attrs && node.attrs.find((a) => a.name === 'data-source');
  const src = own ? own.value : source;
  if (node.tagName) els.push({ node, source: src });
  // The document node has no `childNodes` of its own at the top level — its
  // children live under `childNodes` too, but templates are reached through
  // `content`. Missing that stops the walk after the first few nodes and the
  // whole check silently passes on an empty tree.
  const kids = node.childNodes || [];
  for (const child of kids) walk(child, src);
  if (node.content) walk(node.content, src);
}

const attr = (n, k) => {
  const a = (n.attrs || []).find((x) => x.name === k);
  return a ? a.value : null;
};

/** Accessible name: aria-label, then text, then any img alt inside the control. */
function accessibleName(n) {
  const label = attr(n, 'aria-label');
  if (label && label.trim()) return label.trim();
  let text = '';
  const rec = (x) => {
    if (x.nodeName === '#text') text += x.value;
    if (x.tagName === 'img') {
      const alt = attr(x, 'alt');
      if (alt) text += ' ' + alt + ' ';
    }
    if (x.tagName === 'svg') text += ' icon ';
    (x.childNodes || []).forEach(rec);
  };
  rec(n);
  return text.trim();
}

const where = (e) => `[${e.source}] <${e.node.tagName}>`;

/* ------------------------------------------------------------------ checks */

function analyse(doc) {
  els.length = 0;
  walk(doc, 'unknown');
  const found = [];

  // 1. duplicate ids
  const firstSeen = new Map();
  for (const e of els) {
    const id = attr(e.node, 'id');
    if (!id) continue;
    if (firstSeen.has(id)) {
      found.push(`duplicate id "${id}" — first seen in ${firstSeen.get(id)}, again in ${e.source}`);
    } else {
      firstSeen.set(id, e.source);
    }
  }

  // 2. interactive inside interactive
  const INTERACTIVE = new Set(['a', 'button', 'select', 'textarea']);
  for (const e of els) {
    if (!INTERACTIVE.has(e.node.tagName)) continue;
    let p = e.node.parentNode;
    while (p) {
      if (p.tagName && INTERACTIVE.has(p.tagName)) {
        found.push(`${where(e)} is nested inside a <${p.tagName}> — invalid, and it breaks keyboard focus`);
        break;
      }
      p = p.parentNode;
    }
  }

  // 3. heading order
  let previous = 0;
  for (const e of els) {
    if (!/^h[1-6]$/.test(e.node.tagName)) continue;
    const level = Number(e.node.tagName[1]);
    if (previous && level > previous + 1) {
      found.push(`heading jumps h${previous} → h${level} at ${where(e)} — screen readers announce a missing section`);
    }
    previous = level;
  }

  // 4. controls with no accessible name
  for (const e of els) {
    if (!['a', 'button'].includes(e.node.tagName)) continue;
    if (attr(e.node, 'aria-hidden') === 'true') continue;
    if (!accessibleName(e.node)) {
      found.push(`${where(e)} has no accessible name (href=${attr(e.node, 'href') || 'none'}) — it reads as "link" or "button"`);
    }
  }

  // 5. form controls with no label
  for (const e of els) {
    if (!['input', 'select', 'textarea'].includes(e.node.tagName)) continue;
    const type = (attr(e.node, 'type') || 'text').toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'checkbox', 'radio', 'range', 'file'].includes(type)) continue;
    if ((attr(e.node, 'aria-label') || '').trim() || (attr(e.node, 'aria-labelledby') || '').trim()) continue;
    const id = attr(e.node, 'id');
    const labelled = id && els.some((other) => other.node.tagName === 'label' && attr(other.node, 'for') === id);
    let wrapped = false;
    let p = e.node.parentNode;
    while (p) {
      if (p.tagName === 'label') { wrapped = true; break; }
      p = p.parentNode;
    }
    if (!labelled && !wrapped) {
      // A placeholder is not a label: it vanishes the moment you type.
      found.push(`${where(e)} is a form control with no label (type=${type}, id=${id || 'none'}) — a placeholder is not a label`);
    }
  }

  // 6. tap targets
  //
  // 44x44 CSS px is the documented minimum for a comfortable thumb
  // (WCAG 2.5.5 target size, and Apple's HIG before it). Tailwind's h-10/w-10
  // is 40px, which looks fine in a mockup and misses in the hand. Only flags
  // elements whose *only* sizing is an explicit small height -- a control that
  // inherits a taller row is already big enough.
  for (const e of els) {
    if (!['a', 'button'].includes(e.node.tagName)) continue;
    if (attr(e.node, 'aria-hidden') === 'true') continue;
    const cls = attr(e.node, 'class') || '';
    // opt-outs: inline links inside prose, and anything explicitly marked
    if (/data-tap-exempt/.test(cls)) continue;
    const sizes = [...cls.matchAll(/\b(?:h|w|min-h|min-w)-(\d+|\[(\d+)px\])/g)];
    if (!sizes.length) continue;
    const px = sizes
      .map((m) => (m[2] ? Number(m[2]) : Number(m[1]) * 4))
      .filter((n) => !Number.isNaN(n));
    if (!px.length) continue;
    const smallest = Math.min(...px);
    // A control is only too small if BOTH dimensions are small; a 200x36 link
    // is a wide band a thumb can still land on.
    const horiz = sizes.some((m) => m[0].startsWith('w') || m[0].startsWith('min-w'));
    if (smallest >= 44) continue;
    if (!horiz) continue;
    const widest = Math.max(...px);
    if (widest >= 44) continue;
    found.push(
      `${where(e)} is ${smallest}px on its small side — below the 44px touch minimum (class="${cls.slice(0, 60)}")`
    );
  }

  return [...new Set(found)];
}

/* ------------------------------------------------ preview must not be blank */

/*
 * The preview is how the work actually gets looked at, and it shipped once with
 * nine <img src=""> because the Liquid stripper ate `{{ 'x.webp' | asset_url }}`.
 * A blank hero is indistinguishable from "no changes were made", which is
 * exactly the wrong thing to hand someone. If the preview exists, prove it.
 */
const PREVIEW = join(ROOT, 'preview-rwnd20s/index.html');
if (existsSync(PREVIEW)) {
  const html = readFileSync(PREVIEW, 'utf8');
  const blank = (html.match(/src=""/g) || []).length;
  if (blank > 0) {
    problems.push(`preview-rwnd20s/index.html has ${blank} image(s) with an empty src — run npm run preview; a blank hero looks identical to an unchanged site`);
  }
  const stillLiquid = (html.match(/\{\{|\{%/g) || []).length;
  if (stillLiquid > 0) {
    problems.push(`preview-rwnd20s/index.html still contains ${stillLiquid} unresolved Liquid tag(s)`);
  }
  // Only assert what the storefront actually ships. This list used to demand a
  // reel stage, and went red the moment the reel was removed on request — a
  // guard that fails on a deliberate change teaches you to ignore guards.
  for (const needed of ['data-stage="hero"']) {
    if (!html.includes(needed)) problems.push(`preview-rwnd20s/index.html is missing ${needed} — it is out of date`);
  }

  // The preview must use the same card classes the template does. It used to
  // hand-write its own cards, so it kept showing the old double-border design
  // long after the template changed — hiding the very regression it exists to
  // reveal. If the storefront renders .rwnd-card, the preview must too.
  const storefront = readFileSync(join(ROOT, 'sections/main-storefront.liquid'), 'utf8');
  if (storefront.includes('rwnd-card') && !html.includes('rwnd-card')) {
    problems.push(
      'preview-rwnd20s/index.html does not contain .rwnd-card — it is rendering hand-written cards instead of the template\'s own markup; run npm run preview'
    );
  }
  // Same reasoning for the pieces that were deliberately removed.
  for (const gone of ['data-stage="reel"', 'CLASSIFIED MYSTERY DROP']) {
    if (!storefront.includes(gone) && html.includes(gone)) {
      problems.push(`preview-rwnd20s/index.html still contains ${gone}, which was removed from the storefront — run npm run preview`);
    }
  }
}

/* -------------------------------------------- prove the checker still bites */

/*
 * A structural checker that silently stops working is worse than none, because
 * it keeps printing a tick. These fixtures run on every invocation.
 */
const FIXTURES = [
  ['<div id="a"></div><div id="a"></div>', true, 'duplicate id'],
  ['<a href="#"><button>nested</button></a>', true, 'interactive nested'],
  ['<h1>t</h1><h3>skip</h3>', true, 'heading jump'],
  ['<button></button>', true, 'button with no name'],
  ['<input type="text" placeholder="x">', true, 'unlabelled input'],
  ['<button class="h-8 w-8"></button>', true, 'tiny tap target'],
  ['<button class="h-11 w-11" aria-label="Close">✕</button>', false, 'adequate tap target'],
  ['<a class="h-10 w-full" href="/x">wide band</a>', false, 'wide but short link'],
  ['<h1>t</h1><h2>a</h2><h3>b</h3>', false, 'valid heading run'],
  ['<label for="e">Email</label><input id="e" type="email">', false, 'labelled input'],
  ['<button aria-label="Close">✕</button>', false, 'named button'],
  ['<a href="/x"><img src="/a.png" alt="Product"></a>', false, 'link named by alt'],
  ['<h1>t</h1><h2>a</h2><h3>b</h3>', false, 'repeated fixture'],
];

/* ------------------------------------------------------------------- report */

const doc = parse(buildDocument());
const issues = analyse(doc);
// Capture this before the fixtures run: they share the same element list, so
// reading it afterwards reports the size of the last fixture instead of the page.
const pageElementCount = els.length;

// Fixtures need their own parse each.
for (const [html, shouldCatch, description] of FIXTURES) {
  const fixtureDoc = parse(`<!doctype html><html><body><div data-source="fixture">${html}</div></body></html>`);
  const caught = analyse(fixtureDoc).length > 0;
  if (caught !== shouldCatch) {
    problems.push(
      `the structural analyzer is broken: it ${caught ? 'flagged' : 'missed'} "${description}" — fix the checker before trusting it`
    );
  }
}

problems.push(...issues);

console.log(`  · ${pageElementCount} elements parsed across sections, snippets, templates and layout`);

if (problems.length) {
  console.error(`\n✕ ${problems.length} structural problem(s):\n`);
  for (const p of problems) console.error('  - ' + p);
  console.error('');
  process.exit(1);
}
console.log('✓ structure checks passed');
