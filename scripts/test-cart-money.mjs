#!/usr/bin/env node
/**
 * scripts/test-cart-money.mjs
 * Unit tests for the money + zone helpers in assets/cart.js. Run: npm run test
 *
 * cart.js is an IIFE with no exports, so these helpers are re-implemented here
 * from the same source of truth by extracting them at runtime: we stub a tiny
 * `window`, eval the file, and read the values it publishes on window.RWND_CART.
 * That keeps the test honest — if cart.js changes, the test sees the change.
 */
import { readFileSync } from 'node:fs';

const SRC = readFileSync(new URL('../assets/cart.js', import.meta.url), 'utf8');

let pass = 0;
const failures = [];
function eq(actual, expected, label) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) { pass++; return; }
  failures.push(`${label}\n      expected ${e}\n      actual   ${a}`);
}

/** Boot cart.js in an isolated fake browser and return its public surface. */
function boot({ founderFee, threshold, cart } = {}) {
  const listeners = {};
  const el = () => ({
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    style: {}, dataset: {}, textContent: '', innerHTML: '',
    closest: () => null, addEventListener() {}, focus() {}, querySelector: () => null,
    parentNode: null,
  });
  const doc = {
    addEventListener: (t, fn) => { listeners[t] = fn; },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    dispatchEvent: () => {},
    documentElement: el(),
    body: el(),
  };
  const win = {
    RWND_FOUNDER_FEE: founderFee,
    RWND_FREE_DELIVERY_THRESHOLD: threshold,
    matchMedia: () => ({ matches: false }),
    addEventListener() {},
    setTimeout: (fn) => fn && 0,
    clearTimeout() {},
    location: { href: '' },
    showRwndToast() {},
  };
  win.window = win;
  const sandbox = { window: win, document: doc, fetch: async () => ({ ok: true, json: async () => cart || { items: [], total_price: 0, currency: 'INR' } }), FormData: class {}, URLSearchParams, CustomEvent: class {}, console };
  const fn = new Function(...Object.keys(sandbox), SRC);
  fn(...Object.values(sandbox));
  return win.RWND_CART;
}

/* ------------------------------------------------ founder hand-delivery fee */
// Regression: a fee of 1000 rupees used to be read as 1000 paise (₹10).
eq(boot({ founderFee: 1000 }).founderFeeRupees, 1000, 'fee 1000 is treated as rupees, not paise');
eq(boot({ founderFee: 499 }).founderFeeRupees, 499, 'fee 499 stays 499');
eq(boot({ founderFee: 9999 }).founderFeeRupees, 9999, 'fee at schema max 9999 stays 9999');
eq(boot({ founderFee: 0 }).founderFeeRupees, 0, 'fee 0 disables the fee');
eq(boot({ founderFee: 'abc' }).founderFeeRupees, 499, 'unparseable fee falls back to 499');
eq(boot({ founderFee: -100 }).founderFeeRupees, 499, 'negative fee falls back to 499');
eq(boot({ founderFee: undefined }).founderFeeRupees, 499, 'missing fee falls back to 499');
eq(boot({ founderFee: '499.6' }).founderFeeRupees, 500, 'fee rounds to whole rupees');

/* ------------------------------------------------------- Madurai PIN rules */
const pin = boot({ founderFee: 499 });
eq(pin.isMaduraiPin('625001'), true, '625001 is inside the Madurai zone');
eq(pin.isMaduraiPin('625020'), true, '625020 is inside the Madurai zone');
eq(pin.isMaduraiPin('625021'), false, '625021 is outside the zone');
eq(pin.isMaduraiPin('625000'), false, '625000 is outside the zone');
eq(pin.isMaduraiPin('625 002'), true, 'spaces are ignored');
eq(pin.isMaduraiPin('62500'), false, 'five digits is not a PIN');
eq(pin.isMaduraiPin('6250011'), false, 'seven digits is not a PIN');
eq(pin.isMaduraiPin(''), false, 'empty is not a PIN');
eq(pin.isMaduraiPin(null), false, 'null is not a PIN');

/* ------------------------------------------------------- free-delivery copy */
// The threshold drives the progress bar in the cart; 999 rupees must be 99900
// paise or every cart shows the wrong "add ₹X more" amount.
const th = boot({ founderFee: 499, threshold: 999 });
eq(typeof th.refresh, 'function', 'cart module exposes refresh');

/* ------------------------------------------------------------------ report */
if (failures.length) {
  console.error(`\n✕ ${failures.length} failing, ${pass} passing\n`);
  for (const f of failures) console.error('  ✕ ' + f + '\n');
  process.exit(1);
}
console.log(`✓ ${pass} cart money/zone assertions passed`);
