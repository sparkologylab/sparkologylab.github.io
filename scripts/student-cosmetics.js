(function (global) {
  const BOY = { cx: 209, eyeHalf: 20, eyeY: 223, lipY: 254, chinY: 282, topY: 160 };
  const GIRL = { cx: 525, eyeHalf: 18.5, eyeY: 255, lipY: 282, chinY: 309, topY: 194 };

  const propBeanie = ({ cx, topY }) => {
    const y = topY + 6;
    return `<g>
      <path d="M ${cx - 42} ${y + 12} C ${cx - 40} ${y - 22}, ${cx + 40} ${y - 22}, ${cx + 42} ${y + 12} Z" fill="#e63946" stroke="#1d2428" stroke-width="2.6"/>
      <path d="M ${cx - 16} ${y + 11} C ${cx - 14} ${y - 20}, ${cx + 14} ${y - 20}, ${cx + 16} ${y + 11} Z" fill="#ffd166"/>
      <path d="M ${cx - 42} ${y + 12} Q ${cx} ${y + 18} ${cx + 42} ${y + 12}" fill="none" stroke="#06d6a0" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="${cx}" y1="${y - 15}" x2="${cx}" y2="${y - 31}" stroke="#2b2d42" stroke-width="3.5" stroke-linecap="round"/>
      <g class="propeller-spin">
        <ellipse cx="${cx - 16}" cy="${y - 31}" rx="16" ry="4.5" fill="#118ab2" stroke="#1d2428" stroke-width="2"/>
        <ellipse cx="${cx + 16}" cy="${y - 31}" rx="16" ry="4.5" fill="#ffd166" stroke="#1d2428" stroke-width="2"/>
        <circle cx="${cx}" cy="${y - 31}" r="4.2" fill="#ef476f"/>
      </g></g>`;
  };

  const giantBow = ({ cx, topY }) =>
    `<g transform="translate(${cx + 16}, ${topY + 4}) rotate(14)">
      <path d="M 0 0 C -30 -20 -36 16 0 5 C 36 16 30 -20 0 0 Z" fill="#ff4d6d" stroke="#2b2d42" stroke-width="2.5"/>
      <circle cx="0" cy="2" r="7" fill="#ff758f" stroke="#2b2d42" stroke-width="2.2"/>
    </g>`;

  const pacifier = ({ cx, lipY }) =>
    `<g><ellipse cx="${cx}" cy="${lipY + 10}" rx="15" ry="11" fill="#4cc9f0" stroke="#1d2428" stroke-width="2.2"/>
      <circle cx="${cx}" cy="${lipY + 10}" r="5.5" fill="#ffd166" stroke="#1d2428" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${lipY + 19}" r="8.5" fill="none" stroke="#f72585" stroke-width="3"/></g>`;

  const roundGlasses = ({ cx, eyeY, eyeHalf }, color = '#1b1d21') =>
    `<g stroke="${color}" stroke-width="3.4" fill="rgba(180,245,255,0.20)">
      <circle cx="${cx - eyeHalf}" cy="${eyeY}" r="13.5"/><circle cx="${cx + eyeHalf}" cy="${eyeY}" r="13.5"/>
      <path d="M ${cx - eyeHalf + 13.5} ${eyeY - 1} Q ${cx} ${eyeY - 6} ${cx + eyeHalf - 13.5} ${eyeY - 1}" fill="none"/>
    </g>`;

  const coolShades = ({ cx, eyeY, eyeHalf }) => {
    const o = eyeHalf + 15;
    return `<g stroke="#22ff66" stroke-width="2.2" fill="#0f172a">
      <path d="M ${cx - o} ${eyeY - 8} L ${cx - 4.5} ${eyeY - 8} L ${cx - 7.5} ${eyeY + 9} L ${cx - o + 4} ${eyeY + 9} Z"/>
      <path d="M ${cx + 4.5} ${eyeY - 8} L ${cx + o} ${eyeY - 8} L ${cx + o - 4} ${eyeY + 9} L ${cx + 7.5} ${eyeY + 9} Z"/>
      <line x1="${cx - 4.5}" y1="${eyeY - 5}" x2="${cx + 4.5}" y2="${eyeY - 5}"/></g>`;
  };

  const cyberVisor = ({ cx, eyeY, eyeHalf }) => {
    const hw = eyeHalf + 17;
    return `<g><rect x="${cx - hw}" y="${eyeY - 10}" width="${hw * 2}" height="20" rx="9" fill="rgba(16,255,118,0.24)" stroke="#39ff7a" stroke-width="2.6"/>
      <line x1="${cx - hw + 10}" y1="${eyeY}" x2="${cx + hw - 10}" y2="${eyeY}" stroke="#c8ffdc" stroke-width="1.8" stroke-dasharray="9 5"/></g>`;
  };

  const monocle = ({ cx, eyeY, eyeHalf }) => {
    const mx = cx + eyeHalf;
    return `<g><circle cx="${mx}" cy="${eyeY}" r="14" fill="rgba(255,245,190,0.16)" stroke="#f4c430" stroke-width="3"/>
      <path d="M ${mx + 13} ${eyeY + 5} Q ${mx + 20} ${eyeY + 42} ${mx + 6} ${eyeY + 80}" fill="none" stroke="#f4c430" stroke-width="1.8" stroke-dasharray="3 3"/></g>`;
  };

  const bushyBrows = ({ cx, eyeY, eyeHalf }, color = '#221c18', scale = 1) =>
    `<g fill="${color}" stroke="#12100e" stroke-width="1.4">
      <path d="M ${cx - eyeHalf - 16} ${eyeY - 14} Q ${cx - eyeHalf} ${eyeY - 23 - 5 * scale} ${cx - 4} ${eyeY - 13} Q ${cx - eyeHalf} ${eyeY - 11} ${cx - eyeHalf - 16} ${eyeY - 14} Z"/>
      <path d="M ${cx + 4} ${eyeY - 13} Q ${cx + eyeHalf} ${eyeY - 23 - 5 * scale} ${cx + eyeHalf + 16} ${eyeY - 14} Q ${cx + eyeHalf} ${eyeY - 11} ${cx + 4} ${eyeY - 13} Z"/></g>`;

  const mustache = ({ cx, lipY }, style = 'handlebar', color = '#1c1816') => {
    if (style === 'peach') return `<path d="M ${cx - 16} ${lipY + 2} Q ${cx} ${lipY - 4} ${cx + 16} ${lipY + 2} Q ${cx} ${lipY + 4} ${cx - 16} ${lipY + 2} Z" fill="${color}" opacity="0.86"/>`;
    if (style === 'walrus') return `<path d="M ${cx} ${lipY - 2} C ${cx - 18} ${lipY - 5} ${cx - 34} ${lipY + 10} ${cx - 24} ${lipY + 18} C ${cx - 12} ${lipY + 15} ${cx - 5} ${lipY + 6} ${cx} ${lipY + 5} C ${cx + 5} ${lipY + 6} ${cx + 12} ${lipY + 15} ${cx + 24} ${lipY + 18} C ${cx + 34} ${lipY + 10} ${cx + 18} ${lipY - 5} ${cx} ${lipY - 2} Z" fill="${color}" stroke="#111" stroke-width="1.5"/>`;
    return `<path d="M ${cx} ${lipY} C ${cx - 11} ${lipY - 6} ${cx - 24} ${lipY + 10} ${cx - 34} ${lipY - 5} C ${cx - 31} ${lipY + 13} ${cx - 12} ${lipY + 10} ${cx} ${lipY + 4} C ${cx + 12} ${lipY + 10} ${cx + 31} ${lipY + 13} ${cx + 34} ${lipY - 5} C ${cx + 24} ${lipY + 10} ${cx + 11} ${lipY - 6} ${cx} ${lipY} Z" fill="${color}" stroke="#111" stroke-width="1.4"/>`;
  };

  const beard = ({ cx, chinY }, len, color = '#1f1b18', hi = '#463f3a') => {
    const endY = chinY + len, m1 = chinY + len * 0.28, m2 = chinY + len * 0.62;
    const w1 = Math.min(46, 34 + len * 0.045), w2 = Math.min(42, 28 + len * 0.035);
    const curl = len > 160 ? `C ${cx - 16} ${endY + 10}, ${cx + 10} ${endY + 22}, ${cx + 24} ${endY - 6} C ${cx + 32} ${endY - 18}, ${cx + 12} ${endY - 22}, ${cx + 14} ${endY - 9}` : '';
    const ribbon = len > 240 ? `<rect x="${cx - 9}" y="${endY - 42}" width="18" height="7" rx="3.5" fill="#ef476f" stroke="#111" stroke-width="1.4"/>` : '';
    return `<g>
      <path d="M ${cx - 35} ${chinY - 22} C ${cx - 46} ${chinY + 8}, ${cx - w1 - 10} ${m1 - 10}, ${cx - w1} ${m1} C ${cx - w1 - 8} ${m1 + 20}, ${cx - w2 - 6} ${m2 - 10}, ${cx - w2} ${m2} C ${cx - w2 + 4} ${m2 + 24}, ${cx - 20} ${endY - 16}, ${cx - 5} ${endY} ${curl} C ${cx + 22} ${endY - 14}, ${cx + w2 - 4} ${m2 + 24}, ${cx + w2} ${m2} C ${cx + w2 + 6} ${m2 - 10}, ${cx + w1 + 8} ${m1 + 20}, ${cx + w1} ${m1} C ${cx + w1 + 10} ${m1 - 10}, ${cx + 46} ${chinY + 8}, ${cx + 35} ${chinY - 22} Q ${cx + 20} ${chinY - 2} ${cx} ${chinY - 8} Q ${cx - 20} ${chinY - 2} ${cx - 35} ${chinY - 22} Z" fill="${color}" stroke="#121212" stroke-width="2" stroke-linejoin="round"/>
      <path d="M ${cx - 18} ${chinY + 12} Q ${cx - 24} ${m1} ${cx - 15} ${m2} Q ${cx - 8} ${endY - 22} ${cx - 2} ${endY - 12}" fill="none" stroke="${hi}" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
      <path d="M ${cx + 16} ${chinY + 10} Q ${cx + 22} ${m1} ${cx + 14} ${m2} Q ${cx + 8} ${endY - 20} ${cx + 3} ${endY - 10}" fill="none" stroke="${hi}" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
      ${ribbon}</g>`;
  };

  const einsteinHair = ({ cx, topY }) =>
    `<path d="M ${cx - 38} ${topY + 58} C ${cx - 84} ${topY + 68}, ${cx - 86} ${topY + 32}, ${cx - 60} ${topY + 24} C ${cx - 82} ${topY + 8}, ${cx - 66} ${topY - 18}, ${cx - 38} ${topY + 6} C ${cx - 38} ${topY - 24}, ${cx - 10} ${topY - 28}, ${cx} ${topY - 4} C ${cx + 10} ${topY - 28}, ${cx + 38} ${topY - 24}, ${cx + 38} ${topY + 6} C ${cx + 66} ${topY - 18}, ${cx + 82} ${topY + 8}, ${cx + 60} ${topY + 24} C ${cx + 86} ${topY + 32}, ${cx + 84} ${topY + 68}, ${cx + 38} ${topY + 58} C ${cx + 36} ${topY + 16}, ${cx - 36} ${topY + 16}, ${cx - 38} ${topY + 58} Z" fill="#eef2f6" stroke="#64748b" stroke-width="2"/>`;

  const graduationCap = ({ cx, topY }) => {
    const y = topY + 6;
    return `<g>
      <path d="M ${cx - 34} ${y + 10} L ${cx - 32} ${y - 12} L ${cx + 32} ${y - 12} L ${cx + 34} ${y + 10} Q ${cx} ${y + 18} ${cx - 34} ${y + 10} Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.4"/>
      <polygon points="${cx},${y - 32} ${cx + 62},${y - 14} ${cx},${y + 4} ${cx - 62},${y - 14}" fill="#0f172a" stroke="#f4c430" stroke-width="2.6"/>
      <circle cx="${cx}" cy="${y - 14}" r="4.5" fill="#f4c430"/>
      <path d="M ${cx} ${y - 14} Q ${cx + 40} ${y - 8} ${cx + 46} ${y + 22}" fill="none" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>
      <polygon points="${cx + 46},${y + 20} ${cx + 40},${y + 36} ${cx + 52},${y + 36}" fill="#f4c430"/></g>`;
  };

  const headphones = ({ cx, topY, eyeY }) => {
    const ey = eyeY + 8;
    return `<g>
      <path d="M ${cx - 42} ${ey} C ${cx - 46} ${topY - 6} ${cx + 46} ${topY - 6} ${cx + 42} ${ey}" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <rect x="${cx - 51}" y="${ey - 13}" width="13" height="28" rx="6.5" fill="#39ff7a" stroke="#111" stroke-width="2.2"/>
      <rect x="${cx + 38}" y="${ey - 13}" width="13" height="28" rx="6.5" fill="#39ff7a" stroke="#111" stroke-width="2.2"/></g>`;
  };

  const orbitingAtoms = ({ cx, topY }, yOff) => {
    const cy = topY + yOff;
    return `<g opacity="0.92">
      <g class="cosmetic-orbit-a"><ellipse cx="${cx}" cy="${cy}" rx="78" ry="19" fill="none" stroke="#39ff7a" stroke-width="2"/><circle cx="${cx - 72}" cy="${cy}" r="5.5" fill="#ffd166"/></g>
      <g class="cosmetic-orbit-b"><ellipse cx="${cx}" cy="${cy}" rx="78" ry="19" fill="none" stroke="#a7f3d0" stroke-width="1.6"/><circle cx="${cx + 72}" cy="${cy}" r="5.5" fill="#39ff7a"/></g></g>`;
  };

  const BY_CLASS = [
    () => propBeanie(BOY) + pacifier(BOY) + giantBow(GIRL) + pacifier(GIRL),
    () => propBeanie(BOY) + roundGlasses(BOY) + giantBow(GIRL) + roundGlasses(GIRL, '#e11d48'),
    () => roundGlasses(BOY) + `<rect x="${BOY.cx + 22}" y="${BOY.lipY - 4}" width="16" height="6.5" rx="3" fill="#f3c6a5" stroke="#b47b56" stroke-width="1.4" transform="rotate(-15 ${BOY.cx + 30} ${BOY.lipY})"/>` + headphones(GIRL) + roundGlasses(GIRL, '#0284c7'),
    () => mustache(BOY, 'peach') + coolShades(BOY) + coolShades(GIRL) + headphones(GIRL),
    () => roundGlasses(BOY) + mustache(BOY) + roundGlasses(GIRL, '#10b981') + mustache(GIRL, 'peach'),
    () => cyberVisor(BOY) + beard(BOY, 34) + mustache(BOY) + cyberVisor(GIRL) + mustache(GIRL),
    () => mustache(BOY, 'peach', '#2b221e') + roundGlasses(GIRL, '#1f2937'),
    () => roundGlasses(BOY) + beard(BOY, 70, '#2a221d', '#5c4d42') + mustache(BOY, 'walrus', '#2a221d') + cyberVisor(GIRL) + mustache(GIRL, 'handlebar', '#221d1a'),
    () => monocle(BOY) + bushyBrows(BOY) + beard(BOY, 130, '#2b2420', '#63564e') + mustache(BOY, 'walrus', '#2b2420') + roundGlasses(GIRL) + beard(GIRL, 105, '#272220', '#5a504b') + mustache(GIRL, 'handlebar', '#272220'),
    () => einsteinHair(BOY) + monocle(BOY) + bushyBrows(BOY, '#cbd5e1', 1.4) + beard(BOY, 205, '#94a3b8', '#f1f5f9') + mustache(BOY, 'walrus', '#cbd5e1') + einsteinHair(GIRL) + cyberVisor(GIRL) + beard(GIRL, 165, '#cbd5e1', '#fff') + mustache(GIRL, 'walrus', '#e2e8f0'),
    () => einsteinHair(BOY) + orbitingAtoms(BOY, -16) + monocle(BOY) + bushyBrows(BOY, '#f1f5f9', 1.8) + beard(BOY, 330, '#e2e8f0', '#fff') + mustache(BOY, 'walrus', '#f8fafc') + einsteinHair(GIRL) + orbitingAtoms(GIRL, -16) + roundGlasses(GIRL, '#f4c430') + beard(GIRL, 270, '#e2e8f0', '#fff') + mustache(GIRL, 'walrus', '#f8fafc'),
    () => einsteinHair(BOY) + graduationCap(BOY) + monocle(BOY) + bushyBrows(BOY, '#fff', 2.0) + beard(BOY, 540, '#f1f5f9', '#fff') + mustache(BOY, 'walrus', '#fff') + einsteinHair(GIRL) + graduationCap(GIRL) + orbitingAtoms(GIRL, -32) + cyberVisor(GIRL) + bushyBrows(GIRL, '#fff', 1.6) + beard(GIRL, 440, '#f1f5f9', '#fff') + mustache(GIRL, 'walrus', '#fff'),
  ];

  class StudentCosmetics {
    constructor(layer, svg) {
      this.layer = layer;
      this.svg = svg;
      this.cls = -1;
    }

    update(progress) {
      this.layer.style.transform = `scale(${(0.72 + (Math.max(0, Math.min(11, progress)) / 11) * 0.40).toFixed(4)})`;
      const cls = Math.max(0, Math.min(11, Math.round(progress)));
      if (cls !== this.cls) {
        this.cls = cls;
        this.svg.innerHTML = BY_CLASS[cls]();
      }
    }
  }

  (global.Spark = global.Spark || {}).StudentCosmetics = StudentCosmetics;
})(window);
