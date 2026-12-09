(function () {
  var FECHA_INICIO = new Date(2026, 11, 1);        // 1 dic 2026
  var FECHA_FIN    = new Date(2027, 0, 6, 23, 59);  // 6 ene 2027
  var hoy = new Date();
  if (hoy < FECHA_INICIO || hoy > FECHA_FIN) return;
  document.documentElement.classList.add('temporada-navidad');

  var script = document.currentScript;
  var base = script ? script.src.replace(/js\/navidad\.js.*$/, '') : 'assets/';

  // 1) Boton de WhatsApp con gorro navideno
  var btn = document.querySelector('[data-whatsapp-float]');
  if (btn) {
    btn.classList.add('whatsapp-float--xmas');
    btn.innerHTML =
      '<span class="wa-tip" aria-hidden="true">\uD83C\uDF84 Felices fiestas<br><b>\u00A1Empieza 2027 hablando ingl\u00E9s!</b></span>' +
      '<img src="' + base + 'images/whatsapp-navidad.png" alt="" width="76" height="76">' +
      '<svg class="wa-gift" viewBox="0 0 40 40" aria-hidden="true">' +
        '<rect x="5" y="16" width="30" height="20" rx="2" fill="#0C64A3"/>' +
        '<rect x="3" y="11" width="34" height="8" rx="2" fill="#4C8FC7"/>' +
        '<rect x="17" y="11" width="6" height="25" fill="#e0b84a"/>' +
        '<path d="M20 11 C14 2 6 6 11 11 Z M20 11 C26 2 34 6 29 11 Z" fill="#e0b84a"/>' +
        '<rect x="5" y="19" width="30" height="2" fill="#000" opacity="0.15"/>' +
      '</svg>' +
      '<span class="wa-spark wa-spark--1" aria-hidden="true">\u2726</span>' +
      '<span class="wa-spark wa-spark--2" aria-hidden="true">\u2726</span>';
  }

  // Video del inicio con gorro y arbol (solo existe en index.html)
  var hv = document.querySelector('.hero-video');
  if (hv) {
    hv.setAttribute('poster', base + 'images/hero/hero-navidad-poster.jpg');
    hv.setAttribute('data-fallback', base + 'video/hero-navidad-anim.webp');
    var srcV = hv.querySelector('source');
    if (srcV) { srcV.setAttribute('src', base + 'video/hero-navidad.mp4'); hv.load(); }
  }

  // 2) Copos de nieve hexagonales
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

  var N = W < 600 ? 35 : 75;
  var flakes = [];
  for (var i = 0; i < N; i++) {
    var sp = SPRITES[Math.floor(Math.random() * SPRITES.length)];
    flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      v: (0.4 + Math.random() * 1.1) * (0.6 + sp.t / 25),
      d: Math.random() * 6.28, a: Math.random() * 6.28,
      va: (Math.random() - 0.5) * 0.02, sp: sp

$repo = "$HOME\Documents\business-english-course"
$utf8 = New-Object System.Text.UTF8Encoding($false)
$js = @'
(function () {
  var FECHA_INICIO = new Date(2026, 11, 1);        // 1 dic 2026
  var FECHA_FIN    = new Date(2027, 0, 6, 23, 59);  // 6 ene 2027
  var hoy = new Date();
  if (hoy < FECHA_INICIO || hoy > FECHA_FIN) return;
  document.documentElement.classList.add('temporada-navidad');

  var script = document.currentScript;
  var base = script ? script.src.replace(/js\/navidad\.js.*$/, '') : 'assets/';

  // 1) Boton de WhatsApp con gorro navideno
  var btn = document.querySelector('[data-whatsapp-float]');
  if (btn) {
    btn.classList.add('whatsapp-float--xmas');
    btn.innerHTML =
      '<span class="wa-tip" aria-hidden="true">\uD83C\uDF84 Felices fiestas<br><b>\u00A1Empieza 2027 hablando ingl\u00E9s!</b></span>' +
      '<img src="' + base + 'images/whatsapp-navidad.png" alt="" width="76" height="76">' +
      '<svg class="wa-gift" viewBox="0 0 40 40" aria-hidden="true">' +
        '<rect x="5" y="16" width="30" height="20" rx="2" fill="#0C64A3"/>' +
        '<rect x="3" y="11" width="34" height="8" rx="2" fill="#4C8FC7"/>' +
        '<rect x="17" y="11" width="6" height="25" fill="#e0b84a"/>' +
        '<path d="M20 11 C14 2 6 6 11 11 Z M20 11 C26 2 34 6 29 11 Z" fill="#e0b84a"/>' +
        '<rect x="5" y="19" width="30" height="2" fill="#000" opacity="0.15"/>' +
      '</svg>' +
      '<span class="wa-spark wa-spark--1" aria-hidden="true">\u2726</span>' +
      '<span class="wa-spark wa-spark--2" aria-hidden="true">\u2726</span>';
  }

  // Video del inicio con gorro y arbol (solo existe en index.html)
  var hv = document.querySelector('.hero-video');
  if (hv) {
    hv.setAttribute('poster', base + 'images/hero/hero-navidad-poster.jpg');
    hv.setAttribute('data-fallback', base + 'video/hero-navidad-anim.webp');
    var srcV = hv.querySelector('source');
    if (srcV) { srcV.setAttribute('src', base + 'video/hero-navidad.mp4'); hv.load(); }
  }

  // 2) Copos de nieve hexagonales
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

  var N = W < 600 ? 35 : 75;
  var flakes = [];
  for (var i = 0; i < N; i++) {
    var sp = SPRITES[Math.floor(Math.random() * SPRITES.length)];
    flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      v: (0.4 + Math.random() * 1.1) * (0.6 + sp.t / 25),
      d: Math.random() * 6.28, a: Math.random() * 6.28,
      va: (Math.random() - 0.5) * 0.02, sp: sp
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
    requestAnimationFrame(draw);
  }
  draw();
})();