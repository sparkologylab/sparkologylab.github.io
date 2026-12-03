(function (global) {
  window.addEventListener('DOMContentLoaded', () => {
    const { CURRICULUM_CLASSES, KineticGlyphRenderer, BonsaiHighlighter, Bonsai3D, SwipeEngine } = global.Spark;
    const match = window.location.hash.match(/c=(\d+)/);
    const num = match ? Number(match[1]) : 1;
    const initialIndex = num >= 1 && num <= CURRICULUM_CLASSES.length ? num - 1 : 0;

    const stage = document.getElementById('stage');
    const bgVideo = document.getElementById('lab-bg-video');
    if (bgVideo) {
      bgVideo.muted = true;
      bgVideo.play().catch(() => {});
    }

    const highlighter = new BonsaiHighlighter({
      glyphRing: document.getElementById('glyph-ring'),
      bloomPortal: document.getElementById('bloom-portal'),
      kineticGlyphs: new KineticGlyphRenderer(document.getElementById('glyph-canvas')),
    });

    const bonsai3d = new Bonsai3D({
      canvas: document.getElementById('bonsai-canvas'),
      stage,
      onFruitHover: (fruit, pos) => {
        if (fruit && pos) highlighter.focusFruit(fruit, pos);
        else highlighter.blurFruit();
      },
      onFruitClick: (fruit, pos) => {
        highlighter.launchFruit(fruit, pos);
      },
      onTabletClick: (pos) => {
        highlighter.launchPortalAt(pos.x, pos.y, 'workshop.html');
      },
      onInkwellClick: (pos) => {
        highlighter.launchPortalAt(pos.x, pos.y, 'blackboard.html');
      },
      onRotateStart: () => {
        highlighter.cancelLaunch();
        highlighter.blurFruit();
      },
    });

    new SwipeEngine({
      stage,
      bonsai3d,
      studentsLayer: document.getElementById('students-layer'),
      studentsA: document.getElementById('students-a'),
      studentsB: document.getElementById('students-b'),
      classes: CURRICULUM_CLASSES,
      initialIndex,
      onSwipeStart: () => {
        highlighter.cancelLaunch();
        highlighter.blurFruit();
        bonsai3d.clearFruitFocus();
      },
      onClassSettled: (i) => {
        bonsai3d.setClassData(CURRICULUM_CLASSES[i]);
      },
    });
  });
})(window);
