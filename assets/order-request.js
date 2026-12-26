/**
 * assets/order-request.js
 * Order request sheet. Replaces Shopify checkout while Razorpay is not working.
 *
 * The customer fills name, phone, PIN and address, then sends the order either:
 *  - WhatsApp (primary): opens a chat with the order already filled in, or
 *  - Instagram DM (secondary): copies the order to the clipboard and opens the DM,
 *    because Instagram links cannot prefill message text. The customer pastes it.
 *
 * Money is never calculated here: every amount comes from /cart.js (paise).
 * The team confirms the final total, shipping and COD in the chat.
 */
(function () {
  'use strict';

  var root = null;
  var form = null;
  var statusEl = null;
  var sending = false;

  function digitsOnly(value) {
    return String(value || '').replace(/\D/g, '');
  }

  function formatRupees(paise) {
    var rupees = Number(paise || 0) / 100;
    return '₹' + rupees.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function setStatus(message, color) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.style.color = color || '#A3A7AE';
  }

  function readDetails() {
    var data = new FormData(form);
    return {
      name: String(data.get('name') || '').trim(),
      phone: digitsOnly(data.get('phone')),
      pin: digitsOnly(data.get('pin')),
      address: String(data.get('address') || '').trim(),
      discount: String(data.get('discount') || '').trim().toUpperCase()
    };
  }

  function validate(details) {
    if (!details.name) return 'Enter your name.';
    if (details.phone.length < 10) return 'Enter a 10-digit phone number.';
    if (details.pin.length !== 6) return 'Enter your 6-digit PIN code.';
    if (!details.address) return 'Enter your delivery address.';
    return '';
  }

  function buildMessage(cart, details) {
    var attrs = cart.attributes || {};
    var lines = (cart.items || []).map(function (item) {
      var variant = item.variant_title && item.variant_title !== 'Default Title'
        ? ' (' + item.variant_title + ')'
        : '';
      return '• ' + item.product_title + variant + ' × ' + item.quantity +
        ' — ' + formatRupees(item.final_line_price);
    });

    var text = [
      'Hi RWND20s, I want to place an order:',
      '',
      lines.join('\n'),
      '',
      'Items total: ' + formatRupees(cart.items_subtotal_price)
    ];
    if (Number(cart.total_discount) > 0) {
      text.push('Discount: -' + formatRupees(cart.total_discount));
    }
    text.push('Estimated total: ' + formatRupees(cart.total_price));
    if (details.discount) text.push('Discount code: ' + details.discount);
    if (attrs['Dispatch Mode']) text.push('Dispatch: ' + attrs['Dispatch Mode']);
    text.push('');
    text.push('Name: ' + details.name);
    text.push('Phone: ' + details.phone);
    text.push('PIN: ' + details.pin);
    text.push('Address: ' + details.address);
    text.push('');
    text.push('Please confirm the final total, shipping and COD.');
    return text.join('\n');
  }

  function fetchCart() {
    return fetch('/cart.js', { headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) throw new Error('Could not read your bag.');
        return response.json();
      })
      .then(function (cart) {
        if (!cart.items || cart.items.length === 0) {
          throw new Error('Your bag is empty.');
        }
        return cart;
      });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error('Copy not allowed'));
    });
  }

  function openWindow(url) {
    var win = window.open(url, '_blank');
    if (win) win.opener = null;
    return win;
  }

  function sendVia(channel) {
    if (sending) return;
    var details = readDetails();
    var problem = validate(details);
    if (problem) {
      setStatus('✕ ' + problem, '#FF0033');
      return;
    }

    sending = true;
    setStatus('PREPARING YOUR ORDER…', '#A3A7AE');

    // Open the tab synchronously with the click so browsers do not block it.
    var pending = channel === 'whatsapp' ? null : window.open('', '_blank');

    fetchCart()
      .then(function (cart) {
        var message = buildMessage(cart, details);
        if (channel === 'whatsapp') {
          var number = root.dataset.whatsapp;
          openWindow('https://wa.me/' + number + '?text=' + encodeURIComponent(message));
          setStatus('✓ OPENED WHATSAPP WITH YOUR ORDER — PRESS SEND.', '#00FF88');
          return;
        }
        return copyText(message).then(
          function () {
            setStatus('✓ ORDER COPIED — PASTE IT IN THE INSTAGRAM CHAT AND SEND.', '#00FF88');
          },
          function () {
            setStatus('Copy failed. Long-press the order below to copy it.', '#FF0033');
            showFallback(message);
          }
        ).then(function () {
          var url = 'https://ig.me/m/' + root.dataset.instagram;
          if (pending) pending.location.href = url;
          else openWindow(url);
        });
      })
      .catch(function (error) {
        if (pending) pending.close();
        setStatus('✕ ' + (error.message || 'Something went wrong. Try again.'), '#FF0033');
      })
      .finally(function () {
        sending = false;
      });
  }

  function showFallback(message) {
    var box = root.querySelector('[data-order-fallback]');
    if (!box) return;
    box.value = message;
    box.classList.remove('hidden');
    box.select();
  }

  function open(options) {
    if (!root || !form) return;
    options = options || {};
    setStatus('', '#A3A7AE');
    root.classList.remove('hidden');
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var first = form.querySelector('input[name="name"]');
    if (first) first.focus();
  }

  function close() {
    if (!root) return;
    root.classList.add('hidden');
    root.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function init() {
    root = document.getElementById('rwnd-order-request');
    if (!root) return;
    form = root.querySelector('form');
    statusEl = root.querySelector('[data-order-status]');

    root.addEventListener('click', function (event) {
      if (event.target.closest('[data-order-close]') || event.target === root) {
        close();
        return;
      }
      var sendBtn = event.target.closest('[data-order-send]');
      if (sendBtn) {
        event.preventDefault();
        sendVia(sendBtn.dataset.orderSend);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });

    window.rwndOrderRequest = { open: open, close: close };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
