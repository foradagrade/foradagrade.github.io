// Interruptor de tema da newsletter: o mesmo da landing (src/shared.js), com a transição em círculo.
// O script inline do <head> já aplicou o tema salvo antes da pintura.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  function applyTheme(t) {
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
    btn.setAttribute('aria-checked', String(t === 'dark'));
  }
  btn.setAttribute('aria-checked', String(root.dataset.theme === 'dark'));
  btn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme(next);
      return;
    }
    var r = btn.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    var rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(function () { applyTheme(next); }).ready.then(function () {
      root.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + rad + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    });
  });
})();
