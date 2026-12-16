// Camada gráfica 3 — poeira a flutuar no hero (ticket 09).
//
// Three.js r160 (pinado) como ES module trazido por import() dinâmico: o
// fetch do CDN só acontece quando o hero é visto uma primeira vez, para não
// competir com o LCP. Este ficheiro é carregado como script clássico (não
// module) para funcionar também a partir de file://; import() é válido em
// scripts clássicos e o CDN manda access-control-allow-origin: *. UMD
// (three.min.js) fica de fora: é o build legado, descontinuado a partir da
// r150.
//
// Degradação: prefers-reduced-motion desliga tudo; sem WebGL (ou se o
// renderer/CDN falharem) o hero fica exatamente como está, sem erros na
// consola; o render loop só corre com o hero visível e a página ativa.

(function () {
  'use strict';

  var THREE_MODULE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
  var MOBILE_MAX_WIDTH = 768;
  var PARTICLE_COUNT_DESKTOP = 4000;
  var PARTICLE_COUNT_MOBILE = 1000;
  var DUST_COLOR = 0xdcc8aa; // rgba(220, 200, 170) — tom quente de poeira/madeira

  // Volume do campo em unidades de mundo, à volta do eixo da câmara (z = 2).
  var BOUNDS = { x: 8, y: 4, zNear: -6, zFar: 1 };

  var hero = document.getElementById('hero');
  if (!hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Sonda um contexto WebGL antes de pedir o CDN: sem contexto, nem se gasta
  // rede nem se toca no hero.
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

  // Campo de poeira: posições e velocidades aleatórias; drift lento e
  // subtil — a poeira paira mais do que cai, por isso a componente vertical
  // é pequena e sempre ascendente.
  // Sprite circular suave: gradiente radial num canvas 64×64 — sem texture
  // externa. Sem map, o PointsMaterial desenha quadrados sólidos.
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
      opacity: 0.35,
      map: makeDustTexture(THREE), // partículas circulares em vez de quadrados
      depthWrite: false
    });
    var points = new THREE.Points(geometry, material);
    points.userData.velocities = velocities;
    return points;
  }

  // Avança cada partícula pela sua velocidade e faz wrap no volume: a poeira
  // que sai de um lado reentra pelo oposto, sem nunca acabar as posições.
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
    // A criação do renderer também pode falhar (limite de contextos WebGL);
    // se falhar, o canvas nem chega a entrar no hero.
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
      renderer.setSize(width, height, false); // o tamanho visual vem do CSS (inset: 0)
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Loop só enquanto o hero está no viewport e a página está visível.
    var clock = new THREE.Clock();
    var rafId = null;
    var heroVisible = true;

    function renderFrame() {
      rafId = null;
      // Delta limitado: depois de uma pausa longa a poeira não dá um salto.
      var delta = Math.min(clock.getDelta(), 0.1);
      drift(dust, delta);
      renderer.render(scene, camera);
      if (heroVisible && !document.hidden) rafId = requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      if (rafId !== null || !heroVisible || document.hidden) return;
      clock.getDelta(); // descarta o tempo parado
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
        // WebGL falhou ao nível do driver/limite de contextos: o hero fica como está.
      }
    }).catch(function () {
      // CDN indisponível: o hero fica como está.
    });
  }

  // Carregamento lazy: o three só é pedido quando o hero é visto uma vez.
  // Sem IntersectionObserver o hero (topo da página) arranca diretamente.
  if ('IntersectionObserver' in window) {
    var booted = false;
    var loadObserver = new IntersectionObserver(function (entries) {
      if (booted) return;
      var visible = entries.some(function (entry) { return entry.isIntersecting; });
      if (!visible) return;
      booted = true;
      loadObserver.disconnect();
      if (webglSupported()) boot();
    });
    loadObserver.observe(hero);
  } else if (webglSupported()) {
    boot();
  }
})();