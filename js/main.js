// Gallery (tickets 04/11/15): the catalogue is fetched at runtime from
// content/products.json (ticket 15) into GALLERY_ITEMS; categories stay in
// CATEGORIES below. Titles, descriptions and customisation options live
// in PT/EN in the JSON to keep the data as the single source of truth.
var CATEGORIES = [
  { id: 'lembrancas', label: { pt: 'Lembranças', en: 'Keepsakes' } },
  { id: 'casa-escritorio', label: { pt: 'Casa e escritório', en: 'Home & Office' } },
  { id: 'natal', label: { pt: 'Natal', en: 'Christmas' } },
  { id: 'pecas-unicas', label: { pt: 'Peças únicas', en: 'Unique Pieces' } }
];

// Filled by loadCatalogue() from content/products.json; empty until the
// fetch resolves (or forever if it fails — the gallery degrades to empty).
var GALLERY_ITEMS = [];

// Backoffice deep link (ticket 17): one URL for both the per-card pencil
// and the "+ New piece" control — the catalogue is a single Sveltia entry,
// so opening it is both editing and adding. Mirrors the static link in
// index.html.
var ADMIN_ENTRY_URL = 'admin/#/collections/products/entries/products';

// Ticket 22: cache-buster for the deep link. Browsers heuristically cache
// admin/index.html (no cache-control headers on some hosts) and a stale copy
// lacks the deeplink script tag, so the pencil would open at the top of the
// catalogue. A fresh query per click guarantees the current HTML.
function adminEntryUrl() {
  return 'admin/?v=' + Date.now() + '#/collections/products/entries/products';
}

// Ticket 22: pencil focus. The catalogue is a single Sveltia entry, so the
// route carries no per-product segment; the clicked product's id is handed
// to admin/deeplink.js through localStorage (same origin), which scrolls the
// editor to that list item once it renders.
var CMS_FOCUS_KEY = 'lasercut-cms-focus-id';

// Owner controls (pencil + "+ New piece") stay hidden from customers. They
// appear automatically when the browser holds a Sveltia CMS session: signing
// in at /admin writes localStorage 'sveltia-cms.user' (sign-out deletes it),
// and the site shares that origin, so the check runs here before rendering.
// Mirrors Sveltia's own validity rule (object with a string backendName) and
// its legacy Decap keys; the token value inside is never read. ?edit=1
// remains as a manual fallback.
var CMS_SESSION_KEYS = ['sveltia-cms.user', 'decap-cms-user', 'netlify-cms-user'];
function hasCmsSession() {
  return CMS_SESSION_KEYS.some(function (key) {
    try {
      var value = JSON.parse(window.localStorage.getItem(key));
      return !!value && typeof value.backendName === 'string';
    } catch { /* malformed value: treat as no session */
      return false;
    }
  });
}
var EDIT_MODE = hasCmsSession() || /[?&]edit=1(&|$)/.test(window.location.search);
var newPiece = document.querySelector('#galeria .new-piece');
if (newPiece) {
  newPiece.hidden = !EDIT_MODE;
  // A fresh catalogue open should not jump to a stale pencil target.
  newPiece.addEventListener('click', function () {
    newPiece.href = adminEntryUrl();
    try { window.localStorage.removeItem(CMS_FOCUS_KEY); } catch { /* ignore */ }
  });
}

// Fetches the catalogue (ticket 15) and re-renders filters + gallery in
// the active language. A failed fetch leaves the gallery empty and logs
// nothing to the console (graceful degradation).
function loadCatalogue() {
  fetch('content/products.json')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (items) {
      // Ticket 16: the file wraps the catalogue in an object (file
      // collections edit one file as one entry), so read the products key.
      GALLERY_ITEMS = items.products;
      renderFilters(activeLang);
      renderGallery(GALLERY_ITEMS, activeLang);
    })
    .catch(function () { /* catalogue unavailable: gallery stays empty */ });
}

// Active filter (ticket 11): single selection, 'all' = no filter.
var activeCategory = 'all';

// The translations (I18N) live in js/i18n.js, loaded before this script;
// here we only consume them via applyLanguage.
var LANG_STORAGE_KEY = 'lasercut-lang';
var activeLang = 'pt';

