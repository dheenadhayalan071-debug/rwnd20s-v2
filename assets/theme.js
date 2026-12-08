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
    if (hoverCapable.matches) return;
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    var media = target.closest('.rwnd-media');
    if (!media) {
      resetOthers(null);
      return;
    }
    if (!media.querySelector('.rwnd-media-alt')) return;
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
