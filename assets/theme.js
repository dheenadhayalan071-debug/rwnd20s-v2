/**
 * assets/theme.js
 * Small shared UI helpers. Cart behaviour lives in assets/cart.js.
 */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  function showRwndToast(title, subtitle) {
    const container = document.getElementById('rwnd-toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border border-red-900/60 bg-void p-4 text-white shadow-xl';

    const copy = document.createElement('div');
    const heading = document.createElement('p');
    heading.className = 'font-mono-tech text-xs font-bold tracking-wider uppercase';
    heading.textContent = title || '';
    const detail = document.createElement('p');
    detail.className = 'mt-0.5 text-xs text-zinc-400';
    detail.textContent = subtitle || '';

    copy.append(heading, detail);
    toast.append(copy);
    container.append(toast);
    window.setTimeout(() => toast.remove(), 4200);
  }

  window.showRwndToast = showRwndToast;
})();

/**
 * Two-photo product cards on touch devices.
 * A phone never fires :hover, so a card whose second frame is a hover-only
 * cross-fade simply looked dead. Now the first tap on the image reveals the
 * second frame, a tap on the same card opens the product, and tapping any
 * other card resets the previous one. Desktop is untouched — it keeps the
 * pure-CSS hover cross-fade.
 */
(function () {
  'use strict';

  var hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)');

  function resetOthers(current) {
    var flipped = document.querySelectorAll('.rwnd-media.is-flipped');
    for (var i = 0; i < flipped.length; i++) {
      if (flipped[i] !== current) flipped[i].classList.remove('is-flipped');
    }
  }

  document.addEventListener('click', function (event) {
    // Keyboard and assistive-technology clicks must navigate on the first activation.
    if (hoverCapable.matches || event.detail === 0) return;
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    var media = target.closest('.rwnd-media');
    if (!media) {
      resetOthers(null);
      return;
    }
    var link = target.closest('a[href]');
    if (!link || !media.contains(link) || !media.querySelector('.rwnd-media-alt')) return;
    if (media.classList.contains('is-flipped')) return; // second tap: follow the link

    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
    resetOthers(media);
    media.classList.add('is-flipped');
  }, true);

  hoverCapable.addEventListener('change', function (event) {
    if (event.matches) resetOthers(null);
  });
})();

/**
 * Press feedback that lands in the same frame as the finger.
 *
 * Two problems this solves:
 *   1. `:active` on a link or a form button is applied by the browser only
 *      after it decides the gesture is a tap, which on mobile can be a frame
 *      or two late — the button felt sticky rather than touchable.
 *   2. A plain form POST to /cart/add had no visual acknowledgement until the
 *      page came back. Every add-to-cart on the site is now intercepted by
 *      cart.js, so the button can flip to a busy state immediately on submit.
 *
 * Everything here is class toggling + one CSS animation. No layout reads, no
 * rAF loop, and nothing is bound to scroll.
 */
(function () {
  'use strict';

  var PRESS = 'is-pressed';
  var APP = 'is-pending';

  function markPressed(el) {
    if (!el || !el.classList) return;
    el.classList.add(PRESS);
    window.clearTimeout(el.__rwndPressTimer);
    el.__rwndPressTimer = window.setTimeout(function () {
      el.classList.remove(PRESS);
    }, 140);
  }

  /* pointerdown fires before any tap-delay arbitration, so the state change
     is committed in the same frame as the touch. */
  document.addEventListener(
    'pointerdown',
    function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      var pressable = target.closest('.rwnd-cta, .rwnd-tile, .rwnd-var-btn, .qty-btn, .rwnd-hero-link');
      if (pressable) markPressed(pressable);
    },
    { passive: true }
  );

  /* Ripple for anything explicitly opted in with data-rwnd-ripple. */
  document.addEventListener(
    'pointerdown',
    function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      var host = target.closest('[data-rwnd-ripple]');
      if (!host) return;
      var rect = host.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 1.6;
      var ripple = document.createElement('span');
      ripple.className = 'rwnd-ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = event.clientX - rect.left + 'px';
      ripple.style.top = event.clientY - rect.top + 'px';
      host.appendChild(ripple);
      window.setTimeout(function () {
        ripple.remove();
      }, 460);
    },
    { passive: true }
  );

  /* Any form that posts to the cart: acknowledge the press instantly. cart.js
     owns the actual request and restores the label when it resolves. */
  document.addEventListener(
    'submit',
    function (event) {
      var form = event.target;
      if (!form || !form.action || form.action.indexOf('/cart/add') === -1) return;
      var button = event.submitter || form.querySelector('[type="submit"]');
      if (!button || button.disabled) return;
      button.classList.add(APP);
      button.setAttribute('aria-busy', 'true');
    },
    true
  );
})();