// Filter chips (ticket 11): "Tudo" + one chip per category with items —
// empty categories stay hidden. Single selection.
function renderFilters(lang) {
  var wrap = document.querySelector('#galeria .gallery-filters');
  if (!wrap) return;
  wrap.innerHTML = '';
  var chips = [{ id: 'all', text: I18N[lang]['galeria.all'] }];
  CATEGORIES.forEach(function (cat) {
    var count = GALLERY_ITEMS.filter(function (item) { return item.category === cat.id; }).length;
    if (count > 0) chips.push({ id: cat.id, text: cat.label[lang] });
  });
  chips.forEach(function (chip) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-chip' + (chip.id === activeCategory ? ' chip-active' : '');
    btn.textContent = chip.text;
    btn.addEventListener('click', function () {
      activeCategory = chip.id;
      renderFilters(activeLang);
      renderGallery(GALLERY_ITEMS, activeLang);
    });
    wrap.appendChild(btn);
  });
}

// Renders the gallery grid from GALLERY_ITEMS (fetched catalogue) in the
// active language, filtered by the selected category (ticket 11).
function renderGallery(items, lang) {
  var grid = document.querySelector('#galeria .gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  items
    .filter(function (item) { return activeCategory === 'all' || item.category === activeCategory; })
    .forEach(function (item) {
      var figure = document.createElement('figure');
      figure.className = 'gallery-item';
      var img = document.createElement('img');
      img.src = item.photos[0];
      img.alt = item.title[lang];
      img.loading = 'lazy';
      var caption = document.createElement('figcaption');
      var title = document.createElement('h3');
      title.textContent = item.title[lang];
      var description = document.createElement('p');
      description.textContent = item.description[lang];
      caption.appendChild(title);
      caption.appendChild(description);
      if (item.customizable) {
        var badge = document.createElement('span');
        badge.className = 'badge-customizable';
        badge.textContent = I18N[lang]['galeria.customizable'];
        caption.appendChild(badge);
      }
      // The whole card opens the modal (ticket 11); role/tabindex/keydown
      // give the keyboard the same action as the mouse click.
      figure.tabIndex = 0;
      figure.setAttribute('role', 'button');
      figure.setAttribute('aria-label', I18N[lang]['galeria.details'] + ': ' + item.title[lang]);
      figure.addEventListener('click', function () { openProductModal(item, lang); });
      figure.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProductModal(item, lang);
        }
      });
      figure.appendChild(img);
      figure.appendChild(caption);
      if (EDIT_MODE) {
        // Pencil (ticket 17): a separate control over the card opening the
        // admin entry. stopPropagation keeps the card's modal closed on
        // click; Enter/Space stop here too so the card's keydown handler
        // (above) does not also fire.
        var edit = document.createElement('a');
        edit.className = 'card-edit';
        edit.href = ADMIN_ENTRY_URL;
        edit.setAttribute('aria-label', I18N[lang]['galeria.edit'] + ': ' + item.title[lang]);
        edit.textContent = '\u270E';
        edit.addEventListener('click', function (event) {
          event.stopPropagation();
          edit.href = adminEntryUrl();
          try {
            window.localStorage.setItem(CMS_FOCUS_KEY, item.id);
          } catch { /* no storage: admin opens without focus */ }
        });
        edit.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
        });
        figure.appendChild(edit);
      }
      grid.appendChild(figure);
    });
}

// Modal auto-carousel timer (ticket 12); null when stopped.
// Global token: invalidates pending swaps from previous opens/closes.
var modalTimer = null;
var modalSlideToken = 0;

function stopModalCarousel() {
  modalSlideToken++;
  if (modalTimer) {
    clearInterval(modalTimer);
    modalTimer = null;
  }
}

