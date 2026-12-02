(function (global) {
  window.addEventListener('DOMContentLoaded', () => {
    const { CURRICULUM_CLASSES, KineticGlyphRenderer, StudentCosmetics, BonsaiHighlighter, SwipeEngine } = global.Spark;
    const match = window.location.hash.match(/c=(\d+)/);
    const num = match ? Number(match[1]) : 1;
    const initialIndex = num >= 1 && num <= CURRICULUM_CLASSES.length ? num - 1 : 0;

    const stage = document.getElementById('stage');
    const cosmetics = new StudentCosmetics(
      document.getElementById('students-layer'),
      document.getElementById('students-overlay')
    );
    const highlighter = new BonsaiHighlighter({
      stage,
      bonsaiLayer: document.getElementById('bonsai-layer'),
      svgOverlay: document.getElementById('branch-overlay'),
      glyphRing: document.getElementById('glyph-ring'),
      bloomPortal: document.getElementById('bloom-portal'),
      kineticGlyphs: new KineticGlyphRenderer(document.getElementById('glyph-canvas')),
    });
    highlighter.bindStemTablet(document.getElementById('stem-tablet'), 'workshop.html');

    new SwipeEngine({
      stage,
      bonsaiA: document.getElementById('bonsai-a'),
      bonsaiB: document.getElementById('bonsai-b'),
      classes: CURRICULUM_CLASSES,
      initialIndex,
      onProgress: (p) => {
        cosmetics.update(p);
        highlighter.updateTabletPlacement(p);
      },
      onSwipeStart: () => {
        highlighter.cancelLaunch();
        highlighter.clearActiveBranch();
      },
      onClassSettled: (i) => {
        cosmetics.update(i);
        highlighter.updateTabletPlacement(i);
        highlighter.setClassData(CURRICULUM_CLASSES[i]);
      },
    });
  });
})(window);
