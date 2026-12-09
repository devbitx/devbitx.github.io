/* Sagar Nayal — scroll progress, sticky header, active nav, mobile menu */
(function () {
  'use strict';
  const { $, $$, finePointer, reducedMotion, showToast, toggleTheme } = window.SP;
  /* ---------------------------------------------------------
     Scroll: progress bar, sticky header, active nav
  --------------------------------------------------------- */
  const progress = $('#scroll-progress');
  const header = $('#site-header');
  const navLinks = $$('#nav-links a[href^="#"]');

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = pct + '%';
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  if ('IntersectionObserver' in window) {
    const linkFor = new Map();
    navLinks.forEach((a) => linkFor.set(a.getAttribute('href').slice(1), a));
    const sections = Array.from(linkFor.keys()).map((id) => document.getElementById(id)).filter(Boolean);
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.remove('active'));
        const active = linkFor.get(entry.target.id);
        if (active) active.classList.add('active');
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------------------------------------------------------
     Mobile nav
  --------------------------------------------------------- */
  const menuBtn = $('#menu-btn');
  const navMenu = $('#nav-links');
  function closeMenu() {
    if (!menuBtn || !navMenu) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    navMenu.classList.remove('open');
  }
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      navMenu.classList.toggle('open', !open);
    });
    navLinks.forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !e.target.closest('.nav')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 940) closeMenu(); });
  }

})();
