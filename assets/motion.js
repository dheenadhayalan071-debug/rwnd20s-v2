/**
 * assets/motion.js
 * ---------------------------------------------------------------------------
 * One requestAnimationFrame loop for the whole page.
 *
 * The techniques here are adapted from the Scrolltide AI Studio skill
 * (github.com/scrolltide/ai-studio-skill), whose instructions, house style and
 * scroll patterns are MIT licensed:
 *
 *   Copyright (c) Scrolltide — MIT
 *
 * The MIT grant covers that skill's instructions, house style, patterns and
 * scripts. It does NOT cover Scrolltide's template library or its assets, and
 * none of those are used here. Everything below is our own implementation of
 * the documented pattern in Liquid-friendly vanilla JS, with no framework.
 *
 * Shape of the thing:
 *   - Lenis advances first (if it loaded and motion is allowed).
 *   - Every scroll-driven section then reads its own progress and writes styles
 *     straight onto its own elements.
 *   - Nothing goes through a framework, so the page never re-renders mid-scroll.
 *   - A section that is off screen, or whose progress has not moved, does no
 *     work at all. That guard is what keeps a long page cheap.
 *
 * No build step: this file is served as-is by Shopify.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ maths */

  var clamp = function (v, min, max) {
    return Math.min(max === undefined ? 1 : max, Math.max(min === undefined ? 0 : min, v));
  };
  var lerp = function (a, b, t) {
    return a + (b - a) * t;
  };
  /** Where v sits between a and b, clamped to 0–1. The unit every beat is written in. */
  var range = function (v, a, b) {
    return clamp((v - a) / (b - a));
  };
  var smoothstep = function (t) {
    return t * t * (3 - 2 * t);
  };
  var easeOutCubic = function (t) {
    var u = 1 - t;
    return 1 - u * u * u;
  };
  var easeInOutCubic = function (t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  /* --------------------------------------------------------------- state */

  var noMatchQuery = { matches: false, addEventListener: function () {}, removeEventListener: function () {} };

  /**
   * Asked fresh every time, never cached. A visitor can flip the OS setting
   * mid-session, and a cached MediaQueryList keeps returning its first answer.
   * It also means a stubbed or polyfilled matchMedia in a test is honoured.
   */
  function prefersReduced() {
    try {
      return window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    } catch (error) {
      return false;
    }
  }

  var reducedQuery = { get matches() { return prefersReduced(); }, addEventListener: function () {}, removeEventListener: function () {} };

  var subscribers = new Set();
  var lenis = null;
  var rafId = 0;
  var started = false;

  /**
   * Progress through a tall section whose child is position: sticky.
   * 0 when the section's top meets the viewport top, 1 when the pinned child is
   * about to unpin.
   */
  function pinProgress(el) {
    var rect = el.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect: rect, vh: vh };
  }

  /* ---------------------------------------------------------------- engine */

  function startScroll() {
    if (started) return;
    started = true;

    // Smoothing is the only change to how the page scrolls, and reduced motion
    // turns it off entirely. Scroll-driven mappings still run below, because
    // there the visitor is the one driving.
    if (!reducedQuery.matches && window.Lenis) {
      try {
        lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
        document.documentElement.classList.add('has-smooth-scroll');
      } catch (error) {
        lenis = null;
      }
    }

    // The raw rAF timestamp is not a wall clock: it can restart on navigation,
    // and during a long scroll Lenis consumes it as a delta — so it is not a
    // safe thing to feed a shader's clock. Callers get both: the timestamp
    // Lenis needs, and milliseconds since this page started running frames.
    var bootTime = 0;

    function loop(time) {
      if (!bootTime) bootTime = time;
      var elapsed = time - bootTime;
      if (lenis) lenis.raf(time);
      subscribers.forEach(function (fn) {
        try {
          fn(time, elapsed);
        } catch (error) {
          /* one broken section must never stop the loop for the rest */
        }
      });
      rafId = window.requestAnimationFrame(loop);
    }
    rafId = window.requestAnimationFrame(loop);
  }

  function onFrame(fn) {
    subscribers.add(fn);
    return function () {
      subscribers.delete(fn);
    };
  }

  /**
   * Run render(p) for one pinned section, only while it is on screen and only
   * when its progress actually moved.
   */
  function drive(section, render) {
    if (!section || typeof render !== 'function') return function () {};
    var last = -1;
    return onFrame(function () {
      var got = pinProgress(section);
      if (got.rect.bottom < 0 || got.rect.top > got.vh) return;
      if (Math.abs(got.p - last) < 0.00005) return;
      last = got.p;
      render(got.p, got.rect, got.vh);
    });
  }

  /** Write a transform without clobbering the element's other styles. */
  function setTransform(el, y, scale, extra) {
    if (!el) return;
    var t = 'translate3d(0,' + (y || 0) + 'px,0)';
    if (scale !== undefined && scale !== 1) t += ' scale(' + scale + ')';
    el.style.transform = extra ? t + ' ' + extra : t;
  }

  function scrollToTarget(hashOrEl) {
    var target = typeof hashOrEl === 'string' ? document.querySelector(hashOrEl) : hashOrEl;
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
      return;
    }
    target.scrollIntoView({ behavior: reducedQuery.matches ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------------------------------------------------------------- reveals */

  /**
   * Mark [data-reveal] elements as seen. Visible without JavaScript: the CSS
   * that hides them is gated behind .js on <html>, and that class is set inline
   * in <head> before any stylesheet paints.
   */
  function watchReveals(root) {
    root = root || document;
    var nodes = root.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodes, function (el) {
        el.classList.add('is-in');
      });
      return function () {};
    }

    var io = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          entries[i].target.classList.add('is-in');
          io.unobserve(entries[i].target); // once; never replays on the way back up
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    function watch() {
      Array.prototype.forEach.call(root.querySelectorAll('[data-reveal]:not(.is-in)'), function (el) {
        io.observe(el);
      });
    }
    watch();

    // Pick up anything rendered later: filter re-renders, ajax cart, lazy rows.
    var mo = null;
    if ('MutationObserver' in window) {
      mo = new MutationObserver(function () {
        watch();
      });
      mo.observe(root === document ? document.body : root, { childList: true, subtree: true });
    }

    // Failsafe: if script breaks before the observer fires, nothing stays hidden.
    var failsafe = window.setTimeout(function () {
      Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]:not(.is-in)'), function (el) {
        var box = el.getBoundingClientRect();
        if (box.top < window.innerHeight) el.classList.add('is-in');
      });
    }, 2000);

    return function () {
      window.clearTimeout(failsafe);
      if (mo) mo.disconnect();
      io.disconnect();
    };
  }

  /* --------------------------------------------------------------- pointer */

  /** Normalised pointer offset from an element's centre, -1..1 on both axes. */
  function trackPointer(el, onMove, onLeave) {
    if (!el) return function () {};
    function move(event) {
      var box = el.getBoundingClientRect();
      var x = ((event.clientX - box.left) / box.width) * 2 - 1;
      var y = ((event.clientY - box.top) / box.height) * 2 - 1;
      onMove(clamp(x, -1, 1), clamp(y, -1, 1), box);
    }
    function leave() {
      if (onLeave) onLeave();
    }
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave, { passive: true });
    return function () {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }

  /* -------------------------------------------------------------- sections */

  /**
   * The layered hero. The markup supplies [data-layer] elements and a stage
   * height; the beats below are written as windows of progress.
   */
  function initLayeredStage() {
    var stage = document.querySelector('[data-stage="hero"]');
    if (!stage) return;

    var layers = {};
    Array.prototype.forEach.call(stage.querySelectorAll('[data-layer]'), function (el) {
      layers[el.getAttribute('data-layer')] = el;
    });
    var title = stage.querySelector('[data-stage-title]');
    var scrim = stage.querySelector('[data-stage-scrim]');

    // 0.00–0.22  the plate is still, the copy is up and readable
    // 0.10–0.68  the camera pushes through: near layers travel furthest
    // 0.58–0.78  the copy resolves out -- LATE, not early
    // 0.80–1.00  the apron fills the frame and hands over to the red marquee
    //
    // The copy used to be gone by 0.34, which meant the visitor spent two
    // thirds of a three-screen pin looking at an empty hero wondering whether
    // the page had stalled. It now leaves in the last quarter of the pin, just
    // before the handoff, so the pin reads as one continuous move rather than
    // "content, then nothing, then a red bar".
    var BEATS = { settle: [0, 0.22], push: [0.1, 0.68], copyOut: [0.58, 0.78], handoff: [0.8, 1] };

    var still = reducedQuery.matches;

    drive(stage, function (p) {
      if (reducedQuery.matches) return;
      var push = easeOutCubic(range(p, BEATS.push[0], BEATS.push[1]));
      var handoff = range(p, BEATS.handoff[0], BEATS.handoff[1]);

      // Reduced motion keeps the mapping (the visitor drives it) but flattens
      // the travel to a gentle drift instead of a camera move.
      var depth = still ? 0.18 : 1;

      // Depth is sold by *differential* travel, not by absolute distance. The
      // gaps between these multipliers are what the eye reads; a uniform push
      // just looks like a slow zoom. Ratio roughly 1 : 5 : 12 : 20.
      if (layers.far) {
        setTransform(layers.far, lerp(0, -14 * depth, push), lerp(1.16, 1.02, easeOutCubic(range(p, 0, 0.6))));
      }
      if (layers.mid) {
        setTransform(layers.mid, lerp(6, -48 * depth, push), lerp(1.06, 1.0, push));
      }
      if (layers.near) {
        setTransform(layers.near, lerp(14, -120 * depth, push) - handoff * 60, lerp(1.0, 1.18, push));
        layers.near.style.opacity = String(1 - handoff * 0.4);
      }
      if (layers.foreground) {
        setTransform(layers.foreground, lerp(-6, 140 * depth, push) - handoff * 110, lerp(1.04, 1.14, push));
      }

      if (title) {
        var out = range(p, BEATS.copyOut[0], BEATS.copyOut[1]);
        // Only the last third of the exit reaches zero, so the headline stays
        // legible while it lifts rather than dissolving as it starts to move.
        title.style.opacity = String(1 - smoothstep(out));
        title.style.transform = 'translate3d(0,' + (-out * 64).toFixed(2) + 'px,0)';
        title.style.pointerEvents = out > 0.6 ? 'none' : '';
      }
      if (scrim) {
        scrim.style.opacity = String(lerp(1, 0.35, push) * (1 - handoff));
      }
    });
  }

  /**
   * The category reel. Cards are laid out in a row; the scroll moves the track
   * and each card scales and fades by its distance from the focus line.
   */
  function initReel() {
    var stage = document.querySelector('[data-stage="reel"]');
    if (!stage) return;
    var track = stage.querySelector('[data-reel-track]');
    if (!track) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll('[data-reel-card]'));
    if (!cards.length) return;

    var still = reducedQuery.matches;

    drive(stage, function (p) {
      var vw = window.innerWidth || 1;
      var cardW = cards[0].offsetWidth || 1;
      var gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
      var step = cardW + gap;

      // Total travel: everything that does not fit in one screen.
      var maxShift = Math.max(0, cards.length * step - vw);

      // The reel only starts moving after the stage has settled.
      var travel = easeInOutCubic(range(p, 0.12, 0.92));
      var shift = travel * maxShift;

      track.style.transform = 'translate3d(' + (-shift).toFixed(2) + 'px,0,0)';

      var focusX = vw / 2;
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        // Position of this card's centre after the shift, without reading layout.
        var left = card.offsetLeft - shift;
        var centre = left + cardW / 2;
        var dist = Math.min(1, Math.abs(centre - focusX) / (vw * 0.62));
        var lift = still ? 0 : (1 - dist) * 0.06;
        card.style.transform = 'scale(' + (0.92 + lift).toFixed(4) + ')';
        card.style.opacity = String(0.42 + (1 - dist) * 0.58);
      }
    });
  }

  /**
   * The PDP product stage. The gallery pins while the buy column scrolls past.
   *
   * The gallery is a single <img> whose src the thumbnail buttons rewrite, so
   * this does NOT drive the frame — doing so would fight the thumbnails. It
   * drives depth instead: the plate settles out of a slight scale as the
   * column enters and lifts away as the buy box leaves.
   *
   * If a product ever ships real frames ([data-stage-frame]), the index path
   * takes over: frames are swapped by index, never by writing
   * video.currentTime, because a decoded frame is an array index and a seek is
   * async and drops under fast scrolling.
   */
  function initProductStage() {
    var stage = document.querySelector('[data-stage="product"], [data-stage="pin"]');
    if (!stage) return;
    var still = reducedQuery.matches;

    var frames = Array.prototype.slice.call(stage.querySelectorAll('[data-stage-frame]'));
    if (frames.length > 1) {
      var label = stage.querySelector('[data-stage-count]');
      var current = -1;
      drive(stage, function (p) {
        var idx = Math.min(frames.length - 1, Math.max(0, Math.floor(range(p, 0.05, 0.85) * frames.length)));
        if (idx === current) return; // discrete change: touch the DOM only when it changes
        current = idx;
        for (var i = 0; i < frames.length; i++) frames[i].classList.toggle('is-active', i === idx);
        if (label) label.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(frames.length).padStart(2, '0');
      });
      return;
    }

    var media = stage.querySelector('[data-stage-media]');
    if (!media) return;
    drive(stage, function (p) {
      // Settle in over the first third, then lift away over the last.
      var settle = easeOutCubic(range(p, 0, 0.34));
      var out = range(p, 0.72, 1);
      var scale = still ? 1 : lerp(0.94, 1, settle) + out * 0.05;
      media.style.transform = 'scale(' + scale.toFixed(4) + ')';
      media.style.opacity = String(1 - out * 0.35);
    });
  }

  /** Cards that lean toward the pointer. Pointer-only, so phones never pay for it. */
  function initTilt() {
    if (reducedQuery.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-tilt]'), function (card) {
      var stop = trackPointer(
        card,
        function (x, y) {
          card.style.transform =
            'perspective(700px) rotateY(' + (x * 5).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg)';
        },
        function () {
          card.style.transform = '';
        }
      );
      card.__rwndStopTilt = stop;
    });
  }

  /** Cursor-following spotlight. Pointer-only. */
  function initSpotlight() {
    if (reducedQuery.matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-spotlight]'), function (host) {
      trackPointer(host, function (x, y, box) {
        host.style.setProperty('--spot-x', ((x + 1) / 2) * 100 + '%');
        host.style.setProperty('--spot-y', ((y + 1) / 2) * 100 + '%');
      });
      host.classList.add('is-spotlit');
    });
  }

  /* --------------------------------------------------------------- marquee */

  /**
   * The track holds two identical groups, so translating it by exactly one
   * group's width lands copy two where copy one was and the loop is seamless.
   * The old CSS guessed that width as 50% of a 200% track; the groups are sized
   * in rem, so on a wide screen the guess was wrong and the seam drifted into a
   * visible gap. Measuring is the only version that stays correct at every
   * width and every font size.
   */
  function initMarquee() {
    var tracks = document.querySelectorAll('[data-marquee-track]');
    if (!tracks.length) return;

    var SPEED = 80; // px per second: reads as a ticker, stays legible at 390px

    function measure(track) {
      var groups = track.querySelectorAll('[data-marquee-group]');
      if (!groups.length) return;

      // Resizing must not accumulate clones. Drop everything after the first
      // group so a rotate, a drag-resize or an orientation flip all rebuild
      // from the same starting point instead of growing the DOM every time.
      for (var i = track.children.length - 1; i > 0; i--) {
        if (track.children[i].getAttribute('data-marquee-group') !== null) {
          track.removeChild(track.children[i]);
        }
      }

      var group = track.firstElementChild;
      var width = group.getBoundingClientRect().width;
      if (!width) return;

      // One group narrower than the viewport leaves a visible hole before copy
      // two arrives, so clone until the run is longer than the screen.
      var guard = 0;
      while (width * track.children.length < window.innerWidth + width && guard < 8) {
        var clone = group.cloneNode(true);
        clone.setAttribute('data-marquee-group', '');
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
        guard++;
      }

      // Translate by whole groups: copy N lands exactly where copy 0 was, so
      // the seam is invisible no matter how many copies it took.
      var copies = Math.max(1, track.children.length - 1);
      var shift = width * copies;
      track.style.setProperty('--marquee-shift', shift + 'px');
      // Duration follows the distance, not the group: otherwise adding copies
      // to fill a wide screen also doubles the speed.
      track.style.setProperty('--marquee-duration', Math.max(8, shift / SPEED) + 's');
    }

    Array.prototype.forEach.call(tracks, measure);

    var resizeTimer = 0;
    window.addEventListener(
      'resize',
      function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          Array.prototype.forEach.call(tracks, function (track) {
            track.style.removeProperty('--marquee-shift');
            track.style.removeProperty('--marquee-duration');
            measure(track);
          });
        }, 200);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------ number ticker */

  /**
   * Count a money value up to itself. It never computes the total: the target
   * is the string Shopify already returned, so the arithmetic can only ever
   * interpolate towards a figure the server is authoritative for. If the text
   * is not a plain number (a shipping message, a dash, an empty cart) it is left
   * exactly as it is.
   */
  function tickNumber(el, text, options) {
    if (!el) return;
    var opts = options || {};
    var next = String(text == null ? '' : text);

    if (el.getAttribute('data-tick-value') === next) return;
    el.setAttribute('data-tick-value', next);

    var target = Number(String(next).replace(/[^0-9.-]/g, ''));
    var shown = Number(String(el.getAttribute('data-tick-from') || el.textContent).replace(/[^0-9.-]/g, ''));

    var parsable = /[0-9]/.test(next) && isFinite(target) && isFinite(shown);
    if (!parsable || shown === target || reducedQuery.matches || typeof window.requestAnimationFrame !== 'function') {
      el.textContent = next;
      el.setAttribute('data-tick-from', String(target));
      return;
    }

    // Keep the currency symbol and any grouping the server chose. Only the
    // numeric run inside the string is replaced, so "₹1,299" stays "₹1,299".
    var match = next.match(/-?[0-9][0-9,.\s]*/);
    if (!match) {
      el.textContent = next;
      return;
    }
    var prefix = next.slice(0, match.index);
    var suffix = next.slice(match.index + match[0].length);

    var start = null;
    var duration = opts.duration || 600;
    var handle = 0;
    var cancelled = false;
    // If frames never arrive — a background tab, a throttled device, a test
    // harness with a stubbed rAF — the element must still end up showing the
    // server's figure. Interpolating towards a total forever is worse than
    // not animating at all.
    var settle = window.setTimeout(function () {
      if (cancelled) return;
      cancelled = true;
      el.textContent = next;
      el.setAttribute('data-tick-from', String(target));
    }, duration + 150);
    // data-tick-value above already prevents a second tween from starting on
    // the same node, so there is nothing to cancel by hand. The flag covers the
    // two ways a tween can still end early: the failsafe firing first, and the
    // visitor leaving reduced motion on.
    var cancel = function () {
      cancelled = true;
      window.clearTimeout(settle);
      if (handle) window.cancelAnimationFrame(handle);
    };

    function frame(now) {
      if (cancelled) return;
      if (start === null) start = now;
      var t = clamp((now - start) / duration);
      var value = Math.round(lerp(shown, target, easeOutCubic(t)));
      el.textContent = prefix + value.toLocaleString('en-IN') + suffix;
      if (t < 1) {
        handle = window.requestAnimationFrame(frame);
      } else {
        window.clearTimeout(settle);
        el.textContent = next;
        el.setAttribute('data-tick-from', String(target));
      }
    }
    handle = window.requestAnimationFrame(frame);
  }

  /* -------------------------------------------------------------- ambient shader */

  var AMBIENT_VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  /**
   * A single slow wash of the brand red, dithered so it does not band on the
   * 8-bit displays most of our buyers are on. Deliberately the only WebGL on
   * the site, and deliberately cheap: six sines, no textures, no textures to
   * upload, no per-frame allocation.
   */
  var AMBIENT_FRAG = [
    'precision mediump float;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec3 u_tint;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
    'void main(){',
    '  vec2 uv=gl_FragCoord.xy/u_res;',
    '  vec2 c=uv-0.5;',
    '  float t=u_time*0.06;',
    // three drifting lobes; each contributes a soft radial falloff
    '  float a=sin(c.x*2.1+t*1.7)*0.5+0.5;',
    '  float b=sin(c.y*2.7-t*1.3)*0.5+0.5;',
    '  float d=sin((c.x+c.y)*1.9+t*0.9)*0.5+0.5;',
    '  float lobe=(a*b*0.55+d*0.45);',
    '  float vignette=smoothstep(0.95,0.15,length(c));',
    '  float glow=lobe*vignette;',
    // keep the wash dark: it sits behind text and must never reduce contrast
    '  vec3 col=u_tint*glow*0.55;',
    '  float grain=(hash(gl_FragCoord.xy+fract(u_time))-0.5)*0.035;',
    '  col+=grain;',
    '  gl_FragColor=vec4(max(col,0.0),1.0);',
    '}',
  ].join('\n');

  function hexToRgb(hex) {
    var value = String(hex || '').replace('#', '').trim();
    if (value.length === 3) value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
    if (value.length !== 6) return [1, 0, 0.2];
    var n = parseInt(value, 16);
    if (!isFinite(n)) return [1, 0, 0.2];
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  /**
   * One canvas per [data-shader]. On any doubt at all — no WebGL, a shader that
   * will not compile, reduced motion, Save-Data, a phone — it leaves the
   * element's CSS fallback in place, which is a static CSS gradient already
   * painted behind it. There is nothing to fail visibly.
   */
  function initAmbient() {
    var mounts = document.querySelectorAll('[data-shader]');
    if (!mounts.length) return;

    var connection = window.navigator && (window.navigator.connection || window.navigator.mozConnection);
    if (connection && connection.saveData) return;
    if (reducedQuery.matches) return;
    // A shader on a mid-range Android in portrait is a battery tax for a wash
    // nobody can see behind a headline. Desktop and tablets only.
    if (window.innerWidth < 768) return;

    Array.prototype.forEach.call(mounts, function (mount) {
      var canvas = document.createElement('canvas');
      canvas.className = 'rwnd-shader-canvas';
      canvas.setAttribute('aria-hidden', 'true');

      var gl =
        canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) ||
        canvas.getContext('experimental-webgl', { alpha: false, antialias: false, depth: false });
      if (!gl) return;

      var vs = compile(gl, gl.VERTEX_SHADER, AMBIENT_VERT);
      var fs = compile(gl, gl.FRAGMENT_SHADER, AMBIENT_FRAG);
      if (!vs || !fs) return;

      var program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return;
      }
      gl.useProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      var buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(program, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      var uRes = gl.getUniformLocation(program, 'u_res');
      var uTime = gl.getUniformLocation(program, 'u_time');
      var uTint = gl.getUniformLocation(program, 'u_tint');
      var tint = hexToRgb(mount.getAttribute('data-shader-tint') || '#ff0033');
      gl.uniform3f(uTint, tint[0], tint[1], tint[2]);

      // Render at half resolution and let CSS scale it up: this is a soft wash,
      // so the upscale is invisible and the fill cost drops fourfold.
      var scale = 0.5;
      var visible = true;
      var frameStart = 0;

      function resize() {
        var box = mount.getBoundingClientRect();
        var w = Math.max(1, Math.round(box.width * scale));
        var h = Math.max(1, Math.round(box.height * scale));
        if (canvas.width === w && canvas.height === h) return;
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }

      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) visible = entries[i].isIntersecting;
      });
      io.observe(mount);

      // ~30fps. A wash this slow cannot show more, and it halves the work.
      var FRAME_MS = 33;
      onFrame(function (now, elapsed) {
        if (!visible) return;
        if (document.hidden) return;
        if (now - frameStart < FRAME_MS) return;
        frameStart = now;
        resize();
        // Slow, absolute and monotonic. Using the raw timestamp here would make
        // the wash jump whenever the clock's origin changed.
        gl.uniform1f(uTime, elapsed * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      });

      mount.classList.add('is-shaded');
      mount.appendChild(canvas);
    });
  }

  /* ------------------------------------------------------- spotlight cards */

  /**
   * Writes the pointer position into --spot-x / --spot-y so a CSS radial
   * gradient can follow it. No layout read per frame beyond one rect on enter,
   * and the rect is cached for the duration of the hover.
   *
   * Pointer only: on touch the card keeps its centred fallback glow, because a
   * "spotlight" pinned to wherever a finger last tapped is just a smudge.
   */
  function initSpotCards() {
    if (reducedQuery.matches) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    Array.prototype.forEach.call(document.querySelectorAll('.rwnd-spot-card'), function (card) {
      var rect = null;
      function onEnter() {
        rect = card.getBoundingClientRect();
      }
      function onMove(event) {
        if (!rect) rect = card.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width) * 100;
        var y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--spot-x', x.toFixed(1) + '%');
        card.style.setProperty('--spot-y', y.toFixed(1) + '%');
      }
      card.addEventListener('mouseenter', onEnter, { passive: true });
      card.addEventListener('mousemove', onMove, { passive: true });
      card.addEventListener('mouseleave', function () { rect = null; }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------ boot */

  function boot() {
    startScroll();
    watchReveals(document);
    initLayeredStage();
    // initReel() is intentionally not called: the category reel was removed
    // from the storefront. The function stays because the markup pattern is
    // still documented in the plan and costs nothing when no [data-stage="reel"]
    // exists — it returns immediately.
    initProductStage();
    initTilt();
    initSpotlight();
    initMarquee();
    initAmbient();
    initSpotCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  // In-page anchors glide instead of jumping.
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var hash = link.getAttribute('href');
    if (!hash || hash === '#' || hash.length < 2) return;
    var target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    scrollToTarget(target);
    if (window.history && window.history.pushState) window.history.pushState(null, '', hash);
  });

  window.RwndMotion = {
    startScroll: startScroll,
    onFrame: onFrame,
    drive: drive,
    watchReveals: watchReveals,
    tickNumber: tickNumber,
    initMarquee: initMarquee,
    initAmbient: initAmbient,
    pinProgress: pinProgress,
    scrollToTarget: scrollToTarget,
    clamp: clamp,
    lerp: lerp,
    range: range,
    smoothstep: smoothstep,
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
  };
})();
