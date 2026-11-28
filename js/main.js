(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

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
    'hero.title': 'Brands with personality, from the first idea to a full&nbsp;identity.',
    'hero.sub': 'Branding, rebranding, visual identity and brand communication. I work with you one on one, always starting from strategy.',
    'hero.cta': 'Tell me about your brand',
    'hero.link': 'See how I work',
    'hero.hint': 'Move an idea',
    'manifest': 'A pretty logo is not enough. First I understand what your brand needs to <em>say</em>; then I give it&nbsp;shape.',
    'about.title': 'I’m Albe.',
    'about.p1': 'Social communicator and journalist, with a diploma in Strategic Communication and experience in social media and brand communication.',
    'about.p2': 'ALBE was born from bringing that background together with creativity and with something that drives me: building brands with personality, purpose and coherence.',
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
    'process.sub': 'This is how your branding is built. Each stage adds an idea; in the end, everything merges into a brand manual.',
    'process.done': 'Your brand, complete.',
    'st.1.short': 'Strategy', 'st.2.short': 'Voice', 'st.3.short': 'Visual identity', 'st.4.short': 'Applications', 'st.5.short': 'Guidelines',
    'more.open': 'See what’s included', 'more.close': 'Hide details',
    'st.1.title': 'Brand Strategy',
    'st.1.text': 'The foundation of everything: who your brand is, why it exists and how it wants to be perceived.',
    'st.1.list': 'Manifesto · Purpose · Values · Mission · Vision · Target audience · Personality · Positioning',
    'st.1.d1': 'The soul, essence and philosophy of the brand, in one text.',
    'st.1.t2': 'Brand purpose', 'st.1.d2': 'Its reason to exist, beyond selling products or services.',
    'st.1.d3': 'Four to five values that guide every action.',
    'st.1.t4': 'Mission', 'st.1.d4': 'What the brand does, for whom and with what purpose.',
    'st.1.t5': 'Vision', 'st.1.d5': 'Where it wants to go.',
    'st.1.t6': 'Target audience', 'st.1.d6': 'The people it speaks to.',
    'st.1.t7': 'Brand personality', 'st.1.d7': 'The traits that define how it behaves.',
    'st.1.t8': 'Positioning', 'st.1.d8': 'The place it wants to hold in its audience’s mind.',
    'st.2.title': 'Brand Voice',
    'st.2.text': 'How your brand speaks, builds relationships and communicates on every channel.',
    'st.2.list': 'Slogan · Key Messages · Brand voice · Tone of communication · Communication guidelines',
    'st.2.d1': 'Several proposals that sum up the essence of the brand.',
    'st.2.d2': 'Key phrases that repeat and make it recognizable.',
    'st.2.t3': 'Brand voice', 'st.2.d3': 'A speaking personality that stays the same on every channel.',
    'st.2.t4': 'Tone of communication', 'st.2.d4': 'How it expresses itself depending on context, situation and audience.',
    'st.2.t5': 'Communication guidelines', 'st.2.d5': 'Guides for social media, advertising and customer service.',
    'st.3.title': 'Visual Identity',
    'st.3.text': 'One visual proposal, grounded in strategy, that we refine together through your approvals and corrections.',
    'st.3.list': 'Creative concept · Visual proposal · Logo · Logo system · Color palette · Correct usage · Typography · Mascot',
    'st.3.t1': 'Concept and creative direction', 'st.3.d1': 'The inspiration and visual approach of the brand.',
    'st.3.t2': 'Visual identity proposal', 'st.3.d2': 'The presentation of the complete visual system.',
    'st.3.t3': 'Logo concept', 'st.3.d3': 'How it is built, what it means and which elements form it.',
    'st.3.t4': 'Logo system', 'st.3.d4': 'Logotype, isotype, imagotype, isologo and their variations, as needed.',
    'st.3.t5': 'Color palette', 'st.3.d5': 'Primary and secondary colors with their codes.',
    'st.3.t6': 'Correct usage', 'st.3.d6': 'How to apply the identity without distorting it.',
    'st.3.t7': 'Type system', 'st.3.d7': 'Primary, secondary and complementary typefaces.',
    'st.3.t8': 'Mascot or character', 'st.3.d8': 'A character that represents the brand, when the concept calls for it.',
    'st.4.title': 'Brand Applications',
    'st.4.text': 'Your identity in real life, so you can see your brand where your customers will see it.',
    'st.4.list': 'Mockups · Social media feed · Photography direction',
    'st.4.d1': 'Packaging, products, bags, uniforms, stationery and advertising, depending on your business.',
    'st.4.t2': 'Social media feed', 'st.4.d2': 'How your profile would look with a coherent aesthetic.',
    'st.4.t3': 'Photography direction and style', 'st.4.d3': 'Lighting, composition, setting, framing and treatment of your photos.',
    'st.5.title': 'Brand Guidelines',
    'st.5.text': 'A manual that gathers everything strategic, verbal and visual we built, ready to use.',
    'st.5.l1': 'Brand manual in PDF', 'st.5.l2': 'Logo files and variations', 'st.5.l3': 'Color palette codes', 'st.5.l4': 'Typography references', 'st.5.l5': 'Mockups and brand applications',
    'process.close': 'A solid, recognizable and coherent brand that stays with people for its personality, for what it says and for how it feels.',
    'method.title': 'How we work together',
    'method.prev': 'Previous step', 'method.next': 'Next step',
    'method.label': 'Working steps',
    'm.1.t': 'We get to know each other', 'm.1.p': 'In our first meeting you tell me about your business, what you’re looking for, your goals and what you expect from the project.',
    'm.2.t': 'I present the idea', 'm.2.p': 'In our second meeting I show you the concept and creative direction. We talk it through and define the adjustments.',
    'm.3.t': 'Creative development', 'm.3.p': 'I work from what you approved and from your feedback.',
    'm.4.t': 'I share progress', 'm.4.p': 'We stay in touch the whole time: you see your brand evolve while we build it.',
    'm.5.t': 'Final delivery', 'm.5.p': 'Once the result is approved, I deliver all the materials of the service you chose.',
    'contact.title': 'Great brands start with an idea. <em>Let’s talk about yours.</em>',
    'contact.cta': 'Message me on WhatsApp',
    'foot.line': 'Branding, visual identity and brand communication.',
    'float.aria': 'Message me on WhatsApp',
    'float.tip': 'Shall we talk about your brand?'
  };
  var ES_EXTRA = { 'more.close': 'Ocultar detalle' };
  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'es';

  function t(key) {
    if (lang === 'en' && EN[key] != null) return EN[key];
    var el = document.querySelector('[data-i18n="' + key + '"]');
    return ES_EXTRA[key] || (el && el.dataset.es) || '';
  }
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
    $$('.more').forEach(syncMore);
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

  /* ================= "ver qué incluye" ================= */
  function syncMore(btn) {
    var open = btn.getAttribute('aria-expanded') === 'true';
    var span = btn.querySelector('span');
    if (span) span.textContent = open ? t('more.close') : (lang === 'en' ? EN['more.open'] : span.dataset.es ? stripTags(span.dataset.es) : 'Ver qué incluye');
  }
  function stripTags(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent; }
  $$('.more').forEach(function (btn) {
    var panel = btn.nextElementSibling; panel.id = panel.id || 'more-' + Math.random().toString(36).slice(2, 7);
    btn.setAttribute('aria-controls', panel.id);
    btn.addEventListener('click', function () {
      btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
      syncMore(btn);
    });
  });

  applyLang();

  /* ================= intro ================= */
  var introOn = root.classList.contains('intro-on');
  var intro = $('.intro');
  if (introOn) {
    try { sessionStorage.setItem('albe-intro', '1'); } catch (e) {}
    setTimeout(function () {
      intro.classList.add('is-out');
      setTimeout(function () { root.classList.remove('intro-on'); }, 1000);
    }, 1900);
  }

  /* ================= header y menú ================= */
  var top = $('.top'), lastY = scrollY;
  function onScroll() {
    var y = scrollY;
    top.classList.toggle('is-solid', y > 30);
    var menuOpen = menu.classList.contains('is-open');
    if (!menuOpen) top.classList.toggle('is-hidden', y > 500 && y > lastY + 2);
    if (y < lastY - 2) top.classList.remove('is-hidden');
    lastY = y;
  }
  var menu = $('#menu'), burger = $('.burger');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? (lang === 'en' ? 'Close menu' : 'Cerrar menú') : (lang === 'en' ? 'Open menu' : 'Abrir menú'));
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
      root.style.overflow = 'hidden';
      top.classList.add('is-solid');
    } else {
      menu.classList.remove('is-open');
      root.style.overflow = '';
      setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 900);
    }
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // enlace activo según la sección visible
  var navLinks = $$('.top__nav a');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + en.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'sobre-mi', 'servicios', 'proceso', 'contacto'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });

  /* ================= servicios ================= */
  var items = $$('.svc__item');
  function openSvc(item) {
    items.forEach(function (it) {
      var on = it === item;
      it.classList.toggle('is-open', on);
      it.querySelector('.svc__btn').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }
  items.forEach(function (it) {
    var btn = it.querySelector('.svc__btn'), timer;
    btn.addEventListener('click', function () {
      var wide = matchMedia('(min-width: 901px)').matches;
      if (!wide && it.classList.contains('is-open')) { it.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); return; }
      openSvc(it);
    });
    if (finePointer) {
      btn.addEventListener('mouseenter', function () { timer = setTimeout(function () { if (matchMedia('(min-width: 901px)').matches) openSvc(it); }, 140); });
      btn.addEventListener('mouseleave', function () { clearTimeout(timer); });
    }
  });

  /* ================= lámparas ================= */
  function rand(a, b) { return a + Math.random() * (b - a); }

  function riser(count, opts) {
    var balls = [], ptr = { x: 0, y: 0, on: false }, inited = false;
    for (var i = 0; i < count; i++) balls.push({ x: 0, y: 0, r: 0 });
    function spawn(b, w, h, first) {
      var wide = w > 900;
      b.x0 = wide && opts.right ? rand(.46, .98) : rand(.04, .96);
      b.rb = (i_ = Math.random()) < .25 ? rand(.035, .06) : rand(.075, .15);
      b.v = rand(14, 34) * (1.25 - b.rb * 2.4);
      b.f = rand(.15, .35); b.ph = rand(0, 6.28); b.amp = rand(.01, .035);
      b.tint = Math.random() < (opts.sage || 0) ? rand(.55, .9) : 0;
      var s = Math.min(w, h) * (wide ? 1 : 1.25);
      b.y = first ? rand(-.1, 1.05) * h : h + b.rb * s * 1.6 + rand(0, 80);
    }
    var i_;
    function update(bs, t, dt, w, h) {
      var s = Math.min(w, h) * (w > 900 ? 1 : 1.25);
      if (!inited) { bs.forEach(function (b, i) { spawn(b, w, h, true); }); inited = true; }
      for (var i = 0; i < bs.length; i++) {
        var b = bs[i];
        if (i === 0 && opts.pointer) {
          var tx = ptr.on ? ptr.x : w * (w > 900 ? .8 : .7) + Math.sin(t * .4) * w * .04;
          var ty = ptr.on ? ptr.y : h * (w > 900 ? .52 : .3) + Math.cos(t * .33) * h * .05;
          if (!b.x0 && b.x0 !== 0) {} // nada
          if (!b.ready) { b.x = tx; b.y = ty; b.ready = true; }
          var k = 1 - Math.exp(-(dt || 0) * (ptr.on ? 5 : 1.2));
          b.x += (tx - b.x) * k; b.y += (ty - b.y) * k;
          b.r = s * (w > 900 ? .085 : .09) * (1 + .05 * Math.sin(t * 1.7));
          b.tint = 0;
          continue;
        }
        b.y -= b.v * (dt || 0);
        b.x = b.x0 * w + Math.sin(t * b.f + b.ph) * b.amp * w * 3;
        b.r = b.rb * s * (1 + .06 * Math.sin(t * 1.1 + b.ph));
        if (b.y < -b.r * 1.6) spawn(b, w, h, false);
      }
    }
    return { balls: balls, update: update, ptr: ptr };
  }

  if (window.ALBELamp) {
    var heroCanvas = $('[data-lamp="hero"]');
    var hero = riser(innerWidth > 900 ? 11 : 8, { pointer: true, right: true, sage: .12 });
    var heroLamp = new ALBELamp(heroCanvas, hero);
    var heroEl = $('.hero');
    heroEl.addEventListener('pointermove', function (e) {
      var r = heroCanvas.getBoundingClientRect();
      hero.ptr.x = e.clientX - r.left; hero.ptr.y = e.clientY - r.top; hero.ptr.on = true;
      heroLamp.redraw();
    });
    heroEl.addEventListener('pointerleave', function () { hero.ptr.on = false; });
    heroEl.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') hero.ptr.on = false; });

    var contact = riser(innerWidth > 900 ? 9 : 6, { sage: .2 });
    new ALBELamp($('[data-lamp="contact"]'), contact);

    // proceso: cinco etapas que se funden en una marca
    var vessel = $('.process__vessel');
    var labels = $$('.process__labels span');
    var stages = $$('.stage');
    var S = [[.26, .24], [.75, .2], [.2, .6], [.8, .58], [.5, .78]];
    var tints = [0, .85, 0, .85, 0];
    var state = { p: 0 };
    var pBalls = [];
    for (var i = 0; i < 6; i++) pBalls.push({ x: 0, y: 0, r: 0, tint: 0 });
    function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function pUpdate(bs, t, dt, w, h) {
      var R = Math.min(w, h), cx = w * .5, cy = h * .47, sum = 0;
      var active = Math.min(4, Math.floor(state.p));
      for (var i = 0; i < 5; i++) {
        var j = ease(Math.min(1, Math.max(0, (state.p - i - .45) / .5)));
        sum += j;
        var sx = S[i][0] * w + Math.sin(t * .6 + i * 1.7) * R * .025;
        var sy = S[i][1] * h + Math.cos(t * .5 + i * 2.1) * R * .03;
        var b = bs[i];
        b.x = sx + (cx - sx) * j; b.y = sy + (cy - sy) * j;
        var big = (i === active && j < .05) ? .115 : .085;
        b.r = R * big * (1 - .8 * j) * (1 + .04 * Math.sin(t * 1.4 + i));
        b.tint = tints[i];
        var lab = labels[i];
        if (lab) {
          lab.style.transform = 'translate(' + b.x.toFixed(1) + 'px,' + (b.y + b.r + 16).toFixed(1) + 'px) translate(-50%,-50%)';
          lab.classList.toggle('is-on', i === active && j < .05);
          lab.style.opacity = Math.max(0, 1 - j * 2.2).toFixed(2);
        }
      }
      var c = bs[5];
      var cr = R * (.05 + .2 * Math.sqrt(sum / 5)) * (1 + .03 * Math.sin(t * 1.2));
      c.x = cx; c.y = cy; c.r = cr; c.tint = 0;
      vessel.style.setProperty('--cx', cx + 'px'); vessel.style.setProperty('--cy', cy + 'px'); vessel.style.setProperty('--cr', cr + 'px');
      vessel.classList.toggle('is-complete', sum > 4.85);
    }
    var pLamp = new ALBELamp($('[data-lamp="process"]'), { balls: pBalls, update: pUpdate });

    function measure() {
      var anchor = innerHeight * (innerWidth > 900 ? .68 : .8), p = 0, act = -1;
      for (var i = 0; i < stages.length; i++) {
        var r = stages[i].getBoundingClientRect();
        if (r.top < anchor) { act = i; p = i + Math.min(1, (anchor - r.top) / (r.height * .6)); }
      }
      state.p = Math.max(0, p);
      stages.forEach(function (s, i) { s.classList.toggle('is-active', i === Math.max(0, act)); });
      pLamp.redraw();
    }
    addEventListener('scroll', measure, { passive: true });
    addEventListener('resize', measure);
    measure();
  }

  /* ================= carrete del método (arrastrable) ================= */
  var reel = $('.reel');
  if (reel) {
    var down = false, sx = 0, sl = 0, moved = false;
    reel.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; sx = e.clientX; sl = reel.scrollLeft;
    });
    addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; reel.classList.add('is-dragging'); }
      reel.scrollLeft = sl - dx;
    });
    addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) {
        var target = reel.scrollLeft; reel.classList.remove('is-dragging');
        reel.scrollLeft = target;
      }
    });
    var navBtns = $$('.reel-nav button');
    function stepW() { var s = reel.querySelector('.step'); return s ? s.getBoundingClientRect().width + parseFloat(getComputedStyle(reel).columnGap || 20) : 300; }
    function syncNav() {
      var max = reel.scrollWidth - reel.clientWidth - 4;
      navBtns[0].disabled = reel.scrollLeft <= 4;
      navBtns[1].disabled = reel.scrollLeft >= max;
      root.classList.toggle('reel-fits', max <= 0);
    }
    navBtns.forEach(function (b) {
      b.addEventListener('click', function () { reel.scrollBy({ left: stepW() * +b.dataset.dir, behavior: reduce ? 'auto' : 'smooth' }); });
    });
    reel.addEventListener('scroll', syncNav, { passive: true });
    addEventListener('resize', syncNav); syncNav();
    reel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { reel.scrollBy({ left: 300, behavior: 'smooth' }); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { reel.scrollBy({ left: -300, behavior: 'smooth' }); e.preventDefault(); }
    });
  }

  /* ================= apariciones ================= */
  var rv = [
    ['.base__line, .about .h2, .about__text p, .creds, .services .h2, .services__note, .process__head .h2, .process__head .lead, .process__close, .method .h2, .contact__title, .contact__alt, .contact .btn', 'rv--rise'],
    ['.about__orb, .contact__crown', 'rv--inflate'],
    ['.step', 'rv--drift']
  ];
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  rv.forEach(function (g) {
    $$(g[0]).forEach(function (el, i) {
      el.classList.add('rv', g[1]);
      if (g[1] === 'rv--drift') el.style.transitionDelay = (i * .09) + 's';
      obs.observe(el);
    });
  });

  /* ================= burbuja de WhatsApp ================= */
  var fl = $('.wa-float');
  setTimeout(function () { fl.classList.add('is-in'); }, introOn ? 2600 : 900);
  setTimeout(function () { fl.classList.add('show-tip'); setTimeout(function () { fl.classList.remove('show-tip'); }, 4200); }, introOn ? 7000 : 5000);

  var yr = $('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
})();
