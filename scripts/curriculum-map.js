(function (global) {
  const saplingBranches = (cls, tall) => {
    const dy = (tall ? -22 : 0) + 16;
    return [
      {
        id: 'stem-foundations',
        regionPath: `M 366 ${388 + dy} C 356 ${316 + dy} 404 ${268 + dy} 458 ${296 + dy} C 476 ${326 + dy} 464 ${382 + dy} 432 ${408 + dy} Z`,
        sapPath: `M 452 480 Q 446 ${410 + dy} 414 ${322 + dy}`,
        buds: [
          { x: 404, y: 312 + dy, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: 438, y: 342 + dy, glyph: 'atom', url: `sims/class-${cls}/matter.html` },
        ],
      },
      {
        id: 'logic-making',
        regionPath: `M 448 ${410 + dy} C 460 ${350 + dy} 498 ${314 + dy} 532 ${334 + dy} C 542 ${366 + dy} 512 ${412 + dy} 464 ${422 + dy} Z`,
        sapPath: `M 452 480 Q 466 ${412 + dy} 504 ${348 + dy}`,
        buds: [
          { x: 496, y: 344 + dy, glyph: 'geometry', url: `sims/class-${cls}/patterns.html` },
          { x: 518, y: 372 + dy, glyph: 'rover', url: `sims/class-${cls}/motion.html` },
        ],
      },
    ];
  };

  const youngBranches = (cls) => [
    {
      id: 'mechanics',
      regionPath: 'M 255 478 C 258 431 305 401 378 404 C 430 408 455 442 446 478 C 420 498 325 502 255 478 Z',
      sapPath: 'M 448 522 Q 382 478 324 444',
      buds: [
        { x: 318, y: 438, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
        { x: 376, y: 432, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
      ],
    },
    {
      id: 'math',
      regionPath: 'M 332 378 C 344 320 416 292 492 300 C 556 308 586 350 568 394 C 534 418 418 418 332 378 Z',
      sapPath: 'M 454 492 Q 454 414 446 350',
      buds: [
        { x: 418, y: 346, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
        { x: 492, y: 350, glyph: 'atom', url: `sims/class-${cls}/matter.html` },
      ],
    },
    {
      id: 'robotics',
      regionPath: 'M 484 462 C 498 414 564 396 622 412 C 656 426 662 468 632 494 C 588 510 514 504 484 462 Z',
      sapPath: 'M 498 520 Q 548 484 588 450',
      buds: [
        { x: 572, y: 448, glyph: 'rover', url: `sims/class-${cls}/rover.html` },
        { x: 616, y: 458, glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
      ],
    },
  ];

  const matureBranches = (cls, includeElectronics) => {
    const base = [
      {
        id: 'mechanics',
        regionPath: 'M 36 490 C 38 426 92 381 186 372 C 276 362 355 392 364 442 C 360 488 280 502 196 508 C 110 516 44 520 36 490 Z',
        sapPath: 'M 426 536 Q 310 478 142 444',
        buds: [
          { x: 118, y: 438, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: 204, y: 420, glyph: 'wave', url: `sims/class-${cls}/waves.html` },
          { x: 278, y: 444, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
        ],
      },
      {
        id: 'math',
        regionPath: 'M 156 338 C 166 282 226 250 316 254 C 392 258 436 302 418 352 C 392 384 292 382 214 374 C 174 368 152 358 156 338 Z',
        sapPath: 'M 432 472 Q 382 368 276 312',
        buds: [
          { x: 244, y: 308, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
          { x: 326, y: 304, glyph: 'parabola', url: `sims/class-${cls}/functions.html` },
        ],
      },
      {
        id: 'matter',
        regionPath: 'M 224 222 C 242 168 316 134 408 140 C 482 146 512 194 486 242 C 446 270 342 268 264 256 C 232 250 218 238 224 222 Z',
        sapPath: 'M 456 376 Q 434 268 356 200',
        buds: [
          { x: 318, y: 200, glyph: 'atom', url: `sims/class-${cls}/atomic.html` },
          { x: 406, y: 192, glyph: 'helix', url: `sims/class-${cls}/molecular.html` },
        ],
      },
      {
        id: 'ai',
        regionPath: 'M 332 124 C 356 50 446 30 554 36 C 656 42 734 90 746 144 C 722 188 608 198 496 188 C 402 180 326 160 332 124 Z',
        sapPath: 'M 498 308 Q 524 198 544 112',
        buds: [
          { x: 468, y: 108, glyph: 'neural', url: `sims/class-${cls}/neural-net.html` },
          { x: 556, y: 98, glyph: 'parabola', url: `sims/class-${cls}/gradient.html` },
          { x: 642, y: 124, glyph: 'optics', url: `sims/class-${cls}/vision.html` },
        ],
      },
      {
        id: 'biology',
        regionPath: 'M 476 302 C 492 240 568 200 672 208 C 756 214 812 262 798 324 C 762 362 648 368 558 358 C 498 350 470 330 476 302 Z',
        sapPath: 'M 518 440 Q 564 352 646 284',
        buds: [
          { x: 598, y: 282, glyph: 'cell', url: `sims/class-${cls}/cells.html` },
          { x: 694, y: 280, glyph: 'helix', url: `sims/class-${cls}/genetics.html` },
        ],
      },
      {
        id: 'robotics',
        regionPath: 'M 632 434 C 646 380 724 358 802 372 C 858 384 876 442 854 490 C 818 520 724 520 662 502 C 632 490 624 460 632 434 Z',
        sapPath: 'M 588 532 Q 664 484 764 442',
        buds: [
          { x: 718, y: 438, glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
          { x: 796, y: 434, glyph: 'rover', url: `sims/class-${cls}/rover.html` },
          { x: 758, y: 478, glyph: 'gears', url: `sims/class-${cls}/actuators.html` },
        ],
      },
    ];
    if (includeElectronics) {
      base.push({
        id: 'electronics',
        regionPath: 'M 642 324 C 668 272 756 254 828 280 C 874 302 878 354 842 384 C 788 400 698 394 656 368 C 638 354 634 338 642 324 Z',
        sapPath: 'M 578 484 Q 662 392 762 332',
        buds: [
          { x: 734, y: 330, glyph: 'wave', url: `sims/class-${cls}/circuits.html` },
          { x: 806, y: 334, glyph: 'neural', url: `sims/class-${cls}/sensors.html` },
        ],
      });
    }
    return base;
  };

  (global.Spark = global.Spark || {}).CURRICULUM_CLASSES = Array.from({ length: 12 }, (_, idx) => {
    const num = idx + 1;
    const pad = String(num).padStart(2, '0');
    const pairPad = String(Math.ceil(num / 2)).padStart(2, '0');
    return {
      bonsaiSrc: `assets/bonsai/class-${pad}.webp`,
      studentsSrc: `assets/students/pair-${pairPad}.webp`,
      branches: num <= 2 ? saplingBranches(pad, num === 2) : num <= 4 ? youngBranches(pad) : matureBranches(pad, num >= 7),
    };
  });
})(window);
