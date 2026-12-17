// Layer 4 — laser engraving the hero title outline (ticket 10).
//
// The hero <h1> contains two SVGs (SLOW CUT / ATELIER) with the Cormorant
// Garamond Medium paths (generated offline). On desktop they align in one
// line; below 600px they stack. Without JS (or with prefers-reduced-motion)
// the title appears already drawn and filled — this file only adds the
// animation: the outlines draw in parallel via stroke-dashoffset, an amber
// glow circle follows each path's tip (getPointAtLength), and the fill
// fades in from 45%. Fires once, when the hero is seen.

(function () {
  'use strict';

  var DURATION_MS = 9000;
  var FILL_START = 0.45; // fill starts at 45% and ramps over the rest
  var FILL_RAMP = 0.55; // fraction of the animation over which the fill rises from 0 to 1

  var hero = document.getElementById('hero');
  var strokes = document.querySelectorAll('.laser-title-stroke');
  var tips = document.querySelectorAll('.laser-tip');
  if (!hero || !strokes.length || strokes.length !== tips.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  // Each path stores its total length for the dash and the tip.
  var totals = [];
  strokes.forEach(function (stroke) {
    var total = stroke.getTotalLength();
    totals.push(total);
    // "Not yet engraved" state: invisible contour, fill off. Everything is
    // done via inline styles so the static HTML keeps showing the final title.
    stroke.style.strokeDasharray = total + ' ' + total;
    stroke.style.strokeDashoffset = String(total);
    stroke.style.fillOpacity = '0';
  });

  // Constant speed: the laser is a machine, not an easing curve —
  // linear keeps the stroke readable from start to finish.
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
        // Clean final state: no dash, no tip; base CSS/attributes remain.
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