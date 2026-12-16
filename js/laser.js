// Camada 4 — laser a gravar o contorno do título do hero (ticket 10).
//
// O <h1> do hero contém um SVG com o path de "SLOW CUT ATELIER" (Cormorant
// Garamond Medium, gerado offline). Sem JS (ou com prefers-reduced-motion)
// o título aparece já desenhado e preenchido — este ficheiro só adiciona a
// animação: o contorno desenha-se traço a traço via stroke-dashoffset, um
// círculo âmbar com glow segue a ponta do traço (getPointAtLength) e o
// fill aparece nos últimos 25%. Dispara uma vez, quando o hero é visto.

(function () {
  'use strict';

  var DURATION_MS = 2800;
  var FILL_START = 0.75; // fill só aparece a partir de 75% do desenho

  var hero = document.getElementById('hero');
  var stroke = document.querySelector('.laser-title-stroke');
  var tip = document.querySelector('.laser-tip');
  if (!hero || !stroke || !tip) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  var total = stroke.getTotalLength();

  // Estado "por gravar": contour invisível, fill desligado. Tudo é feito em
  // inline styles para o HTML estático continuar a mostrar o título final.
  stroke.style.strokeDasharray = total + ' ' + total;
  stroke.style.strokeDashoffset = String(total);
  stroke.style.fillOpacity = '0';

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function run() {
    var start = null;
    tip.style.opacity = '1';

    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / DURATION_MS, 1);
      var e = easeInOutQuad(p);
      stroke.style.strokeDashoffset = String(total * (1 - e));
      var pt = stroke.getPointAtLength(total * e);
      tip.setAttribute('cx', String(pt.x));
      tip.setAttribute('cy', String(pt.y));
      stroke.style.fillOpacity = p > FILL_START ? String((p - FILL_START) / (1 - FILL_START)) : '0';
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        // Estado final limpo: sem dash nem ponta; o CSS/atributos base ficam.
        tip.style.opacity = '0';
        stroke.style.strokeDasharray = 'none';
        stroke.style.fillOpacity = '1';
      }
    }
    requestAnimationFrame(frame);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        observer.disconnect();
        run();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(hero);
})();