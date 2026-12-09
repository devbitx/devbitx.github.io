/* Sagar Nayal — reveal animations, counters, typing and magnetic buttons */
(function () {
  'use strict';
  const { $, $$, finePointer, reducedMotion, showToast, toggleTheme } = window.SP;
  /* ---------------------------------------------------------
     Reveal on scroll + count-up + animated bars
  --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    $$('.reveal').forEach((el) => revealObserver.observe(el));

    const statObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const duration = 1300;
        const start = performance.now();
        (function tick(now) {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        })(start);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach((el) => statObserver.observe(el));

    const barObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$('.bar-fill', entry.target).forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.value + '%'; }, i * 110);
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    const panel = $('.about-panel');
    if (panel) barObserver.observe(panel);
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
    $$('.bar-fill').forEach((bar) => { bar.style.width = bar.dataset.value + '%'; });
  }

  /* ---------------------------------------------------------
     Hero typing effect
  --------------------------------------------------------- */
  const typedEl = $('#typed-text');
  if (typedEl && !reducedMotion) {
    const phrases = [
      'R&D operations',
      'global sourcing',
      'import-export data',
      'technical textiles',
      'AR/VR tinkering',
      'supplier negotiations'
    ];
    let phrase = 0, char = 0, deleting = false;
    (function type() {
      const current = phrases[phrase];
      if (!deleting) {
        char++;
        typedEl.textContent = current.slice(0, char);
        if (char === current.length) { deleting = true; return setTimeout(type, 1700); }
      } else {
        char--;
        typedEl.textContent = current.slice(0, char);
        if (char === 0) { deleting = false; phrase = (phrase + 1) % phrases.length; }
      }
      setTimeout(type, deleting ? 45 : 85);
    })();
  }

  /* ---------------------------------------------------------
     Magnetic buttons
  --------------------------------------------------------- */
  if (finePointer && !reducedMotion) {
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

})();
