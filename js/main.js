// Gallery (tickets 04/11): single source-of-truth data blocks — to add or
// swap an item just edit these arrays; the grid and the filter chips are
// rendered from them. Titles, descriptions and customisation options live
// in PT/EN right here (ticket 06) to keep the data block as the single
// source of truth.
var CATEGORIES = [
  { id: 'porta-chaves', label: { pt: 'Porta-chaves', en: 'Keychains' } },
  { id: 'mapas', label: { pt: 'Mapas', en: 'City Maps' } },
  { id: 'natal', label: { pt: 'Natal', en: 'Christmas' } },
  { id: 'placas', label: { pt: 'Placas', en: 'Plaques' } },
  { id: 'pecas-unicas', label: { pt: 'Peças únicas', en: 'Unique Pieces' } }
];

var GALLERY_ITEMS = [
  {
    category: 'porta-chaves',
    customizable: true,
    photos: ['img/chaveiro-pomba.jpg', 'img/chaveiro-pomba-epoxy.jpg', 'img/chaveiro-pomba-sem-epoxy.jpg'],
    title: { pt: 'Porta-chaves Icónico Personalizado', en: 'Personalized Iconic Keychain' },
    description: { pt: 'Ícone ou figura à escolha, cortado a laser em madeira com acabamento lixado à mão.', en: 'Icon or figure of your choice, laser-cut wood with a hand-sanded finish.' },
    options: [
      { pt: 'Com ou sem imagem gravada', en: 'With or without an engraved image' },
      { pt: 'Com ou sem texto', en: 'With or without text' },
      { pt: 'Com ou sem epoxy de fundo', en: 'With or without a backing epoxy finish' }
    ]
  },
  {
    category: 'porta-chaves',
    customizable: false,
    photos: ['img/chaveiro-porto-skyline.jpg'],
    title: { pt: 'Porta-chaves Skyline do Porto', en: 'Porto Skyline Keychain' },
    description: { pt: 'Chaveiro com o skyline do Porto gravado a laser, com epoxy azul e a inscrição Porto - Portugal.', en: 'Keychain with the Porto skyline laser-engraved, blue epoxy fill and the Porto - Portugal inscription.' },
    options: []
  },
  {
    category: 'mapas',
    customizable: true,
    photos: ['img/mapa-porto-epoxy.jpg', 'img/mapa-porto.jpg', 'img/mapa-porto-sem-epoxy.jpg', 'img/mapa-porto-verso.jpg'],
    title: { pt: 'Mapa do Porto em Luz', en: 'Porto Map in Light' },
    description: { pt: 'Mapa cortado a laser com retroiluminação. O verso pode levar texto gravado à escolha.', en: 'Laser-cut map with backlighting. The back can carry engraved text of your choice.' },
    options: [
      { pt: 'Qualquer cidade do mundo — não só o Porto', en: 'Any city in the world — not just Porto' },
      { pt: 'Nome, data ou frase gravados à escolha', en: 'Name, date or phrase engraved to your choice' },
      { pt: 'Vários tamanhos à escolha', en: 'Several sizes to choose from' },
      { pt: 'Com ou sem retroiluminação', en: 'With or without backlighting' }
    ]
  },
  {
    category: 'natal',
    customizable: true,
    photos: ['img/bola-personalizada.jpg', 'img/bola-personalizada-2.jpg'],
    title: { pt: 'Bola de Natal Personalizada', en: 'Personalized Christmas Bauble' },
    description: { pt: 'Bola gravada a laser com nome e data à escolha.', en: 'Bauble laser-engraved with a name and date of your choice.' },
    options: [
      { pt: 'Com nome próprio ou data', en: 'With a name or a date' },
      { pt: 'Com a inscrição que quiseres', en: 'With any message you like' },
      { pt: 'Para empresas: com o logotipo da marca', en: 'For companies: with your brand logo' }
    ]
  },
  {
    category: 'natal',
    customizable: true,
    photos: ['img/ornamento-estrela.jpg'],
    title: { pt: 'Ornamento Estrela Personalizado', en: 'Custom Star Ornament' },
    description: { pt: 'Gravura a laser em madeira, presente personalizado.', en: 'Laser-engraved wood, a personalized gift.' },
    options: [
      { pt: 'Com nome ou data gravados', en: 'With an engraved name or date' },
      { pt: 'Com frase à escolha', en: 'With a phrase of your choice' }
    ]
  },
  {
    category: 'natal',
    customizable: false,
    photos: ['img/preserio-natalino.jpg'],
    title: { pt: 'Presépio Natalino em Caixa', en: 'Christmas Nativity Box' },
    description: { pt: 'Presépio com camadas que abrem, cortado e gravado a laser em madeira.', en: 'Layered nativity that opens, laser-cut and engraved wood.' },
    options: []
  },
  {
    category: 'placas',
    customizable: true,
    photos: ['img/placa-sinalizadora.jpg', 'img/placa-sinalizadora-2.jpg'],
    title: { pt: 'Placa Sinalizadora Personalizada', en: 'Personalized Sign Plaque' },
    description: { pt: 'Placa em madeira com o texto à escolha: as letras são feitas em epoxy colorido e toda a placa recebe uma fina camada de epoxy a envernizar.', en: 'Wooden plaque with your chosen text: the letters are made in colored epoxy and the whole plaque gets a thin epoxy layer to varnish and seal it.' },
    options: [
      { pt: 'Texto à escolha — nome, andar, divisão ou mensagem', en: 'Text of your choice — name, floor, room or message' },
      { pt: 'Cor das letras em epoxy à escolha', en: 'Color of the epoxy letters to your choice' },
      { pt: 'Tamanhos vários à escolha', en: 'Several sizes to choose from' }
    ]
  },
  {
    category: 'pecas-unicas',
    customizable: false,
    photos: ['img/mecanica-typewriter.jpg'],
    title: { pt: 'Mecanica Typewriter', en: 'Typewriter Model' },
    description: { pt: 'Puzzle 3D em madeira, montado peça a peça.', en: '3D wooden puzzle, assembled piece by piece.' },
    options: []
  },
  {
    category: 'pecas-unicas',
    customizable: false,
    photos: ['img/conjunto-para-lembranca.jpg'],
    title: { pt: 'Conjunto Para Lembrança', en: 'Memorial Keepsake Set' },
    description: { pt: 'Conjunto em madeira cortado e gravado a laser, feito para durar.', en: 'Wood set cut and engraved by laser, made to last.' },
    options: []
  }
];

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

// Renders the gallery grid from GALLERY_ITEMS in the active language,
// filtered by the selected category (ticket 11).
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