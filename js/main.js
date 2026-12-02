(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= idioma ================= */
  var WA = 'albeiroclavijoc';
  var WA_MSG = {
    es: {
      hero: 'Hola Albe, vi tu página y quiero contarte de mi marca.',
      services: 'Hola Albe, quiero saber qué servicio necesita mi marca.',
      contact: 'Hola Albe, vi tu página y me gustaría hablar sobre mi marca.',
      float: 'Hola Albe, vi tu página y me gustaría hablar sobre mi marca.',
      svc1: 'Hola Albe, me interesa el servicio de branding para mi marca.',
      svc2: 'Hola Albe, me interesa un rebranding para mi marca.',
      svc3: 'Hola Albe, me interesa la identidad visual para mi marca.',
      svc4: 'Hola Albe, me interesa la comunicación de marca para mi negocio.'
    },
    en: {
      hero: 'Hi Albe, I saw your website and I would like to tell you about my brand.',
      services: 'Hi Albe, I would like to know which service my brand needs.',
      contact: 'Hi Albe, I saw your website and I would like to talk about my brand.',
      float: 'Hi Albe, I saw your website and I would like to talk about my brand.',
      svc1: 'Hi Albe, I am interested in branding for my brand.',
      svc2: 'Hi Albe, I am interested in a rebranding for my brand.',
      svc3: 'Hi Albe, I am interested in a visual identity for my brand.',
      svc4: 'Hi Albe, I am interested in brand communication for my business.'
    }
  };
  var META = {
    es: { title: 'ALBE · Branding, identidad visual y comunicación de marca', desc: 'ALBE es la marca personal de Albe, comunicador social y periodista. Branding, rebranding, identidad visual y comunicación de marca construidos desde la estrategia.' },
    en: { title: 'ALBE · Branding, visual identity and brand communication', desc: 'ALBE is the personal brand of Albe, social communicator and journalist. Branding, rebranding, visual identity and brand communication built from strategy.' }
  };
  var EN = {
    'skip': 'Skip to content', 'brand.aria': 'ALBE, home', 'nav.label': 'Main', 'menu.label': 'Menu',
    'nav.about': 'About me', 'nav.services': 'Services', 'nav.process': 'Process', 'nav.method': 'How we work', 'nav.contact': 'Contact',
    'ig.aria': 'Albe on Instagram', 'about.alt': 'Albe, social communicator and creator of ALBE',
    'hero.title': '<span class="ht__lead">Brands with personality:</span> <span class="ht__idea">from a first idea</span><svg class="ht__arrow" aria-hidden="true"><use href="#i-swoop"/></svg> <span class="ht__id">to a full <em>identity</em>.</span>',
    'hero.cta': 'Tell me about your brand', 'hero.more': 'See services', 'hero.hint': 'Tap a bubble',
    'manifest.label': 'Manifesto',
    'manifest': 'A brand doesn’t start with the logo. First I understand what yours needs to <em>say</em>; then I give it&nbsp;shape.',
    'manifest.foot': 'Strategy, voice and visual identity in one process, from our first conversation to your brand guidelines.',
    'services.title': 'Four paths, <span>depending on where your brand is today.</span>',
    'paths.open': 'See more', 'paths.wa': 'Ask me about this', 'paths.close': 'Close',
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
    'ribbon': '<span>Manifesto</span><i></i><span>Purpose</span><i></i><span>Brand voice</span><i></i><span>Logo</span><i></i><span>Color palette</span><i></i><span>Typography</span><i></i><span>Mockups</span><i></i><span>Brand guidelines</span><i></i>',
    'process.title': 'Five stages, one brand.',
    'process.lede': 'Each stage builds on the one before. The idea grows until it becomes a complete brand.',
    'st.1.short': 'Strategy', 'st.2.short': 'Voice', 'st.3.short': 'Visual identity', 'st.4.short': 'Applications', 'st.5.short': 'Brand guidelines',
    'st.1.text': 'The foundation of everything: who your brand is, why it exists and how it wants to be perceived.',
    'st.2.text': 'How your brand speaks, builds relationships and communicates on every channel.',
    'st.3.text': 'One visual proposal, grounded in strategy, that we refine together through your approvals and corrections.',
    'st.4.text': 'Your identity in real life, so you can see your brand where your customers will see it.',
    'st.5.text': 'A manual that gathers everything strategic, verbal and visual we built, ready to use.',
    'method.title': 'How we work together',
    'm.1.t': 'We get to know each other', 'm.1.s': 'You tell me about your business and what you’re looking for.',
    'm.2.t': 'I present the idea', 'm.2.s': 'Concept and creative direction, to adjust together.',
    'm.3.t': 'Creative development', 'm.3.p': 'I work from what you approved and from your feedback.',
    'm.4.t': 'I share progress', 'm.4.s': 'You see your brand evolve while we build it.',
    'm.5.t': 'Final delivery', 'm.5.s': 'You receive all the materials of the service you chose.',
    't.1.1': 'Manifesto', 't.1.1.d': 'The statement that sums up what your brand believes in and why it does what it does.',
    't.1.2': 'Purpose', 't.1.2.d': 'Your brand’s reason to exist, beyond selling.',
    't.1.3': 'Values', 't.1.3.d': 'The principles behind every decision and every message of your brand.',
    't.1.4': 'Mission', 't.1.4.d': 'What your brand does today, who it does it for and how.',
    't.1.5': 'Vision', 't.1.5.d': 'Where your brand wants to be in the years ahead.',
    't.1.6': 'Target audience', 't.1.6.d': 'The people you speak to and want to win over.',
    't.1.7': 'Personality', 't.1.7.d': 'Your brand’s human traits: who it would be if it were a person.',
    't.1.8': 'Positioning', 't.1.8.d': 'The place you want to hold in your customers’ minds, compared to your competitors.',
    't.2.1': 'Slogan', 't.2.1.d': 'A short, memorable line that goes with your brand.',
    't.2.2': 'Key messages', 't.2.2.d': 'The essential ideas your brand always conveys, on any channel.',
    't.2.3': 'Brand voice', 't.2.3.d': 'The unique, consistent way your brand expresses itself.',
    't.2.4': 'Tone of communication', 't.2.4.d': 'How that voice adapts to each channel, moment and person.',
    't.2.5': 'Communication guidelines', 't.2.5.d': 'The guidelines that make everything you publish sound like your brand.',
    't.3.1': 'Creative concept', 't.3.1.d': 'The central idea the whole visual proposal grows from.',
    't.3.2': 'Logo and its versions', 't.3.2.d': 'Your brand’s symbol and its variations for every space and format.',
    't.3.3': 'Color palette', 't.3.3.d': 'The colors that make your brand recognizable and represent it.',
    't.3.4': 'Typography', 't.3.4.d': 'The typefaces that give character to every text of your brand.',
    't.3.5': 'Correct usage', 't.3.5.d': 'How to apply the logo and visual elements so your brand always looks right.',
    't.3.6': 'Mascot, if the concept calls for one', 't.3.6.d': 'A character that brings your brand to life and closer to people.',
    't.4.1': 'Mockups', 't.4.1.d': 'A visual representation that shows how a design or product will look in real life.',
    't.4.2': 'Social media feed', 't.4.2.d': 'A preview of how your brand’s profile will look on social media.',
    't.4.3': 'Photography direction', 't.4.3.d': 'Guidelines on style, light and color so your photos speak the same language.',
    't.5.1': 'PDF manual', 't.5.1.d': 'The document that gathers your whole brand and explains how to use it.',
    't.5.2': 'Logo files', 't.5.2.d': 'Your logo ready in every format, for print and for social media.',
    't.5.3': 'Color codes', 't.5.3.d': 'The exact values of each color (HEX, RGB and CMYK), so they never change.',
    't.5.4': 'Typography references', 't.5.4.d': 'The names and styles of your brand’s typefaces, ready to use.',
    't.5.5': 'Mockups', 't.5.5.d': 'Images of your brand already applied, ready to present and share.',
    'process.hint': 'Tap any term to see what it means.',
    'about.alt1': 'Albe smiling, in a light jacket', 'about.dot1': 'Photo 1',
    'about.alt2': 'Albe against a brick wall', 'about.dot2': 'Photo 2',
    'about.alt3': 'Albe by the sea at sunset', 'about.dot3': 'Photo 3',
    'about.alt4': 'Albe in an outdoor portrait', 'about.dot4': 'Photo 4',
    'about.next': 'See another photo',
    'about.prev': 'Previous photo', 'about.nextBtn': 'Next photo', 'about.hint': 'Swipe or tap the photo',
    'about.title': 'About me', 'about.name': 'I’m Albe.',
    'about.lead': 'Social communicator and journalist, trained in strategic communication.',
    'about.bio': 'I build brands from what they need to say, not only from how they look. You work directly with me, from the first meeting to the final delivery.',
    'tone.label': 'What working with me feels like',
    'tone.1': 'Creative', 'tone.2': 'Relaxed', 'tone.3': 'Close', 'tone.4': 'Strategic', 'tone.5': 'Curious',
    'contact.title': 'Great brands start with an idea. <em>Let’s talk about yours.</em>',
    'contact.cta': 'Message me on WhatsApp', 'contact.where': 'From Colombia',
    'copy.aria': 'Copy email', 'copy.ok': 'Copied',
    'foot.line': 'Branding, visual identity and brand communication.', 'foot.up': 'Back to top',
    'float.aria': 'Message me on WhatsApp'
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
    document.dispatchEvent(new Event('albe:lang'));
    document.title = META[lang].title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', META[lang].desc);
    var tg = $('[data-lang-toggle]');
    tg.dataset.current = lang;
    tg.setAttribute('aria-label', lang === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
    $('[data-menu-toggle]').setAttribute('aria-label', menuOpen ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu'));
    splitWords();
    doubleRibbon();
    clock();
  }

  /* manifiesto: palabras que se encienden al bajar */
  var words = [];
  function splitWords() {
    var el = $('[data-words]'); if (!el) return;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    words = $$('.w', el);
    litWords();
  }
  function litWords() {
    if (!words.length) return;
    var el = $('[data-words]'), r = el.getBoundingClientRect(), vh = innerHeight;
    var p = (vh * .85 - r.top) / (r.height + vh * .35);
    var n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
    words.forEach(function (w, i) { w.classList.toggle('is-lit', i < n); });
  }

  /* cinta: se duplica para que el movimiento no tenga corte */
  function doubleRibbon() {
    var t = $('.ribbon__track'); if (!t) return;
    t.innerHTML = t.innerHTML + t.innerHTML;
  }

  /* hora de Colombia en contacto */
  function clock() {
    var el = $('[data-clock]'); if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-CO', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota' }).format(new Date());
    } catch (e) { el.parentNode.hidden = true; }
  }
  setInterval(clock, 30000);

  /* ================= menú del celular ================= */
  var menu = $('#menu'), burger = $('[data-menu-toggle]'), menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? (lang === 'es' ? 'Cerrar menú' : 'Close menu') : (lang === 'es' ? 'Abrir menú' : 'Open menu'));
    if (open) {
      document.querySelector('.top').classList.remove('is-hidden');
      menu.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('is-open'); }); });
      document.body.style.overflow = 'hidden';
    } else {
      menu.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(function () { if (!menuOpen) menu.hidden = true; }, reduce ? 0 : 700);
    }
  }
  burger.addEventListener('click', function () { setMenu(!menuOpen); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
  addEventListener('resize', function () { if (menuOpen && innerWidth > 860) setMenu(false); });

  $('[data-lang-toggle]').addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('albe-lang', lang); } catch (e) {}
    if (reduce) { applyLang(); return; }
    document.body.classList.add('is-switching');
    setTimeout(function () {
      applyLang();
      requestAnimationFrame(function () { document.body.classList.remove('is-switching'); });
    }, 300);
  });
  applyLang();

  /* ================= servicios: la burbuja se expande y muestra el camino ================= */
  var paths = $$('.path');
  function setPath(p, open, focus) {
    p.classList.toggle('is-open', open);
    var b = $('.path__btn', p), r = $('.path__reveal', p);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    r.inert = !open;
    if (focus) (open ? $('.path__close', p) : b).focus({ preventScroll: true });
  }
  paths.forEach(function (p) {
    $('.path__btn', p).addEventListener('click', function (e) {
      paths.forEach(function (o) { if (o !== p && o.classList.contains('is-open')) setPath(o, false); });
      setPath(p, true, e.detail === 0);
    });
    $('.path__close', p).addEventListener('click', function (e) { setPath(p, false, true); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    paths.forEach(function (p) { if (p.classList.contains('is-open')) setPath(p, false, p.contains(document.activeElement)); });
  });

  /* ================= aparecer al bajar ================= */
  $$('[data-r]').forEach(function (el) {
    var p = el.parentElement;
    var sib = $$(':scope > [data-r]', p).indexOf(el);
    el.style.setProperty('--d', Math.max(0, sib));
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('[data-r], .steps').forEach(function (el) { io.observe(el); });
  } else $$('[data-r], .steps').forEach(function (el) { el.classList.add('is-in'); });

  /* ================= proceso: la burbuja crece con cada etapa ================= */
  var orb = $('.orb'), ball = $('.orb__ball'), num = $('.orb__n'), dots = $$('.orb__dots li'), stages = $$('.stage');
  var SIZES = [.42, .56, .7, .84, .96], at = -1;
  function setStage(i) {
    if (i === at) return; at = i;
    ball.style.setProperty('--s', SIZES[i]);
    num.style.setProperty('--s', SIZES[i]);
    num.textContent = '0' + (i + 1);
    orb.dataset.at = i;
    orb.classList.toggle('is-crowned', i === 4);
    dots.forEach(function (d, j) { d.classList.toggle('is-on', j === i); });
    stages.forEach(function (s, j) { s.classList.toggle('is-on', j === i); });
  }
  function pickStage() {
    var mid = innerHeight * .5, best = 0;
    stages.forEach(function (s, j) { if (s.getBoundingClientRect().top < mid) best = j; });
    setStage(best);
  }
  setStage(0);

  /* ================= barra superior y sección activa ================= */
  var top = $('.top'), lastY = scrollY;
  var navLinks = $$('.top__nav a');
  var secs = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var procEl = $('#proceso'), heroEl = $('.hero'), contact = $('#contacto'), fl = $('.wa-float');
  function onScroll() {
    var y = scrollY;
    top.classList.toggle('is-solid', y > 30);
    top.classList.toggle('is-hidden', y > innerHeight * .9 && y > lastY + 4 && !menuOpen);
    if (y < lastY - 4) top.classList.remove('is-hidden');
    // en celular la barra de etapas ocupa el borde de arriba mientras se lee el proceso
    if (innerWidth <= 860 && !menuOpen) { var pr = procEl.getBoundingClientRect(); if (pr.top < 80 && pr.bottom > 160) top.classList.add('is-hidden'); }
    lastY = y;
    var cur = -1;
    secs.forEach(function (s, j) { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = j; });
    navLinks.forEach(function (a, j) { a.classList.toggle('is-here', j === cur); });
    litWords(); pickStage();
    var cr = contact.getBoundingClientRect();
    fl.classList.toggle('is-away', cr.top < innerHeight * .75);
  }
  var ticking = false;
  addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  onScroll();

  /* ================= burbujas del inicio ================= */
  var cv = $('.hero__bubbles'), bub = null;
  if (cv && window.ALBEBubbles && cv.getContext) {
    bub = new ALBEBubbles(cv, { topFade: true });
    var hint = $('.hero__hint'), popped = 0;
    bub.onPop = function () { popped++; if (hint) hint.classList.remove('is-on'); if (reduce) bub.still(); };
    if (reduce) bub.still();
    else {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !document.hidden) bub.start(); else bub.stop(); }); }).observe(heroEl);
      } else bub.start();
      document.addEventListener('visibilitychange', function () { if (document.hidden) bub.stop(); else if (heroEl.getBoundingClientRect().bottom > 0) bub.start(); });
      if (!matchMedia('(pointer: coarse)').matches) setTimeout(function () { if (!popped && hint) hint.classList.add('is-on'); }, 4200);
    }
    var rz, lw = innerWidth;
    addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () { if (innerWidth === lw && matchMedia('(pointer: coarse)').matches) return; lw = innerWidth; bub.resize(); if (reduce) bub.still(); }, 150);
    });
  }

  /* burbujas de contacto: menos y más llenas, para que se vean sobre el rosa */
  var cv2 = $('.contact__bubbles');
  if (cv2 && window.ALBEBubbles && cv2.getContext) {
    var bub2 = new ALBEBubbles(cv2, { max: 10, min: 7, area: 60000, solid: .7 });
    if (reduce) bub2.still();
    else if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !document.hidden) bub2.start(); else bub2.stop(); }); }).observe(contact);
    addEventListener('resize', function () { clearTimeout(bub2.t); bub2.t = setTimeout(function () { bub2.resize(); if (reduce) bub2.still(); }, 150); });
  }

  /* ================= copiar correo ================= */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () { b.classList.add('is-done'); clearTimeout(b.t); b.t = setTimeout(function () { b.classList.remove('is-done'); }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () { location.href = 'mailto:' + b.dataset.copy; });
      else location.href = 'mailto:' + b.dataset.copy;
    });
  });

  /* ================= intro y entrada ================= */
  var introOn = root.classList.contains('intro-on');
  function ready() { root.classList.add('is-ready'); setTimeout(function () { fl.classList.add('is-in'); }, 900); }
  if (introOn) {
    try { sessionStorage.setItem('albe-intro', '1'); } catch (e) {}
    setTimeout(function () {
      $('.intro').classList.add('is-out');
      ready();
      setTimeout(function () { root.classList.remove('intro-on'); }, 800);
    }, 1250);
  } else ready();

  var yr = $('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
  /* ---------- etapas: términos que se explican al tocarlos ---------- */
  $$('.terms').forEach(function (box) {
    var def = $('.terms__def', box), p = $('p', def), cur = null, t;
    function show(btn) {
      $$('.term', box).forEach(function (b) { b.setAttribute('aria-expanded', b === btn ? 'true' : 'false'); });
      cur = btn;
      clearTimeout(t);
      if (!btn) { def.classList.remove('is-open'); return; }
      var txt = btn.parentNode.querySelector('.term__d').innerHTML;
      if (!def.classList.contains('is-open')) { p.innerHTML = txt; def.classList.add('is-open'); return; }
      p.classList.add('is-fading');
      t = setTimeout(function () { p.innerHTML = txt; p.classList.remove('is-fading'); }, reduce ? 0 : 260);
    }
    $$('.term', box).forEach(function (b) { b.addEventListener('click', function () { show(cur === b ? null : b); }); });
    document.addEventListener('albe:lang', function () { if (cur) p.innerHTML = cur.parentNode.querySelector('.term__d').innerHTML; });
  });

  /* ---------- sobre mí: fotos en pila (toque, flechas y arrastre) ---------- */
  var deck = $('.deck');
  if (deck) {
    var stack = $('.deck__stack', deck), cards = $$('.deck__card', deck), dbtn = $$('.deck__dots button', deck);
    var N = cards.length, front = 0, auto = null, touched = false, LEAVE = reduce ? 0 : 700;
    function place() {
      cards.forEach(function (c, i) { c.dataset.pos = (i - front + N) % N; });
      dbtn.forEach(function (b, i) { if (i === front) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    function stopAuto() { touched = true; clearInterval(auto); auto = null; deck.classList.remove('is-teasing'); }
    // siguiente: la de adelante sale hacia la izquierda mientras las de atrás avanzan, todo a la vez
    function next(fromDrag) {
      var old = cards[front];
      old.classList.add('is-leaving');
      if (fromDrag) old.style.transform = '';
      front = (front + 1) % N; place();
      clearTimeout(old._t); old._t = setTimeout(function () { old.classList.remove('is-leaving'); }, LEAVE);
    }
    // anterior: la última vuelve al frente entrando desde la izquierda
    function prev() {
      var c = cards[(front - 1 + N) % N];
      c.classList.remove('is-leaving');
      c.classList.add('is-entering'); c.offsetWidth;
      front = (front - 1 + N) % N; place();
      requestAnimationFrame(function () { c.classList.remove('is-entering'); });
    }
    function go(i) { if (i === front) return; if (i === (front + 1) % N) return next(); if (i === (front - 1 + N) % N) return prev(); front = i; place(); }

    // arrastre con dedo o mouse, limitado para no invadir el texto
    var x0 = 0, y0 = 0, dx = 0, drag = false, down = false, moved = false;
    stack.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      stopAuto(); down = true; drag = false; moved = false; x0 = e.clientX; y0 = e.clientY; dx = 0;
    });
    stack.addEventListener('pointermove', function (e) {
      if (!down) return;
      var mx = e.clientX - x0, my = e.clientY - y0;
      if (!drag) {
        if (Math.abs(mx) < 8) return;
        if (Math.abs(my) > Math.abs(mx)) { down = false; return; }
        drag = true; moved = true; deck.classList.add('is-dragging');
        try { stack.setPointerCapture(e.pointerId); } catch (_) {}
      }
      var w = stack.offsetWidth;
      // a la izquierda se mueve libre; hacia el texto (derecha) se frena con resistencia
      dx = mx < 0 ? Math.max(mx, -w * .55) : (w * .14) * (1 - Math.exp(-mx / (w * .3)));
      cards[front].style.transform = 'translateX(' + dx + 'px) rotate(' + (dx * .025) + 'deg)';
    });
    function end() {
      if (!down) return;
      down = false;
      if (!drag) return;
      drag = false; deck.classList.remove('is-dragging');
      var w = stack.offsetWidth;
      if (dx < -w * .18) next(true);
      else if (dx > w * .08) { cards[front].style.transform = ''; prev(); }
      else cards[front].style.transform = '';
    }
    stack.addEventListener('pointerup', end);
    stack.addEventListener('pointercancel', end);
    stack.addEventListener('click', function () { if (moved) { moved = false; return; } stopAuto(); next(); });
    stack.addEventListener('dragstart', function (e) { e.preventDefault(); });
    stack.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stopAuto(); prev(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stopAuto(); next(); }
    });
    $('[data-deck="prev"]', deck).addEventListener('click', function () { stopAuto(); prev(); });
    $('[data-deck="next"]', deck).addEventListener('click', function () { stopAuto(); next(); });
    dbtn.forEach(function (b, i) { b.addEventListener('click', function () { stopAuto(); go(i); }); });
    place();

    // al aparecer: un pequeño empujón que enseña que se puede deslizar, y luego pasan solas hasta que la toquen
    if (!reduce && 'IntersectionObserver' in window) {
      var teased = false;
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !touched) {
            if (!teased) { teased = true; setTimeout(function () { if (!touched) deck.classList.add('is-teasing'); }, 600); setTimeout(function () { deck.classList.remove('is-teasing'); }, 3000); }
            if (!auto) auto = setInterval(function () { next(); }, 4500);
          } else if (!e.isIntersecting) { clearInterval(auto); auto = null; }
        });
      }, { threshold: .5 }).observe(deck);
    }
  }

})();
