(function (global) {
  class SwipeEngine {
    constructor({ stage, bonsai3d, studentsLayer, studentsA, studentsB, classes, initialIndex = 0, onProgress, onSwipeStart, onClassSettled }) {
      this.stage = stage;
      this.bonsai3d = bonsai3d;
      this.studentsLayer = studentsLayer;
      this.studentsA = studentsA;
      this.studentsB = studentsB;
      this.classes = classes;
      this.maxIndex = classes.length - 1;
      this.onProgress = onProgress;
      this.onSwipeStart = onSwipeStart;
      this.onClassSettled = onClassSettled;

      this.progress = Math.max(0, Math.min(this.maxIndex, initialIndex));
      this.settledIndex = Math.round(this.progress);
      this.pointerId = null;
      this.dragAction = null; // 'grade' | 'rotate'
      this.startX = 0;
      this.startY = 0;
      this.lastRotX = 0;
      this.lastRotTime = 0;
      this.dragStartProgress = this.progress;
      this.dragStartD = 0;
      this.dragTarget = this.progress;
      this.snapTarget = this.settledIndex;
      this.isDragging = false;
      this.mode = 'idle'; // 'idle' | 'drag' | 'coast' | 'snap'
      this.velocity = 0;
      this.samples = [];
      this.lastMoveTime = 0;
      this.lastFrameTime = 0;
      this.rafId = null;
      this.preloaded = new Set();
      this.imageCache = [];

      // Drag is strictly the only way: left-side drag changes class; right-side drag rotates 3D bonsai.
      stage.addEventListener('pointerdown', (e) => this.onDown(e));
      window.addEventListener('pointermove', (e) => this.onMove(e));
      window.addEventListener('pointerup', (e) => this.onUp(e));
      window.addEventListener('pointercancel', (e) => this.onUp(e));

      this.render();
      this.preloadAround(this.settledIndex);
      setTimeout(() => this.preloadAll(), 120);
      this.onClassSettled?.(this.settledIndex);
    }

    getSplitX() {
      return window.innerWidth * 0.44;
    }

    rubberBand(raw) {
      if (raw < 0) {
        const over = -raw;
        return -((over * 0.35) / (1 + over * 0.45));
      }
      if (raw > this.maxIndex) {
        const over = raw - this.maxIndex;
        return this.maxIndex + (over * 0.35) / (1 + over * 0.45);
      }
      return raw;
    }

    pxPerGrade() {
      return Math.max(120, Math.min(190, Math.min(window.innerWidth, window.innerHeight) * 0.24));
    }

    onDown(e) {
      if ((e.pointerType === 'mouse' && e.button !== 0) || this.pointerId !== null) return;
      if (e.target.closest('#brand-logo')) return;
      this.pointerId = e.pointerId;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.lastRotX = e.clientX;
      this.lastRotTime = performance.now();
      this.dragAction = e.clientX >= this.getSplitX() ? 'rotate' : 'grade';
      this.isDragging = false;
      this.samples = [];
      this.lastMoveTime = this.lastRotTime;

      if (this.dragAction === 'grade') {
        this.stopLoop();
        this.mode = 'idle';
        this.velocity = 0;
        this.dragStartProgress = this.progress;
        this.dragTarget = this.progress;
        this.dragStartD = 0;
      }
    }

    onMove(e) {
      if (e.pointerId !== this.pointerId) {
        if (this.pointerId === null && e.pointerType === 'mouse') {
          this.bonsai3d?.handlePointerMove(e.clientX, e.clientY);
        }
        return;
      }

      const dx = e.clientX - this.startX;
      const dy = e.clientY - this.startY;
      const now = performance.now();

      if (!this.isDragging) {
        if (Math.hypot(dx, dy) <= 10) return;
        this.isDragging = true;
        this.stage.classList.add('is-dragging');
        this.onSwipeStart?.();

        if (this.dragAction === 'rotate') {
          this.lastRotX = this.startX + (dx === 0 ? 0 : Math.sign(dx) * Math.min(Math.abs(dx), 10));
          this.lastRotTime = now;
          this.bonsai3d?.startRotate();
        } else {
          const d = dx - dy;
          this.dragStartD = d;
          this.dragTarget = this.progress;
          this.mode = 'drag';
          this.samples = [{ t: now, p: this.dragTarget }];
          this.lastMoveTime = now;
          this.startLoop();
          return;
        }
      }

      if (this.dragAction === 'rotate') {
        const deltaX = e.clientX - this.lastRotX;
        const dtSec = (now - this.lastRotTime) / 1000;
        this.lastRotX = e.clientX;
        this.lastRotTime = now;
        this.bonsai3d?.rotateBy(deltaX * 0.0095, dtSec);
        return;
      }

      const d = dx - dy;
      const raw = this.dragStartProgress + (d - this.dragStartD) / this.pxPerGrade();
      this.dragTarget = this.rubberBand(raw);
      this.samples.push({ t: now, p: this.dragTarget });
      while (this.samples.length > 2 && now - this.samples[0].t > 100) {
        this.samples.shift();
      }
      this.lastMoveTime = now;
    }

    onUp(e) {
      if (e.pointerId !== this.pointerId) return;
      this.pointerId = null;
      const action = this.dragAction;
      this.dragAction = null;

      if (!this.isDragging) {
        if (this.bonsai3d?.handleTap(e.clientX, e.clientY)) return;
        if (action === 'grade' && this.mode === 'idle' && Math.abs(this.progress - this.settledIndex) > 0.001) {
          this.snapTo(Math.round(this.progress));
        }
        return;
      }

      this.isDragging = false;
      this.stage.classList.remove('is-dragging');

      if (action === 'rotate') {
        this.bonsai3d?.endRotate();
        return;
      }

      const now = performance.now();
      while (this.samples.length > 2 && now - this.samples[0].t > 110) {
        this.samples.shift();
      }

      if (now - this.lastMoveTime > 90) {
        this.velocity = 0;
      } else if (this.samples.length >= 2) {
        const first = this.samples[0];
        const last = this.samples[this.samples.length - 1];
        const dtSec = (last.t - first.t) / 1000;
        if (dtSec > 0.004) {
          this.velocity = Math.max(-28, Math.min(28, (last.p - first.p) / dtSec));
        }
      }

      if (this.progress < 0 || this.progress > this.maxIndex || Math.abs(this.velocity) < 1.5) {
        this.snapTo(Math.round(this.progress + this.velocity / 10));
      } else {
        this.mode = 'coast';
        this.startLoop();
      }
    }

    snapTo(target) {
      this.snapTarget = Math.max(0, Math.min(this.maxIndex, target));
      this.mode = 'snap';
      this.startLoop();
    }

    startLoop() {
      if (this.rafId !== null) return;
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame((now) => this.tick(now));
    }

    stopLoop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    springStep(target, omega, dt) {
      const y0 = this.progress - target;
      const c2 = this.velocity + omega * y0;
      const e = Math.exp(-omega * dt);
      const y = (y0 + c2 * dt) * e;
      this.progress = target + y;
      this.velocity = c2 * e - omega * y;
    }

    tick(now) {
      this.rafId = null;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;

      if (this.mode === 'drag') {
        this.springStep(this.dragTarget, 42, dt);
      } else if (this.mode === 'coast') {
        const friction = 4.6;
        const decay = Math.exp(-friction * dt);
        this.progress += this.velocity * ((1 - decay) / friction);
        this.velocity *= decay;
        this.preloadAround(Math.round(Math.max(0, Math.min(this.maxIndex, this.progress))));
        if (this.progress < 0 || this.progress > this.maxIndex || Math.abs(this.velocity) < 1.5) {
          this.snapTo(Math.round(this.progress + this.velocity / 10));
        }
      } else if (this.mode === 'snap') {
        this.springStep(this.snapTarget, 14, dt);
        if (Math.abs(this.progress - this.snapTarget) < 0.0015 && Math.abs(this.velocity) < 0.01) {
          this.progress = this.settledIndex = this.snapTarget;
          this.velocity = 0;
          this.mode = 'idle';
          this.render();
          this.preloadAround(this.settledIndex);
          this.onClassSettled?.(this.settledIndex);
          return;
        }
      }

      this.render();
      if (this.mode !== 'idle') {
        this.rafId = requestAnimationFrame((t) => this.tick(t));
      }
    }

    crossFade(imgA, imgB, srcA, srcB, blend) {
      if (!imgA || !imgB) return;
      if (imgA.dataset.src !== srcA) imgA.src = imgA.dataset.src = srcA;
      if (imgB.dataset.src !== srcB) imgB.src = imgB.dataset.src = srcB;
      if (srcA === srcB) {
        imgA.style.opacity = '1';
        imgB.style.opacity = '0';
      } else {
        imgA.style.opacity = String(1 - blend);
        imgB.style.opacity = String(blend);
      }
    }

    render() {
      const p = Math.max(0, Math.min(this.maxIndex, this.progress));
      const lo = Math.floor(p), hi = Math.min(this.maxIndex, lo + 1), blend = p - lo;
      const clsA = this.classes[lo], clsB = this.classes[hi];
      this.bonsai3d?.setProgress(p);
      this.crossFade(this.studentsA, this.studentsB, clsA.studentsSrc, clsB.studentsSrc, blend);
      if (this.studentsLayer) {
        const scale = 0.74 + (p / this.maxIndex) * 0.34;
        this.studentsLayer.style.transform = `scale(${scale.toFixed(4)})`;
      }
      this.onProgress?.(p);
    }

    preloadImage(src) {
      if (!src || this.preloaded.has(src)) return;
      this.preloaded.add(src);
      const img = new Image();
      img.src = src;
      img.decode?.().catch(() => {});
      this.imageCache.push(img);
    }

    preloadAround(index) {
      for (let off = -1; off <= 2; off++) {
        const item = this.classes[index + off];
        if (!item) continue;
        this.preloadImage(item.studentsSrc);
      }
    }

    preloadAll() {
      for (let i = 0; i < this.classes.length; i++) {
        this.preloadImage(this.classes[i].studentsSrc);
      }
    }
  }

  (global.Spark = global.Spark || {}).SwipeEngine = SwipeEngine;
})(window);
