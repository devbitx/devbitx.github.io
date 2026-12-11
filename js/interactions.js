/* Sagar Nayal — tabs, accordion, constellation, flip cards, copy buttons */
(function () {
  'use strict';
  const { $, $$, finePointer, reducedMotion, showToast, toggleTheme } = window.SP;
  /* ---------------------------------------------------------
     Expertise tabs
  --------------------------------------------------------- */
  const tabs = $$('.tab');
  const panels = $$('.tab-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const name = tab.dataset.tab;
      tabs.forEach((t) => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      panels.forEach((p) => p.classList.toggle('active', p.id === 'panel-' + name));
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = tabs.indexOf(tab);
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus(); next.click();
    });
  });

  /* ---------------------------------------------------------
     Journey accordion
  --------------------------------------------------------- */
  $$('.journey-head').forEach((head) => {
    head.addEventListener('click', () => {
      const item = head.closest('.journey-item');
      const willOpen = !item.classList.contains('open');
      $$('.journey-item').forEach((other) => {
        other.classList.remove('open');
        $('.journey-head', other).setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     Skill constellation (repel + floating + connecting lines)
  --------------------------------------------------------- */
  const constellation = $('#constellation');
  if (constellation && !reducedMotion) {
    const canvas = $('#skill-canvas');
    const ctx = canvas.getContext('2d');
    const pills = $$('.skill-pill', constellation);
    let w = 0, h = 0, dpr = 1;
    const mouse = { x: -9999, y: -9999 };

    function sizeCanvas() {
      const rect = constellation.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sizeCanvas();
    if ('ResizeObserver' in window) new ResizeObserver(sizeCanvas).observe(constellation);
    else window.addEventListener('resize', sizeCanvas);

    constellation.addEventListener('mousemove', (e) => {
      const r = constellation.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    constellation.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    const points = [];
    (function animate(t) {
      ctx.clearRect(0, 0, w, h);
      points.length = 0;

      pills.forEach((pill, i) => {
        const bx = (parseFloat(pill.dataset.x) / 100) * w;
        const by = (parseFloat(pill.dataset.y) / 100) * h;
        const fx = Math.sin(t / 1100 + i * 1.7) * 9;
        const fy = Math.cos(t / 1300 + i * 2.3) * 9;
        const px = bx + fx, py = by + fy;

        let dx = 0, dy = 0;
        const vx = px - mouse.x, vy = py - mouse.y;
        const distance = Math.hypot(vx, vy);
        if (distance < 140 && distance > 0) {
          const force = ((140 - distance) / 140) * 55;
          dx = (vx / distance) * force;
          dy = (vy / distance) * force;
        }
        const tx = px + dx, ty = py + dy;
        pill.style.transform = `translate3d(${tx - pill.offsetWidth / 2}px, ${ty - pill.offsetHeight / 2}px, 0)`;
        points.push({ x: tx, y: ty });
      });

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
          if (d < 175) {
            const opacity = (1 - d / 175) * 0.4;
            ctx.strokeStyle = `rgba(185, 140, 255, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    })(0);
  } else if (constellation) {
    $$('.skill-pill', constellation).forEach((pill) => {
      pill.style.transform = `translate3d(${(parseFloat(pill.dataset.x) / 100) * constellation.clientWidth - pill.offsetWidth / 2}px, ${(parseFloat(pill.dataset.y) / 100) * constellation.clientHeight - pill.offsetHeight / 2}px, 0)`;
    });
  }

  /* ---------------------------------------------------------
     Flip cards
  --------------------------------------------------------- */
  $$('.flip-card').forEach((card) => {
    const flip = () => card.classList.toggle('flipped');
    card.addEventListener('click', flip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
  });

  /* ---------------------------------------------------------
     Copy-to-clipboard buttons
  --------------------------------------------------------- */
  $$('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          copied = true;
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand('copy');
          ta.remove();
        }
      } catch (e) { copied = false; }
      showToast(copied ? 'Copied: ' + value : 'Copy failed — select the text manually');
    });
  });

})();
