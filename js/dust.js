// Graphic layer 3 — dust drifting in the hero (ticket 09).
//
// Three.js r160 (pinned) as an ES module brought in by dynamic import(): the
// CDN fetch only happens when the hero is seen for the first time, so it
// never competes with the LCP. This file loads as a classic script (not a
// module) so it also works from file://; import() is valid in classic
// scripts and the CDN sends access-control-allow-origin: *. UMD
// (three.min.js) is left out: it is the legacy build, discontinued from
// r150 on.
//
// Degradation: prefers-reduced-motion turns everything off; without WebGL
// (or if the renderer/CDN fail) the hero stays exactly as is, with no
// console errors; the render loop only runs while the hero is visible and
// the page is active.

(function () {
  'use strict';

  var THREE_MODULE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
  var MOBILE_MAX_WIDTH = 768;
  var PARTICLE_COUNT_DESKTOP = 4000;
  var PARTICLE_COUNT_MOBILE = 1000;
  var DUST_COLOR = 0xdcc8aa; // rgba(220, 200, 170) — warm dust/wood tone

  // Field volume in world units around the camera axis (z = 2).
  var BOUNDS = { x: 8, y: 4, zNear: -6, zFar: 1 };

  var hero = document.getElementById('hero');
  if (!hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Probe a WebGL context before hitting the CDN: without a context, no
  // network is spent and the hero is left untouched.
  function webglSupported() {
    try {
      var probe = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
        (probe.getContext('webgl') || probe.getContext('experimental-webgl'))
      );
    } catch (err) {
      return false;
    }
  }

  // Dust field: random positions and velocities; slow, subtle drift — the
  // dust hovers more than it falls, so the vertical component is small and
  // always upward.
  // Soft circular sprite: radial gradient on a 64×64 canvas — no external
  // texture. Without a map, PointsMaterial draws solid squares.
  function makeDustTexture(THREE) {
    var canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    var ctx = canvas.getContext('2d');
    var gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  }

  function createDustField(THREE, count) {
    var positions = new Float32Array(count * 3);
    var velocities = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var i3 = i * 3;
      positions[i3] = (Math.random() * 2 - 1) * BOUNDS.x;
      positions[i3 + 1] = (Math.random() * 2 - 1) * BOUNDS.y;
      positions[i3 + 2] = BOUNDS.zNear + Math.random() * (BOUNDS.zFar - BOUNDS.zNear);
      velocities[i3] = (Math.random() * 2 - 1) * 0.06;
      velocities[i3 + 1] = 0.008 + Math.random() * 0.035;
      velocities[i3 + 2] = (Math.random() * 2 - 1) * 0.02;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var material = new THREE.PointsMaterial({
      color: DUST_COLOR,
      size: 0.03,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.42,
      map: makeDustTexture(THREE), // circular particles instead of squares
      depthWrite: false
    });
    var points = new THREE.Points(geometry, material);
    points.userData.velocities = velocities;
    return points;
  }

  // Advance each particle by its velocity and wrap within the volume: dust
  // leaving one side re-enters on the opposite one, never ending positions.
  function drift(points, delta) {
    var attribute = points.geometry.attributes.position;
    var positions = attribute.array;
    var velocities = points.userData.velocities;
    for (var i = 0; i < positions.length; i += 3) {
      positions[i] += velocities[i] * delta;
      positions[i + 1] += velocities[i + 1] * delta;
      positions[i + 2] += velocities[i + 2] * delta;
      if (positions[i] > BOUNDS.x) positions[i] = -BOUNDS.x;
      else if (positions[i] < -BOUNDS.x) positions[i] = BOUNDS.x;
      if (positions[i + 1] > BOUNDS.y) positions[i + 1] = -BOUNDS.y;
      else if (positions[i + 1] < -BOUNDS.y) positions[i + 1] = BOUNDS.y;
      if (positions[i + 2] > BOUNDS.zFar) positions[i + 2] = BOUNDS.zNear;
      else if (positions[i + 2] < BOUNDS.zNear) positions[i + 2] = BOUNDS.zFar;
    }
    attribute.needsUpdate = true;
  }

  function init(THREE) {
    // Creating the renderer can also fail (WebGL context limit); if it does,
    // the canvas never even enters the hero.
    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    var canvas = renderer.domElement;
    canvas.className = 'hero-dust';
    canvas.setAttribute('aria-hidden', 'true');
    hero.appendChild(canvas);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 50);
    camera.position.z = 2;

    var count = window.innerWidth < MOBILE_MAX_WIDTH ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP;
    var dust = createDustField(THREE, count);
    scene.add(dust);

    function resize() {
      var width = hero.clientWidth;
      var height = hero.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false); // visual size comes from CSS (inset: 0)
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Loop only while the hero is in the viewport and the page is visible.
    var clock = new THREE.Clock();
    var rafId = null;
    var heroVisible = true;

    function renderFrame() {
      rafId = null;
      // Clamped delta: after a long pause the dust doesn't jump.
      var delta = Math.min(clock.getDelta(), 0.1);
      drift(dust, delta);
      renderer.render(scene, camera);
      if (heroVisible && !document.hidden) rafId = requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      if (rafId !== null || !heroVisible || document.hidden) return;
      clock.getDelta(); // discards the idle time
      rafId = requestAnimationFrame(renderFrame);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    var visibilityObserver = new IntersectionObserver(function (entries) {
      heroVisible = entries[entries.length - 1].isIntersecting;
      if (heroVisible) startLoop();
      else stopLoop();
    });
    visibilityObserver.observe(hero);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    startLoop();
  }

  function boot() {
    import(THREE_MODULE_URL).then(function (THREE) {
      try {
        init(THREE);
      } catch (err) {
        // WebGL failed at driver/context-limit level: the hero stays as is.
      }
    }).catch(function () {
      // CDN unavailable: the hero stays as is.
    });
  }

  // The hero is on screen at once, so "seen" alone would start the CDN fetch
  // while the hero image (the LCP) is still downloading: wait for `load`.
  function bootAfterLoad() {
    if (document.readyState === 'complete') boot();
    else window.addEventListener('load', boot);
  }

  // Lazy load: three is only requested once the hero has been seen.
  // Without IntersectionObserver the hero (top of the page) boots directly.
  if ('IntersectionObserver' in window) {
    var booted = false;
    var loadObserver = new IntersectionObserver(function (entries) {
      if (booted) return;
      var visible = entries.some(function (entry) { return entry.isIntersecting; });
      if (!visible) return;
      booted = true;
      loadObserver.disconnect();
      if (webglSupported()) bootAfterLoad();
    });
    loadObserver.observe(hero);
  } else if (webglSupported()) {
    bootAfterLoad();
  }
})();