/* ==========================================================
   Sagar Nayal — Links page interactions
   ========================================================== */
(function () {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const root = document.documentElement;

  /* Theme — light by default, shares the same saved preference as the main portfolio */
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const CHROME_COLOR = { light: '#f7f3fd', dark: '#0e0817' };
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

  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  const themeToggle = $('#theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sagar-theme', next); } catch (e) { /* ignore */ }
      syncThemeMeta();
      showToast(next === 'light' ? 'Light mode on ☀' : 'Dark mode on ☾');
    });
  }

  /* Stagger + reveal */
  $$('.links-group').forEach((group, gi) => {
    $$('.link-card', group).forEach((card, i) => {
      card.style.animationDelay = (i * 60) + 'ms';
    });
    group.style.transitionDelay = (gi * 80) + 'ms';
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px' });
    $$('.reveal').forEach((el) => observer.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* Placeholder cards: explain how to fill them in instead of navigating to # */
  $$('.is-placeholder').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Add your ' + (card.dataset.name || 'social') + ' URL in links.html');
    });
  });

  /* Share */
  const shareBtn = $('#share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const data = {
        title: 'Sagar Nayal — Links',
        text: 'All the places to find Sagar Nayal.',
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(data);
          return;
        }
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(data.url);
        } else {
          const ta = document.createElement('textarea');
          ta.value = data.url;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        showToast('Link copied to clipboard ✓');
      } catch (e) {
        if (e && e.name !== 'AbortError') showToast('Could not share — copy the URL manually');
      }
    });
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
