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

// Dicionário i18n (ticket 06): textos estáticos do site, PT e EN.
// Os elementos HTML com data-i18n são preenchidos a partir daqui.
var I18N = {
  pt: {
    'hero.tagline': 'Artigos feitos à mão com laser cutting.',
    'hero.gallery': 'Galeria',
    'hero.order': 'Encomendar',
    'sobre.title': 'SOBRE',
    'sobre.p1': 'Cada peça deste atelier é cortada a laser e acabada à mão, sem atalhos. Trabalhamos com pausa e atenção: arestas lixadas uma a uma, materiais escolhidos e tratados com cuidado, pormenor por pormenor — é aí que mora a diferença entre um objeto e uma lembrança.',
    'sobre.p2': 'Tudo está sempre pronto para personalização: nomes, datas, frases e ícones gravados à medida. Trazes a ideia, nós damos-lhe forma em madeira.',
    'sobre.p3': 'E quando a ocasião pede mais do que uma peça — ofertas de casamento, batizados, presentes de empresa — escalamos a produção sem perder o cuidado de cada detalhe. Cada peça sai daqui como se fosse a única.',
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
    'sobre.p1': 'Every piece in this atelier is laser-cut and finished by hand, no shortcuts. We work with pause and attention: edges sanded one by one, materials chosen and treated with care, detail by detail — that is where the difference between an object and a keepsake lives.',
    'sobre.p2': 'Everything is always ready for personalization: names, dates, phrases and icons engraved to order. You bring the idea, we shape it in wood.',
    'sobre.p3': 'And when the occasion calls for more than one piece — wedding favours, baptisms, corporate gifts — we scale production without losing the care in every detail. Each piece leaves here as if it were the only one.',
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