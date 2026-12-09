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
 *   8. A Liquid variable used outside the loop that assigned it        -> blank label
 *   9. A shader mount with no painted fallback behind it               -> black hole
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

/* ------------------------------------------------- 7. liquid scope mistakes */
/*
 * `{% assign %}` inside a `{% for %}` is loop-scoped. Reading it after
 * `{% endfor %}` renders blank — no error, no warning, just a button with no
 * words on it.
 *
 * A check like this is only worth having if it is proven to catch the thing it
 * describes, so the analyzer is a pure function and the fixtures below assert
 * that it still fails on known-bad Liquid and still passes on known-good. If a
 * future edit breaks the analyzer, this run fails loudly instead of quietly
 * reporting "all clear".
 */
const TAG_RE = /\{%-?\s*(\w+)[\s\S]*?-?%\}/g;

function liquidScopeErrors(src) {
  const tags = [];
  TAG_RE.lastIndex = 0;
  let t;
  while ((t = TAG_RE.exec(src))) tags.push({ name: t[1], index: t.index, end: t.index + t[0].length });

  const depthAt = (offset) => {
    let depth = 0;
    for (const tag of tags) {
      if (tag.end > offset) break;
      if (tag.name === 'for') depth++;
      else if (tag.name === 'endfor') depth = Math.max(0, depth - 1);
    }
    return depth;
  };

  const assigns = new Map();
  for (const m of src.matchAll(/\{%-?\s*assign\s+([A-Za-z_][\w]*)\s*=/g)) {
    if (!assigns.has(m[1])) assigns.set(m[1], []);
    assigns.get(m[1]).push(depthAt(m.index));
  }

  const out = [];
  const seen = new Set();
  for (const m of src.matchAll(/\{\{-?\s*([A-Za-z_][\w]*)\b/g)) {
    const name = m[1];
    const depths = assigns.get(name);
    if (!depths || !depths.length || seen.has(name)) continue;
    const minAssignDepth = Math.min(...depths);
    if (minAssignDepth === 0) continue;
    if (depthAt(m.index) < minAssignDepth) {
      seen.add(name);
      out.push(name);
    }
  }
  return out;
}

const SCOPE_FIXTURES = [
  // must be caught
  ['{% for p in x %}{% assign label = "ADD" %}{% endfor %}{{ label }}', true],
  ['{% for p in x %}{% for q in y %}{% assign t = 1 %}{% endfor %}{% endfor %}{{ t }}', true],
  ['{% for p in x %}{% assign t = 1 %}{% endfor %}{% if a %}{{ t }}{% endif %}', true],
  // must not be flagged
  ['{% assign label = "ADD" %}{% for p in x %}{{ label }}{% endfor %}', false],
  ['{% for p in x %}{% assign t = 1 %}{{ t }}{% endfor %}', false],
  ['{% if a %}{% assign t = 1 %}{% endif %}{{ t }}', false],
  ['{% for p in x %}{% assign t = 1 %}{% endfor %}{{ other }}', false],
];

for (const [fixture, shouldCatch] of SCOPE_FIXTURES) {
  const caught = liquidScopeErrors(fixture).length > 0;
  if (caught !== shouldCatch) {
    fail(
      `the Liquid scope analyzer is broken: it ${caught ? 'flagged' : 'missed'} ${shouldCatch ? 'a real out-of-scope read' : 'a valid pattern'} in "${fixture.slice(0, 56)}…"`
    );
  }
}

for (const f of liquidFiles) {
  for (const name of liquidScopeErrors(read(f))) {
    fail(
      `${f}: "{{ ${name} }}" is read outside the {% for %} that assigns it — it renders blank; hoist the assign above the loop`
    );
  }
}

/* ---------------------------------------- 8. a shader mount must degrade well */
if (/data-shader/.test(liquidFiles.map(read).join('\n'))) {
  if (!/\[data-shader\]\s*\{[^}]*background\s*:/.test(themeCss)) {
    fail('assets/theme.css has no painted fallback background on [data-shader] — without WebGL the mount would be a black rectangle');
  }
  if (!/\[data-shader\]\.is-shaded/.test(themeCss)) {
    fail('assets/theme.css never reveals .rwnd-shader-canvas via [data-shader].is-shaded — the canvas would stay invisible');
  }
  if (motionJs && !/saveData/.test(motionJs)) {
    fail('assets/motion.js does not respect navigator.connection.saveData before starting a shader');
  }
  if (motionJs && !/innerWidth\s*<\s*768/.test(motionJs)) {
    fail('assets/motion.js starts a shader on phones — gate it to >=768px');
  }
  if (motionJs && !/IntersectionObserver[\s\S]{0,400}isIntersecting/.test(motionJs)) {
    fail('assets/motion.js does not pause the shader when it scrolls off screen');
  }
  notes.push('ambient shader: fallback painted, phone + Save-Data gated, paused off screen');
}

/* ------------------------------------- 9. marquee distance is measured, not guessed */
if (/data-marquee-track/.test(liquidFiles.map(read).join('\n'))) {
  if (!/--marquee-shift/.test(motionJs)) {
    fail('assets/motion.js never writes --marquee-shift — the marquee distance must be measured from a real group, not assumed to be 50%');
  }
  if (/translateX\(-50%\)/.test(themeCss + liquidFiles.map(read).join('\n'))) {
    fail('a marquee still translates by -50% of a doubled track — that assumes both copies are equal width, which they are not at every breakpoint');
  }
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
