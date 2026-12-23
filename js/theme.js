// Light and dark switch. Light is the default; the choice is saved in the browser.
// Loaded in <head> without defer, so a saved dark theme applies before the page is drawn.
(function () {
  var root = document.documentElement;
  var button;

  function saved() {
    try { return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; }
    catch (e) { return root.dataset.theme || 'light'; }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    if (!button) return;
    var other = theme === 'dark' ? 'light' : 'dark';
    button.textContent = other;
    button.setAttribute('aria-label', 'Switch to ' + other + ' theme');
  }

  apply(saved());

  // The button is added here, so it never shows when JavaScript is off.
  document.addEventListener('DOMContentLoaded', function () {
    button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      apply(next);
    });
    document.querySelector('.site-header .site-nav').append(button);
    apply(root.dataset.theme);
  });

  // Match a choice made in another tab, or on a page returned to with Back.
  window.addEventListener('storage', function () { apply(saved()); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) apply(saved()); });
})();
