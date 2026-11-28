// Corre antes de pintar: activa estilos con JS, idioma guardado e intro (solo la primera vez en el inicio).
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    var lang = localStorage.getItem('albe-lang');
    if (lang === 'en') d.setAttribute('lang', 'en');
  } catch (e) {}
  try {
    var seen = sessionStorage.getItem('albe-intro');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !reduce && !location.hash) d.classList.add('intro-on');
  } catch (e) {}
})();
