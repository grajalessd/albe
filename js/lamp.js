// Lámpara de ideas: burbujas que se funden (metaballs en WebGL).
(function () {
  var MAX = 16;
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 res;uniform float dpr;uniform vec4 balls[' + MAX + '];uniform int n;',
    'const vec3 MALVA=vec3(0.847,0.561,0.663);const vec3 SUAVE=vec3(0.914,0.725,0.784);',
    'const vec3 SALVIA=vec3(0.651,0.639,0.553);const vec3 SALVIA_L=vec3(0.82,0.81,0.74);const vec3 HI=vec3(1.0,0.97,0.98);',
    'void main(){',
    ' vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/dpr;',
    ' float f=0.;vec2 g=vec2(0.);float tw=0.;float tint=0.;float rw=0.;',
    ' for(int i=0;i<' + MAX + ';i++){ if(i>=n)break; vec4 b=balls[i]; vec2 d=p-b.xy; float r2=b.z*b.z; float d2=dot(d,d)+r2*0.0004+0.5; float c=r2/d2; f+=c; g+=-2.*r2*d/(d2*d2); tw+=c; tint+=c*b.w; rw+=c*b.z; }',
    ' if(f<0.55){discard;}',
    ' tint/=max(tw,1e-4); rw/=max(tw,1e-4);',
    ' float gl=max(length(g),1e-5);',
    ' float dist=(f-1.)/gl;',                       // distancia aprox. al borde en px
    ' float a=clamp(dist*dpr+0.5,0.,1.);',
    ' if(a<=0.){discard;}',
    // altura tipo esfera: h = sqrt(1-1/f) da una esfera exacta para una sola burbuja
    ' float h=sqrt(max(1.-1./f,0.));',
    ' vec2 gh=g/(2.*max(h,0.02)*f*f);',
    ' vec3 nrm=normalize(vec3(-gh*rw,max(h,0.02)));',
    ' float fres=1.-nrm.z;',
    ' vec3 rimC=mix(MALVA*0.94,SALVIA*0.92,tint);',
    ' vec3 core=mix(mix(SUAVE,HI,0.2),mix(SALVIA_L,HI,0.25),tint);',
    ' vec3 col=mix(core,rimC,pow(fres,1.35));',
    ' vec3 L=normalize(vec3(-0.5,-0.62,0.6));',
    ' vec3 H=normalize(L+vec3(0.,0.,1.));',
    ' float spec=pow(max(dot(nrm,H),0.),90.)*1.15;',
    ' float sheen=pow(max(dot(nrm,H),0.),9.)*0.16;',
    ' float bounce=pow(max(dot(nrm,normalize(vec3(0.62,0.7,0.28))),0.),5.)*0.28;',
    ' col+=vec3(spec+sheen+bounce);',
    ' float alpha=a*mix(0.58,0.97,pow(fres,1.1));',
    ' alpha=max(alpha,min(spec,1.)*a);',
    ' gl_FragColor=vec4(min(col,1.)*alpha,alpha);',
    '}'
  ].join('\n');

  function Lamp(canvas, opts) {
    this.c = canvas;
    this.update = opts.update;
    this.balls = opts.balls;
    this.t = 0; this.last = 0; this.visible = false; this.raf = 0;
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { canvas.classList.add('no-gl'); this.dead = true; return; }
    this.gl = gl;
    var prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) {
      var sh = gl.createShader(s[0]); gl.shaderSource(sh, s[1]); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    });
    gl.linkProgram(prog); gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = { res: gl.getUniformLocation(prog, 'res'), dpr: gl.getUniformLocation(prog, 'dpr'), balls: gl.getUniformLocation(prog, 'balls'), n: gl.getUniformLocation(prog, 'n') };
    this.data = new Float32Array(MAX * 4);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    var self = this;
    this.resize();
    new ResizeObserver(function () { self.resize(); if (!self.raf) self.draw(); }).observe(canvas);
    new IntersectionObserver(function (e) {
      self.visible = e[0].isIntersecting;
      if (self.visible && !self.reduce) self.start(); else self.stop();
    }, { rootMargin: '80px' }).observe(canvas);
    document.addEventListener('visibilitychange', function () { if (document.hidden) self.stop(); else if (self.visible && !self.reduce) self.start(); });
    this.draw();
  }
  Lamp.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    var w = this.c.clientWidth, h = this.c.clientHeight;
    if (!w || !h) return;
    this.w = w; this.h = h; this.dpr = dpr;
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr);
    this.gl.viewport(0, 0, this.c.width, this.c.height);
  };
  Lamp.prototype.start = function () {
    if (this.raf || this.dead) return;
    var self = this; this.last = performance.now();
    var loop = function (now) {
      var dt = Math.min((now - self.last) / 1000, 0.05); self.last = now; self.t += dt;
      self.draw(dt);
      self.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  };
  Lamp.prototype.stop = function () { cancelAnimationFrame(this.raf); this.raf = 0; };
  Lamp.prototype.draw = function (dt) {
    if (this.dead || !this.w) return;
    this.update(this.balls, this.t, dt || 0, this.w, this.h);
    var gl = this.gl, d = this.data, n = Math.min(this.balls.length, MAX);
    for (var i = 0; i < n; i++) { var b = this.balls[i]; d[i * 4] = b.x; d[i * 4 + 1] = b.y; d[i * 4 + 2] = Math.max(b.r, 0); d[i * 4 + 3] = b.tint || 0; }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.u.res, this.c.width, this.c.height);
    gl.uniform1f(this.u.dpr, this.dpr);
    gl.uniform4fv(this.u.balls, d);
    gl.uniform1i(this.u.n, n);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  Lamp.prototype.redraw = function () { if (!this.raf) this.draw(0); };
  window.ALBELamp = Lamp;
})();
