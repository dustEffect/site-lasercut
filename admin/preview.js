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
    <div data-key-path=${key}>
      ${photos.length > 0 && html`
        <div class="modal-photo-wrap" data-key-path=${key + '.photos'}>
          <img id="modal-photo" src=${SITE_BASE + photos[active]} alt=${titlePt} />
          ${carousel && html`
            <div class="modal-dots">
              ${photos.map(function (src, i) {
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
// which is what Sveltia's scroll-sync and click-to-highlight match against
// the field being edited (e.g. products.2.title).
function CataloguePreview(props) {
  var entry = props.entry;
  var list = entry.getIn(['data', 'products']);
  var products = list ? list.toJS() : [];
  return html`
    <div style="padding: 1.5rem 1rem; display: flex; flex-direction: column; gap: 2.5rem;">
      ${products.map(function (product, i) {
        return html`<${ProductCard} key=${i} product=${product} index=${i} />`;
      })}
    </div>
  `;
}

CMS.registerPreviewStyle('../css/style.css');
CMS.registerPreviewTemplate('products', CataloguePreview);