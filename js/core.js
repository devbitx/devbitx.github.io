/* Sagar Nayal — shared helpers, theme, toast, cursor and footer */
(function () {
  'use strict';
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     Theme
  --------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = $('#theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const CHROME_COLOR = { light: '#f7f3fd', dark: '#0e0817' };

  /* Default is light: the HTML ships with data-theme="light". A saved
     preference, if any, wins so the choice sticks across pages/visits. */
  try {
    const saved = localStorage.getItem('sagar-theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage unavailable */ }

  function syncThemeMeta() {
    if (!themeMeta) return;
    const theme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    themeMeta.setAttribute('content', CHROME_COLOR[theme]);
  }
  syncThemeMeta();

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('sagar-theme', next); } catch (e) { /* ignore */ }
    syncThemeMeta();
    showToast(next === 'light' ? 'Light mode on ☀' : 'Dark mode on ☾');
    return next;
  }
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  /* ---------------------------------------------------------
     Toast
  --------------------------------------------------------- */
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  /* ---------------------------------------------------------
     Custom cursor (desktop only)
  --------------------------------------------------------- */
  if (finePointer) {
    const dot = $('#cursor-dot');
    const ring = $('#cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, input, .flip-card, .tab, .contact-link');
      if (ring) ring.classList.toggle('hovering', !!interactive);
    });
    document.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget && ring) ring.classList.remove('hovering');
    });
  }

  /* ---------------------------------------------------------
     Footer year / back to top
  --------------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
  const backTop = $('#back-top');
  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  /* Shared helpers for the other modules */
  window.SP = { $: $, $$: $$, finePointer: finePointer, reducedMotion: reducedMotion, showToast: showToast, toggleTheme: toggleTheme };

})();
