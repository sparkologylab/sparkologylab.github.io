(function (global) {
  const TAU = Math.PI * 2;
  const line = (ctx, x1, y1, x2, y2, color, lw = 2) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  const dot = (ctx, x, y, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };

  const GLYPHS = {
    pendulum(ctx, cx, cy, r, t) {
      const py = cy - r * 0.56, len = r * 1.08, a = Math.sin(t * 2.8) * 0.58;
      const bx = cx + Math.sin(a) * len, by = py + Math.cos(a) * len;
      ctx.strokeStyle = 'rgba(130, 255, 174, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, py, len, Math.PI / 2 - 0.62, Math.PI / 2 + 0.62);
      ctx.stroke();
      line(ctx, cx, py, bx, by, '#c8ffdc', 2.2);
      dot(ctx, bx, by, 7, '#39ff7a');
    },
    wave(ctx, cx, cy, r, t) {
      line(ctx, cx - r * 0.78, cy, cx + r * 0.78, cy, 'rgba(130, 255, 174, 0.25)', 1.2);
      [[0.14, 3.8, 0.34, '#39ff7a', 2.4], [0.22, -2.6, 0.2, 'rgba(210, 255, 226, 0.75)', 1.5]].forEach(([f, s, amp, col, lw]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.beginPath();
        for (let x = -r * 0.75; x <= r * 0.75; x += 2) {
          const y = cy + Math.sin(x * f - t * s) * r * amp * Math.max(0, Math.cos((x / (r * 0.85)) * (Math.PI / 2)));
          x === -r * 0.75 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y);
        }
        ctx.stroke();
      });
    },
    optics(ctx, cx, cy, r, t) {
      const pr = r * 0.44, sweep = Math.sin(t * 2.2) * 5;
      ctx.strokeStyle = 'rgba(215, 255, 228, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - pr);
      ctx.lineTo(cx + pr * 0.92, cy + pr * 0.65);
      ctx.lineTo(cx - pr * 0.92, cy + pr * 0.65);
      ctx.closePath();
      ctx.stroke();
      line(ctx, cx - r * 0.8, cy + 4 + sweep * 0.4, cx - pr * 0.38, cy - 2, '#fff', 2);
      ['#39ff7a', '#9dffbe', '#22d97c'].forEach((c, i) => line(ctx, cx + pr * 0.36, cy - 2, cx + r * 0.82, cy - 12 + i * 12 + sweep, c, 1.8));
    },
    atom(ctx, cx, cy, r, t) {
      dot(ctx, cx, cy, 4.5, '#39ff7a');
      [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((tilt, i) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.strokeStyle = 'rgba(136, 255, 178, 0.48)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.72, r * 0.28, 0, 0, TAU);
        ctx.stroke();
        const a = t * (2.5 + i * 0.4) + i * 2.1;
        dot(ctx, Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.28, 3.2, '#e8fff0');
        ctx.restore();
      });
    },
    helix(ctx, cx, cy, r, t) {
      for (let i = 0; i <= 14; i++) {
        const y = cy - r * 0.65 + (i / 14) * r * 1.3;
        const p = (i / 14) * Math.PI * 2.4 + t * 3;
        const x1 = cx + Math.sin(p) * r * 0.36, x2 = cx - Math.sin(p) * r * 0.36;
        line(ctx, x1, y, x2, y, 'rgba(130, 255, 174, 0.42)', 1.4);
        dot(ctx, x1, y, 2.7, Math.cos(p) > 0 ? '#39ff7a' : '#d6ffe4');
        dot(ctx, x2, y, 2.7, Math.cos(p) > 0 ? '#39ff7a' : '#d6ffe4');
      }
    },
    cell(ctx, cx, cy, r, t) {
      const split = (Math.sin(t * 2) * 0.5 + 0.5) * r * 0.28;
      [-1, 1].forEach((d) => {
        ctx.strokeStyle = '#39ff7a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx + d * split, cy, r * 0.42, 0, TAU);
        ctx.stroke();
        dot(ctx, cx + d * (split + 3), cy, 4.2, 'rgba(216, 255, 228, 0.85)');
      });
    },
    geometry(ctx, cx, cy, r, t) {
      for (let ring = 0; ring < 3; ring++) {
        const rad = r * (0.74 - ring * 0.2), rot = t * (0.7 + ring * 0.45) * (ring % 2 === 0 ? 1 : -1);
        ctx.strokeStyle = ring === 0 ? '#39ff7a' : 'rgba(206, 255, 224, 0.72)';
        ctx.lineWidth = ring === 0 ? 2.2 : 1.5;
        ctx.beginPath();
        for (let i = 0; i <= 3; i++) {
          const a = rot + (i / 3) * TAU, px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    },
    parabola(ctx, cx, cy, r, t) {
      line(ctx, cx - r * 0.72, cy + r * 0.45, cx + r * 0.72, cy + r * 0.45, 'rgba(130, 255, 174, 0.26)', 1.2);
      ctx.strokeStyle = 'rgba(180, 255, 206, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = -20; i <= 20; i++) {
        const u = i / 20, px = cx + u * r * 0.68, py = cy + r * 0.45 - (1 - u * u) * r * 0.86;
        i === -20 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
      const u = Math.sin(t * 2.4) * 0.88;
      dot(ctx, cx + u * r * 0.68, cy + r * 0.45 - (1 - u * u) * r * 0.86, 5, '#39ff7a');
    },
    neural(ctx, cx, cy, r, t) {
      const nodes = [[-0.55, [-0.36, 0, 0.36]], [0, [-0.46, -0.15, 0.15, 0.46]], [0.55, [-0.24, 0.24]]]
        .map(([ox, ys]) => ys.map((oy) => ({ x: cx + ox * r * 1.1, y: cy + oy * r * 1.05 })));
      const pulse = (t * 2.4) % 2;
      for (let l = 0; l < nodes.length - 1; l++) {
        nodes[l].forEach((a, ia) => nodes[l + 1].forEach((b, ib) => {
          const on = Math.abs(pulse - l) < 0.7 && (ia + ib) % 2 === 0;
          line(ctx, a.x, a.y, b.x, b.y, on ? '#39ff7a' : 'rgba(130, 255, 174, 0.28)', on ? 2 : 1.1);
        }));
      }
      nodes.forEach((layer, l) => layer.forEach((pt, idx) => {
        const on = Math.sin(t * 4.5 - l * 1.4 + idx) > 0.3;
        dot(ctx, pt.x, pt.y, on ? 4.2 : 3.2, on ? '#39ff7a' : '#d8ffe6');
      }));
    },
    robotArm(ctx, cx, cy, r, t) {
      const bx = cx - r * 0.34, by = cy + r * 0.48, a1 = -1.05 + Math.sin(t * 2.1) * 0.42, a2 = 0.85 + Math.cos(t * 2.8) * 0.55;
      const jx = bx + Math.cos(a1) * r * 0.62, jy = by + Math.sin(a1) * r * 0.62;
      const ex = jx + Math.cos(a1 + a2) * r * 0.52, ey = jy + Math.sin(a1 + a2) * r * 0.52;
      ctx.lineCap = 'round';
      line(ctx, bx, by, jx, jy, '#d4ffe2', 3.2);
      line(ctx, jx, jy, ex, ey, '#d4ffe2', 3.2);
      dot(ctx, bx, by, 4.5, '#39ff7a');
      dot(ctx, jx, jy, 4.5, '#39ff7a');
      ctx.strokeStyle = '#39ff7a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, a1 + a2 - 1.1, a1 + a2 + 1.1);
      ctx.stroke();
    },
    rover(ctx, cx, cy, r, t) {
      const bob = Math.sin(t * 6) * 1.4, bw = r * 0.96, bh = r * 0.34;
      line(ctx, cx + bw * 0.22, cy - bh * 0.5 + bob, cx + bw * 0.22, cy - r * 0.56 + bob, '#d4ffe2', 2.2);
      line(ctx, cx + bw * 0.22, cy - r * 0.56 + bob, cx + bw * 0.42, cy - r * 0.56 + bob, '#d4ffe2', 2.2);
      ctx.strokeRect(cx - bw / 2, cy - bh / 2 + bob, bw, bh);
      [-0.36, 0, 0.36].forEach((ox) => {
        const wx = cx + ox * bw, wy = cy + bh * 0.65, sp = t * 5.2;
        ctx.strokeStyle = '#39ff7a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wx, wy, 6.5, 0, TAU);
        ctx.stroke();
        line(ctx, wx + Math.cos(sp) * 5, wy + Math.sin(sp) * 5, wx - Math.cos(sp) * 5, wy - Math.sin(sp) * 5, '#39ff7a', 2);
      });
    },
    gears(ctx, cx, cy, r, t) {
      const gear = (gx, gy, gr, teeth, rot, col) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < teeth * 2; i++) {
          const rad = i % 2 === 0 ? gr : gr * 0.76, a = (i / (teeth * 2)) * TAU;
          i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, gr * 0.26, 0, TAU);
        ctx.stroke();
        ctx.restore();
      };
      gear(cx - r * 0.24, cy + r * 0.1, r * 0.42, 8, t * 1.6, '#39ff7a');
      gear(cx + r * 0.32, cy - r * 0.16, r * 0.28, 6, -t * (8 / 6) * 1.6 + 0.3, '#d4ffe2');
    },
  };

  class KineticGlyphRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.activeType = null;
      this.speed = 1;
      this.rafId = null;
      this.startTime = 0;
    }

    start(type, speed = 1) {
      this.activeType = type;
      this.speed = speed;
      if (this.rafId !== null) return;
      this.startTime = performance.now();
      const loop = (now) => {
        const { width: w, height: h } = this.canvas;
        this.ctx.clearRect(0, 0, w, h);
        (GLYPHS[this.activeType] || GLYPHS.atom)(this.ctx, w / 2, h / 2, Math.min(w, h) * 0.42, ((now - this.startTime) / 1000) * this.speed);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    setBurstSpeed(speed) { this.speed = speed; }

    stop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.activeType = null;
      this.speed = 1;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  (global.Spark = global.Spark || {}).KineticGlyphRenderer = KineticGlyphRenderer;
})(window);
