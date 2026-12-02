(function (global) {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  };

  class BonsaiHighlighter {
    constructor({ stage, bonsaiLayer, svgOverlay, glyphRing, bloomPortal, kineticGlyphs }) {
      this.bonsaiLayer = bonsaiLayer;
      this.svg = svgOverlay;
      this.glyphRing = glyphRing;
      this.bloomPortal = bloomPortal;
      this.kineticGlyphs = kineticGlyphs;
      this.activeId = null;
      this.focusedBud = null;
      this.isLaunching = false;
      this.groups = new Map();

      stage.addEventListener('pointerup', (e) => {
        if (!this.isLaunching && !e.target.closest('.branch-group') && !e.target.closest('#stem-tablet') && !e.target.closest('#brand-logo')) {
          this.clearActiveBranch();
        }
      });
    }

    bindStemTablet(tabletEl, url) {
      if (!tabletEl) return;
      this.tabletEl = tabletEl;
      let down = null;
      tabletEl.addEventListener('pointerdown', (e) => {
        if (this.isLaunching || (e.pointerType === 'mouse' && e.button !== 0)) return;
        down = { x: e.clientX, y: e.clientY };
      });
      tabletEl.addEventListener('pointerup', (e) => {
        if (!down || this.isLaunching) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (moved > 10) return;
        const rect = tabletEl.getBoundingClientRect();
        this.launchPortalAt(rect.left + rect.width / 2, rect.top + rect.height / 2, url);
      });
      tabletEl.addEventListener('keydown', (e) => {
        if ((e.key !== 'Enter' && e.key !== ' ') || this.isLaunching) return;
        e.preventDefault();
        const rect = tabletEl.getBoundingClientRect();
        this.launchPortalAt(rect.left + rect.width / 2, rect.top + rect.height / 2, url);
      });
      window.addEventListener('pageshow', (e) => {
        if (e.persisted) this.cancelLaunch();
      });
    }

    updateTabletPlacement(progress) {
      if (!this.tabletEl) return;
      // Keep the tablet nestled inside the pot soil as the pot shifts between sapling (0..1) and mature (2..11) assets.
      const t = Math.max(0, Math.min(1, progress - 1));
      const x = (524 + 16 * t).toFixed(1);
      const y = (482 + 80 * t).toFixed(1);
      const scale = (0.74 - 0.08 * t).toFixed(3);
      this.tabletEl.setAttribute('transform', `translate(${x}, ${y}) scale(${scale}) rotate(-5)`);
    }

    setClassData(classData) {
      if (this.isLaunching) return;
      this.clearActiveBranch();
      this.svg.replaceChildren();
      this.groups.clear();

      classData.branches.forEach((branch) => {
        const group = svgEl('g', { class: 'branch-group', 'data-branch': branch.id });
        const sap = svgEl('path', { class: 'branch-sap', d: branch.sapPath });
        group.append(
          svgEl('path', { class: 'branch-hit', d: branch.regionPath }),
          svgEl('path', { class: 'branch-aura', d: branch.regionPath }),
          sap
        );

        const nums = branch.sapPath.match(/-?\d+(\.\d+)?/g) || ['450', '480'];
        const sx = Number(nums[nums.length - 2]), sy = Number(nums[nums.length - 1]);

        const budEntries = branch.buds.map((bud, idx) => {
          const stem = svgEl('path', {
            class: 'twig-stem',
            d: `M ${sx} ${sy} Q ${(sx + bud.x) / 2} ${Math.min(sy, bud.y) - 10} ${bud.x} ${bud.y}`,
          });
          const budGroup = svgEl('g', { class: 'twig-bud-group', style: `transition-delay:${idx * 45}ms` });
          budGroup.append(
            svgEl('circle', { class: 'bud-halo', cx: bud.x, cy: bud.y, r: 16 }),
            svgEl('circle', { class: 'bud-core', cx: bud.x, cy: bud.y, r: 6 })
          );
          group.append(stem, budGroup);
          this.bindBud(branch, bud, budGroup);
          return { bud, budGroup, stem };
        });

        this.bindBranch(branch, group);
        this.svg.append(group);

        const sapLen = Math.ceil(sap.getTotalLength?.() || 300);
        sap.style.setProperty('--sap-len', String(sapLen));
        sap.setAttribute('stroke-dasharray', `${Math.round(sapLen * 0.45)} ${sapLen}`);
        budEntries.forEach(({ stem }) => {
          const len = String(Math.ceil(stem.getTotalLength?.() || 80));
          stem.setAttribute('stroke-dasharray', len);
          stem.setAttribute('stroke-dashoffset', len);
          stem.dataset.len = len;
        });

        this.groups.set(branch.id, { group, budEntries });
      });
    }

    bindBranch(branch, group) {
      let down = null;
      group.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !this.isLaunching) this.activateBranch(branch.id);
      });
      group.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse' && !this.isLaunching && this.activeId === branch.id) this.clearActiveBranch();
      });
      group.addEventListener('pointerdown', (e) => {
        if (this.isLaunching) return;
        down = { x: e.clientX, y: e.clientY };
        if (e.pointerType !== 'mouse') this.activateBranch(branch.id);
      });
      group.addEventListener('pointerup', (e) => {
        if (!down || this.isLaunching) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (moved > 10 || e.target.closest('.twig-bud-group')) return;
        e.stopPropagation();
        if (e.pointerType === 'mouse' && this.activeId === branch.id && branch.buds[0]) {
          const entry = this.groups.get(branch.id)?.budEntries[0];
          if (entry) this.launchBud(entry.bud, entry.budGroup);
        } else {
          this.activateBranch(branch.id);
        }
      });
    }

    bindBud(branch, bud, budGroup) {
      let down = null;
      budGroup.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !this.isLaunching) {
          this.activateBranch(branch.id);
          this.focusBud(bud, budGroup);
        }
      });
      budGroup.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse' && !this.isLaunching) this.blurBud();
      });
      budGroup.addEventListener('pointerdown', (e) => {
        if (!this.isLaunching) down = { x: e.clientX, y: e.clientY };
      });
      budGroup.addEventListener('pointerup', (e) => {
        if (!down || this.isLaunching) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (moved > 10) return;
        e.stopPropagation();
        this.launchBud(bud, budGroup);
      });
    }

    activateBranch(id) {
      if (this.activeId === id) return;
      this.clearActiveBranch();
      const item = this.groups.get(id);
      if (!item) return;
      this.activeId = id;
      this.bonsaiLayer.classList.add('has-active-branch');
      item.group.classList.add('is-active');
      item.budEntries.forEach(({ stem }) => stem.setAttribute('stroke-dashoffset', '0'));
    }

    clearActiveBranch() {
      if (this.isLaunching) return;
      this.blurBud();
      if (this.activeId) {
        const prev = this.groups.get(this.activeId);
        if (prev) {
          prev.group.classList.remove('is-active');
          prev.budEntries.forEach(({ stem }) => stem.setAttribute('stroke-dashoffset', stem.dataset.len || '80'));
        }
        this.activeId = null;
      }
      this.bonsaiLayer.classList.remove('has-active-branch');
    }

    toViewport(x, y) {
      const ctm = this.svg.getScreenCTM();
      if (!ctm) return { x: window.innerWidth * 0.7, y: window.innerHeight * 0.5 };
      const pt = this.svg.createSVGPoint();
      pt.x = x;
      pt.y = y;
      const p = pt.matrixTransform(ctm);
      return {
        x: Math.max(56, Math.min(window.innerWidth - 56, p.x)),
        y: Math.max(56, Math.min(window.innerHeight - 56, p.y)),
      };
    }

    focusBud(bud, budGroup) {
      this.focusedBud?.classList.remove('is-focused');
      this.focusedBud = budGroup;
      budGroup.classList.add('is-focused');
      const pos = this.toViewport(bud.x, bud.y - 44);
      this.glyphRing.style.left = `${pos.x}px`;
      this.glyphRing.style.top = `${pos.y}px`;
      this.glyphRing.classList.add('is-visible');
      this.kineticGlyphs.start(bud.glyph, 1);
    }

    blurBud() {
      if (this.isLaunching) return;
      this.focusedBud?.classList.remove('is-focused');
      this.focusedBud = null;
      this.glyphRing.classList.remove('is-visible');
      this.kineticGlyphs.stop();
    }

    launchBud(bud, budGroup) {
      if (this.isLaunching) return;
      this.focusBud(bud, budGroup);
      this.kineticGlyphs.setBurstSpeed(2.2);
      this.glyphRing.classList.add('is-blooming');
      const o = this.toViewport(bud.x, bud.y);
      this.launchPortalAt(o.x, o.y, bud.url);
    }

    launchPortalAt(x, y, url) {
      if (this.isLaunching) return;
      this.isLaunching = true;
      this.bloomPortal.style.setProperty('--portal-x', `${x}px`);
      this.bloomPortal.style.setProperty('--portal-y', `${y}px`);
      this.bloomPortal.classList.add('is-active');

      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        this.kineticGlyphs.stop();
        window.location.assign(url);
      };
      this.bloomPortal.addEventListener('animationend', go, { once: true });
      setTimeout(go, 920);
    }

    cancelLaunch() {
      if (!this.isLaunching) return;
      this.isLaunching = false;
      this.glyphRing.classList.remove('is-blooming');
      this.bloomPortal.classList.remove('is-active');
      this.clearActiveBranch();
    }
  }

  (global.Spark = global.Spark || {}).BonsaiHighlighter = BonsaiHighlighter;
})(window);
