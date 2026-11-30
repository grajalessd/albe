(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= idioma ================= */
  var WA = '573147858191';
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
})();
