(function (global) {
  class BonsaiHighlighter {
    constructor({ glyphRing, bloomPortal, kineticGlyphs }) {
      this.glyphRing = glyphRing;
      this.bloomPortal = bloomPortal;
      this.kineticGlyphs = kineticGlyphs;
      this.activeFruitId = null;
      this.isLaunching = false;
      this.launchToken = 0;
      this.launchTimer = null;
      this._pendingGo = null;

      window.addEventListener('pageshow', (e) => {
        if (e.persisted) this.cancelLaunch();
      });
    }

    clampViewport(x, y) {
      return {
        x: Math.max(56, Math.min(window.innerWidth - 56, x)),
        y: Math.max(56, Math.min(window.innerHeight - 56, y - 44)),
      };
    }

    focusFruit(fruitData, viewportPos) {
      if (this.isLaunching || !fruitData || !viewportPos) return;
      const pos = this.clampViewport(viewportPos.x, viewportPos.y);
      this.glyphRing.style.left = `${pos.x}px`;
      this.glyphRing.style.top = `${pos.y}px`;
      this.glyphRing.classList.add('is-visible');
      if (this.activeFruitId !== fruitData.id) {
        this.activeFruitId = fruitData.id;
        this.kineticGlyphs.start(fruitData.glyph, 1);
      }
    }

    blurFruit() {
      if (this.isLaunching) return;
      this.activeFruitId = null;
      this.glyphRing.classList.remove('is-visible');
      this.kineticGlyphs.stop();
    }

    launchFruit(fruitData, viewportPos) {
      if (this.isLaunching || !fruitData || !viewportPos) return;
      this.focusFruit(fruitData, viewportPos);
      this.kineticGlyphs.setBurstSpeed(2.2);
      this.glyphRing.classList.add('is-blooming');
      this.launchPortalAt(viewportPos.x, viewportPos.y, fruitData.url);
    }

    launchPortalAt(x, y, url) {
      if (this.isLaunching) return;
      this.isLaunching = true;
      const token = ++this.launchToken;
      this.bloomPortal.style.setProperty('--portal-x', `${x}px`);
      this.bloomPortal.style.setProperty('--portal-y', `${y}px`);
      this.bloomPortal.classList.add('is-active');

      let done = false;
      const go = () => {
        if (done || !this.isLaunching || token !== this.launchToken) return;
        done = true;
        this.launchTimer = null;
        this._pendingGo = null;
        this.kineticGlyphs.stop();
        window.location.assign(url);
      };
      this._pendingGo = go;
      this.bloomPortal.addEventListener('animationend', go, { once: true });
      this.launchTimer = setTimeout(go, 920);
    }

    cancelLaunch() {
      if (!this.isLaunching) return;
      this.isLaunching = false;
      this.launchToken++;
      if (this.launchTimer) {
        clearTimeout(this.launchTimer);
        this.launchTimer = null;
      }
      if (this._pendingGo) {
        this.bloomPortal.removeEventListener('animationend', this._pendingGo);
        this._pendingGo = null;
      }
      this.glyphRing.classList.remove('is-blooming');
      this.bloomPortal.classList.remove('is-active');
      this.blurFruit();
    }
  }

  (global.Spark = global.Spark || {}).BonsaiHighlighter = BonsaiHighlighter;
})(window);
