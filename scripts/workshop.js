document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const progressEl = document.getElementById('progress-fill');
  const stage = document.getElementById('deck-stage');
  const viewport = document.getElementById('slides-viewport');

  let current = 0;
  let initialized = false;

  function goTo(index, dir) {
    const next = Math.max(0, Math.min(total - 1, index));
    if (initialized && next === current) return;
    initialized = true;

    const direction = dir || (next >= current ? 'next' : 'prev');
    viewport.dataset.dir = direction;

    slides[current].classList.remove('is-active', 'is-settling');
    slides[current].style.transform = '';
    current = next;

    const activeSlide = slides[current];
    activeSlide.style.transform = '';
    activeSlide.classList.remove('is-settling');
    activeSlide.classList.add('is-active');

    progressEl.style.width = `${((current + 1) / total) * 100}%`;

    const newHash = `#slide=${current + 1}`;
    if (window.location.hash !== newHash) {
      history.replaceState(null, '', newHash);
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(current + 1, 'next');
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1, 'prev');
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0, 'prev');
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total - 1, 'next');
    }
  });

  // Prevent browser native image drag from stealing pointer swipes
  stage.addEventListener('dragstart', (e) => e.preventDefault());

  // Pointer swipe support (mouse drag, touch, and pen)
  let drag = null;

  function resetDragVisual() {
    stage.classList.remove('is-dragging');
    const active = slides[current];
    if (active && active.style.transform) {
      active.classList.add('is-settling');
      active.style.transform = '';
    }
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (drag !== null) return;
    const tableWrap = e.target.closest('.table-wrap');
    if (tableWrap && tableWrap.scrollWidth > tableWrap.clientWidth) return;

    drag = {
      id: e.pointerId,
      type: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      locked: false,
      aborted: false,
    };
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id || drag.aborted) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.locked) {
      const dist = Math.hypot(dx, dy);
      if (dist < 10) return;
      // Yield to vertical scroll on touch if user is scrolling vertically
      if (drag.type !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.1) {
        drag.aborted = true;
        return;
      }
      if (Math.abs(dx) < Math.abs(dy)) return;
      drag.locked = true;
      stage.classList.add('is-dragging');
      slides[current].classList.remove('is-settling');
    }

    const atEdge = (current === 0 && dx > 0) || (current === total - 1 && dx < 0);
    const offset = atEdge ? dx * 0.25 : dx * 0.65;
    slides[current].style.transform = `translate3d(${offset}px, 0, 0)`;
  });

  function finishPointer(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const currentDrag = drag;
    drag = null;

    if (!currentDrag.locked || currentDrag.aborted) {
      resetDragVisual();
      return;
    }

    const dx = e.clientX - currentDrag.startX;
    const dt = Math.max(16, performance.now() - currentDrag.startTime);
    const velocity = dx / dt;
    const shouldAdvance = Math.abs(dx) > 48 || (Math.abs(dx) > 20 && Math.abs(velocity) > 0.35);

    stage.classList.remove('is-dragging');
    if (shouldAdvance) {
      const step = dx < 0 ? 1 : -1;
      const target = current + step;
      if (target >= 0 && target < total) {
        goTo(target, step > 0 ? 'next' : 'prev');
        return;
      }
    }
    resetDragVisual();
  }

  window.addEventListener('pointerup', finishPointer);
  window.addEventListener('pointercancel', finishPointer);

  // Trackpad two-finger swipe & desktop wheel support
  let wheelAccum = 0;
  let wheelCooldownUntil = 0;
  let wheelResetTimer = null;
  stage.addEventListener('wheel', (e) => {
    const canScrollY = stage.scrollHeight > stage.clientHeight + 2;
    const useX = Math.abs(e.deltaX) >= Math.abs(e.deltaY);
    if (!useX && canScrollY) return;

    const delta = useX ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 3) return;
    e.preventDefault();

    const now = performance.now();
    if (now < wheelCooldownUntil) return;

    clearTimeout(wheelResetTimer);
    wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 160);

    wheelAccum += delta;
    if (Math.abs(wheelAccum) >= 48) {
      const step = wheelAccum > 0 ? 1 : -1;
      wheelAccum = 0;
      wheelCooldownUntil = now + 320;
      goTo(current + step, step > 0 ? 'next' : 'prev');
    }
  }, { passive: false });

  const match = window.location.hash.match(/slide=(\d+)/);
  const startIdx = match ? Number(match[1]) - 1 : 0;
  goTo(Number.isFinite(startIdx) ? startIdx : 0, 'next');
  requestAnimationFrame(() => document.body.classList.add('deck-is-interactive'));
});
