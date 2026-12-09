/* Sagar Nayal — Polaroid reel gallery, filters and lightbox */
(function () {
  'use strict';
  const { $, $$, reducedMotion } = window.SP;

  const reel = $('#gallery-grid');
  const lightbox = $('#lightbox');
  if (!reel || !lightbox) return;

  const items = $$('.gallery-item', reel);
  const chips = $$('.filter-chip');
  const prevBtn = $('#reel-prev');
  const nextBtn = $('#reel-next');
  const reelCounter = $('#reel-counter');
  const lbImg = $('#lightbox-img');
  const lbTitle = $('#lightbox-title');
  const lbCaption = $('#lightbox-caption');
  const lbCounter = $('#lightbox-counter');
  const closeBtn = $('#lightbox-close');
  const lightPrevBtn = $('#lightbox-prev');
  const lightNextBtn = $('#lightbox-next');

  let visible = items.slice();
  let current = 0;
  let lastFocused = null;
  let cardStep = 0;
  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startScroll = 0;

  /* ---- Bounded scrolling: stop cleanly at the first / last frame ---- */
  function maxScroll() { return Math.max(0, reel.scrollWidth - reel.clientWidth); }

  /* Snap position of a card, measured from the first card so it matches the
     real scroll-snap points instead of accumulating per-card rounding error. */
  function itemPos(index) {
    if (!visible.length) return 0;
    const first = visible[0];
    const item = visible[Math.max(0, Math.min(visible.length - 1, index))];
    return Math.max(0, Math.min(maxScroll(), item.offsetLeft - first.offsetLeft));
  }
  function endScroll() { return itemPos(visible.length - 1); }
  function clamp(value) { return Math.max(0, Math.min(endScroll(), value)); }

  function nearestIndex(value) {
    const sl = typeof value === 'number' ? value : reel.scrollLeft;
    let best = 0;
    let bestDist = Infinity;
    visible.forEach((item, i) => {
      const dist = Math.abs(itemPos(i) - sl);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  function updateControls(slArg) {
    const sl = typeof slArg === 'number' ? slArg : reel.scrollLeft;
    const atStart = sl <= 2;
    /* Scroll-snap can settle a few pixels short of the measured span, so use
       a small fraction of a card as the end tolerance. */
    const atEnd = sl >= endScroll() - Math.max(8, cardStep * 0.2);

    if (prevBtn) {
      prevBtn.disabled = atStart;
      prevBtn.setAttribute('aria-disabled', String(atStart));
    }
    if (nextBtn) {
      nextBtn.disabled = atEnd;
      nextBtn.setAttribute('aria-disabled', String(atEnd));
    }
    if (reelCounter && visible.length) {
      const index = nearestIndex(sl);
      reelCounter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    }
  }

  function measure() {
    if (visible.length > 1) cardStep = visible[1].offsetLeft - visible[0].offsetLeft;
    if (!cardStep) {
      const gap = parseFloat(getComputedStyle(reel).gap) || 0;
      cardStep = (visible[0] ? visible[0].getBoundingClientRect().width : reel.clientWidth) + gap;
    }
    reel.scrollLeft = clamp(reel.scrollLeft);
    updateControls();
  }

  reel.addEventListener('scroll', updateControls, { passive: true });

  function scrollByCard(dir) {
    if (!visible.length) return;
    const target = itemPos(nearestIndex() + dir);
    updateControls(target);
    reel.scrollTo({ left: target, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
  if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));

  reel.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCard(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
  });

  /* Mouse drag — touch and trackpads scroll natively. Both clamp at the ends. */
  reel.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true; dragMoved = false;
    startX = e.clientX; startScroll = reel.scrollLeft;
    reel.classList.add('dragging');
    try { if (reel.setPointerCapture) reel.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events */ }
  });
  reel.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) dragMoved = true;
    reel.scrollLeft = clamp(startScroll - dx);
    updateControls();
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    reel.classList.remove('dragging');
    try {
      if (reel.releasePointerCapture && reel.hasPointerCapture && reel.hasPointerCapture(e.pointerId)) {
        reel.releasePointerCapture(e.pointerId);
      }
    } catch (err) { /* synthetic events */ }
    updateControls();
    if (dragMoved) setTimeout(() => { dragMoved = false; }, 0);
  }
  reel.addEventListener('pointerup', endDrag);
  reel.addEventListener('pointercancel', endDrag);

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.classList.toggle('active', c === chip));
      visible = items.filter((item) => filter === 'all' || item.dataset.category === filter);
      items.forEach((item) => { item.hidden = !visible.includes(item); });
      reel.scrollLeft = 0;
      requestAnimationFrame(() => { measure(); updateControls(0); });
    });
  });

  /* ---- Lightbox ---- */
  function render() {
    const item = visible[current];
    if (!item) return;
    lbImg.src = item.dataset.src;
    lbImg.alt = item.dataset.title || 'Gallery photo';
    lbTitle.textContent = item.dataset.title || '';
    lbCaption.textContent = item.dataset.caption || '';
    lbCounter.textContent = (current + 1) + ' / ' + visible.length;
  }
  function open(index) {
    lastFocused = document.activeElement;
    current = index;
    render();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    if (closeBtn) closeBtn.focus();
  }
  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }
  function step(dir) {
    if (!visible.length) return;
    current = (current + dir + visible.length) % visible.length;
    render();
  }

  reel.addEventListener('click', (e) => {
    if (dragMoved) { dragMoved = false; return; }
    const item = e.target.closest('.gallery-item');
    if (!item || item.hidden) return;
    const index = visible.indexOf(item);
    if (index !== -1) open(index);
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (lightPrevBtn) lightPrevBtn.addEventListener('click', () => step(-1));
  if (lightNextBtn) lightNextBtn.addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  window.addEventListener('resize', measure);
  requestAnimationFrame(measure);
})();
