(function () {
  var btn = document.getElementById('menubtn');
  var head = document.getElementById('top');
  if (!btn || !head) return;
  function set(open) {
    head.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? "Close menu" : "Open menu");
  }
  btn.addEventListener('click', function () { set(!head.classList.contains('nav-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.getElementById('navlinks').addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); });
})();
