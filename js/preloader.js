/* ==========================================================
   Shared loading screen logic — no dependencies
   Always clears itself, even if assets stall or JS is interrupted.
   ========================================================== */
(function () {
  'use strict';

  var preloader = document.getElementById('preloader');
  if (!preloader) return;

  var fill = document.getElementById('preloader-fill');
  var pct = document.getElementById('preloader-pct');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start = performance.now();
  var progress = 0;
  var loaded = document.readyState === 'complete';
  var finished = false;

  function render(value) {
    var v = Math.max(0, Math.min(100, value));
    if (fill) fill.style.width = v + '%';
    if (pct) pct.textContent = Math.round(v) + '%';
  }

  function finish() {
    if (finished) return;
    finished = true;
    render(100);
    preloader.classList.add('done');
    document.body.classList.remove('loading');
    window.setTimeout(function () {
      if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
    }, reduced ? 50 : 650);
  }

  window.addEventListener('load', function () { loaded = true; });

  if (reduced) {
    window.setTimeout(finish, 120);
  } else {
    (function tick(now) {
      var elapsed = now - start;
      var target = loaded ? 100 : Math.min(90, (elapsed / 1000) * 90);
      progress += (target - progress) * 0.09;
      if (elapsed > 1800) progress = 100;
      render(progress);
      if (progress >= 99 && (loaded || elapsed > 1800)) {
        window.setTimeout(finish, 180);
        return;
      }
      requestAnimationFrame(tick);
    })(start);
  }

  /* Failsafe: never leave the page stuck behind the overlay. */
  window.setTimeout(finish, 2600);
})();
