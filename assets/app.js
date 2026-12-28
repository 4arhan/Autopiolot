/* Eraproof — shared page behaviour (nav state, back-to-top) */
(function () {
  /* mark the current page in the nav */
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a, .msheet a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
    if (href && href === here) a.setAttribute('aria-current', 'page');
  });

  /* back-to-top button */
  var b = document.createElement('a');
  b.href = '#';
  b.className = 'totop';
  b.setAttribute('aria-label', 'Back to top');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  b.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(b);
  var on = false;
  function check() {
    var want = window.scrollY > 700;
    if (want !== on) { on = want; b.classList.toggle('show', on); }
  }
  window.addEventListener('scroll', check, { passive: true });
  check();
})();
