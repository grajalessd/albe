/* Burbujas de ALBE: ideas que flotan, se apartan del dedo y estallan al tocarlas. */
(function () {
  'use strict';
  function Bubbles(canvas, opts) {
    this.o = opts || {};
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.list = [];
    this.pops = [];
    this.px = -1e4; this.py = -1e4;
    this.running = false;
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resize();
    var self = this;
    canvas.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); self.px = e.clientX - r.left; self.py = e.clientY - r.top; });
    canvas.addEventListener('pointerleave', function () { self.px = self.py = -1e4; });
    canvas.addEventListener('pointerdown', function (e) {
      var r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      for (var i = self.list.length - 1; i >= 0; i--) {
        var b = self.list[i], dx = x - b.x, dy = y - b.y;
        if (dx * dx + dy * dy < (b.r + 10) * (b.r + 10)) { self.pop(i); if (self.onPop) self.onPop(); break; }
      }
    });
  }

  Bubbles.prototype.resize = function () {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = this.c.clientWidth, h = this.c.clientHeight;
    this.w = w; this.h = h; this.dpr = dpr;
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = Math.round(Math.min(this.o.max || 22, Math.max(this.o.min || 10, (w * h) / (this.o.area || 62000))));
    if (!this.list.length) { for (var i = 0; i < want; i++) this.list.push(this.make(true)); }
    else {
      while (this.list.length < want) this.list.push(this.make(true));
      if (this.list.length > want) this.list.length = want;
      this.list.forEach(function (b) { b.x = Math.min(b.x, w); });
    }
  };

  Bubbles.prototype.make = function (anywhere) {
    var w = this.w, h = this.h, small = w < 700;
    var big = Math.random() < .22;
    var r = big ? (small ? 34 : 50) + Math.random() * (small ? 26 : 46) : (small ? 6 : 8) + Math.random() * (small ? 18 : 26);
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + r + Math.random() * 80,
      r: r, r0: r,
      vx: 0, vy: 0,
      rise: (.12 + Math.random() * .3) * (big ? .6 : 1),
      ph: Math.random() * Math.PI * 2,
      wob: .4 + Math.random() * .6,
      solid: Math.random() < (this.o.solid || .28),
      grow: anywhere ? 1 : 0
    };
  };

  Bubbles.prototype.pop = function (i) {
    var b = this.list[i];
    var drops = [];
    for (var k = 0; k < 7; k++) { var a = (k / 7) * Math.PI * 2 + Math.random() * .4; drops.push({ a: a, s: .6 + Math.random() * .7 }); }
    this.pops.push({ x: b.x, y: b.y, r: b.r, t: 0, drops: drops });
    this.list[i] = this.make(false);
  };

  Bubbles.prototype.drawBubble = function (b, r) {
    var ctx = this.ctx, x = b.x, y = b.y, g;
    if (b.solid) {
      g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r);
      g.addColorStop(0, 'rgba(250,226,234,.95)');
      g.addColorStop(.35, 'rgba(233,185,200,.9)');
      g.addColorStop(.8, 'rgba(216,143,169,.88)');
      g.addColorStop(1, 'rgba(183,109,136,.85)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    } else {
      g = ctx.createRadialGradient(x, y, r * .2, x, y, r);
      g.addColorStop(0, 'rgba(216,143,169,.05)');
      g.addColorStop(.7, 'rgba(216,143,169,.16)');
      g.addColorStop(.92, 'rgba(233,185,200,.42)');
      g.addColorStop(1, 'rgba(245,239,232,.55)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      // reflejo verde salvia en el borde inferior, muy leve
      ctx.strokeStyle = 'rgba(166,163,141,.35)'; ctx.lineWidth = Math.max(1, r * .03);
      ctx.beginPath(); ctx.arc(x, y, r * .93, .3, 1.5); ctx.stroke();
    }
    // brillo principal
    var hx = x - r * .38, hy = y - r * .42;
    g = ctx.createRadialGradient(hx, hy, 0, hx, hy, r * .32);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(.4, 'rgba(255,255,255,.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(hx, hy, r * .3, r * .2, -.7, 0, 6.2832); ctx.fill();
    // brillo secundario
    ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = Math.max(1, r * .045); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r * .74, .25, .85); ctx.stroke();
  };

  Bubbles.prototype.frame = function (t, dt) {
    var ctx = this.ctx, w = this.w, h = this.h, list = this.list;
    ctx.clearRect(0, 0, w, h);
    var still = this.reduce;
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (!still) {
        // empuje suave del dedo o del cursor
        var dx = b.x - this.px, dy = b.y - this.py, d2 = dx * dx + dy * dy, R = b.r + 110;
        if (d2 < R * R && d2 > 1) { var d = Math.sqrt(d2), f = (1 - d / R) * 1.4; b.vx += dx / d * f; b.vy += dy / d * f; }
        b.vx *= .9; b.vy *= .9;
        b.x += b.vx + Math.sin(t * b.wob + b.ph) * .25;
        b.y += b.vy - b.rise * dt * 60;
        if (b.grow < 1) b.grow = Math.min(1, b.grow + dt * 1.4);
        if (b.y < -b.r - 20) list[i] = this.make(false);
        if (b.x < -b.r) b.x = w + b.r; else if (b.x > w + b.r) b.x = -b.r;
      }
      var sc = 1 + Math.sin(t * 1.3 + b.ph) * .025;
      // se desvanecen al pasar bajo el menú para que las letras se lean
      ctx.globalAlpha = this.o.topFade ? Math.max(.12, Math.min(1, (b.y - 30) / 130)) : 1;
      var e = 1 - Math.pow(1 - b.grow, 3);
      this.drawBubble(b, b.r * sc * e);
    }
    ctx.globalAlpha = 1;
    // estallidos
    for (var p = this.pops.length - 1; p >= 0; p--) {
      var q = this.pops[p]; q.t += dt * 2.6;
      if (q.t >= 1) { this.pops.splice(p, 1); continue; }
      var k = 1 - Math.pow(1 - q.t, 3), al = 1 - q.t;
      ctx.strokeStyle = 'rgba(233,185,200,' + (.7 * al) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1 + k * .5), 0, 6.2832); ctx.stroke();
      ctx.fillStyle = 'rgba(245,239,232,' + (.9 * al) + ')';
      for (var j = 0; j < q.drops.length; j++) {
        var dr = q.drops[j], dist = q.r * (1 + k * .9 * dr.s);
        ctx.beginPath(); ctx.arc(q.x + Math.cos(dr.a) * dist, q.y + Math.sin(dr.a) * dist, Math.max(1, 3.2 * (1 - q.t) * dr.s), 0, 6.2832); ctx.fill();
      }
    }
  };

  Bubbles.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    var self = this, last = performance.now();
    function loop(now) {
      if (!self.running) return;
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      self.frame(now / 1000, dt);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  };
  Bubbles.prototype.stop = function () { this.running = false; };
  Bubbles.prototype.still = function () { this.frame(0, 0); };

  window.ALBEBubbles = Bubbles;
})();
