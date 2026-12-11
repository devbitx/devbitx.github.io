/* Sagar Nayal — landing page behaviour
   Theme (light by default), copy buttons, footer year, toast. */
(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var toast = document.getElementById('toast');
  var CHROME_COLOR = { light: '#f7f3fd', dark: '#0e0817' };

  /* ---------------------------------------------------------
     Theme — light unless the visitor saved a choice
  --------------------------------------------------------- */
  try {
    var saved = localStorage.getItem('sagar-theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage unavailable */ }

  function syncThemeMeta() {
    if (!themeMeta) return;
    var theme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    themeMeta.setAttribute('content', CHROME_COLOR[theme]);
  }
  syncThemeMeta();

  /* ---------------------------------------------------------
     Toast
  --------------------------------------------------------- */
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sagar-theme', next); } catch (e) { /* ignore */ }
      syncThemeMeta();
      showToast(next === 'light' ? 'Light mode on' : 'Dark mode on');
    });
  }

  /* ---------------------------------------------------------
     Copy buttons
  --------------------------------------------------------- */
  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) { showToast(ok ? 'Copied: ' + text : 'Copy failed — select it manually'); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
      } else {
        done(legacyCopy(text));
      }
    });
  });

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
