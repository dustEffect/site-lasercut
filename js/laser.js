// Camada 4 — laser a gravar o contorno do título do hero (ticket 10).
//
// O <h1> do hero contém dois SVGs (SLOW CUT / ATELIER) com os paths da
// Cormorant Garamond Medium (gerados offline). Em desktop alinham-se numa
// linha; abaixo de 600px empilham. Sem JS (ou com prefers-reduced-motion)
// o título aparece já desenhado e preenchido — este ficheiro só adiciona a
// animação: os contornos desenham-se em paralelo via stroke-dashoffset, um
// círculo âmbar com glow segue a ponta de cada path (getPointAtLength) e o
// fill aparece a partir de 45%. Dispara uma vez, quando o hero é visto.

(function () {
  'use strict';

  var DURATION_MS = 9000;
  var FILL_START = 0.45; // fill começa aos 45% e ganha força ao longo do resto
  var FILL_RAMP = 0.55; // fração da animação sobre a qual o fill sobe de 0 a 1

  var hero = document.getElementById('hero');
  var strokes = document.querySelectorAll('.laser-title-stroke');
  var tips = document.querySelectorAll('.laser-tip');
  if (!hero || !strokes.length || strokes.length !== tips.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  // Cada path tem o seu comprimento total para o dash e a ponta.
  var totals = [];
  strokes.forEach(function (stroke) {
    var total = stroke.getTotalLength();
    totals.push(total);
    // Estado "por gravar": contour invisível, fill desligado. Tudo é feito em
    // inline styles para o HTML estático continuar a mostrar o título final.
    stroke.style.strokeDasharray = total + ' ' + total;
    stroke.style.strokeDashoffset = String(total);
    stroke.style.fillOpacity = '0';
  });

  // Velocidade constante: o laser é uma máquina, não uma easing curve —
  // e linear mantém o traço legível do início ao fim.
  function run() {
    var start = null;
    tips.forEach(function (tip) { tip.style.opacity = '1'; });

    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / DURATION_MS, 1);
      var e = p; // linear
      var fillOpacity = String(Math.min(Math.max((p - FILL_START) / FILL_RAMP, 0), 1));
      strokes.forEach(function (stroke, i) {
        stroke.style.strokeDashoffset = String(totals[i] * (1 - e));
        var pt = stroke.getPointAtLength(totals[i] * e);
        tips[i].setAttribute('cx', String(pt.x));
        tips[i].setAttribute('cy', String(pt.y));
        stroke.style.fillOpacity = fillOpacity;
      });
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        // Estado final limpo: sem dash nem ponta; o CSS/atributos base ficam.
        tips.forEach(function (tip) { tip.style.opacity = '0'; });
        strokes.forEach(function (stroke) {
          stroke.style.strokeDasharray = 'none';
          stroke.style.fillOpacity = '1';
        });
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