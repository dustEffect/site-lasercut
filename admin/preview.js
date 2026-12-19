'use strict';

// Admin preview template (ticket 21): the /admin preview pane renders the
// catalogue entry as one card per product, replicating the site's product
// modal (index.html #product-modal) with the site's real CSS, so editors
// see each piece the way customers do. PT only — the EN values ride along
// in the same fields and ship unchanged.
//
// Sveltia loads this script after its CDN bundle (admin/index.html): the
// global CMS exposes registerPreviewTemplate/registerPreviewStyle, and the
// bundle exposes the HTM `html` tag bound to its React copy, so no imports
// are needed. The template code runs in the admin page context; the
// preview pane is a sandboxed iframe that receives the rendered elements.

// Site root relative to /admin/ — catalogue photo paths are stored relative
// to it (e.g. "img/foto.jpg"). Captured at load time: the preview iframe is
// sandboxed and has no usable base URL of its own.
var SITE_BASE = new URL('..', window.location.href).href;

// PT labels, mirroring the pt keys of js/i18n.js (galeria.* / encomendar.cta).
var LABELS = {
  customizable: 'Personalizável',
  customizations: 'Personalizações',
  dims: { texto: 'Texto', imagem: 'Imagem', cor: 'Cor' },
  cta: 'ENCOMENDAR',
};

// One product as a modal-style card. The site CSS selects the modal parts by
// id (#product-modal, #modal-photo, #modal-thumbs, #modal-options) and CSS
// does not require unique ids, so the ids repeat across cards instead of
// duplicating those rules; the preview pane is a sandboxed iframe, so the
// repetition cannot clash with the site page. The close button and the
// slide-in photo layer are omitted — chrome of an actually-open modal.
function ProductCard(props) {
  var product = props.product;
  var index = props.index;
  var photos = product.photos || [];
  var options = product.options || [];
  var dims = product.customises || [];
  var titlePt = (product.title || {}).pt || '';
  var descPt = (product.description || {}).pt || '';
  var key = 'products.' + index;

  // Active photo for the thumb strip; clamped because edits can shrink the
  // photos list while the component keeps its state.
  var state = CMS.React.useState(0);
  var active = state[0];
  var setActive = state[1];
  if (active > photos.length - 1) active = Math.max(photos.length - 1, 0);

  var carousel = photos.length > 1; /* site modal: thumbs/dots only with >1 photo */

  return html`
    <div data-key-path=${key}
      style=${index > 0 ? 'border-top: 1px dashed rgba(255, 255, 255, 0.25); padding-top: 2.5rem;' : ''}>
      ${photos.length > 0 && html`
        <div class="modal-photo-wrap" data-key-path=${key + '.photos'}>
          <img id="modal-photo" src=${SITE_BASE + photos[active]} alt=${titlePt} />
          ${carousel && html`
            <div class="modal-dots">
              ${photos.map(function (_, i) {
                return html`<button type="button"
                  class="modal-dot${i === active ? ' dot-active' : ''}"
                  aria-label=${(i + 1) + ' / ' + photos.length}
                  onClick=${function () { setActive(i); }}></button>`;
              })}
            </div>
          `}
        </div>
        ${carousel && html`
          <div id="modal-thumbs" data-key-path=${key + '.photos'}>
            ${photos.map(function (src, i) {
              return html`<button type="button"
                class="modal-thumb${i === active ? ' thumb-active' : ''}"
                onClick=${function () { setActive(i); }}>
                <img src=${SITE_BASE + src} alt="" loading="lazy" />
              </button>`;
            })}
          </div>
        `}
      `}
      <div class="modal-body">
        <h3 data-key-path=${key + '.title'}>${titlePt}</h3>
        <p data-key-path=${key + '.description'}>${descPt}</p>
        ${product.customizable && html`
          <span class="badge-customizable" data-key-path=${key + '.customizable'}>${LABELS.customizable}</span>
        `}
        <span class="modal-dims" data-key-path=${key + '.customises'}>
          ${['texto', 'imagem', 'cor'].map(function (dim) {
            if (dims.indexOf(dim) === -1) return '';
            return html`<span class="badge-dimension">${LABELS.dims[dim]}</span>`;
          })}
        </span>
        <div id="modal-options" data-key-path=${key + '.options'} hidden=${options.length === 0}>
          <h4>${LABELS.customizations}</h4>
          <ul>
            ${options.map(function (option) {
              return html`<li>${(option || {}).pt || ''}</li>`;
            })}
          </ul>
        </div>
        <div class="modal-cta">
          <a class="btn" href="#" onClick=${function (event) { event.preventDefault(); }}>${LABELS.cta}</a>
        </div>
      </div>
    </div>
  `;
}

// The catalogue is one entry: data.products is the whole list, so the
// preview stacks one card per product. data-key-path carries the list index,
// which is what Sveltia's click-to-highlight matches against the field being
// edited (e.g. products.2.title); see the scroll-sync block below for why
// scrolling needs its own handling.
function CataloguePreview(props) {
  var entry = props.entry;
  var list = entry.getIn(['data', 'products']);
  var products = list ? list.toJS() : [];
  // Cards render at the site modal's width (#product-modal in css/style.css:
  // min(560px, calc(100% - 3rem)), centred) so editors see customer
  // proportions instead of a full-pane-width card.
  return html`
    <div style="padding: 1.5rem 0; width: min(560px, calc(100% - 3rem)); margin: 0 auto; display: flex; flex-direction: column; gap: 2.5rem;">
      ${products.map(function (product, i) {
        return html`<${ProductCard} key=${i} product=${product} index=${i} />`;
      })}
    </div>
  `;
}

