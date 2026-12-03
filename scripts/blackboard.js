document.addEventListener('DOMContentLoaded', () => {
  const MAX_UNDO = 10;

  const stage = document.getElementById('bb-stage');
  const board = document.getElementById('board-canvas');
  const overlay = document.getElementById('overlay-canvas');
  const ctx = board.getContext('2d', { willReadFrequently: true });
  const octx = overlay.getContext('2d');
  const preCanvas = document.createElement('canvas');
  const preCtx = preCanvas.getContext('2d', { willReadFrequently: true });

  const eraserCursor = document.getElementById('eraser-cursor');
  const toolButtons = Array.from(document.querySelectorAll('[data-tool]'));
  const colorBtn = document.getElementById('color-btn');
  const colorPopover = document.getElementById('color-popover');
  const colorWheel = document.getElementById('color-wheel');
  const wheelCtx = colorWheel.getContext('2d');
  const wheelReticle = document.getElementById('wheel-reticle');
  const brightnessInput = document.getElementById('color-brightness');
  const chalkResetBtn = document.getElementById('color-chalk-btn');

  const penBtn = document.getElementById('tool-pen');
  const eraserBtn = document.getElementById('tool-eraser');
  const penPopover = document.getElementById('pen-popover');
  const penSizeInput = document.getElementById('pen-size');
  const penPreview = document.getElementById('pen-preview');
  const penSizeLabel = document.getElementById('pen-size-label');

  const eraserPopover = document.getElementById('eraser-popover');
  const eraserSizeInput = document.getElementById('eraser-size');
  const eraserPreview = document.getElementById('eraser-preview');
  const eraserSizeLabel = document.getElementById('eraser-size-label');

  const clearAllBtn = document.getElementById('btn-clear-all');
  const undoBtn = document.getElementById('btn-undo');
  const redoBtn = document.getElementById('btn-redo');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let viewW = 0;
  let viewH = 0;

  let activeTool = 'pen';
  let penSize = Number(penSizeInput.value) || 3.5;
  let eraserSize = Number(eraserSizeInput.value) || 28;
  let hue = 0;
  let sat = 0;
  let val = 1;
  let penColor = '#ffffff';

  const undoStack = [];
  const redoStack = [];
  let activePointerId = null;
  let gesture = null;
  let resizeRaf = 0;

  /* ---------- Color wheel (precomputed V=1 LUT for fast brightness updates) ---------- */
  function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [
      Math.round((r + m) * 255),
      Math.round((g + m) * 255),
      Math.round((b + m) * 255),
    ];
  }

  let wheelBaseLut = null;
  let wheelImgData = null;
  let lastWheelVal = -1;

  function ensureWheelLut() {
    const pxSize = Math.round(184 * Math.min(window.devicePixelRatio || 1, 2));
    if (wheelBaseLut && colorWheel.width === pxSize) return;
    colorWheel.width = pxSize;
    colorWheel.height = pxSize;
    wheelImgData = wheelCtx.createImageData(pxSize, pxSize);
    wheelBaseLut = new Uint8Array(pxSize * pxSize * 4);

    const r = pxSize / 2;
    const r2 = r * r;
    for (let y = 0; y < pxSize; y++) {
      const dy = y - r;
      for (let x = 0; x < pxSize; x++) {
        const dx = x - r;
        const dist2 = dx * dx + dy * dy;
        const idx = (y * pxSize + x) * 4;
        if (dist2 > r2) continue;

        const dist = Math.sqrt(dist2);
        const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const [cr, cg, cb] = hsvToRgb(deg < 0 ? deg + 360 : deg, dist / r, 1);
        wheelBaseLut[idx] = cr;
        wheelBaseLut[idx + 1] = cg;
        wheelBaseLut[idx + 2] = cb;
        wheelBaseLut[idx + 3] = 255;
      }
    }
    lastWheelVal = -1;
  }

  function renderColorWheel() {
    ensureWheelLut();
    if (lastWheelVal === val) return;
    lastWheelVal = val;

    const data = wheelImgData.data;
    const lut = wheelBaseLut;
    const scale = Math.round(val * 256);
    for (let i = 0; i < data.length; i += 4) {
      const a = lut[i + 3];
      if (!a) {
        data[i + 3] = 0;
        continue;
      }
      data[i] = (lut[i] * scale) >> 8;
      data[i + 1] = (lut[i + 1] * scale) >> 8;
      data[i + 2] = (lut[i + 2] * scale) >> 8;
      data[i + 3] = 255;
    }
    wheelCtx.putImageData(wheelImgData, 0, 0);
  }

  function syncPenColor() {
    const [r, g, b] = hsvToRgb(hue, sat, val);
    penColor = `rgb(${r}, ${g}, ${b})`;
    document.documentElement.style.setProperty('--pen-color', penColor);

    const [hr, hg, hb] = hsvToRgb(hue, sat, 1);
    brightnessInput.style.background = `linear-gradient(90deg, #000000 0%, rgb(${hr}, ${hg}, ${hb}) 100%)`;

    const size = colorWheel.clientWidth || 184;
    const radius = (size / 2) * sat;
    const rad = (hue * Math.PI) / 180;
    wheelReticle.style.left = `${size / 2 + Math.cos(rad) * radius}px`;
    wheelReticle.style.top = `${size / 2 + Math.sin(rad) * radius}px`;
  }

  function pickWheelPoint(clientX, clientY) {
    const rect = colorWheel.getBoundingClientRect();
    const r = rect.width / 2;
    const dx = clientX - (rect.left + r);
    const dy = clientY - (rect.top + r);
    const dist = Math.hypot(dx, dy);
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    hue = deg < 0 ? deg + 360 : deg;
    sat = Math.min(1, dist / r);
    syncPenColor();
  }

  let wheelDragging = false;
  colorWheel.addEventListener('pointerdown', (e) => {
    wheelDragging = true;
    colorWheel.setPointerCapture(e.pointerId);
    pickWheelPoint(e.clientX, e.clientY);
  });
  colorWheel.addEventListener('pointermove', (e) => {
    if (wheelDragging) pickWheelPoint(e.clientX, e.clientY);
  });
  colorWheel.addEventListener('pointerup', () => { wheelDragging = false; });
  colorWheel.addEventListener('pointercancel', () => { wheelDragging = false; });

  brightnessInput.addEventListener('input', () => {
    val = Number(brightnessInput.value) / 100;
    renderColorWheel();
    syncPenColor();
  });

  chalkResetBtn.addEventListener('click', () => {
    hue = 0;
    sat = 0;
    val = 1;
    brightnessInput.value = '100';
    renderColorWheel();
    syncPenColor();
  });

  /* ---------- Canvas sizing & content preservation ---------- */
  function resizeCanvases() {
    const rect = stage.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const pxW = Math.round(nextW * nextDpr);
    const pxH = Math.round(nextH * nextDpr);

    if (board.width === pxW && board.height === pxH) return;

    const hadContent = board.width > 0 && board.height > 0;
    const prevW = viewW;
    const prevH = viewH;
    if (hadContent) {
      preCanvas.width = board.width;
      preCanvas.height = board.height;
      preCtx.clearRect(0, 0, preCanvas.width, preCanvas.height);
      preCtx.drawImage(board, 0, 0);
    }

    dpr = nextDpr;
    viewW = nextW;
    viewH = nextH;
    board.width = overlay.width = pxW;
    board.height = overlay.height = pxH;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (hadContent) {
      ctx.drawImage(preCanvas, 0, 0, prevW, prevH);
    }

    preCanvas.width = pxW;
    preCanvas.height = pxH;
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(resizeCanvases);
  });

  /* ---------- Undo / Redo ring (dirty-rect ImageData, max 10 steps) ---------- */
  function syncHistoryButtons() {
    undoBtn.disabled = undoStack.length === 0;
    redoBtn.disabled = redoStack.length === 0;
  }

  function pushStack(stack, step) {
    stack.push(step);
    if (stack.length > MAX_UNDO) stack.shift();
  }

  function pushUndoImage(x, y, data) {
    pushStack(undoStack, { x, y, data });
    redoStack.length = 0;
    syncHistoryButtons();
  }

  function pushUndoRegion(bx, by, bw, bh, sourceCtx) {
    const x = Math.max(0, Math.floor(bx));
    const y = Math.max(0, Math.floor(by));
    const w = Math.min(board.width - x, Math.ceil(bw));
    const h = Math.min(board.height - y, Math.ceil(bh));
    if (w <= 0 || h <= 0) return;
    pushUndoImage(x, y, sourceCtx.getImageData(x, y, w, h));
  }

  function applyHistoryStep(fromStack, toStack) {
    const step = fromStack.pop();
    if (!step) return;
    const current = ctx.getImageData(step.x, step.y, step.data.width, step.data.height);
    pushStack(toStack, { x: step.x, y: step.y, data: current });
    ctx.putImageData(step.data, step.x, step.y);
    syncHistoryButtons();
  }

  const undo = () => applyHistoryStep(undoStack, redoStack);
  const redo = () => applyHistoryStep(redoStack, undoStack);

  /* ---------- Tool state & popovers ---------- */
  const toolPopovers = [
    { tool: 'pen', btn: penBtn, popover: penPopover },
    { tool: 'eraser', btn: eraserBtn, popover: eraserPopover },
  ];

  function closePopovers() {
    colorPopover.hidden = true;
    colorBtn.setAttribute('aria-expanded', 'false');
    toolPopovers.forEach(({ btn, popover }) => {
      popover.hidden = true;
      btn?.setAttribute('aria-expanded', 'false');
    });
  }

  function updateSizeUI(size, labelEl, previewEl, previewPx) {
    labelEl.textContent = String(size);
    previewEl.style.width = `${previewPx}px`;
    previewEl.style.height = `${previewPx}px`;
  }

  function updatePenUI() {
    updateSizeUI(penSize, penSizeLabel, penPreview, Math.max(2, Math.round(penSize)));
  }

  function updateEraserUI() {
    updateSizeUI(eraserSize, eraserSizeLabel, eraserPreview, Math.max(8, Math.min(32, Math.round(eraserSize * 0.42))));
    eraserCursor.style.width = `${eraserSize}px`;
    eraserCursor.style.height = `${eraserSize}px`;
  }

  function setTool(tool) {
    activeTool = tool;
    stage.dataset.tool = tool;
    toolButtons.forEach((btn) => {
      const active = btn.dataset.tool === tool;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (tool !== 'eraser') eraserCursor.classList.remove('is-visible');
  }

  toolButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tool = btn.dataset.tool;
      const entry = toolPopovers.find((item) => item.tool === tool);
      if (entry) {
        const wasOpen = !entry.popover.hidden;
        closePopovers();
        if (activeTool !== tool || !wasOpen) {
          entry.popover.hidden = false;
          entry.btn?.setAttribute('aria-expanded', 'true');
        }
      } else {
        closePopovers();
      }
      setTool(tool);
    });
  });

  colorBtn.addEventListener('click', () => {
    const willOpen = colorPopover.hidden;
    closePopovers();
    setTool('pen');
    if (willOpen) {
      renderColorWheel();
      colorPopover.hidden = false;
      colorBtn.setAttribute('aria-expanded', 'true');
      syncPenColor();
    }
  });

  penSizeInput.addEventListener('input', () => {
    penSize = Number(penSizeInput.value);
    updatePenUI();
  });

  eraserSizeInput.addEventListener('input', () => {
    eraserSize = Number(eraserSizeInput.value);
    updateEraserUI();
  });

  clearAllBtn.addEventListener('click', () => {
    closePopovers();
    const w = board.width;
    const h = board.height;
    const full = ctx.getImageData(0, 0, w, h);
    const src = new Uint32Array(full.data.buffer);
    let minX = w, minY = h, maxX = -1, maxY = -1;

    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        if ((src[row + x] & 0xff000000) !== 0) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX < minX) return;
    // Slice tight dirty bounding box directly in memory without a second GPU readback
    const bw = maxX - minX + 1;
    const bh = maxY - minY + 1;
    const cropped = new ImageData(bw, bh);
    const dst = new Uint32Array(cropped.data.buffer);
    for (let row = 0; row < bh; row++) {
      const srcStart = (minY + row) * w + minX;
      dst.set(src.subarray(srcStart, srcStart + bw), row * bw);
    }
    pushUndoImage(minX, minY, cropped);

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.restore();
  });

  undoBtn.addEventListener('click', () => {
    closePopovers();
    undo();
  });

  redoBtn.addEventListener('click', () => {
    closePopovers();
    redo();
  });

  /* ---------- Drawing & selection gestures ---------- */
  function moveEraserCursor(e) {
    if (activeTool !== 'eraser' || e.pointerType !== 'mouse') {
      eraserCursor.classList.remove('is-visible');
      return;
    }
    const half = eraserSize / 2;
    eraserCursor.style.transform = `translate3d(${e.clientX - half}px, ${e.clientY - half}px, 0)`;
    eraserCursor.classList.add('is-visible');
  }

  function expandBounds(g, x, y) {
    if (x < g.minX) g.minX = x;
    if (x > g.maxX) g.maxX = x;
    if (y < g.minY) g.minY = y;
    if (y > g.maxY) g.maxY = y;
  }

  function tracePolygon(targetCtx, pts) {
    targetCtx.beginPath();
    targetCtx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) {
      targetCtx.lineTo(pts[i], pts[i + 1]);
    }
    targetCtx.closePath();
  }

  function strokeFreehandStep(g, x, y) {
    const midX = (g.lastX + x) * 0.5;
    const midY = (g.lastY + y) * 0.5;
    ctx.beginPath();
    ctx.moveTo(g.midX, g.midY);
    ctx.quadraticCurveTo(g.lastX, g.lastY, midX, midY);
    ctx.stroke();
    g.lastX = x;
    g.lastY = y;
    g.midX = midX;
    g.midY = midY;
    expandBounds(g, x, y);
  }

  function drawSelectionOverlay(g) {
    octx.clearRect(0, 0, viewW, viewH);
    octx.save();
    octx.strokeStyle = 'rgba(248, 250, 252, 0.9)';
    octx.fillStyle = 'rgba(57, 255, 122, 0.08)';
    octx.lineWidth = 1.5;
    octx.setLineDash([6, 5]);

    if (g.tool === 'rect') {
      const rx = Math.min(g.startX, g.curX);
      const ry = Math.min(g.startY, g.curY);
      const rw = Math.abs(g.curX - g.startX);
      const rh = Math.abs(g.curY - g.startY);
      octx.fillRect(rx, ry, rw, rh);
      octx.strokeRect(rx, ry, rw, rh);
    } else if (g.tool === 'lasso' && g.pts.length > 1) {
      tracePolygon(octx, g.pts);
      octx.fill();
      octx.stroke();
    }
    octx.restore();
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (activePointerId !== null) return;

    closePopovers();
    activePointerId = e.pointerId;
    stage.setPointerCapture(e.pointerId);
    moveEraserCursor(e);

    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'pen' || activeTool === 'eraser') {
      preCtx.save();
      preCtx.setTransform(1, 0, 0, 1, 0, 0);
      preCtx.clearRect(0, 0, preCanvas.width, preCanvas.height);
      preCtx.drawImage(board, 0, 0);
      preCtx.restore();

      const width = activeTool === 'eraser' ? eraserSize : penSize;
      ctx.save();
      ctx.globalCompositeOperation = activeTool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = penColor;
      ctx.fillStyle = penColor;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.arc(x, y, width * 0.5, 0, Math.PI * 2);
      ctx.fill();

      gesture = {
        tool: activeTool,
        width,
        rect,
        lastX: x,
        lastY: y,
        midX: x,
        midY: y,
        minX: x,
        minY: y,
        maxX: x,
        maxY: y,
      };
    } else if (activeTool === 'rect') {
      gesture = { tool: 'rect', rect, startX: x, startY: y, curX: x, curY: y };
    } else if (activeTool === 'lasso') {
      gesture = { tool: 'lasso', rect, pts: [x, y], minX: x, minY: y, maxX: x, maxY: y };
    }
  });

  stage.addEventListener('pointermove', (e) => {
    moveEraserCursor(e);
    if (!gesture || e.pointerId !== activePointerId) return;

    const { rect } = gesture;
    if (gesture.tool === 'pen' || gesture.tool === 'eraser') {
      const coalesced = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      const events = coalesced && coalesced.length ? coalesced : [e];
      for (let i = 0; i < events.length; i++) {
        const pt = events[i];
        strokeFreehandStep(gesture, pt.clientX - rect.left, pt.clientY - rect.top);
      }
    } else if (gesture.tool === 'rect') {
      gesture.curX = e.clientX - rect.left;
      gesture.curY = e.clientY - rect.top;
      drawSelectionOverlay(gesture);
    } else if (gesture.tool === 'lasso') {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const pts = gesture.pts;
      const dx = x - pts[pts.length - 2];
      const dy = y - pts[pts.length - 1];
      if (dx * dx + dy * dy >= 9) {
        pts.push(x, y);
        expandBounds(gesture, x, y);
        drawSelectionOverlay(gesture);
      }
    }
  });

  function finishGesture(e) {
    if (!gesture || e.pointerId !== activePointerId) return;
    const g = gesture;
    gesture = null;
    activePointerId = null;

    if (g.tool === 'pen' || g.tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(g.midX, g.midY);
      ctx.lineTo(g.lastX, g.lastY);
      ctx.stroke();
      ctx.restore();

      const pad = Math.ceil((g.width * 0.5 + 2) * dpr);
      pushUndoRegion(
        g.minX * dpr - pad,
        g.minY * dpr - pad,
        (g.maxX - g.minX) * dpr + pad * 2,
        (g.maxY - g.minY) * dpr + pad * 2,
        preCtx
      );
    } else if (g.tool === 'rect') {
      octx.clearRect(0, 0, viewW, viewH);
      const rx = Math.min(g.startX, g.curX);
      const ry = Math.min(g.startY, g.curY);
      const rw = Math.abs(g.curX - g.startX);
      const rh = Math.abs(g.curY - g.startY);
      if (rw > 4 && rh > 4) {
        pushUndoRegion(rx * dpr, ry * dpr, rw * dpr, rh * dpr, ctx);
        ctx.clearRect(rx, ry, rw, rh);
      }
    } else if (g.tool === 'lasso') {
      octx.clearRect(0, 0, viewW, viewH);
      const bw = g.maxX - g.minX;
      const bh = g.maxY - g.minY;
      if (g.pts.length >= 6 && bw > 4 && bh > 4) {
        const pad = 2;
        pushUndoRegion(
          (g.minX - pad) * dpr,
          (g.minY - pad) * dpr,
          (bw + pad * 2) * dpr,
          (bh + pad * 2) * dpr,
          ctx
        );
        ctx.save();
        tracePolygon(ctx, g.pts);
        ctx.clip();
        ctx.clearRect(g.minX - pad, g.minY - pad, bw + pad * 2, bh + pad * 2);
        ctx.restore();
      }
    }
  }

  stage.addEventListener('pointerup', finishGesture);
  stage.addEventListener('pointercancel', finishGesture);
  stage.addEventListener('pointerleave', () => eraserCursor.classList.remove('is-visible'));

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      const k = e.key.toLowerCase();
      if (k === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (k === 'y') {
        e.preventDefault();
        redo();
      }
    } else if (e.key === 'Escape') {
      closePopovers();
    }
  });

  document.getElementById('brand-logo')?.addEventListener('click', (e) => {
    if (window.history.length > 1 && document.referrer) {
      e.preventDefault();
      window.history.back();
    }
  });

  resizeCanvases();
  renderColorWheel();
  syncPenColor();
  updatePenUI();
  updateEraserUI();
});
