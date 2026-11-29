// El cielo de ALBE: vuelo en primera persona sobre un mar de nubes rosadas (canvas 2D).
(function () {
  'use strict';

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  // Mota de nube: círculos suaves que se funden, cara iluminada arriba y panza rosada abajo.
  function makePuff(W, H, n, belly) {
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var blobs = [];
    for (var i = 0; i < n; i++) {
      var u = (i + .5) / n;
      var mid = 1 - Math.abs(u - .5) * 2;                     // más alto en el centro
      var r = H * (.24 + .22 * mid) * rnd(.9, 1.1);
      blobs.push({ x: W * (.12 + .76 * u) + rnd(-.04, .04) * W, y: H * .72 - mid * H * .26 * rnd(.7, 1.1), r: r });
    }
    for (var k = 0; k < 3; k++) blobs.push({ x: W * rnd(.3, .7), y: H * rnd(.4, .55), r: H * rnd(.26, .34) });
    blobs.forEach(function (b) {
      var gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      gr.addColorStop(0, 'rgba(255,251,250,1)');
      gr.addColorStop(.6, 'rgba(255,250,249,.92)');
      gr.addColorStop(.85, 'rgba(253,244,246,.45)');
      gr.addColorStop(1, 'rgba(253,244,246,0)');
      g.fillStyle = gr;
      g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.2832); g.fill();
    });
    // luz desde arriba: un brillo suave sobre la cresta
    g.globalCompositeOperation = 'source-atop';
    var lt = g.createRadialGradient(W * .45, H * .1, 0, W * .45, H * .1, W * .5);
    lt.addColorStop(0, 'rgba(255,255,255,.6)'); lt.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = lt; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-atop';
    var sh = g.createLinearGradient(0, H * .35, 0, H);
    sh.addColorStop(0, 'rgba(216,143,169,0)');
    sh.addColorStop(.55, 'rgba(216,143,169,' + belly * .35 + ')');
    sh.addColorStop(1, 'rgba(201,123,151,' + belly + ')');
    g.fillStyle = sh; g.fillRect(0, 0, W, H);
    return c;
  }

  // Burbuja brillante de la marca.
  function makeBubble(S, sage) {
    var c = document.createElement('canvas'); c.width = c.height = S;
    var g = c.getContext('2d'), r = S / 2 - 1, m = S / 2;
    var body = g.createRadialGradient(m * .9, m * 1.05, r * .1, m, m, r);
    if (sage) {
      body.addColorStop(0, 'rgba(226,224,212,.55)'); body.addColorStop(.75, 'rgba(198,195,176,.8)'); body.addColorStop(1, 'rgba(166,163,141,.95)');
    } else {
      body.addColorStop(0, 'rgba(241,198,212,.5)'); body.addColorStop(.75, 'rgba(226,160,184,.82)'); body.addColorStop(1, 'rgba(201,123,151,.96)');
    }
    g.fillStyle = body; g.beginPath(); g.arc(m, m, r, 0, 6.2832); g.fill();
    var hi = g.createRadialGradient(m * .66, m * .56, 0, m * .66, m * .56, r * .55);
    hi.addColorStop(0, 'rgba(255,255,255,.95)'); hi.addColorStop(.35, 'rgba(255,255,255,.35)'); hi.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = hi; g.beginPath(); g.arc(m, m, r, 0, 6.2832); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = S * .025;
    g.beginPath(); g.arc(m, m, r * .78, 3.6, 4.4); g.stroke();
    return c;
  }

  // Disposición de la nube grande que se abre en cada apartado (x, y, tamaño relativos).
  var BIG = [
    [-.46, .06, .3], [-.32, -.04, .36], [-.18, -.12, .4], [-.06, .02, .34], [-.38, .14, .3], [-.2, .12, .32],
    [.46, .05, .3], [.33, -.06, .37], [.19, -.13, .42], [.06, -.02, .35], [.37, .15, .3], [.2, .11, .33],
    [-.02, .16, .3], [.02, -.18, .32]
  ];

  function Sky(canvas) {
    this.c = canvas;
    this.g = canvas.getContext('2d');
    this.small = innerWidth < 900;
    var nP = this.small ? 5 : 7;
    this.puffs = [];
    for (var i = 0; i < nP; i++) this.puffs.push(makePuff(this.small ? 280 : 360, this.small ? 140 : 180, 4 + (i % 3), .34 + (i % 3) * .05));
    this.bubbleImg = [makeBubble(this.small ? 96 : 128, false), makeBubble(this.small ? 96 : 128, true)];

    this.R = 36;                                   // profundidad del mar de nubes
    var N = this.small ? 62 : 104;
    this.deck = [];
    for (var d = 0; d < N; d++) this.deck.push(this.spawnDeck(rnd(0, this.R)));
    this.wisps = [];
    for (var w = 0; w < (this.small ? 7 : 11); w++) {
      var side = w % 2 ? 1 : -1;
      this.wisps.push({ z0: rnd(0, this.R), x: side * rnd(2.2, 7), y: rnd(1.9, 3.6), s: rnd(1.6, 2.8), v: w % nP, a: rnd(.55, .85) });
    }
    this.bubbles = [];
    for (var b = 0; b < (this.small ? 7 : 11); b++) {
      var sd = b % 2 ? 1 : -1;
      this.bubbles.push({ z0: rnd(0, this.R), x: sd * rnd(.7, 4.2), y: rnd(1.1, 2.4), s: rnd(.09, .22), ph: rnd(0, 6.28), sage: Math.random() < .2 ? 1 : 0 });
    }
    this.resize();
  }

  Sky.prototype.spawnDeck = function (z0) {
    var u = Math.random() * 2 - 1;
    return { z0: z0, xu: (u < 0 ? -1 : 1) * Math.pow(Math.abs(u), 1.35), s: rnd(.9, 1.7), v: (Math.random() * 7) | 0, lift: rnd(-.08, .12), seen: -1 };
  };

  Sky.prototype.resize = function () {
    var w = this.c.clientWidth || innerWidth, h = this.c.clientHeight || innerHeight;
    var dpr = Math.min(devicePixelRatio || 1, w < 900 ? 1.5 : 1.75);
    this.w = w; this.h = h; this.dpr = dpr;
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr);
    this.hy = h * (w < 900 ? .6 : .58);           // línea del horizonte
    this.f = Math.max(h, w * .55) * .8;           // distancia focal

    // fondo pintado una vez: cielo, resplandor del horizonte y lomo del mar de nubes
    var pad = 60;
    var bg = document.createElement('canvas'); bg.width = Math.round(w * dpr); bg.height = Math.round((h + pad * 2) * dpr);
    var g = bg.getContext('2d'); g.scale(dpr, dpr);
    var hy = this.hy + pad;
    var sky = g.createLinearGradient(0, 0, 0, h + pad * 2);
    sky.addColorStop(0, '#D9A0B6');
    sky.addColorStop(hy / (h + pad * 2) * .55, '#E8B8C8');
    sky.addColorStop(hy / (h + pad * 2) - .01, '#FBE8EC');
    sky.addColorStop(hy / (h + pad * 2), '#FFF5F2');
    sky.addColorStop(Math.min(.99, hy / (h + pad * 2) + .06), '#F3D2DC');
    sky.addColorStop(1, '#DCA0B5');
    g.fillStyle = sky; g.fillRect(0, 0, w, h + pad * 2);
    var sun = g.createRadialGradient(w / 2, hy, 0, w / 2, hy, Math.max(w, h * .8) * .5);
    sun.addColorStop(0, 'rgba(255,250,246,.95)'); sun.addColorStop(.25, 'rgba(255,246,244,.45)'); sun.addColorStop(1, 'rgba(255,246,244,0)');
    g.fillStyle = sun; g.fillRect(0, 0, w, h + pad * 2);
    this.bg = bg; this.pad = pad;
  };

  // t: segundos · cam: avance acumulado · vel: velocidad · clouds: [{p, last}]
  Sky.prototype.draw = function (t, cam, vel, clouds) {
    var g = this.g, w = this.w, h = this.h, dpr = this.dpr, R = this.R;
    var speed = Math.min(1, Math.abs(vel) / 2400);
    var bob = Math.sin(t * .7) * 5 + Math.sin(t * .23) * 3;
    var hy = this.hy + bob + speed * 14;
    var f = this.f * (1 - speed * .1);
    var camY = 1;
    var camX = Math.sin(t * .11) * .12;
    var roll = Math.sin(t * .31) * .0045;

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.drawImage(this.bg, 0, -this.pad + bob + speed * 14, w, h + this.pad * 2);

    g.save();
    g.translate(w / 2, hy); g.rotate(roll); g.translate(-w / 2, -hy);

    // mar de nubes: de lejos a cerca
    var list = this.deck, i, p, zr;
    for (i = 0; i < list.length; i++) {
      p = list[i];
      zr = ((p.z0 - cam) % R + R) % R + .35;
      if (p.seen >= 0 && zr > p.seen + R * .5) {      // la nube pasó: renace al fondo con otra forma
        var n = this.spawnDeck(p.z0); p.xu = n.xu; p.s = n.s; p.v = n.v; p.lift = n.lift;
      }
      p.seen = zr; p.zr = zr;
    }
    list.sort(function (a, b) { return b.zr - a.zr; });
    var spread = (w / 2) / f * R * 1.15;
    for (i = 0; i < list.length; i++) {
      p = list[i]; zr = p.zr;
      var k = f / zr;
      var x = p.xu * spread;
      var sx = w / 2 + (x - camX) * k;
      var sz = p.s * k;
      if (sx + sz < 0 || sx - sz > w) continue;
      var sy = hy + (camY - p.lift) * k;
      if (sy - sz * .5 > h) continue;
      var a = smooth(R, R * .72, zr) * smooth(.35, 1.1, zr);
      if (a <= .01) continue;
      g.globalAlpha = a;
      g.drawImage(this.puffs[p.v % this.puffs.length], sx - sz, sy - sz * .62, sz * 2, sz);
    }

    // nubes altas a los lados: pasan por encima al avanzar
    for (i = 0; i < this.wisps.length; i++) {
      p = this.wisps[i];
      zr = ((p.z0 - cam * 1.1) % R + R) % R + .5;
      var kk = f / zr;
      var a2 = smooth(R, R * .6, zr) * smooth(.5, 2.2, zr) * p.a;
      if (a2 <= .01) continue;
      var s2 = p.s * kk;
      g.globalAlpha = a2;
      g.drawImage(this.puffs[p.v % this.puffs.length], w / 2 + (p.x - camX) * kk - s2, hy - (p.y - camY) * kk - s2 * .5, s2 * 2, s2);
    }

    g.restore();

    // la nube grande de cada apartado: se acerca, se abre en dos y la atravesamos
    for (var c = 0; c < clouds.length; c++) this.bigCloud(clouds[c], t, hy);

    // burbujas de la marca flotando cerca (se retiran cuando se lee un apartado)
    this.q = (this.q || 0) + ((this.quiet ? 1 : 0) - (this.q || 0)) * .08;
    var keep = 1 - this.q;
    for (i = 0; i < this.bubbles.length; i++) {
      p = this.bubbles[i];
      zr = ((p.z0 - cam * .9) % R + R) % R + .4;
      var kb = f / zr;
      var ab = smooth(R * .8, R * .45, zr) * smooth(.4, 1.4, zr);
      if (ab <= .01) continue;
      var sb = p.s * kb;
      var bx = w / 2 + (p.x - camX) * kb + Math.sin(t * .5 + p.ph) * 6;
      var by = hy - (p.y + Math.sin(t * .4 + p.ph) * .05 - camY) * kb;
      if (keep < .02) continue;
      g.globalAlpha = ab * .9 * keep;
      g.drawImage(this.bubbleImg[p.sage], bx - sb, by - sb, sb * 2, sb * 2);
    }
    g.globalAlpha = 1;
  };

  Sky.prototype.bigCloud = function (st, t, hy) {
    var g = this.g, w = this.w, h = this.h;
    var A = st.last ? .4 : .3, B = st.last ? .6 : .44, C = .8;
    var p = st.p;
    var a = clamp(p / A, 0, 1);
    var open = clamp((p - A * .82) / (B - A * .82), 0, 1);
    var thru = st.last ? 0 : clamp((p - C) / (1 - C), 0, 1);
    var ea = a * a * (3 - 2 * a);
    var eo = 1 - Math.pow(1 - open, 3);
    var zc = 14 - 13 * ea;                          // se acerca desde el fondo
    var scale = 1 / zc;
    var Wc = Math.min(w * (w < 900 ? 1.5 : .95), 1100) * scale * (1 + thru * 1.2);
    var cx = w / 2;
    var cy = hy - 6 + (h * .5 - hy + 6) * ea;
    var alpha = smooth(0, .35, a) * (1 - thru);
    if (alpha <= .01) return;
    var part = eo * (w * .5 + Wc * .2) + thru * w * .5;
    for (var i = 0; i < BIG.length; i++) {
      var q = BIG[i];
      var side = q[0] < 0 ? -1 : 1;
      var dx = q[0] * Wc + side * part * (.75 + Math.abs(q[0]));
      var dy = q[1] * Wc * .62 + Math.sin(t * .6 + i) * 2 - eo * Wc * .05;
      var s = q[2] * Wc * (1 + eo * .25);
      g.globalAlpha = alpha * (1 - eo * .25);
      g.drawImage(this.puffs[i % this.puffs.length], cx + dx - s, cy + dy - s * .55, s * 2, s);
    }
    g.globalAlpha = 1;
  };

  window.ALBESky = Sky;
})();
