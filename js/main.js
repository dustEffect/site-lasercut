// Galeria (ticket 04): bloco de dados único — para adicionar/trocar um
// artigo basta editar este array; a grelha é renderizada a partir dele.
var GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop',
    title: 'Caixa de joias',
    description: 'Contraplacado gravado e cortado a laser, acabamento em cera.'
  },
  {
    src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop',
    title: 'Placa de luz',
    description: 'Acrílico cortado a laser com gravação dupla camada.'
  },
  {
    src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop',
    title: 'Mapa das ilhas',
    description: 'MDF cortado peça a peça e montado à mão em camadas.'
  },
  {
    src: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=800&auto=format&fit=crop',
    title: 'Suporte de utensílios',
    description: 'Bétula encaixada sem cola, cortada num só passo.'
  },
  {
    src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=800&auto=format&fit=crop',
    title: 'Quadro geométrico',
    description: 'Padrão gravado e recortado em contraplacado natural.'
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop',
    title: 'Porta-retratos',
    description: 'Moldura fina cortada a laser, montagem artesanal.'
  }
];

// Renderiza a grelha da galeria a partir de GALLERY_ITEMS.
function renderGallery(items) {
  var grid = document.querySelector('#galeria .gallery-grid');
  if (!grid) return;
  items.forEach(function (item) {
    var figure = document.createElement('figure');
    figure.className = 'gallery-item';
    var img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.loading = 'lazy';
    var caption = document.createElement('figcaption');
    var title = document.createElement('h3');
    title.textContent = item.title;
    var description = document.createElement('p');
    description.textContent = item.description;
    caption.appendChild(title);
    caption.appendChild(description);
    figure.appendChild(img);
    figure.appendChild(caption);
    grid.appendChild(figure);
  });
}
renderGallery(GALLERY_ITEMS);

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