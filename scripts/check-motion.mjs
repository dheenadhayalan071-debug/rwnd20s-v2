#!/usr/bin/env node
/**
 * scripts/check-motion.mjs
 * Guards the scroll-motion layer. Run: npm run check:motion
 *
 * Everything here failed in some version of some project, which is why it is
 * a check and not a comment:
 *
 *   1. A [data-reveal] target that can be hidden without the .js gate  -> blank page
 *   2. The .js gate placed after a stylesheet                          -> flash of content
 *   3. A CSS transition on a property the scroll loop writes           -> laggy scroll
 *   4. A stage with no pinned child, or a pin height in vh not svh     -> broken pin
 *   5. An ancestor with overflow:hidden around a sticky child          -> pin dies
 *   6. A vendored dependency with no licence notice                    -> legal exposure
 *   7. Lenis before motion.js, or either missing                       -> no engine
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const problems = [];
const notes = [];
const fail = (m) => problems.push(m);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const has = (p) => existsSync(join(ROOT, p));

const liquid = (dir) =>
  readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.liquid')).map((f) => join(dir, f));

const liquidFiles = ['layout/theme.liquid', ...liquid('sections'), ...liquid('snippets')];
const themeLiquid = read('layout/theme.liquid');
const motionJs = has('assets/motion.js') ? read('assets/motion.js') : '';
const themeCss = has('assets/theme.css') ? read('assets/theme.css') : '';

/* ------------------------------------------------- 1. the reveal contract */
if (!/classList\.add\(\s*['"]js['"]\s*\)/.test(themeLiquid)) {
  fail('layout/theme.liquid never adds the .js class — [data-reveal] targets would flash at full opacity and then jump');
}

const jsGateAt = themeLiquid.search(/classList\.add\(\s*['"]js['"]\s*\)/);
const firstStylesheetAt = themeLiquid.search(/stylesheet_tag|\{\{\s*['"][^'"]+\.css['"]|\{\{\s*['"][^'"]+\.css['"]\s*\|\s*asset_url/);
if (jsGateAt > -1 && firstStylesheetAt > -1 && jsGateAt > firstStylesheetAt) {
  fail('the .js gate is emitted after the first stylesheet — move it above every <link rel="stylesheet">');
}

/*
 * Every rule that hides a reveal target must be gated on .js. A bare
 * `[data-reveal] { opacity: 0 }` is a blank page with JavaScript off, and it is
 * easy to introduce by accident because it looks the same as the gated rule.
 */
const revealRules = [...themeCss.matchAll(/(^|\n)([^{}\n]*\[data-reveal\][^{}]*)\{([^}]*)\}/g)];
let sawGatedHide = false;
for (const [, , selector, body] of revealRules) {
  const hides = /opacity\s*:\s*0\b/.test(body);
  const gated = /\.js\s/.test(selector.trim());
  if (hides && gated) sawGatedHide = true;
  if (hides && !gated) {
    fail(`assets/theme.css hides "${selector.trim()}" without the .js gate — content would be invisible with JavaScript off`);
  }
}
if (!sawGatedHide) {
  fail('assets/theme.css has no .js-gated [data-reveal] hide rule — reveals would never animate in');
}
if (!/\[data-reveal\]\.is-in/.test(themeCss)) {
  fail('assets/theme.css has no [data-reveal].is-in rule — reveals would never resolve');
}

/* ----------------------------- 2. no transition on a scroll-written property */
/*
 * The loop writes transform / opacity / scale onto stage layers, the reel track
 * and reel cards. A CSS transition on those same properties fights the loop
 * once per frame, which reads as lag. Check the stage/reel selectors only —
 * ordinary hover transitions elsewhere are fine.
 */
const scrollWritten = ['.rwnd-layer', '.rwnd-reel-track', '.rwnd-reel-card'];
for (const sel of scrollWritten) {
  const re = new RegExp(`(^|\\n)\\s*${sel.replace('.', '\\.')}[^{]*\\{([^}]*)\\}`, 'g');
  let m;
  while ((m = re.exec(themeCss))) {
    // Read the transition's *value* only. A naive search over the whole rule
    // also hits `will-change: transform` and reports a problem that isn't one.
    const decl = m[2].match(/\btransition(?:-property)?\s*:([^;}]*)/);
    if (!decl) continue;
    const value = decl[1];
    if (/\b(transform|opacity|scale)\b/.test(value)) {
      fail(`assets/theme.css transitions a scroll-written property in "${sel}" (${value.trim().slice(0, 60)}) — the loop and the transition will fight`);
    }
  }
}

/* --------------------------------------- 3. stage markup has a pinned child */
for (const f of liquidFiles) {
  const src = read(f);
  const stages = [...src.matchAll(/\[?data-stage="(hero|reel|product|pin)"/g)];
  if (!stages.length) continue;

  // "pin" is a bare stage: the tagged element is itself the sticky child.
  const needsPinChild = stages.some((m) => m[1] !== 'pin');
  if (needsPinChild && !/rwnd-stage-pin/.test(src)) {
    fail(`${f}: has a stage but no .rwnd-stage-pin child — there is nothing to pin`);
  }
  // vh on a stage makes the pin change length while a mobile URL bar collapses.
  for (const m of src.matchAll(/height:\s*([\d.]+)vh/g)) {
    fail(`${f}: stage height uses ${m[1]}vh — use svh so mobile browser bars do not resize the stage mid-scroll`);
  }
  // A sticky child inside an overflow:hidden ancestor stops pinning.
  for (const m of src.matchAll(/<section[^>]*class="([^"]*)"[^>]*data-stage=/g)) {
    if (/overflow-hidden/.test(m[1])) {
      fail(`${f}: a ${'data-stage'} section carries overflow-hidden, which becomes the scroll container and kills position:sticky — use overflow-x: clip on html/body instead`);
    }
  }
  notes.push(`${f}: ${stages.length} stage(s) wired`);
}

/* ------------------------------------------- 4. vendored deps carry licences */
const vendored = [
  ['assets/lenis.min.js', /MIT License/i, /darkroom\.engineering/i],
  ['assets/lenis.css', /MIT/i, /darkroom\.engineering/i],
];
for (const [file, ...patterns] of vendored) {
  if (!has(file)) {
    fail(`${file} is missing — the scroll engine depends on it`);
    continue;
  }
  const src = read(file).slice(0, 900);
  for (const pattern of patterns) {
    if (!pattern.test(src)) fail(`${file}: no licence notice matching ${pattern} in the file banner`);
  }
}
if (motionJs && !/Copyright \(c\) Scrolltide — MIT/.test(motionJs)) {
  fail('assets/motion.js is missing the Scrolltide MIT attribution its patterns are adapted from');
}

/* --------------------------------------------- 5. script load order is sane */
// Match the <script> tags themselves — a comment above them always mentions the
// filenames, and matching that made this check report a false positive.
const lenisAt = themeLiquid.search(/<script[^>]*lenis\.min\.js/);
const motionAt = themeLiquid.search(/<script[^>]*motion\.js/);
if (lenisAt === -1) fail('layout/theme.liquid never loads lenis.min.js');
if (motionAt === -1) fail('layout/theme.liquid never loads motion.js');
if (lenisAt > -1 && motionAt > -1 && lenisAt > motionAt) {
  fail('motion.js is loaded before lenis.min.js — the engine hands its rAF clock to Lenis, so the library must exist first');
}
if (/<script src="\{\{ 'motion\.js'[^>]*><\/script>/.test(themeLiquid) && !/motion\.js' \| asset_url \}\}" defer/.test(themeLiquid)) {
  fail('motion.js is loaded without defer — it would block parsing');
}

/* -------------------------------------- 6. every stage script has a fallback */
if (motionJs && !/prefers-reduced-motion/.test(motionJs)) {
  fail('assets/motion.js never checks prefers-reduced-motion');
}
if (motionJs && !/setTimeout\(/.test(motionJs)) {
  fail('assets/motion.js has no failsafe timeout — a broken observer could leave reveals hidden');
}

/* ---------------------------------------------------------------- reporting */
if (problems.length) {
  console.error(`\n✕ ${problems.length} motion problem(s):\n`);
  for (const p of problems) console.error('  - ' + p);
  console.error('');
  process.exit(1);
}
console.log('✓ motion checks passed');
for (const n of notes) console.log('  · ' + n);
