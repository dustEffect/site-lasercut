// Galeria (tickets 04/11): blocos de dados únicos — para adicionar/trocar um
// artigo basta editar estes arrays; a grelha e os chips de filtro são
// renderizados a partir deles. Títulos, descrições e opções de customização
// vivem em PT/EN aqui mesmo (ticket 06) para manter o bloco de dados como
// única fonte de verdade.
var CATEGORIES = [
  { id: 'porta-chaves', label: { pt: 'Porta-chaves', en: 'Keychains' } },
  { id: 'mapas', label: { pt: 'Mapas', en: 'City Maps' } },
  { id: 'natal', label: { pt: 'Natal', en: 'Christmas' } },
  { id: 'pecas-unicas', label: { pt: 'Peças únicas', en: 'Unique Pieces' } }
];

var GALLERY_ITEMS = [
  {
    category: 'porta-chaves',
    customizable: true,
    photos: ['img/chaveiro-pomba.jpg', 'img/chaveiro-pomba-epoxy.jpg', 'img/chaveiro-pomba-sem-epoxy.jpg', 'img/chaveiro-porto-skyline.jpg'],
    title: { pt: 'Porta-chaves Icónico Personalizado', en: 'Personalized Iconic Keychain' },
    description: { pt: 'Ícone ou figura à escolha, cortado a laser em madeira com acabamento lixado à mão.', en: 'Icon or figure of your choice, laser-cut wood with a hand-sanded finish.' },
    options: [
      { pt: 'Com ou sem imagem gravada', en: 'With or without an engraved image' },
      { pt: 'Com ou sem texto', en: 'With or without text' },
      { pt: 'Com ou sem epoxy de fundo', en: 'With or without a backing epoxy finish' }
    ]
  },
  {
    category: 'mapas',
    customizable: true,
    photos: ['img/mapa-porto.jpg', 'img/mapa-porto-epoxy.jpg', 'img/mapa-porto-sem-epoxy.jpg'],
    title: { pt: 'Mapa do Porto em Luz', en: 'Porto Map in Light' },
    description: { pt: 'Mapa cortada a laser com retroiluminação.', en: 'Laser-cut map with backlighting.' },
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
    photos: ['img/bola-personalizada.jpg'],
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

// Filtro ativo (ticket 11): seleção única, 'all' = sem filtro.
var activeCategory = 'all';

// As traduções (I18N) vivem em js/i18n.js, carregado antes deste script;
// aqui apenas se consomem via applyLanguage.
var LANG_STORAGE_KEY = 'lasercut-lang';
var activeLang = 'pt';

// Chips de filtro (ticket 11): "Tudo" + uma chip por categoria com itens —
// categorias vazias ficam escondidas. Seleção única.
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

// Renderiza a grelha da galeria a partir de GALLERY_ITEMS no idioma ativo,
// filtrada pela categoria selecionada (ticket 11).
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
      // Cartão inteiro abre o modal (ticket 11); role/tabindex/keydown dão a
      // mesma ação por teclado que o clique do rato.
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

// Timer do carrossel automático do modal (ticket 12); null quando parado.
// Token global: invalida trocas pendentes de aberturas/fechos anteriores.
var modalTimer = null;
var modalSlideToken = 0;

function stopModalCarousel() {
  modalSlideToken++;
  if (modalTimer) {
    clearInterval(modalTimer);
    modalTimer = null;
  }
}

// Modal de produto (ticket 11): <dialog> nativo partilhado, preenchido aqui —
// foto(s) com thumbs, opções de customização e CTA de Instagram com mensagem
// pré-preenchida que inclui o nome do produto no idioma ativo.
// Com mais de uma foto o modal comporta-se como carrossel (ticket 12):
// avança a cada 5s em ciclo; um clique num thumb/pontinho pára o autoplay
// dessa abertura; fechar o modal limpa o timer.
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
      // Slide de duas camadas (ticket 12): a nova foto desliza por cima da
      // atual a partir da direita; só no fim da transição assume o img
      // principal. O token invalida trocas pendentes de interações rápidas
      // ou de aberturas/fechos anteriores.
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
        stopModalCarousel(); /* o utilizador tomou o controlo: autoplay pára */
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
// Fechar o modal (qualquer via) limpa o timer do carrossel (ticket 12).
document.getElementById('product-modal').addEventListener('close', stopModalCarousel);
// Clique no backdrop fecha o modal: o contentor cobre todo o conteúdo, por
// isso um target igual ao dialog só acontece fora do painel.
document.getElementById('product-modal').addEventListener('click', function (event) {
  if (event.target === this) this.close();
});

// Aplica o idioma ativo: traduz os elementos data-i18n, re-renderiza a
// galeria, atualiza <html lang> e o estado visual do toggle.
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
  } catch { /* storage indisponível: troca continua a funcionar na sessão */ }
}

document.getElementById('lang-toggle').addEventListener('click', function () {
  applyLanguage(activeLang === 'pt' ? 'en' : 'pt');
});

// Idioma por defeito PT; a preferência guardada aplica-se na próxima visita.
var storedLang = null;
try {
  storedLang = localStorage.getItem(LANG_STORAGE_KEY);
} catch { /* storage indisponível: fica PT */ }
applyLanguage(storedLang || 'pt');

// Helpers mínimos do site.

// Smooth scroll para âncoras internas (ex.: botões do hero → secções).
// O CSS já define scroll-behavior: smooth; este handler garante o
// comportamento também em navegadores sem suporte e fecha o comportamento
// nativo do hash ao clicar.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Camada gráfica 2 — movimento (ticket 08). Tudo desligado quando o
// utilizador pede prefers-reduced-motion: reduce.
var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Reveal das secções: fade/slide subtil ao entrar no viewport, uma vez só.
// A classe .reveal é adicionada aqui (não no HTML) para que sem JS o
// conteúdo fique sempre visível; a animação só toca em transform/opacity.
function initReveal() {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) return;
  // threshold 0 + rootMargin: dispara pouco depois de a secção entrar no
  // ecrã; um threshold por porcentagem falharia em secções mais altas que o
  // viewport (galeria em telemóvel), que nunca atingiriam a percentagem.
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

// Parallax ligeiro do hero (≤ 30px): o conteúdo desliza na direção do scroll
// enquanto a página ainda mostra o hero; coalescido com requestAnimationFrame
// para não rebolar.
function initHeroParallax() {
  if (prefersReducedMotion.matches) return;
  var heroContent = document.getElementById('hero').children;
  var ticking = false;
  function update() {
    ticking = false;
    var offset = Math.min(window.scrollY * 0.15, 30);
    for (var i = 0; i < heroContent.length; i++) {
      // O canvas da poeira (ticket 09) é filho direto do hero mas fica
      // parado: o parallax só desliza o conteúdo textual.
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