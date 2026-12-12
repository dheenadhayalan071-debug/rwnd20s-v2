#!/usr/bin/env node
// Guard against the touch ripple becoming a flex child and enlarging CTAs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import postcss from 'postcss';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const css = postcss.parse(read('assets/theme.css'));
function declaration(selector, property) {
  let value;
  css.walkRules(rule => {
    if (rule.selectors.includes(selector)) {
      rule.walkDecls(property, decl => { value = decl.value; });
    }
  });
  return value;
}
// The more specific direct-child rule must keep the ripple out of layout,
// and the label rule must not match the decorative span.
assert.equal(declaration('.rwnd-cta > .rwnd-ripple', 'position'), 'absolute');
assert.equal(declaration('.rwnd-cta > .rwnd-ripple', 'z-index'), '0');
assert.equal(declaration('.rwnd-cta > :not(.rwnd-ripple)', 'position'), 'relative');
assert.equal(declaration('.rwnd-cta > :not(.rwnd-ripple)', 'z-index'), '1');
assert.equal(declaration('.rwnd-cta', 'position'), 'relative');
assert.equal(declaration('.rwnd-cta', 'overflow'), 'hidden');
assert.notEqual(declaration('.rwnd-cta > *', 'position'), 'relative', 'a broad child rule must not reintroduce the flex-layout bug');

// Exercise the real delegated pointer handler with both a hero link and a
// product button. DOM geometry is stubbed; this does not claim browser layout.
const listeners = {};
const timers = [];
const document = {
  documentElement: { classList: { remove() {} } },
  addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
  createElement(tag) {
    return { tag, style: {}, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, remove() { this.removed = true; } };
  },
  getElementById() { return null; },
  querySelectorAll() { return []; },
};
const window = {
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  setTimeout(fn, ms) { timers.push({ fn, ms }); return timers.length; },
  clearTimeout() {},
};
runInNewContext(read('assets/theme.js'), { document, window });
for (const kind of ['hero link', 'add-to-bag button']) {
  const children = [];
  const host = {
    classList: { add() {}, remove() {} },
    getBoundingClientRect: () => ({ left: 10, top: 20, width: 200, height: 60 }),
    appendChild(child) { children.push(child); },
  };
  const target = { closest: () => host };
  for (const listener of listeners.pointerdown) listener({ target, pointerType: 'touch', clientX: 40, clientY: 50 });
  assert.equal(children.length, 1, `${kind}: one ripple per tap`);
  const ripple = children[0];
  assert.equal(ripple.className, 'rwnd-ripple');
  assert.equal(ripple.attrs['aria-hidden'], 'true');
  assert.equal(ripple.style.width, '320px');
  assert.equal(ripple.style.height, '320px');
  assert.equal(ripple.style.left, '30px');
  assert.equal(ripple.style.top, '30px');
  const cleanup = timers.findLast(timer => timer.ms === 460);
  assert(cleanup, `${kind}: ripple has a cleanup timer`);
  cleanup.fn();
  assert.equal(ripple.removed, true, `${kind}: ripple is removed after the animation`);
}
console.log('✓ touch ripple stays out of CTA layout for hero and add-to-bag buttons');
