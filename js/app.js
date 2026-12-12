/* Sagar Nayal — landing page behaviour
   Theme (light by default), copy buttons, footer year, toast,
   scroll reveal and section scroll-spy. */
(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var toast = document.getElementById('toast');
  var CHROME_COLOR = { light: '#f7f3fd', dark: '#0e0817' };
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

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

  /* ---------------------------------------------------------
     Reveal on scroll — fail open when motion or observers are off
  --------------------------------------------------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------------------------------------------------
     Scroll-spy for the Work / Experience nav links
  --------------------------------------------------------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-anchor'));
  var spySections = navAnchors.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  if (!reduceMotion && 'IntersectionObserver' in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var active = navAnchors[spySections.indexOf(entry.target)];
        navAnchors.forEach(function (link) { link.classList.remove('is-active'); });
        if (active) active.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    spySections.forEach(function (section) { spy.observe(section); });
  }
})();
