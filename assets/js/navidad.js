/* ==========================================================================
   NAVIDAD.JS — Temporada navideña (copos de nieve + botón de WhatsApp)
   - Solo se activa entre FECHA_INICIO y FECHA_FIN: en enero se apaga sola,
     sin tener que borrar nada.
   - La nieve es una capa transparente: no bloquea clics ni botones.
   - Respeta "reducir movimiento" del sistema (sin nieve ni animaciones).
   - El botón de WhatsApp conserva su número y mensaje por página
     (los arma whatsapp-float.js); aquí solo se cambia su apariencia.
   ========================================================================== */
(function () {
  var FECHA_INICIO = new Date(2026, 11, 1);        // 1 dic 2026
  var FECHA_FIN    = new Date(2027, 0, 6, 23, 59);  // 6 ene 2027
  var hoy = new Date();
  if (hoy < FECHA_INICIO || hoy > FECHA_FIN) return;

  document.documentElement.classList.add('temporada-navidad');

  /* ------------------------------------------------------------------------
     1) Botón de WhatsApp con gorro navideño
     ------------------------------------------------------------------------ */
  var btn = document.querySelector('[data-whatsapp-float]');
  if (btn) {
    // Ruta de la imagen relativa al propio script (funciona en cualquier página)
    var script = document.currentScript;
    var base = script ? script.src.replace(/js\/navidad\.js.*$/, '') : 'assets/';

    btn.classList.add('whatsapp-float--xmas');
    btn.innerHTML =
      '<span class="wa-tip" aria-hidden="true">🎄 Felices fiestas<br><b>¡Empieza 2027 hablando inglés!</b></span>' +
      '<img src="' + base + 'images/whatsapp-navidad.png" alt="" width="76" height="76">' +
      '<svg class="wa-gift" viewBox="0 0 40 40" aria-hidden="true">' +
        '<rect x="5" y="16" width="30" height="20" rx="2" fill="#0C64A3"/>' +
        '<rect x="3" y="11" width="34" height="8" rx="2" fill="#4C8FC7"/>' +
        '<rect x="17" y="11" width="6" height="25" fill="#e0b84a"/>' +
        '<path d="M20 11 C14 2 6 6 11 11 Z M20 11 C26 2 34 6 29 11 Z" fill="#e0b84a"/>' +
        '<rect x="5" y="19" width="30" height="2" fill="#000" opacity="0.15"/>' +
      '</svg>' +
      '<span class="wa-spark wa-spark--1" aria-hidden="true">✦</span>' +
      '<span class="wa-spark wa-spark--2" aria-hidden="true">✦</span>';
  }

  /* ------------------------------------------------------------------------
     2) Copos de nieve hexagonales (canvas ligero, mismo de Boutique Garcia)
     ------------------------------------------------------------------------ */
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  var ctx = c.getContext('2d');
  c.setAttribute('aria-hidden', 'true');
  c.className = 'nieve-canvas';
  document.body.appendChild(c);

  var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  // Sprite de copo: 6 brazos con 2 pares de ramitas. Contorno azul suave
  // para que se vea también sobre las secciones blancas del sitio.
  function crearSprite(r) {
    var s = document.createElement('canvas');
    var t = Math.ceil(r * 2 + 6);
    s.width = s.height = t * dpr;
    var g = s.getContext('2d');
    g.scale(dpr, dpr);
    g.translate(t / 2, t / 2);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = Math.max(0.9, r / 7);
    g.lineCap = 'round';
    g.shadowColor = 'rgba(12,100,163,0.7)';
    g.shadowBlur = 2;
    for (var k = 0; k < 6; k++) {
      g.save();
      g.rotate(k * Math.PI / 3);
      g.beginPath();
      g.moveTo(0, 0); g.lineTo(0, -r);
      g.moveTo(0, -r * 0.45); g.lineTo(-r * 0.25, -r * 0.65);
      g.moveTo(0, -r * 0.45); g.lineTo(r * 0.25, -r * 0.65);
      g.moveTo(0, -r * 0.7);  g.lineTo(-r * 0.17, -r * 0.85);
      g.moveTo(0, -r * 0.7);  g.lineTo(r * 0.17, -r * 0.85);
      g.stroke();
      g.restore();
    }
    return { img: s, t: t };
  }
  var SPRITES = [3, 4.5, 6, 8].map(crearSprite);

  var N = W < 600 ? 35 : 75;   // menos copos en celular = menos batería
  var flakes = [];
  for (var i = 0; i < N; i++) {
    var sp = SPRITES[Math.floor(Math.random() * SPRITES.length)];
    flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      v: (0.4 + Math.random() * 1.1) * (0.6 + sp.t / 25),
      d: Math.random() * 6.28,
      a: Math.random() * 6.28,
      va: (Math.random() - 0.5) * 0.02,
      sp: sp
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.d += 0.012; f.x += Math.sin(f.d) * 0.45; f.a += f.va;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.a);
      ctx.drawImage(f.sp.img, -f.sp.t / 2, -f.sp.t / 2, f.sp.t, f.sp.t);
      ctx.restore();
    }
    requestAnimationFrame(draw);   // se pausa solo con la pestaña oculta
  }
  draw();
})();
