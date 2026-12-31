/**
 * UNSURE LAB 5.0 · Tactile Gesture Engine (Pointer + Click + Keyboard Bulletproof)
 * - Continuous pointer-slide + direct click fallback on 5-point Likert track
 * - Horizontal swipe on Dual-Choice cards
 * - 750ms Long-Press Ritual Reveal (with WeChat/iOS anti-callout safety)
 */
(function () {
  window.GestureEngine = {
    bindLikertSlide(container, onPreview, onCommit) {
      if (!container) return;
      let dragging = false;
      let currentVal = null;
      let lastCommitTs = 0;

      function calcVal(clientX) {
        const rect = container.getBoundingClientRect();
        if (!rect.width) return 3;
        const ratio = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
        return Math.floor(ratio * 5) + 1;
      }

      function commitOnce(v) {
        const now = performance.now();
        if (now - lastCommitTs < 180) return;
        lastCommitTs = now;
        if (onCommit) onCommit(v);
      }

      container.addEventListener('pointerdown', (e) => {
        dragging = true;
        try { container.setPointerCapture(e.pointerId); } catch (_) {}
        const v = calcVal(e.clientX);
        currentVal = v;
        window.AudioEngine && window.AudioEngine.select(v);
        onPreview && onPreview(v);
      });

      container.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const v = calcVal(e.clientX);
        if (v !== currentVal) {
          currentVal = v;
          window.AudioEngine && window.AudioEngine.slideTick(v);
          onPreview && onPreview(v);
        }
      });

      const finish = () => {
        if (!dragging) return;
        dragging = false;
        if (currentVal != null) commitOnce(currentVal);
      };
      container.addEventListener('pointerup', finish);
      container.addEventListener('pointercancel', finish);

      // Direct click fallback for legacy WeChat WebViews, desktop clicks & automated testing
      container.querySelectorAll('.likert-node').forEach(node => {
        node.addEventListener('click', () => {
          const v = Number(node.getAttribute('data-lv'));
          if (!v) return;
          window.AudioEngine && window.AudioEngine.select(v);
          onPreview && onPreview(v);
          commitOnce(v);
        });
      });
    },

    bindSwipeDual(stageEl, onChoose) {
      if (!stageEl) return;
      let startX = 0, dx = 0, active = false;
      stageEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        active = true;
        startX = e.clientX;
        dx = 0;
      });
      stageEl.addEventListener('pointermove', (e) => {
        if (!active) return;
        dx = e.clientX - startX;
        stageEl.style.transform = `translateX(${dx * 0.25}px) rotate(${dx * 0.015}deg)`;
      });
      const end = () => {
        if (!active) return;
        active = false;
        stageEl.style.transform = '';
        if (dx < -55) {
          window.AudioEngine && window.AudioEngine.swipe('left');
          onChoose('L');
        } else if (dx > 55) {
          window.AudioEngine && window.AudioEngine.swipe('right');
          onChoose('R');
        }
      };
      stageEl.addEventListener('pointerup', end);
      stageEl.addEventListener('pointercancel', end);
    },

    bindLongPressRitual(btnEl, fillEl, onComplete) {
      if (!btnEl) return;
      const DURATION = 750;
      let startTs = 0;
      let rafId = null;
      let done = false;

      btnEl.addEventListener('contextmenu', (e) => e.preventDefault());

      function reset() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        if (!done) {
          if (fillEl) fillEl.style.width = '0%';
          window.AudioEngine && window.AudioEngine.chargeStop();
        }
      }

      function tick() {
        const p = Math.min(1, (performance.now() - startTs) / DURATION);
        if (fillEl) fillEl.style.width = `${Math.round(p * 100)}%`;
        window.AudioEngine && window.AudioEngine.chargeUpdate(p);
        if (p >= 1) {
          done = true;
          rafId = null;
          window.AudioEngine && window.AudioEngine.reveal();
          onComplete && onComplete();
          return;
        }
        rafId = requestAnimationFrame(tick);
      }

      btnEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (done) return;
        startTs = performance.now();
        window.AudioEngine && window.AudioEngine.chargeStart();
        rafId = requestAnimationFrame(tick);
      });
      btnEl.addEventListener('pointerup', reset);
      btnEl.addEventListener('pointerleave', reset);
      btnEl.addEventListener('pointercancel', reset);
    }
  };
})();
