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

/* Long catalogue grids show six cards first, with a button for the rest */
(function () {
  var page = (location.pathname.split('/').pop() || '').toLowerCase();
  if (page !== 'solutions.html' && page !== 'cases.html') return;
  document.querySelectorAll('.grid.grid-3').forEach(function (g) {
    var n = g.querySelectorAll(':scope > .card').length;
    if (n <= 6) return;
    g.classList.add('is-clamped');
    var row = document.createElement('div');
    row.className = 'more-row';
    var b = document.createElement('button');
    b.className = 'btn btn-ghost';
    b.innerHTML = 'Show all ' + n + ' <span class="ar">↓</span>';
    b.addEventListener('click', function () { g.classList.remove('is-clamped'); row.remove(); });
    row.appendChild(b);
    g.insertAdjacentElement('afterend', row);
  });
  /* if the link points at a hidden card, open its grid */
  if (location.hash) {
    var t = document.querySelector(location.hash);
    var g = t && t.closest && t.closest('.grid.is-clamped');
    if (g) { g.classList.remove('is-clamped'); if (g.nextElementSibling && g.nextElementSibling.className === 'more-row') g.nextElementSibling.remove(); t.scrollIntoView(); }
  }
})();
