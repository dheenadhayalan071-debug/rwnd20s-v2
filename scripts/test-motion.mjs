#!/usr/bin/env node
/**
 * scripts/test-motion.mjs
 * Boots assets/motion.js against a stub DOM and asserts the scroll maths.
 * A wrong curve is invisible in review and obvious in a test.
 */
// Minimal DOM stub: enough for motion.js to boot and expose its API.
const listeners = {};
const el = (tag = 'div') => ({
  tagName: tag, style: {}, classList: { _s: new Set(), add(c){this._s.add(c)}, remove(c){this._s.delete(c)}, toggle(c,v){v?this._s.add(c):this._s.delete(c)}, contains(c){return this._s.has(c)} },
  dataset: {}, children: [], offsetWidth: 300, offsetLeft: 0,
  addEventListener(){}, removeEventListener(){},
  querySelector(){ return null }, querySelectorAll(){ return [] },
  getBoundingClientRect(){ return { top: 0, left: 0, bottom: 800, right: 400, width: 400, height: 800 } },
  getAttribute(){ return null }, setAttribute(){},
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
for (const [name, ok] of checks) { console.log((ok ? '  ok   ' : '  FAIL ') + name); if (!ok) bad++; }
process.exit(bad ? 1 : 0);