// Product modal (ticket 11): shared native <dialog>, filled here —
// photo(s) with thumbs, customisation options and Instagram CTA with a
// pre-filled message including the product name in the active language.
// With more than one photo the modal behaves as a carousel (ticket 12):
// advances every 5s in a cycle; a click on a thumb/dot stops the autoplay
// for that opening; closing the modal clears the timer.
function openProductModal(item, lang) {
  stopModalCarousel();
  var dialog = document.getElementById('product-modal');
  var photo = document.getElementById('modal-photo');
  var photoB = document.getElementById('modal-photo-b');
  photo.alt = item.title[lang];
  photoB.classList.remove('slide-in');
  var thumbs = document.getElementById('modal-thumbs');
  thumbs.innerHTML = '';
  var dots = document.getElementById('modal-dots');
  dots.innerHTML = '';
  var modalIdx = 0;
  var thumbBtns = [];
  var dotBtns = [];
  function showPhoto(i, animate) {
    modalIdx = i;
    if (animate && !prefersReducedMotion.matches) {
      // Two-layer slide (ticket 12): the new photo slides over the current
      // one from the right; only at the end of the transition does it take
      // over the main img. The token invalidates pending swaps from fast
      // interactions or previous opens/closes.
      var my = ++modalSlideToken;
      photoB.src = item.photos[i];
      photoB.classList.remove('slide-in');
      void photoB.offsetWidth;
      photoB.classList.add('slide-in');
      setTimeout(function () {
        if (my !== modalSlideToken) return;
        photo.src = photoB.src;
        photoB.classList.remove('slide-in');
      }, 470);
    } else {
      photo.src = item.photos[i];
    }
    thumbBtns.forEach(function (b, j) { b.classList.toggle('thumb-active', j === i); });
    dotBtns.forEach(function (d, j) { d.classList.toggle('dot-active', j === i); });
  }
  if (item.photos.length > 1) {
    item.photos.forEach(function (src, i) {
      var thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'modal-thumb';
      var timg = document.createElement('img');
      timg.src = src;
      timg.alt = '';
      timg.loading = 'lazy';
      thumb.appendChild(timg);
      thumb.addEventListener('click', function () {
        stopModalCarousel(); /* the user took control: autoplay stops */
        showPhoto(i, true);
      });
      thumbs.appendChild(thumb);
      thumbBtns.push(thumb);
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'modal-dot';
      dot.setAttribute('aria-label', (i + 1) + ' / ' + item.photos.length);
      dot.addEventListener('click', function () {
        stopModalCarousel();
        showPhoto(i, true);
      });
      dots.appendChild(dot);
      dotBtns.push(dot);
    });
    showPhoto(0, false);
    if (!prefersReducedMotion.matches) {
      modalTimer = setInterval(function () {
        showPhoto((modalIdx + 1) % item.photos.length, true);
      }, 5000);
    }
    // Arrow keys step through the photos; the first press stops the
    // autoplay, same contract as clicking a thumb (ticket 12).
    function onArrowNav(event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      stopModalCarousel();
      var step = event.key === 'ArrowRight' ? 1 : item.photos.length - 1;
      showPhoto((modalIdx + step) % item.photos.length, true);
    }
    dialog.addEventListener('keydown', onArrowNav);
    dialog.addEventListener('close', function () {
      dialog.removeEventListener('keydown', onArrowNav);
    }, { once: true });
  } else {
    photo.src = item.photos[0];
  }
  document.getElementById('modal-close').setAttribute('aria-label', I18N[lang]['galeria.close']);
  document.getElementById('modal-title').textContent = item.title[lang];
  document.getElementById('modal-desc').textContent = item.description[lang];
  var badge = document.getElementById('modal-badge');
  badge.hidden = !item.customizable;
  badge.textContent = I18N[lang]['galeria.customizable'];
  // Dimension tags (ticket 20): canonical order, neutral chips beside the badge.
  var dimsWrap = document.getElementById('modal-dims');
  dimsWrap.innerHTML = '';
  var DIM_KEYS = { texto: 'galeria.dimTexto', imagem: 'galeria.dimImagem', cor: 'galeria.dimCor' };
  ['texto', 'imagem', 'cor'].forEach(function (dim) {
    if ((item.customises || []).indexOf(dim) === -1) return;
    var tag = document.createElement('span');
    tag.className = 'badge-dimension';
    tag.textContent = I18N[lang][DIM_KEYS[dim]];
    dimsWrap.appendChild(tag);
  });
  var hasOptions = item.options && item.options.length > 0;
  document.getElementById('modal-options').hidden = !hasOptions;
  document.getElementById('modal-options-title').textContent = I18N[lang]['galeria.customizations'];
  var optionsList = document.getElementById('modal-options-list');
  optionsList.innerHTML = '';
  if (hasOptions) {
    item.options.forEach(function (option) {
      var li = document.createElement('li');
      li.textContent = option[lang];
      optionsList.appendChild(li);
    });
  }
  var message = lang === 'en'
    ? 'Hi! I\'d like to order: ' + item.title.en
    : 'Olá! Gostava de encomendar: ' + item.title.pt;
  var cta = document.getElementById('modal-cta');
  cta.href = 'https://ig.me/m/silviadalmeida28?text=' + encodeURIComponent(message);
  cta.textContent = I18N[lang]['encomendar.cta'];
  dialog.showModal();
}

