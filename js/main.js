// Galeria (ticket 04): bloco de dados único — para adicionar/trocar um
// artigo basta editar este array; a grelha é renderizada a partir dele.
// Título e descrição vivem em PT/EN aqui mesmo (ticket 06) para manter o
// bloco de dados como única fonte de verdade.
var GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Caixa de joias', en: 'Jewelry box' },
    description: { pt: 'Contraplacado gravado e cortado a laser, acabamento em cera.', en: 'Laser-engraved and cut plywood, waxed finish.' }
  },
  {
    src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Placa de luz', en: 'Light plate' },
    description: { pt: 'Acrílico cortado a laser com gravação dupla camada.', en: 'Laser-cut acrylic with double-layer engraving.' }
  },
  {
    src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Mapa das ilhas', en: 'Islands map' },
    description: { pt: 'MDF cortado peça a peça e montado à mão em camadas.', en: 'MDF cut piece by piece and hand-assembled in layers.' }
  },
  {
    src: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Suporte de utensílios', en: 'Utensil holder' },
    description: { pt: 'Bétula encaixada sem cola, cortada num só passo.', en: 'Joinery-fit birch, no glue, cut in a single pass.' }
  },
  {
    src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Quadro geométrico', en: 'Geometric artwork' },
    description: { pt: 'Padrão gravado e recortado em contraplacado natural.', en: 'Pattern engraved and cut out in natural plywood.' }
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop',
    title: { pt: 'Porta-retratos', en: 'Photo frame' },
    description: { pt: 'Moldura fina cortada a laser, montagem artesanal.', en: 'Slim laser-cut frame, hand-assembled.' }
  }
];

// Dicionário i18n (ticket 06): textos estáticos do site, PT e EN.
// Os elementos HTML com data-i18n são preenchidos a partir daqui.
var I18N = {
  pt: {
    'hero.tagline': 'Artigos feitos à mão com laser cutting.',
    'hero.gallery': 'Galeria',
    'hero.order': 'Encomendar',
    'sobre.title': 'SOBRE',
    'sobre.p1': 'Cada peça deste estúdio nasce de uma folha de material cortada a laser e acabada à mão. O laser dá a precisão; as mãos dão o carácter — do corte ao polimento, tudo passa por quem faz.',
    'sobre.p2': 'Trabalhamos peças pequenas e intencionais: luminárias, gravuras e objectos que só existem nesta escala. Se algo te chama a atenção, há sempre uma encomenda à espera de acontecer.',
    'galeria.title': 'GALERIA',
    'encomendar.title': 'ENCOMENDAR',
    'encomendar.text': 'Encomendas via Instagram — responde à DM e combinamos tudo.',
    'encomendar.cta': 'ENCOMENDAR',
    'footer.handle': '@dusteffect8080'
  },
  en: {
    'hero.tagline': 'Handcrafted pieces made with laser cutting.',
    'hero.gallery': 'Gallery',
    'hero.order': 'Order',
    'sobre.title': 'ABOUT',
    'sobre.p1': 'Every piece in this studio begins as a sheet of material cut by laser and finished by hand. The laser gives precision; the hands give character — from cutting to polishing, everything passes through the maker.',
    'sobre.p2': 'We make small, intentional pieces: lamps, engravings and objects that only exist at this scale. If something catches your eye, there is always an order waiting to happen.',
    'galeria.title': 'GALLERY',
    'encomendar.title': 'ORDER',
    'encomendar.text': 'Orders via Instagram — reply to the DM and we sort everything out.',
    'encomendar.cta': 'ORDER NOW',
    'footer.handle': '@dusteffect8080'
  }
};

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
  } catch (e) { /* storage indisponível: troca continua a funcionar na sessão */ }
}

document.getElementById('lang-toggle').addEventListener('click', function () {
  applyLanguage(activeLang === 'pt' ? 'en' : 'pt');
});

// Idioma por defeito PT; a preferência guardada aplica-se na próxima visita.
var storedLang = null;
try {
  storedLang = localStorage.getItem(LANG_STORAGE_KEY);
} catch (e) { /* storage indisponível: fica PT */ }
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