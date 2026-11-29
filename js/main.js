(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fly = root.classList.contains('fly');
  var coarse = matchMedia('(pointer: coarse)').matches;

  /* ================= idioma ================= */
  var WA = '573147858191';
  var WA_MSG = {
    es: {
      hero: 'Hola Albe, vi tu página y quiero contarte de mi marca.',
      services: 'Hola Albe, quiero saber qué servicio necesita mi marca.',
      contact: 'Hola Albe, vi tu página y me gustaría hablar sobre mi marca.',
      float: 'Hola Albe, vi tu página y me gustaría hablar sobre mi marca.'
    },
    en: {
      hero: 'Hi Albe, I saw your website and I would like to tell you about my brand.',
      services: 'Hi Albe, I would like to know which service my brand needs.',
      contact: 'Hi Albe, I saw your website and I would like to talk about my brand.',
      float: 'Hi Albe, I saw your website and I would like to talk about my brand.'
    }
  };
  var META = {
    es: { title: 'ALBE · Branding, identidad visual y comunicación de marca', desc: 'ALBE es la marca personal de Albe, comunicador social y periodista. Branding, rebranding, identidad visual y comunicación de marca construidos desde la estrategia.' },
    en: { title: 'ALBE · Branding, visual identity and brand communication', desc: 'ALBE is the personal brand of Albe, social communicator and journalist. Branding, rebranding, visual identity and brand communication built from strategy.' }
  };
  var EN = {
    'skip': 'Skip to content',
    'nav.about': 'About me', 'nav.services': 'Services', 'nav.process': 'Process', 'nav.contact': 'Contact',
    'menu.open': 'Open menu',
    'rail.label': 'Your journey', 'map.label': 'Sections', 'map.hint': 'Choose where to fly', 'map.1': 'Who I am and how I think', 'map.2': 'Branding, rebranding and more', 'map.3': 'Five stages, one brand', 'map.4': 'Step by step, with you', 'map.5': 'Let’s talk about your brand', 'back': 'Back to the sky', 'next': 'Next', 'rail.home': 'Home', 'rail.manifest': 'The idea', 'rail.method': 'How we work',
    'hero.title': 'Brands with personality, from the first idea to a full&nbsp;identity.',
    'hero.cta': 'Tell me about your brand',
    'manifest': 'A pretty logo is not enough. First I understand what your brand needs to <em>say</em>; then I give it&nbsp;shape.',
    'about.title': 'I’m Albe.',
    'about.p1': 'Social communicator and journalist, with a diploma in Strategic Communication and experience in social media and brand communication.',
    'about.p3': 'My work starts before design. First I understand what your brand needs to communicate; then I find the way to say it and to show it.',
    'about.credsLabel': 'Background',
    'about.c1': 'Social communication', 'about.c2': 'Journalism', 'about.c3': 'Strategic communication', 'about.c4': 'Social media',
    'services.title': 'What I do for your brand',
    'svc.1.for': 'For brands about to be born.',
    'svc.1.text': 'I build their strategic, conceptual, verbal and visual foundations so they go out into the world with a solid, coherent identity.',
    'svc.2.for': 'For existing brands that have outgrown their image.',
    'svc.2.text': 'I renew their identity, strengthen their communication and prepare them for what comes next, without losing what already makes them recognizable.',
    'svc.3.name': 'Visual identity',
    'svc.3.for': 'So your brand is recognized at first sight.',
    'svc.3.text': 'A complete visual system that expresses its personality: logo, colors, typography, graphic elements and their applications.',
    'svc.4.name': 'Brand communication',
    'svc.4.for': 'So your brand speaks with one voice.',
    'svc.4.text': 'I define how it expresses itself, which messages it repeats and how it relates to its audience, with a personality that holds on every channel.',
    'services.note': 'Not sure which one you need? We’ll figure it out together.',
    'services.noteCta': 'Write to me',
    'process.title': 'Five stages, one brand.',
    'process.label': 'Stages',
    'st.1.short': 'Strategy', 'st.2.short': 'Voice', 'st.3.short': 'Visual identity', 'st.4.short': 'Applications', 'st.5.short': 'Guidelines',
    'st.1.text': 'The foundation of everything: who your brand is, why it exists and how it wants to be perceived.',
    'st.1.list': 'Manifesto · Purpose · Values · Mission · Vision · Target audience · Personality · Positioning',
    'st.2.text': 'How your brand speaks, builds relationships and communicates on every channel.',
    'st.2.list': 'Slogan · Key messages · Brand voice · Tone of communication · Communication guidelines',
    'st.3.text': 'One visual proposal, grounded in strategy, that we refine together through your approvals and corrections.',
    'st.3.list': 'Creative concept · Logo and its versions · Color palette · Typography · Correct usage · Mascot, if the concept calls for one',
    'st.4.text': 'Your identity in real life, so you can see your brand where your customers will see it.',
    'st.4.list': 'Mockups · Social media feed · Photography direction',
    'st.5.text': 'A manual that gathers everything strategic, verbal and visual we built, ready to use.',
    'st.5.list': 'PDF manual · Logo files · Color codes · Typography references · Mockups',
    'method.title': 'How we work together',
    'm.1.t': 'We get to know each other', 'm.1.s': 'You tell me about your business and what you’re looking for.',
    'm.2.t': 'I present the idea', 'm.2.s': 'Concept and creative direction, to adjust together.',
    'm.3.t': 'Creative development', 'm.3.p': 'I work from what you approved and from your feedback.',
    'm.4.t': 'I share progress', 'm.4.s': 'You see your brand evolve while we build it.',
    'm.5.t': 'Final delivery', 'm.5.s': 'You receive all the materials of the service you chose.',
    'contact.title': 'Great brands start with an idea. <em>Let’s talk about yours.</em>',
    'contact.cta': 'Message me on WhatsApp',
    'foot.line': 'Branding, visual identity and brand communication.',
    'float.aria': 'Message me on WhatsApp',
    'float.tip': 'Shall we talk about your brand?'
  };
  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'es';

  function applyLang() {
    root.setAttribute('lang', lang);
    $$('[data-i18n]').forEach(function (el) {
      if (el.dataset.es == null) el.dataset.es = el.innerHTML;
      var k = el.dataset.i18n;
      el.innerHTML = lang === 'en' && EN[k] != null ? EN[k] : el.dataset.es;
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      if (el.dataset.esAria == null) el.dataset.esAria = el.getAttribute('aria-label') || '';
      var k = el.dataset.i18nAria;
      el.setAttribute('aria-label', lang === 'en' && EN[k] ? EN[k] : el.dataset.esAria);
    });
    $$('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(WA_MSG[lang][a.dataset.wa] || WA_MSG[lang].contact); });
    document.title = META[lang].title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', META[lang].desc);
    var tg = $('[data-lang-toggle]');
    tg.dataset.current = lang;
    tg.setAttribute('aria-label', lang === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
  }
  $('[data-lang-toggle]').addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('albe-lang', lang); } catch (e) {}
    if (reduce) { applyLang(); return; }
    document.body.classList.add('is-switching');
    setTimeout(function () {
      applyLang();
      requestAnimationFrame(function () { document.body.classList.remove('is-switching'); });
    }, 320);
  });
  applyLang();

  /* ================= burbujas que se eligen (servicios y etapas) ================= */
  $$('[data-pick]').forEach(function (box) {
    var btns = $$('.orb', box), items = $$('.pick__item', box);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (it, j) { it.classList.toggle('is-on', j === i); });
      });
    });
  });

  /* ================= intro ================= */
  var introOn = root.classList.contains('intro-on');
  var intro = $('.intro');
  if (introOn) {
    try { sessionStorage.setItem('albe-intro', '1'); } catch (e) {}
    setTimeout(function () {
      intro.classList.add('is-out');
      setTimeout(function () { root.classList.remove('intro-on'); }, 750);
    }, 1150);
  }

  /* ================= menú ================= */
  var top = $('.top'), menu = $('#menu'), burger = $('.burger');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? (lang === 'en' ? 'Close menu' : 'Cerrar menú') : (lang === 'en' ? 'Open menu' : 'Abrir menú'));
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
      root.style.overflow = 'hidden';
    } else {
      menu.classList.remove('is-open');
      root.style.overflow = '';
      setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 900);
    }
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });

  /* ================= el vuelo: mapa del cielo → nube elegida ================= */
  var sky = window.ALBESky ? new ALBESky($('.sky')) : null;
  var views = $$('.st').map(function (el) {
    return { el: el, id: el.id, stage: $('.st__stage', el), panel: $('.cloud, .hero', el), hero: el.classList.contains('st--hero') };
  });
  var rail = $('.rail'), railLis = $$('.rail__stops li'), navLinks = $$('.top__nav a');
  var NAMES = { 'sobre-mi': 'nav.about', 'servicios': 'nav.services', 'proceso': 'nav.process', 'juntos': 'rail.method', 'contacto': 'nav.contact' };
  var ES_NAMES = { 'sobre-mi': 'Sobre mí', 'servicios': 'Servicios', 'proceso': 'Proceso', 'juntos': 'Cómo trabajamos', 'contacto': 'Contacto' };

  // cada nube: contenido desplazable + pie con "volver al cielo" y "siguiente"
  views.forEach(function (v, i) {
    if (v.hero) return;
    var body = document.createElement('div'); body.className = 'cloud__body';
    $$(':scope > :not(.cloud__crown)', v.panel).forEach(function (n) { body.appendChild(n); });
    v.panel.appendChild(body);
    var foot = document.createElement('div'); foot.className = 'cloud__foot';
    var html = '<button class="back" type="button" data-back><svg aria-hidden="true"><use href="#i-arrow"/></svg><span data-i18n="back">Volver al cielo</span></button>';
    var nx = views[i + 1];
    if (nx) html += '<a class="next" href="#' + nx.id + '"><span><span class="next__w"><span data-i18n="next">Siguiente</span>: </span><b data-i18n="' + NAMES[nx.id] + '">' + ES_NAMES[nx.id] + '</b></span><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
    foot.innerHTML = html;
    v.panel.appendChild(foot);
    var h = $('h2', v.panel); if (h) h.setAttribute('tabindex', '-1');
  });
  applyLang();
  railLis.forEach(function (li, j) { li.style.setProperty('--at', (j / (railLis.length - 1)).toFixed(4)); });

  var cur = -1, cam = 0, camFrom = 0, camTo = 0, t0 = -1e9, DUR = 520;
  function indexOf(id) { for (var i = 0; i < views.length; i++) if (views[i].id === id) return i; return -1; }
  function mark(i) {
    rail.style.setProperty('--p', (i / (views.length - 1)).toFixed(4));
    root.classList.toggle('at-home', i === 0);
    railLis.forEach(function (li, n) { li.classList.toggle('is-here', n === i); li.classList.toggle('is-passed', n < i); });
    navLinks.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + views[i].id); });
    top.classList.toggle('is-solid', fly ? i > 0 : scrollY > 30);
    if (coarse || innerWidth < 900) {
      rail.classList.add('is-talking'); clearTimeout(mark.t);
      mark.t = setTimeout(function () { rail.classList.remove('is-talking'); }, 1700);
    }
  }

  function show(i, o) {
    o = o || {};
    if (i < 0 || i === cur) return;
    var prev = cur; cur = i;
    var v = views[i];
    if (fly) {
      views.forEach(function (w, j) {
        if (j !== i && j !== prev) w.stage.classList.remove('is-in', 'is-out');
        w.stage.inert = j !== i;
      });
      if (o.origin) {
        var r = o.origin.getBoundingClientRect();
        v.stage.style.transformOrigin = (r.left + r.width / 2) + 'px ' + (r.top + r.height / 2) + 'px';
      } else v.stage.style.transformOrigin = '';
      v.stage.classList.remove('is-out');
      if (o.instant) { v.stage.style.transition = 'none'; v.stage.classList.add('is-in'); void v.stage.offsetWidth; v.stage.style.transition = ''; }
      else v.stage.classList.add('is-in');
      if (prev >= 0) {
        var ps = views[prev].stage;
        ps.classList.remove('is-in');
        if (!o.instant) { ps.classList.add('is-out'); setTimeout(function () { ps.classList.remove('is-out'); }, 380); }
      }
      if (!o.instant && !reduce) { camFrom = cam; camTo = cam + 5.5; t0 = performance.now(); }
      var body = $('.cloud__body', v.panel); if (body) body.scrollTop = 0;
      if (o.focus) setTimeout(function () { var h = $('h2', v.panel); if (h) h.focus({ preventScroll: true }); }, DUR);
    } else if (!o.instant) {
      var y = v.hero ? 0 : v.el.offsetTop - (top.offsetHeight || 0);
      scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
    mark(i);
    if (o.push) history.pushState({ v: i }, '', i ? '#' + v.id : location.pathname + location.search);
  }

  document.addEventListener('click', function (e) {
    var back = e.target.closest && e.target.closest('[data-back]');
    if (back) { show(0, { push: true }); return; }
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var i = indexOf(a.getAttribute('href').slice(1));
    if (i < 0) return;
    e.preventDefault();
    if (menu.classList.contains('is-open')) setMenu(false);
    show(i, { push: true, origin: a.classList.contains('mapc') ? a : null, focus: e.detail === 0 });
  });
  addEventListener('popstate', function () { show(Math.max(0, indexOf(location.hash.slice(1)))); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && fly && cur > 0 && !menu.classList.contains('is-open')) show(0, { push: true });
  });
  if (!fly) addEventListener('scroll', function () {
    var n = 0;
    for (var j = 0; j < views.length; j++) if (scrollY >= views[j].el.offsetTop - innerHeight * .4) n = j;
    if (n !== cur) { cur = n; mark(n); }
    top.classList.toggle('is-solid', scrollY > 30);
  }, { passive: true });

  // cielo: avanza solo al volar a una sección; quieto, solo flota
  var lastT = performance.now(), lastCam = 0, vel = 0, skip = false;
  function render(now) {
    var dt = Math.min(.05, (now - lastT) / 1000 || .016); lastT = now;
    var k = Math.min(1, (now - t0) / DUR);
    if (k < 1) { var e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; cam = camFrom + (camTo - camFrom) * e; }
    else cam = camTo;
    vel = vel * .8 + ((cam - lastCam) / dt / .0045) * .2; lastCam = cam;
    var flying = k < 1 || Math.abs(vel) > 5;
    skip = flying ? false : !skip;
    if (!skip) sky.draw(now / 1000, cam, vel, k < 1 ? [{ p: .16 + k * .6, last: true }] : []);
    requestAnimationFrame(render);
  }

  var rz;
  addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () { if (sky) { sky.resize(); if (reduce) sky.draw(0, 0, 0, []); } }, 120);
  });

  if ('scrollRestoration' in history && fly) history.scrollRestoration = 'manual';
  var start = Math.max(0, indexOf(location.hash.slice(1)));
  show(start, { instant: true });
  if (!fly && start > 0) addEventListener('load', function () { scrollTo(0, views[start].el.offsetTop - (top.offsetHeight || 0)); });
  if (sky) { if (reduce) sky.draw(0, 0, 0, []); else requestAnimationFrame(render); }

  /* ================= burbuja de WhatsApp ================= */
  var fl = $('.wa-float');
  setTimeout(function () { fl.classList.add('is-in'); }, introOn ? 1700 : 700);
  setTimeout(function () { fl.classList.add('show-tip'); setTimeout(function () { fl.classList.remove('show-tip'); }, 4200); }, introOn ? 6000 : 5000);

  var yr = $('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
})();
