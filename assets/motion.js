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

  var reducedQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false, addEventListener: function () {} };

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

    function loop(time) {
      if (lenis) lenis.raf(time);
      subscribers.forEach(function (fn) {
        try {
          fn(time);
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

    // 0.00–0.20  the plate is still, the copy is up
    // 0.05–0.62  the camera pushes through: near layers travel furthest
    // 0.10–0.34  the copy resolves out before the handoff
    // 0.72–1.00  the apron fills the frame and hands over to the red marquee
    var BEATS = { settle: [0, 0.2], push: [0.05, 0.62], copyOut: [0.1, 0.34], handoff: [0.72, 1] };

    var still = reducedQuery.matches;

    drive(stage, function (p) {
      var push = easeOutCubic(range(p, BEATS.push[0], BEATS.push[1]));
      var handoff = range(p, BEATS.handoff[0], BEATS.handoff[1]);

      // Reduced motion keeps the mapping (the visitor drives it) but flattens
      // the travel to a gentle drift instead of a camera move.
      var depth = still ? 0.18 : 1;

      if (layers.far) {
        setTransform(layers.far, lerp(0, -6 * depth, push), lerp(1.12, 1, easeOutCubic(range(p, 0, 0.5))));
      }
      if (layers.mid) {
        setTransform(layers.mid, lerp(4, -18 * depth, push), lerp(1.04, 1.02, push));
      }
      if (layers.near) {
        setTransform(layers.near, lerp(10, -46 * depth, push) - handoff * 40, lerp(1.02, 1.16, push));
        layers.near.style.opacity = String(1 - handoff * 0.35);
      }
      if (layers.foreground) {
        setTransform(layers.foreground, lerp(0, 24 * depth, push) - handoff * 70, lerp(1, 1.08, push));
      }

      if (title) {
        var out = range(p, BEATS.copyOut[0], BEATS.copyOut[1]);
        title.style.opacity = String(1 - out);
        title.style.transform = 'translate3d(0,' + (-out * 40).toFixed(2) + 'px,0)';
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

  /* ------------------------------------------------------------------ boot */

  function boot() {
    startScroll();
    watchReveals(document);
    initLayeredStage();
    initReel();
    initProductStage();
    initTilt();
    initSpotlight();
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
