(function () {
  const scriptEl = document.currentScript;
  const baseUrl = scriptEl && scriptEl.src ? new URL('..', scriptEl.src) : new URL('.', window.location.href);
  const logoSrc = new URL('assets/spark.webp', baseUrl).href;
  const blackboardHref = new URL('blackboard.html', baseUrl).href;
  const isBlackboard = /\/blackboard\.html(?:[?#]|$)/i.test(window.location.pathname) ||
    window.location.pathname.endsWith('blackboard.html');

  function ensureStyles() {
    if (document.getElementById('spark-brand-logo-style')) return;
    const style = document.createElement('style');
    style.id = 'spark-brand-logo-style';
    style.textContent =
      '#brand-logo{' +
      'position:fixed;' +
      'right:max(16px,5.52vw,env(safe-area-inset-right));' +
      'bottom:max(16px,5.31dvh,env(safe-area-inset-bottom));' +
      'width:clamp(56px,6.875vw,110px);' +
      'z-index:90;' +
      'display:block;' +
      'cursor:pointer;' +
      'pointer-events:auto;' +
      '-webkit-user-drag:none;' +
      'user-select:none;' +
      'transition:transform 180ms cubic-bezier(0.22,1,0.36,1),filter 180ms ease;' +
      '}' +
      '#brand-logo img{' +
      'display:block;' +
      'width:100%;' +
      'height:auto;' +
      'pointer-events:none;' +
      '-webkit-user-drag:none;' +
      '}' +
      '#brand-logo:hover,#brand-logo:focus-visible{' +
      'transform:scale(1.06);' +
      'filter:drop-shadow(0 4px 14px rgba(0,0,0,0.38));' +
      'outline:none;' +
      '}';
    document.head.appendChild(style);
  }

  function mountLogo() {
    ensureStyles();
    let anchor = document.getElementById('brand-logo');
    if (!anchor) {
      anchor = document.createElement('a');
      anchor.id = 'brand-logo';
      anchor.href = isBlackboard ? new URL('index.html', baseUrl).href : blackboardHref;
      anchor.setAttribute('aria-label', 'Sparkology Labs');
      const img = document.createElement('img');
      img.src = logoSrc;
      img.alt = 'Sparkology Labs';
      anchor.appendChild(img);
      document.body.appendChild(anchor);
    }

    if (isBlackboard && !anchor.dataset.bbBound) {
      anchor.dataset.bbBound = '1';
      anchor.addEventListener('click', (e) => {
        if (window.history.length > 1 && document.referrer) {
          e.preventDefault();
          window.history.back();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountLogo);
  } else {
    mountLogo();
  }
})();
