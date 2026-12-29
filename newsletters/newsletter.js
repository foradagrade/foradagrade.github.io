// Título da caixa preta: o maior tamanho que cabe na largura com o menor número de linhas que ainda
// deixa a letra grande (2 no computador, 3 ou 4 no celular). Vale para qualquer fonte de título.
(function () {
  var h = document.querySelector('.nl-head h1');
  if (!h) return;
  function lines() {
    var range = document.createRange(), tops = {}, n = 0;
    range.selectNodeContents(h);
    var rects = range.getClientRects();
    for (var i = 0; i < rects.length; i++) {
      var t = Math.round(rects[i].top);
      if (!tops[t]) { tops[t] = true; n++; }
    }
    return n;
  }
  function largest(n, w) {
    var lo = 24, hi = Math.min(128, w / 2);
    for (var i = 0; i < 12; i++) {
      var mid = (lo + hi) / 2;
      h.style.fontSize = mid + 'px';
      if (lines() <= n && h.scrollWidth <= w) lo = mid; else hi = mid;
    }
    return lo;
  }
  function fit() {
    var w = h.clientWidth, min = Math.max(34, Math.min(64, w * .075)), size = 24;
    for (var n = 1; n <= 5; n++) {
      size = largest(n, w);
      if (size >= min) break;
    }
    h.style.fontSize = size + 'px';
  }
  fit();
  if (document.fonts) {
    document.fonts.ready.then(fit);
    document.fonts.addEventListener('loadingdone', fit);
  }
  var timer;
  addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(fit, 100); });
})();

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
