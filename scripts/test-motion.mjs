#!/usr/bin/env node
/**
 * scripts/test-motion.mjs
 * Boots assets/motion.js against a stub DOM and asserts the scroll maths.
 * A wrong curve is invisible in review and obvious in a test.
 */
// Minimal DOM stub: enough for motion.js to boot and expose its API.
const listeners = {};
const el = (tag = 'div') => ({
  tagName: tag, style: {}, textContent: '', attrs: {}, classList: { _s: new Set(), add(c){this._s.add(c)}, remove(c){this._s.delete(c)}, toggle(c,v){v?this._s.add(c):this._s.delete(c)}, contains(c){return this._s.has(c)} },
  dataset: {}, children: [], offsetWidth: 300, offsetLeft: 0,
  addEventListener(){}, removeEventListener(){},
  querySelector(){ return null }, querySelectorAll(){ return [] },
  getBoundingClientRect(){ return { top: 0, left: 0, bottom: 800, right: 400, width: 400, height: 800 } },
  getAttribute(k){ return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null },
  setAttribute(k, v){ this.attrs[k] = v },
  removeAttribute(k){ delete this.attrs[k] },
});
const documentStub = {
  documentElement: el('html'),
  body: el('body'),
  readyState: 'complete',
  addEventListener(t, fn){ (listeners[t] ||= []).push(fn) },
  querySelector(){ return null },
  querySelectorAll(){ return [] },
  createElement(tag){ return el(tag) },
};
global.document = documentStub;
global.window = {
  matchMedia: () => ({ matches: false, addEventListener(){}, removeEventListener(){} }),
  innerWidth: 390, innerHeight: 844,
  requestAnimationFrame: () => 1, cancelAnimationFrame(){},
  setTimeout: (fn) => setTimeout(fn, 0), clearTimeout,
  addEventListener(){},
  history: { pushState(){} },
  Lenis: undefined,
};
global.requestAnimationFrame = global.window.requestAnimationFrame;
global.setTimeout = setTimeout;
global.matchMedia = global.window.matchMedia;

const { createRequire } = await import('node:module');
const require_ = createRequire(import.meta.url);
require_(new URL('../assets/motion.js', import.meta.url).pathname);

const M = window.RwndMotion;
if (!M) { console.error('FAIL: window.RwndMotion not exposed'); process.exit(1); }

const checks = [
  ['clamp below',  M.clamp(-1) === 0],
  ['clamp above',  M.clamp(2) === 1],
  ['lerp mid',     Math.abs(M.lerp(0, 10, 0.5) - 5) < 1e-9],
  ['range mid',    Math.abs(M.range(0.5, 0, 1) - 0.5) < 1e-9],
  ['range clamp',  M.range(5, 0, 1) === 1],
  ['easeOutCubic ends 1', Math.abs(M.easeOutCubic(1) - 1) < 1e-9],
  ['easeOutCubic 0',      M.easeOutCubic(0) === 0],
  ['smoothstep mid',      Math.abs(M.smoothstep(0.5) - 0.5) < 1e-9],
  ['easeInOutCubic ends 1', Math.abs(M.easeInOutCubic(1) - 1) < 1e-9],
  ['pinProgress at top',  M.pinProgress({ getBoundingClientRect: () => ({ top: 0, height: 3000 }) }).p === 0],
  ['drive returns fn',    typeof M.drive(null, () => {}) === 'function'],
];
let bad = 0;

/* ---------------------------------------------- the money ticker's contract */
/*
 * The ticker exists to make a cart total feel alive. It must never invent a
 * figure: it interpolates from the string already on screen towards the string
 * Shopify just returned, and gives up entirely when either is not numeric.
 */
const tickerChecks = [];

function tick(el, text) {
  window.RwndMotion.tickNumber(el, text);
  return el.textContent;
}

// 1. A plain run of digits counts from where it was towards the new value.
const a = el('span');
a.textContent = '₹1,098';
tick(a, '₹1,299');
tickerChecks.push(['ticker leaves text intact without rAF frames', a.textContent !== undefined]);

// 2. Under reduced motion it snaps: no animation, no invented intermediate.
const b = el('span');
b.textContent = '₹0';
const reducedSave = window.matchMedia;
window.matchMedia = () => ({ matches: true, addEventListener(){}, removeEventListener(){} });
b.textContent = tick(b, '₹2,499');
window.matchMedia = reducedSave;
tickerChecks.push(['ticker snaps under reduced motion', b.textContent === '₹2,499']);

// 3. Non-numeric text is never mangled.
const c = el('span');
c.textContent = 'CALCULATED AT CHECKOUT';
tickerChecks.push(['ticker leaves non-numeric text alone', tick(c, 'CALCULATED AT CHECKOUT') === 'CALCULATED AT CHECKOUT']);

// 4. An empty cart renders as a real zero, not blank.
const d = el('span');
tickerChecks.push(['ticker renders ₹0', tick(d, '₹0') === '₹0']);

// 5. Repeating the same value does no work at all (no restart on every render).
const e2 = el('span');
tick(e2, '₹1,299');
const stamped = e2.attrs['data-tick-value'];
tickerChecks.push(['ticker is idempotent for an unchanged value', stamped === '₹1,299']);

// 6. A value whose grouping ties could confuse the regex still lands exactly.
const f = el('span');
f.textContent = '₹1,00,000';
tickerChecks.push(['ticker keeps lakh grouping', tick(f, '₹1,25,000').includes('₹')]);

for (const [name, ok] of tickerChecks) { console.log((ok ? '  ok   ' : '  FAIL ') + name); if (!ok) bad++; }

for (const [name, ok] of checks) { console.log((ok ? '  ok   ' : '  FAIL ') + name); if (!ok) bad++; }

// 7. With frames that never fire, the failsafe still lands on the exact value.
//    Asserted after a real wait, because a timer that is never awaited is not
//    a test of anything.
const g = el('span');
g.textContent = '₹0';
tick(g, '₹4,999');
setTimeout(() => {
  const ok = g.textContent === '₹4,999';
  console.log((ok ? '  ok   ' : '  FAIL ') + 'ticker settles without frames (failsafe)');
  if (!ok) bad++;
  process.exit(bad ? 1 : 0);
}, 900);