CMS.registerPreviewStyle('../css/style.css');
CMS.registerPreviewTemplate('products', CataloguePreview);

// Pane sync (edit pane -> preview pane). Sveltia's built-in sync probes the
// edit pane for the outermost [data-key-path] element at the top of the pane
// and looks that keyPath up in the preview; inside a list widget the probe
// always lands on the list wrapper itself ("products"), which has no
// per-item counterpart in the preview, so the preview never moves. The
// native focus sync has the same gap: it scrolls to the focused field's
// keyPath, which the template does not carry. Instead: snap the preview to
// the card of the product at the top of the edit pane, and re-land on the
// focused product's card on focusin. The built-in sync finds no counterpart
// and leaves the preview alone, so the two never fight over its scroll.
(function () {
  var ro = null;
  var observed = null;

  // The first .item-list is the top-level products list; its direct
  // .item-wrapper children are one per product (nested lists live deeper).
  function products(content) {
    var list = content && content.querySelector('.item-list');
    if (!list) return null;
    return {
      list: list,
      wrappers: Array.prototype.filter.call(list.children, function (el) {
        return /item-wrapper/.test(el.className);
      }),
    };
  }

  function show(index) {
    var frame = document.querySelector('iframe.preview');
    if (!frame || !frame.contentDocument) return;
    var card = frame.contentDocument.querySelector(
      '[data-key-path="products.' + index + '"]'
    );
    // Instant: the site CSS sets scroll-behavior: smooth, and a smooth
    // snap re-animated on every wheel tick is what made scrolling feel
    // sluggish (and never ran at all in throttled/background tabs).
    if (card) card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  // Product at the top of the preview pane: hit test inside the iframe at
  // the card's horizontal centre, any depth below the card root.
  function previewTop(frame) {
    var doc = frame && frame.contentDocument;
    if (!doc) return -1;
    var stack = doc.elementsFromPoint(doc.documentElement.clientWidth / 2, 60);
    for (var i = 0; i < stack.length; i++) {
      var el = stack[i].closest && stack[i].closest('[data-key-path]');
      var key = el && el.getAttribute('data-key-path');
      var m = key && /^products\.(\d+)(\.|$)/.exec(key);
      if (m) return parseInt(m[1], 10);
    }
    return 0;
  }

  function snap() {
    var pane = document.querySelector('.pane[data-mode="edit"]');
    if (!pane) return;
    var content = pane.querySelector('.content');
    var found = products(content);
    if (!found) return;
    watch(found.list);
    // Product occupying the top of the pane: hit-test its top edge. The
    // wrapper-bounds loop alone mis-picks when a reflow leaves the line in
    // the gap between items; no hit (scroll 0, gap) means product 0.
    // Hit inside the list's own column: the pane content can carry layout
    // gutters (sidebar columns), so its left edge is not the list's left.
    var box = content.getBoundingClientRect();
    var listRect = found.list.getBoundingClientRect();
    var stack = document.elementsFromPoint(listRect.left + 80, box.top + 2);
    var index = 0;
    for (var i = 0; i < stack.length; i++) {
      var wrapper = stack[i].closest && stack[i].closest('.item-wrapper');
      var at = wrapper ? found.wrappers.indexOf(wrapper) : -1;
      if (at !== -1) {
        index = at;
        break;
      }
    }
    // Skip when the preview already shows the product at the edit top:
    // Sveltia's reverse sync (preview wheel -> edit pane) lands there on its
    // own, and re-snapping on top of it yanks the preview back to the card
    // top on every wheel tick (sluggish scroll).
    var frame = document.querySelector('iframe.preview');
    if (previewTop(frame) === index) return;
    show(index);
  }

  // Lazy rendering resizes list items without firing scroll events, and a
  // jump-scroll reflows after the snap; watch the list and re-snap after any
  // reflow instead of going stale until the next wheel.
  function watch(list) {
    if (observed === list) return;
    if (ro) ro.disconnect();
    observed = list;
    ro = new ResizeObserver(snap);
    ro.observe(list);
  }

  // Scroll events do not bubble: listen in the capture phase and only react
  // to the edit pane's scrollable .content, so preview-pane and other pane
  // scrolling never triggers a snap. Snap runs synchronously: rAF coalescing
  // stalled in throttled background tabs and added a frame of latency.
  document.addEventListener(
    'scroll',
    function (event) {
      var target = event.target;
      if (
        target.classList &&
        target.classList.contains('content') &&
        target.closest('.pane[data-mode="edit"]')
      ) {
        snap();
      }
    },
    true
  );

  // Focus sync: Svelte's pane-level handler scrolls the preview to the
  // focused field's keyPath, which the template does not carry (only the
  // per-product cards). Land on the focused product's card now, and again on
  // the next frame to cancel the native smooth scroll when in flight; the
  // native handler can still land later, leaving the right product in view
  // with imperfect framing.
  document.addEventListener('focusin', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var pane = target.closest('.pane[data-mode="edit"]');
    if (!pane) return;
    var found = products(pane.querySelector('.content'));
    if (!found) return;
    for (var i = 0; i < found.wrappers.length; i++) {
      if (found.wrappers[i].contains(target)) {
        show(i);
        requestAnimationFrame(function () {
          show(i);
        });
        return;
      }
    }
  });
})();