'use strict';

// Ticket 22: pencil deep-link focus. The gallery writes the clicked product's
// id to localStorage (js/main.js, CMS_FOCUS_KEY) before opening this editor;
// this script brings that product's list item into view instead of leaving
// the editor at the top of the catalogue. The catalogue is a single entry
// (admin/config.yml), so the route carries no per-product segment and the
// focus has to happen here, after Sveltia renders the list.
//
// Loaded from admin/index.html after the bundle. The entry loads from the
// backend asynchronously, so the list is polled for; a stale id (product
// removed) simply gives up after the deadline.

(function () {
  var KEY = 'lasercut-cms-focus-id';
  var id;
  try {
    id = window.localStorage.getItem(KEY);
  } catch { /* storage unavailable: open without focus */
    return;
  }
  if (!id) return;
  // Only the entry editor; on other routes the key stays for the next open.
  if (!/#\/collections\/[^/]+\/entries\//.test(window.location.hash)) return;
  // Consume once, so a failed focus does not re-fire on every later open.
  window.localStorage.removeItem(KEY);

  fetch('../content/products.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var products = data.products || [];
      var index = -1;
      for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
          index = i;
          break;
        }
      }
      if (index < 0) return; // stale id: nothing to focus
      // The first .item-list is the top-level products list; nested lists
      // (options) live inside its items and must not be counted.
      var deadline = Date.now() + 30000;
      (function poll() {
        var list = document.querySelector('.item-list');
        var wrappers = list ? Array.prototype.filter.call(list.children, function (el) {
          return /item-wrapper/.test(el.className);
        }) : [];
        if (wrappers.length >= products.length) {
          var wrapper = wrappers[index];
          // Collapsed items hide their body: expand before scrolling. The
          // toggle is the button controlling the item body (aria-controls
          // ends in -body); menu buttons carry aria-expanded too.
          var toggle = wrapper.querySelector('button[aria-controls$="-body"][aria-expanded="false"]');
          if (toggle) toggle.click();
          wrapper.scrollIntoView({ block: 'start' });
          return;
        }
        if (Date.now() < deadline) setTimeout(poll, 400);
      })();
    })
    .catch(function () { /* catalogue unreachable: open without focus */ });
})();