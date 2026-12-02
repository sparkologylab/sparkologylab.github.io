(function (global) {
  class SwipeEngine {
    constructor({ stage, bonsaiA, bonsaiB, classes, initialIndex = 0, onProgress, onSwipeStart, onClassSettled }) {
      this.stage = stage;
      this.bonsaiA = bonsaiA;
      this.bonsaiB = bonsaiB;
      this.classes = classes;
      this.maxIndex = classes.length - 1;
      this.onProgress = onProgress;
      this.onSwipeStart = onSwipeStart;
      this.onClassSettled = onClassSettled;

      this.progress = Math.max(0, Math.min(this.maxIndex, initialIndex));
      this.settledIndex = Math.round(this.progress);
      this.pointerId = null;
      this.startX = 0;
      this.startY = 0;
      this.startProgress = this.progress;
      this.isDragging = false;
      this.lastTime = 0;
      this.lastDelta = 0;
      this.velocity = 0;
      this.snapRaf = null;
      this.wheelTimer = null;
      this.preloaded = new Set();

      stage.addEventListener('pointerdown', (e) => this.onDown(e));
      window.addEventListener('pointermove', (e) => this.onMove(e));
      window.addEventListener('pointerup', (e) => this.onUp(e));
      window.addEventListener('pointercancel', (e) => this.onUp(e));
      stage.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
      window.addEventListener('keydown', (e) => this.onKey(e));

      this.render();
      this.preloadAround(this.settledIndex);
      this.onClassSettled?.(this.settledIndex);
    }

    onDown(e) {
      if ((e.pointerType === 'mouse' && e.button !== 0) || this.pointerId !== null) return;
      this.cancelSnap();
      this.pointerId = e.pointerId;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.startProgress = this.progress;
      this.isDragging = false;
      this.velocity = 0;
      this.lastDelta = 0;
      this.lastTime = performance.now();
    }

    onMove(e) {
      if (e.pointerId !== this.pointerId) return;
      const dx = e.clientX - this.startX, dy = e.clientY - this.startY;
      if (!this.isDragging) {
        if (Math.hypot(dx, dy) <= 10) return;
        this.isDragging = true;
        this.stage.classList.add('is-dragging');
        this.onSwipeStart?.();
      }
      const d = dx - dy, now = performance.now();
      this.velocity = (d - this.lastDelta) / Math.max(8, now - this.lastTime);
      this.lastDelta = d;
      this.lastTime = now;
      const raw = this.startProgress + d / 190;
      this.progress = raw < 0 ? raw * 0.22 : raw > this.maxIndex ? this.maxIndex + (raw - this.maxIndex) * 0.22 : raw;
      this.render();
    }

    onUp(e) {
      if (e.pointerId !== this.pointerId) return;
      this.pointerId = null;
      if (!this.isDragging) return;
      this.isDragging = false;
      this.stage.classList.remove('is-dragging');
      const momentum = Math.max(-0.65, Math.min(0.65, this.velocity * 0.25));
      this.animateTo(Math.max(0, Math.min(this.maxIndex, Math.round(this.progress + momentum))));
    }

    onWheel(e) {
      e.preventDefault();
      this.cancelSnap();
      this.onSwipeStart?.();
      this.progress = Math.max(0, Math.min(this.maxIndex, this.progress + (e.deltaX - e.deltaY) / 340));
      this.render();
      clearTimeout(this.wheelTimer);
      this.wheelTimer = setTimeout(() => this.animateTo(Math.round(this.progress)), 110);
    }

    onKey(e) {
      const step = (e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowDown') ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      this.onSwipeStart?.();
      this.animateTo(Math.max(0, Math.min(this.maxIndex, this.settledIndex + step)));
    }

    cancelSnap() {
      if (this.snapRaf !== null) {
        cancelAnimationFrame(this.snapRaf);
        this.snapRaf = null;
      }
    }

    animateTo(target) {
      this.cancelSnap();
      const from = this.progress, to = Math.max(0, Math.min(this.maxIndex, target)), start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 260);
        this.progress = from + (to - from) * (1 - Math.pow(1 - t, 3));
        this.render();
        if (t < 1) {
          this.snapRaf = requestAnimationFrame(step);
        } else {
          this.snapRaf = null;
          this.progress = this.settledIndex = to;
          this.render();
          this.preloadAround(to);
          this.onClassSettled?.(to);
        }
      };
      this.snapRaf = requestAnimationFrame(step);
    }

    render() {
      const p = Math.max(0, Math.min(this.maxIndex, this.progress));
      const lo = Math.floor(p), hi = Math.min(this.maxIndex, lo + 1), blend = p - lo;
      const srcA = this.classes[lo].bonsaiSrc, srcB = this.classes[hi].bonsaiSrc;
      if (this.bonsaiA.dataset.src !== srcA) this.bonsaiA.src = this.bonsaiA.dataset.src = srcA;
      if (this.bonsaiB.dataset.src !== srcB) this.bonsaiB.src = this.bonsaiB.dataset.src = srcB;
      this.bonsaiA.style.opacity = srcA === srcB ? '1' : String(1 - blend);
      this.bonsaiB.style.opacity = srcA === srcB ? '0' : String(blend);
      this.onProgress?.(p);
    }

    preloadAround(index) {
      for (let off = -1; off <= 2; off++) {
        const item = this.classes[index + off];
        if (!item || this.preloaded.has(item.bonsaiSrc)) continue;
        this.preloaded.add(item.bonsaiSrc);
        new Image().src = item.bonsaiSrc;
      }
    }
  }

  (global.Spark = global.Spark || {}).SwipeEngine = SwipeEngine;
})(window);
