// Corre antes de pintar: activa estilos con JS, idioma guardado e intro (solo la primera vez en el inicio).
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    if (localStorage.getItem('albe-lang') === 'en') d.setAttribute('lang', 'en');
  } catch (e) {}
  try {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sessionStorage.getItem('albe-intro') && !reduce && !location.hash) d.classList.add('intro-on');
  } catch (e) {}
})();
