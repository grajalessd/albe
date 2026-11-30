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
    'rail.label': 'Your journey', 'map.label': 'Sections', 'map.hint': 'Where would you like to start?', 'map.1': 'Who’s behind your brand', 'map.2': 'What I can do for your brand', 'map.3': 'The five stages of your brand', 'map.4': 'Meetings, progress and delivery', 'map.5': 'Message me on WhatsApp', 'back': 'Back', 'ig.aria': 'Albe on Instagram', 'wa.aria': 'Message me on WhatsApp', 'about.alt': 'Albe, social communicator and creator of ALBE', 'next': 'Next', 'rail.home': 'Home', 'rail.manifest': 'The idea', 'rail.method': 'How we work',
    'hero.title': '<span class="ht__lead">Brands with personality:</span> <span class="ht__idea">from a first idea</span><svg class="ht__arrow" aria-hidden="true"><use href="#i-swoop"/></svg> <span class="ht__id">to a full <em>identity</em>.</span>',
    'pager.label': 'Section navigation',
    'hero.cta': 'Tell me about your brand',
    'manifest': 'A brand doesn’t start with the logo. First I understand what yours needs to <em>say</em>; then I give it&nbsp;shape.',
    'about.title': 'I’m Albe.',
    'about.bio': 'Social communicator and journalist, trained in strategic communication.',
    'services.title': 'What I do for your brand',
    'svc.1.for': 'For brands about to be born.',
    'svc.1.text': 'I build their strategic, conceptual, verbal and visual foundations so they go out into the world with a solid, coherent identity.',
    'svc.2.for': 'For existing brands that are ready to grow.',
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
    'process.label': 'Stages', 'process.hint': 'Tap each stage to see what it includes.', 'process.stage': 'Stage', 'process.of': 'of', 'process.nextStage': 'See the next stage', 'process.restart': 'Back to the first stage',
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
    $$('[data-i18n-alt]').forEach(function (el) {
      if (el.dataset.esAlt == null) el.dataset.esAlt = el.getAttribute('alt') || '';
      el.setAttribute('alt', lang === 'en' && EN[el.dataset.i18nAlt] ? EN[el.dataset.i18nAlt] : el.dataset.esAlt);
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
      applyLang(); refreshPager();
      requestAnimationFrame(function () { document.body.classList.remove('is-switching'); });
    }, 320);
  });
  applyLang();

  /* ================= burbujas que se eligen (servicios y etapas) ================= */
  $$('[data-pick]').forEach(function (box) {
    var btns = $$('.tab', box), items = $$('.pick__item', box);
    var nav = $('[data-stage-nav]', box), cur = 0;
    function pick(i) {
      cur = i;
      btns.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      items.forEach(function (it, j) { it.classList.toggle('is-on', j === i); });
      if (!nav) return;
      $$('.stage-nav__dots i', nav).forEach(function (d, j) { d.classList.toggle('is-on', j === i); });
      $('[data-stage-n]', nav).textContent = i + 1;
      var nb = $('[data-stage-next] span', nav), last = i === btns.length - 1;
      nb.dataset.i18n = last ? 'process.restart' : 'process.nextStage';
      nb.textContent = lang === 'en' ? EN[nb.dataset.i18n] : (last ? 'Volver a la primera etapa' : 'Ver la siguiente etapa');
      nb.dataset.es = last ? 'Volver a la primera etapa' : 'Ver la siguiente etapa';
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i); }); });
    if (nav) $('[data-stage-next]', nav).addEventListener('click', function () { pick((cur + 1) % btns.length); });
    // flechas del teclado: primero recorren las etapas; al llegar al borde, cambian de apartado
    if (nav) box.step = function (d) { var to = cur + d; if (to < 0 || to >= btns.length) return false; pick(to); return true; };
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
  var top = $('.top');

  /* ================= el vuelo: mapa del cielo → nube elegida ================= */
  var sky = window.ALBESky ? new ALBESky($('.sky')) : null;
  var views = $$('.st').map(function (el) {
    return { el: el, id: el.id, stage: $('.st__stage', el), panel: $('.view, .hero', el), hero: el.classList.contains('st--hero') };
  });
  var rail = $('.rail'), railLis = $$('.rail__stops li'), navLinks = $$('.top__nav a');
  var NAMES = { 'sobre-mi': 'nav.about', 'servicios': 'nav.services', 'proceso': 'nav.process', 'juntos': 'rail.method', 'contacto': 'nav.contact' };
  var ES_NAMES = { 'sobre-mi': 'Sobre mí', 'servicios': 'Servicios', 'proceso': 'Proceso', 'juntos': 'Cómo trabajamos', 'contacto': 'Contacto' };

  // barra fija de abajo: "Volver" y "Siguiente" en el mismo lugar en todos los apartados
  var pager = $('.pager'), pNext = $('.pager__next', pager), pLbl = $('.pager__lbl', pNext);
  views.forEach(function (v) { if (v.hero) return; var h = $('h2', v.panel); if (h) h.setAttribute('tabindex', '-1'); });
  function refreshPager(swap) {
    if (!pager || cur < 0) return;
    var nx = views[cur + 1];
    pager.classList.toggle('is-last', !nx);
    if (!nx) return;
    var put = function () { pNext.setAttribute('href', '#' + nx.id); $('b', pLbl).textContent = lang === 'en' ? EN[NAMES[nx.id]] : ES_NAMES[nx.id]; };
    if (!swap || reduce) { put(); return; }
    pLbl.classList.add('is-swap');
    setTimeout(function () { put(); pLbl.classList.remove('is-swap'); }, 180);
  }
  views.forEach(function (v) { $$('[data-r]', v.panel).forEach(function (el, n) { el.style.setProperty('--i', n); }); });
  applyLang();
  railLis.forEach(function (li, j) { li.style.setProperty('--at', (j / (railLis.length - 1)).toFixed(4)); });

  var cur = -1, cam = 0, camFrom = 0, camTo = 0, t0 = -1e9, DUR = 520;
  function indexOf(id) { for (var i = 0; i < views.length; i++) if (views[i].id === id) return i; return -1; }
  function mark(i) {
    var swap = !root.classList.contains('at-home') && i > 0;
    rail.style.setProperty('--p', (i / (views.length - 1)).toFixed(4));
    root.classList.toggle('at-home', i === 0);
    root.classList.toggle('in-view', i > 0);
    if (i > 0) refreshPager(swap);
    if (sky) sky.quiet = i > 0;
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
      v.stage.scrollTop = 0;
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
    show(i, { push: true, origin: a.classList.contains('mapc') ? a : null, focus: e.detail === 0 });
  });
  addEventListener('popstate', function () { show(Math.max(0, indexOf(location.hash.slice(1)))); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && fly && cur > 0) show(0, { push: true });
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.altKey && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      var t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      var d = e.key === 'ArrowRight' ? 1 : -1;
      var stages = fly && cur > 0 && $('[data-pick]', views[cur].panel);
      if (stages && stages.step && stages.step(d)) { e.preventDefault(); return; }
      var to = cur + d;
      if (to < 0 || to >= views.length) return;
      e.preventDefault();
      show(to, { push: true });
    }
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
