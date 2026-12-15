/* Theme toggle. The initial theme is applied by the inline script in <head>
   so there is no flash; this file only wires up the button and live system changes. */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var btn = document.getElementById('theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  var COLORS = { light: '#F0EFED', dark: '#121417' };

  function stored() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; }
    catch (e) { return null; }
  }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function apply(theme, animate) {
    if (animate) {
      root.classList.add('theme-animating');
      window.setTimeout(function () { root.classList.remove('theme-animating'); }, 350);
    }
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', COLORS[theme]);
    if (btn) {
      var toDark = theme === 'light';
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.setAttribute('aria-label', toDark ? 'Switch to dark mode' : 'Switch to light mode');
      btn.setAttribute('title', toDark ? 'Switch to dark mode' : 'Switch to light mode');
    }
  }

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      save(next);               // manual choice overrides system from now on
      apply(next, true);
    });
  }

  // Follow live OS changes only while the visitor hasn't chosen manually
  function onSystemChange(e) {
    if (!stored()) apply(e.matches ? 'dark' : 'light', true);
  }
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange); // older Safari
})();