document.getElementById('modal-close').addEventListener('click', function () {
  document.getElementById('product-modal').close();
});
// Closing the modal (any way) clears the carousel timer (ticket 12).
document.getElementById('product-modal').addEventListener('close', stopModalCarousel);
// Clicking the backdrop closes the modal: the content container covers all
// content, so a target equal to the dialog only happens outside the panel.
document.getElementById('product-modal').addEventListener('click', function (event) {
  if (event.target === this) this.close();
});

// Applies the active language: translates data-i18n elements, re-renders
// the gallery, updates <html lang> and the toggle's visual state.
function applyLanguage(lang) {
  activeLang = I18N[lang] ? lang : 'pt';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    var text = I18N[activeLang][key];
    if (text) el.textContent = text;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
    var alt = I18N[activeLang][el.getAttribute('data-i18n-alt')];
    if (alt) el.alt = alt;
  });
  document.documentElement.lang = activeLang;
  document.querySelectorAll('#lang-toggle [data-lang]').forEach(function (el) {
    el.classList.toggle('lang-active', el.getAttribute('data-lang') === activeLang);
  });
  renderFilters(activeLang);
  renderGallery(GALLERY_ITEMS, activeLang);
  try {
    localStorage.setItem(LANG_STORAGE_KEY, activeLang);
  } catch { /* storage unavailable: the switch keeps working for the session */ }
}

document.getElementById('lang-toggle').addEventListener('click', function () {
  applyLanguage(activeLang === 'pt' ? 'en' : 'pt');
});

// PT by default; the stored preference applies on the next visit.
var storedLang = null;
try {
  storedLang = localStorage.getItem(LANG_STORAGE_KEY);
} catch { /* storage unavailable: stays PT */ }
applyLanguage(storedLang || 'pt');
// Catalogue arrives asynchronously (ticket 15); loadCatalogue re-renders
// filters + gallery once content/products.json resolves.
loadCatalogue();

// Minimal site helpers.

// Smooth scroll for internal anchors (e.g. hero buttons → sections).
// CSS already sets scroll-behavior: smooth; this handler guarantees the
// behaviour on browsers without support and closes the native hash
// behaviour when clicking.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Graphic layer 2 — motion (ticket 08). All off when the user asks for
// prefers-reduced-motion: reduce.
var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Section reveal: subtle fade/slide on entering the viewport, once only.
// The .reveal class is added here (not in the HTML) so that without JS the
// content stays always visible; the animation only touches transform/opacity.
function initReveal() {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) return;
  // threshold 0 + rootMargin: fires shortly after the section enters the
  // screen; a percentage threshold would fail on sections taller than the
  // viewport (gallery on mobile), which would never reach the percentage.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('#sobre, #como-feito, #galeria, #encomendar').forEach(function (section) {
    section.classList.add('reveal');
    observer.observe(section);
  });
}
initReveal();

// Slight hero parallax (≤ 30px): the content slides in the scroll direction
// while the page still shows the hero; coalesced with requestAnimationFrame
// so it doesn't jitter.
function initHeroParallax() {
  if (prefersReducedMotion.matches) return;
  var heroContent = document.getElementById('hero').children;
  var ticking = false;
  function update() {
    ticking = false;
    var offset = Math.min(window.scrollY * 0.15, 30);
    for (var i = 0; i < heroContent.length; i++) {
      // The dust canvas (ticket 09) is a direct hero child but stays
      // still: the parallax only slides the textual content.
      if (heroContent[i].nodeName === 'CANVAS') continue;
      heroContent[i].style.transform = 'translate3d(0, ' + offset + 'px, 0)';
    }
  }
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}
initHeroParallax();