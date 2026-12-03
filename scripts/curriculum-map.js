(function (global) {
  const STUDENT_PAIR_ORDER = [1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 12, 6];

  const FRUIT_CATALOG = {
    pendulum:   { glyph: 'pendulum', file: 'pendulum.html' },
    matter:     { glyph: 'atom',     file: 'matter.html' },
    patterns:   { glyph: 'geometry', file: 'patterns.html' },
    motion:     { glyph: 'rover',    file: 'motion.html' },
    gears:      { glyph: 'gears',    file: 'gears.html' },
    geometry:   { glyph: 'geometry', file: 'geometry.html' },
    rover:      { glyph: 'rover',    file: 'rover.html' },
    kinematics: { glyph: 'robotArm', file: 'kinematics.html' },
    waves:      { glyph: 'wave',     file: 'waves.html' },
    functions:  { glyph: 'parabola', file: 'functions.html' },
    atomic:     { glyph: 'atom',     file: 'atomic.html' },
    molecular:  { glyph: 'helix',    file: 'molecular.html' },
    neural:     { glyph: 'neural',   file: 'neural-net.html' },
    vision:     { glyph: 'optics',   file: 'vision.html' },
    gradient:   { glyph: 'parabola', file: 'gradient.html' },
    cells:      { glyph: 'cell',     file: 'cells.html' },
    genetics:   { glyph: 'helix',    file: 'genetics.html' },
    circuits:   { glyph: 'wave',     file: 'circuits.html' },
    sensors:    { glyph: 'neural',   file: 'sensors.html' },
    actuators:  { glyph: 'gears',    file: 'actuators.html' },
    optics:     { glyph: 'optics',   file: 'optics.html' },
    calculus:   { glyph: 'parabola', file: 'calculus.html' },
    control:    { glyph: 'robotArm', file: 'control.html' },
  };

  const makeFruits = (pad, branchId, specs) =>
    specs.map(([key, u, angleOffset, drop], idx) => {
      const item = FRUIT_CATALOG[key];
      return {
        id: `${branchId}-${key}-${idx}`,
        branchId,
        glyph: item.glyph,
        url: `sims/class-${pad}/${item.file}`,
        u,
        angleOffset,
        drop,
      };
    });

  // 3D branch layouts use polar azimuth (radians around Y, 0 = front-right),
  // startY (normalized trunk height 0..1), reach (horizontal extension), rise (vertical tip lift),
  // and curveBias (organic twist).
  const saplingBranches = (pad, num) => {
    const extra = num >= 2 ? [['optics', 0.85, 0.35, 0.08]] : [];
    return [
      {
        id: 'stem-foundations',
        azimuth: -0.55,
        startY: 0.62,
        reach: 0.34,
        rise: 0.24,
        twist: 0.14,
        fruits: makeFruits(pad, 'stem-foundations', [
          ['pendulum', 0.65, -0.35, 0.09],
          ['matter', 0.92, 0.3, 0.08],
          ...extra,
        ]),
      },
      {
        id: 'logic-making',
        azimuth: 2.35,
        startY: 0.50,
        reach: 0.38,
        rise: 0.18,
        twist: -0.16,
        fruits: makeFruits(pad, 'logic-making', [
          ['patterns', 0.68, -0.3, 0.09],
          ['motion', 0.94, 0.28, 0.08],
        ]),
      },
    ];
  };

  const youngBranches = (pad, num) => {
    const extraMech = num >= 4 ? [['waves', 0.56, 0.35, 0.10]] : [];
    const extraRobo = num >= 4 ? [['actuators', 0.58, -0.34, 0.10]] : [];
    return [
      {
        id: 'mechanics',
        azimuth: 2.85,
        startY: 0.44,
        reach: 0.72,
        rise: 0.16,
        twist: -0.22,
        fruits: makeFruits(pad, 'mechanics', [
          ['pendulum', 0.72, -0.26, 0.11],
          ['gears', 0.94, 0.22, 0.10],
          ...extraMech,
        ]),
      },
      {
        id: 'math',
        azimuth: 0.85,
        startY: 0.66,
        reach: 0.58,
        rise: 0.30,
        twist: 0.18,
        fruits: makeFruits(pad, 'math', [
          ['geometry', 0.68, -0.28, 0.10],
          ['matter', 0.92, 0.28, 0.10],
        ]),
      },
      {
        id: 'robotics',
        azimuth: -0.35,
        startY: 0.48,
        reach: 0.75,
        rise: 0.15,
        twist: 0.24,
        fruits: makeFruits(pad, 'robotics', [
          ['rover', 0.74, -0.22, 0.11],
          ['kinematics', 0.95, 0.24, 0.10],
          ...extraRobo,
        ]),
      },
    ];
  };

  const midBranches = (pad, num) => {
    const grow = num >= 6 ? 1.15 : 1.0;
    const extraMech = num >= 6 ? [['waves', 0.54, 0.38, 0.11]] : [];
    const extraRobo = num >= 6 ? [['actuators', 0.56, -0.36, 0.11]] : [];
    return [
      {
        id: 'mechanics',
        azimuth: 2.95,
        startY: 0.40,
        reach: 1.02 * grow,
        rise: 0.08,
        twist: -0.28,
        fruits: makeFruits(pad, 'mechanics', [
          ['pendulum', 0.72, -0.25, 0.12],
          ['gears', 0.95, 0.20, 0.11],
          ...extraMech,
        ]),
      },
      {
        id: 'math',
        azimuth: 2.05,
        startY: 0.58,
        reach: 0.84 * grow,
        rise: 0.14,
        twist: 0.22,
        fruits: makeFruits(pad, 'math', [
          ['geometry', 0.68, -0.28, 0.11],
          ['functions', 0.93, 0.26, 0.11],
        ]),
      },
      {
        id: 'ai',
        azimuth: 0.92,
        startY: 0.82,
        reach: 0.58 * grow,
        rise: 0.28,
        twist: -0.15,
        fruits: makeFruits(pad, 'ai', [
          ['neural', 0.64, -0.30, 0.11],
          ['vision', 0.92, 0.30, 0.10],
        ]),
      },
      {
        id: 'matter',
        azimuth: -1.65,
        startY: 0.70,
        reach: 0.74 * grow,
        rise: 0.16,
        twist: 0.20,
        fruits: makeFruits(pad, 'matter', [
          ['atomic', 0.68, -0.26, 0.11],
          ['molecular', 0.94, 0.24, 0.11],
        ]),
      },
      {
        id: 'biology',
        azimuth: -0.82,
        startY: 0.56,
        reach: 0.88 * grow,
        rise: 0.10,
        twist: -0.24,
        fruits: makeFruits(pad, 'biology', [
          ['cells', 0.70, -0.28, 0.11],
          ['genetics', 0.94, 0.25, 0.11],
        ]),
      },
      {
        id: 'robotics',
        azimuth: -0.12,
        startY: 0.38,
        reach: 1.06 * grow,
        rise: 0.06,
        twist: 0.28,
        fruits: makeFruits(pad, 'robotics', [
          ['kinematics', 0.74, -0.24, 0.12],
          ['rover', 0.95, 0.22, 0.11],
          ...extraRobo,
        ]),
      },
    ];
  };

  const matureBranches = (pad, num) => {
    const t = Math.max(0, Math.min(1, (num - 7) / 5));
    const reachScale = 1.0 + t * 0.24;

    const mechFruits = [
      ['pendulum', 0.55, -0.26, 0.13],
      ['waves', 0.76, 0.28, 0.12],
      ['gears', 0.96, -0.16, 0.12],
    ];
    const mathFruits = [
      ['geometry', 0.64, -0.28, 0.12],
      ['functions', 0.94, 0.24, 0.12],
    ];
    if (num >= 10) mathFruits.push(['calculus', 0.78, 0.42, 0.12]);

    const matterFruits = [
      ['atomic', 0.64, -0.26, 0.12],
      ['molecular', 0.93, 0.24, 0.12],
    ];
    if (num >= 8) matterFruits.push(['optics', 0.78, -0.44, 0.12]);

    const aiFruits = [
      ['neural', 0.58, -0.32, 0.11],
      ['gradient', 0.78, 0.06, 0.12],
      ['vision', 0.96, 0.34, 0.11],
    ];

    const bioFruits = [
      ['cells', 0.64, -0.26, 0.12],
      ['genetics', 0.94, 0.26, 0.12],
    ];

    const elecFruits = [
      ['circuits', 0.64, -0.28, 0.12],
      ['sensors', 0.95, 0.24, 0.12],
    ];

    const roboFruits = [
      ['kinematics', 0.52, -0.24, 0.13],
      ['rover', 0.76, 0.26, 0.12],
      ['actuators', 0.96, -0.14, 0.12],
    ];
    if (num >= 11) roboFruits.push(['control', 0.64, 0.42, 0.13]);

    // 7 distinct primary limbs distributed across all 360° (front, sides, rear)
    // Fruit totals: C7=17, C8=18, C9=18, C10=19, C11=20, C12=20 (never exceeding 20)
    return [
      {
        id: 'mechanics',
        azimuth: 3.05,
        startY: 0.42,
        reach: 1.48 * reachScale,
        rise: 0.04,
        twist: -0.30,
        fruits: makeFruits(pad, 'mechanics', mechFruits),
      },
      {
        id: 'math',
        azimuth: 2.18,
        startY: 0.58,
        reach: 1.18 * reachScale,
        rise: 0.10,
        twist: 0.24,
        fruits: makeFruits(pad, 'math', mathFruits),
      },
      {
        id: 'matter',
        azimuth: -2.28,
        startY: 0.70,
        reach: 1.02 * reachScale,
        rise: 0.14,
        twist: -0.20,
        fruits: makeFruits(pad, 'matter', matterFruits),
      },
      {
        id: 'ai',
        azimuth: 1.15,
        startY: 0.85,
        reach: 0.72 * reachScale,
        rise: 0.26,
        twist: 0.16,
        fruits: makeFruits(pad, 'ai', aiFruits),
      },
      {
        id: 'biology',
        azimuth: -1.18,
        startY: 0.66,
        reach: 1.12 * reachScale,
        rise: 0.12,
        twist: 0.26,
        fruits: makeFruits(pad, 'biology', bioFruits),
      },
      {
        id: 'electronics',
        azimuth: 0.46,
        startY: 0.54,
        reach: 1.24 * reachScale,
        rise: 0.08,
        twist: -0.24,
        fruits: makeFruits(pad, 'electronics', elecFruits),
      },
      {
        id: 'robotics',
        azimuth: -0.18,
        startY: 0.39,
        reach: 1.54 * reachScale,
        rise: -0.02,
        twist: 0.32,
        fruits: makeFruits(pad, 'robotics', roboFruits),
      },
    ];
  };

  (global.Spark = global.Spark || {}).CURRICULUM_CLASSES = Array.from({ length: 12 }, (_, idx) => {
    const num = idx + 1;
    const pad = String(num).padStart(2, '0');
    const pairPad = String(STUDENT_PAIR_ORDER[idx]).padStart(2, '0');
    return {
      grade: num,
      studentsSrc: `assets/students/pair-${pairPad}.webp`,
      branches:
        num <= 2
          ? saplingBranches(pad, num)
          : num <= 4
            ? youngBranches(pad, num)
            : num <= 6
              ? midBranches(pad, num)
              : matureBranches(pad, num),
    };
  });
})(window);
