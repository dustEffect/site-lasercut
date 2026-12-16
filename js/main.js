// Galeria (ticket 04): bloco de dados único — para adicionar/trocar um
// artigo basta editar este array; a grelha é renderizada a partir dele.
// Título e descrição vivem em PT/EN aqui mesmo (ticket 06) para manter o
// bloco de dados como única fonte de verdade.
var GALLERY_ITEMS = [
  {
    src: 'img/ornamento-estrela.jpg',
    title: { pt: 'Ornamento Estrela Personalizado', en: 'Custom Star Ornament' },
    description: { pt: 'Gravura a laser em madeira, presente personalizado.', en: 'Laser-engraved wood, a personalized gift.' }
  },
  {
    src: 'img/bola-personalizada.jpg',
    title: { pt: 'Bola de Natal Personalizada', en: 'Personalized Christmas Bauble' },
    description: { pt: 'Bola gravada a laser com nome e data à escolha.', en: 'Bauble laser-engraved with a name and date of your choice.' }
  },
  {
    src: 'img/mapa-porto.jpg',
    title: { pt: 'Mapa do Porto em Luz', en: 'Porto Map in Light' },
    description: { pt: 'Mapa cortada a laser com retroiluminação.', en: 'Laser-cut map with backlighting.' }
  },
  {
    src: 'img/conjunto-para-lembranca.jpg',
    title: { pt: 'Conjunto Para Lembrança', en: 'Memorial Keepsake Set' },
    description: { pt: 'Conjunto em madeira cortado e gravado a laser, feito para durar.', en: 'Wood set cut and engraved by laser, made to last.' }
  },
  {
    src: 'img/chaveiro-pomba.jpg',
    title: { pt: 'Porta-chaves Icónico Personalizado', en: 'Personalized Iconic Keychain' },
    description: { pt: 'Ícone ou figura à escolha, cortado a laser em madeira com acabamento lixado à mão.', en: 'Icon or figure of your choice, laser-cut wood with a hand-sanded finish.' }
  },
  {
    src: 'img/mecanica-typewriter.jpg',
    title: { pt: 'Mecanica Typewriter', en: 'Typewriter Model' },
    description: { pt: 'Puzzle 3D em madeira, montado peça a peça.', en: '3D wooden puzzle, assembled piece by piece.' }
  },
  {
    src: 'img/preserio-natalino.jpg',
    title: { pt: 'Presépio Natalino em Caixa', en: 'Christmas Nativity Box' },
    description: { pt: 'Presépio com camadas que abrem, cortado e gravado a laser em madeira.', en: 'Layered nativity that opens, laser-cut and engraved wood.' }
  }
];

// As traduções (I18N) vivem em js/i18n.js, carregado antes deste script;
// aqui apenas se consomem via applyLanguage.
var LANG_STORAGE_KEY = 'lasercut-lang';
var activeLang = 'pt';

// Renderiza a grelha da galeria a partir de GALLERY_ITEMS no idioma ativo.
function renderGallery(items, lang) {
  var grid = document.querySelector('#galeria .gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  items.forEach(function (item) {
    var figure = document.createElement('figure');
    figure.className = 'gallery-item';
    var img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title[lang];
    img.loading = 'lazy';
    var caption = document.createElement('figcaption');
    var title = document.createElement('h3');
    title.textContent = item.title[lang];
    var description = document.createElement('p');
    description.textContent = item.description[lang];
    caption.appendChild(title);
    caption.appendChild(description);
    figure.appendChild(img);
    figure.appendChild(caption);
    grid.appendChild(figure);
  });
}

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