#!/usr/bin/env node
/**
 * scripts/test-marquee.mjs
 * The ticker's distance and speed must be measured, never assumed. Runs the
 * real initMarquee against a fake track at three widths and asserts that the
 * shift is a whole number of groups, that speed stays constant when extra
 * copies are needed, and that re-measuring does not pile up clones.
 */
const { createRequire } = await import('node:module');
const require_ = createRequire(import.meta.url);

function makeNode(width) {
  const node = {
    _attrs: {},
    children: [],
    parent: null,
    style: {
      _p: {},
      setProperty(k, v) { this._p[k] = v; },
      removeProperty(k) { delete this._p[k]; },
    },
    _w: width,
    getBoundingClientRect() { return { width: this._w }; },
    getAttribute(k) {
      return Object.prototype.hasOwnProperty.call(this._attrs, k) ? this._attrs[k] : null;
    },
    setAttribute(k, v) { this._attrs[k] = v; },
    cloneNode() { const c = makeNode(this._w); c._attrs = { ...this._attrs }; return c; },
    appendChild(c) { this.children.push(c); c.parent = this; return c; },
    removeChild(c) { const i = this.children.indexOf(c); if (i > -1) this.children.splice(i, 1); c.parent = null; },
    querySelectorAll(sel) {
      return this.children.filter((c) =>
        sel.includes('marquee-group') ? c.getAttribute('data-marquee-group') !== null : false
      );
    },
    get firstElementChild() { return this.children[0] || null; },
  };
  return node;
}

let bad = 0;
const SPEED = 80;

for (const [groupWidth, viewport] of [[300, 1440], [1400, 390], [2500, 1920]]) {
  const track = makeNode(0);
  track._attrs['data-marquee-track'] = '';
  const g1 = makeNode(groupWidth); g1._attrs['data-marquee-group'] = '';
  const g2 = makeNode(groupWidth); g2._attrs['data-marquee-group'] = '';
  track.appendChild(g1);
  track.appendChild(g2);

  global.document = {
    documentElement: makeNode(0),
    body: makeNode(0),
    readyState: 'complete',
    hidden: false,
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll(sel) { return sel.includes('marquee-track') ? [track] : []; },
    createElement() { return makeNode(0); },
  };
  global.window = {
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    innerWidth: viewport,
    innerHeight: 900,
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
    setTimeout,
    clearTimeout,
    addEventListener() {},
  };
  global.IntersectionObserver = class { observe() {} disconnect() {} };

  // Fresh module each case: the engine caches "already started" state.
  delete require_.cache[require_.resolve('../assets/motion.js')];
  require_(new URL('../assets/motion.js', import.meta.url).pathname);
  window.RwndMotion.initMarquee();

  const shiftPx = parseFloat(track.style._p['--marquee-shift']);
  const durS = parseFloat(track.style._p['--marquee-duration']);
  const copies = track.children.length;
  const speed = shiftPx / durS;

  const wholeGroups = Math.abs(shiftPx % groupWidth) < 0.01;
  const steadySpeed = Math.abs(speed - SPEED) < 0.5;
  const coversViewport = shiftPx >= viewport;

  const before = track.children.length;
  window.RwndMotion.initMarquee();
  const stable = track.children.length === before;

  console.log(
    `  ${String(groupWidth).padStart(4)}px group @ ${String(viewport).padStart(4)}px viewport → ` +
      `${copies} copies, ${shiftPx}px shift, ${durS}s (${speed.toFixed(1)}px/s)`
  );
  for (const [name, ok] of [
    ['shift is a whole number of groups', wholeGroups],
    [`speed holds at ${SPEED}px/s`, steadySpeed],
    ['shift covers the viewport', coversViewport],
    ['re-measuring does not clone again', stable],
  ]) {
    console.log((ok ? '    ok   ' : '    FAIL ') + name);
    if (!ok) bad++;
  }
}

process.exit(bad ? 1 : 0);
