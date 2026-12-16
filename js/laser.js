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

  var DURATION_MS = 9000;
  var FILL_START = 0.45; // fill começa aos 45% e ganha força ao longo do resto
  var FILL_RAMP = 0.55; // fração da animação sobre a qual o fill sobe de 0 a 1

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

  // Velocidade constante: o laser é uma máquina, não uma easing curve —
  // e linear mantém o traço legível do início ao fim.

  function run() {
    var start = null;
    tip.style.opacity = '1';

    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / DURATION_MS, 1);
      var e = p; // linear (ver comentário de easeInOutQuad removido)
      stroke.style.strokeDashoffset = String(total * (1 - e));
      var pt = stroke.getPointAtLength(total * e);
      tip.setAttribute('cx', String(pt.x));
      tip.setAttribute('cy', String(pt.y));
      // Fill sobe de 0 a 1 entre FILL_START e FILL_START + FILL_RAMP.
      stroke.style.fillOpacity = String(Math.min(Math.max((p - FILL_START) / FILL_RAMP, 0), 1));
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