(function (global) {
  const saplingBranches = (cls, tall) => {
    const dy = tall ? -8 : 0;
    return [
      {
        id: 'stem-foundations',
        regionPath: `M 880 ${395 + dy} C 874 ${345 + dy} 892 ${312 + dy} 916 ${314 + dy} C 940 ${316 + dy} 950 ${354 + dy} 938 ${395 + dy} Z`,
        sapPath: `M 912 490 Q 912 ${420 + dy} 912 ${340 + dy}`,
        buds: [
          { x: 904, y: 342 + dy, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: 926, y: 374 + dy, glyph: 'atom', url: `sims/class-${cls}/matter.html` },
        ],
      },
      {
        id: 'logic-making',
        regionPath: `M 868 ${438 + dy} C 864 ${402 + dy} 888 ${388 + dy} 916 ${388 + dy} C 944 ${388 + dy} 962 ${406 + dy} 956 ${438 + dy} C 938 ${454 + dy} 886 ${454 + dy} 868 ${438 + dy} Z`,
        sapPath: `M 912 490 Q 922 ${455 + dy} 936 ${420 + dy}`,
        buds: [
          { x: 888, y: 422 + dy, glyph: 'geometry', url: `sims/class-${cls}/patterns.html` },
          { x: 938, y: 420 + dy, glyph: 'rover', url: `sims/class-${cls}/motion.html` },
        ],
      },
    ];
  };

  const youngBranches = (cls, isClass4) => {
    const dy = isClass4 ? -52 : 0;
    return [
      {
        id: 'mechanics',
        regionPath: 'M 832 436 C 826 402 850 382 882 384 C 904 388 912 412 904 438 C 884 452 846 452 832 436 Z',
        sapPath: 'M 910 490 Q 894 446 864 416',
        buds: [
          { x: 854, y: 416, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: 886, y: 412, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
        ],
      },
      {
        id: 'math',
        regionPath: `M 868 ${362 + dy} C 864 ${308 + dy} 886 ${280 + dy} 912 ${280 + dy} C 938 ${280 + dy} 952 ${312 + dy} 944 ${362 + dy} C 924 ${376 + dy} 886 ${376 + dy} 868 ${362 + dy} Z`,
        sapPath: `M 910 490 Q 912 ${410 + dy * 0.5} 910 ${316 + dy}`,
        buds: [
          { x: 896, y: 316 + dy, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
          { x: 924, y: 334 + dy, glyph: 'atom', url: `sims/class-${cls}/matter.html` },
        ],
      },
      {
        id: 'robotics',
        regionPath: 'M 914 438 C 912 406 934 386 968 386 C 992 388 1002 412 992 438 C 972 454 930 452 914 438 Z',
        sapPath: 'M 910 490 Q 930 448 962 418',
        buds: [
          { x: 942, y: 418, glyph: 'rover', url: `sims/class-${cls}/rover.html` },
          { x: 974, y: 416, glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
        ],
      },
    ];
  };

  const midBranches = (cls, isClass6) => {
    if (!isClass6) {
      return [
        {
          id: 'mechanics',
          regionPath: 'M 776 348 C 774 320 806 310 842 318 C 868 326 874 352 856 364 C 824 372 782 368 776 348 Z',
          sapPath: 'M 892 486 Q 876 392 818 342',
          buds: [
            { x: 798, y: 342, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
            { x: 838, y: 340, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
          ],
        },
        {
          id: 'math',
          regionPath: 'M 804 268 C 804 242 832 234 862 242 C 880 250 882 276 864 286 C 838 292 808 286 804 268 Z',
          sapPath: 'M 892 430 Q 888 320 838 264',
          buds: [
            { x: 824, y: 264, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
            { x: 856, y: 266, glyph: 'parabola', url: `sims/class-${cls}/functions.html` },
          ],
        },
        {
          id: 'ai',
          regionPath: 'M 852 204 C 852 162 874 150 900 156 C 924 164 930 202 918 228 C 894 240 858 232 852 204 Z',
          sapPath: 'M 892 360 Q 894 260 888 190',
          buds: [
            { x: 874, y: 188, glyph: 'neural', url: `sims/class-${cls}/neural-net.html` },
            { x: 904, y: 202, glyph: 'optics', url: `sims/class-${cls}/vision.html` },
          ],
        },
        {
          id: 'matter',
          regionPath: 'M 896 244 C 898 220 924 214 950 222 C 966 230 966 254 946 262 C 922 268 898 260 896 244 Z',
          sapPath: 'M 892 310 Q 912 268 932 242',
          buds: [
            { x: 918, y: 242, glyph: 'atom', url: `sims/class-${cls}/atomic.html` },
            { x: 944, y: 240, glyph: 'helix', url: `sims/class-${cls}/molecular.html` },
          ],
        },
        {
          id: 'biology',
          regionPath: 'M 902 308 C 904 282 938 274 976 282 C 998 290 1002 316 984 328 C 952 336 908 328 902 308 Z',
          sapPath: 'M 894 378 Q 928 332 954 304',
          buds: [
            { x: 936, y: 304, glyph: 'cell', url: `sims/class-${cls}/cells.html` },
            { x: 970, y: 304, glyph: 'helix', url: `sims/class-${cls}/genetics.html` },
          ],
        },
        {
          id: 'robotics',
          regionPath: 'M 908 394 C 912 366 956 358 1004 368 C 1028 378 1028 404 1006 414 C 966 420 916 414 908 394 Z',
          sapPath: 'M 894 468 Q 934 416 972 390',
          buds: [
            { x: 948, y: 392, glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
            { x: 992, y: 390, glyph: 'rover', url: `sims/class-${cls}/rover.html` },
          ],
        },
      ];
    }

    return [
      {
        id: 'mechanics',
        regionPath: 'M 690 344 C 692 314 736 304 792 316 C 818 324 820 352 798 366 C 756 376 700 368 690 344 Z',
        sapPath: 'M 870 484 Q 828 386 742 338',
        buds: [
          { x: 718, y: 338, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: 774, y: 336, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
        ],
      },
      {
        id: 'math',
        regionPath: 'M 730 256 C 734 226 776 218 820 228 C 844 238 844 264 824 276 C 788 284 738 276 730 256 Z',
        sapPath: 'M 870 398 Q 842 302 776 250',
        buds: [
          { x: 756, y: 250, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
          { x: 804, y: 252, glyph: 'parabola', url: `sims/class-${cls}/functions.html` },
        ],
      },
      {
        id: 'matter',
        regionPath: 'M 792 184 C 796 156 828 148 860 158 C 878 168 878 194 860 206 C 832 214 796 204 792 184 Z',
        sapPath: 'M 870 318 Q 866 230 828 182',
        buds: [
          { x: 814, y: 182, glyph: 'atom', url: `sims/class-${cls}/atomic.html` },
          { x: 850, y: 184, glyph: 'helix', url: `sims/class-${cls}/molecular.html` },
        ],
      },
      {
        id: 'ai',
        regionPath: 'M 838 134 C 844 96 876 86 908 96 C 932 108 934 146 914 166 C 884 176 842 162 838 134 Z',
        sapPath: 'M 874 260 Q 882 180 882 126',
        buds: [
          { x: 866, y: 126, glyph: 'neural', url: `sims/class-${cls}/neural-net.html` },
          { x: 898, y: 132, glyph: 'optics', url: `sims/class-${cls}/vision.html` },
        ],
      },
      {
        id: 'biology',
        regionPath: 'M 896 298 C 902 270 950 264 1002 276 C 1028 286 1032 314 1006 326 C 966 334 904 322 896 298 Z',
        sapPath: 'M 878 340 Q 934 308 994 298',
        buds: [
          { x: 944, y: 298, glyph: 'cell', url: `sims/class-${cls}/cells.html` },
          { x: 996, y: 296, glyph: 'helix', url: `sims/class-${cls}/genetics.html` },
        ],
      },
      {
        id: 'robotics',
        regionPath: 'M 906 388 C 916 358 982 350 1054 364 C 1084 374 1084 404 1054 416 C 996 424 916 414 906 388 Z',
        sapPath: 'M 878 440 Q 944 404 1018 388',
        buds: [
          { x: 976, y: 388, glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
          { x: 1036, y: 388, glyph: 'rover', url: `sims/class-${cls}/rover.html` },
        ],
      },
    ];
  };

  const matureBranches = (cls, num) => {
    const t = Math.max(0, Math.min(1, (num - 7) / 5));
    const lerp = (a, b) => Math.round(a + (b - a) * t);

    const mx1 = lerp(575, 515), mx2 = lerp(775, 795);
    const rx1 = lerp(1095, 1235), rx2 = lerp(1025, 1145);

    return [
      {
        id: 'mechanics',
        regionPath: `M ${mx1} 364 C ${mx1 + 10} 312 ${mx1 + 78} 296 680 304 C 756 310 ${mx2} 336 ${mx2 - 4} 372 C ${mx2 - 22} 398 696 404 612 398 C ${mx1 + 36} 394 ${mx1 - 8} 382 ${mx1} 364 Z`,
        sapPath: `M 840 468 Q 748 390 ${lerp(626, 586)} 354`,
        buds: [
          { x: lerp(622, 578), y: 356, glyph: 'pendulum', url: `sims/class-${cls}/pendulum.html` },
          { x: lerp(684, 658), y: 344, glyph: 'wave', url: `sims/class-${cls}/waves.html` },
          { x: lerp(738, 734), y: 354, glyph: 'gears', url: `sims/class-${cls}/gears.html` },
        ],
      },
      {
        id: 'math',
        regionPath: `M ${lerp(644, 594)} 254 C ${lerp(654, 608)} 208 710 196 768 206 C 814 214 824 252 802 276 C 768 292 694 290 652 274 C ${lerp(638, 592)} 268 ${lerp(640, 590)} 260 ${lerp(644, 594)} 254 Z`,
        sapPath: `M 848 386 Q 796 286 ${lerp(674, 646)} 246`,
        buds: [
          { x: lerp(672, 648), y: 244, glyph: 'geometry', url: `sims/class-${cls}/geometry.html` },
          { x: lerp(740, 734), y: 244, glyph: 'parabola', url: `sims/class-${cls}/functions.html` },
        ],
      },
      {
        id: 'matter',
        regionPath: `M ${lerp(718, 678)} 178 C ${lerp(728, 692)} 140 778 130 824 138 C 856 146 862 182 838 202 C 804 214 744 212 718 196 C ${lerp(710, 674)} 190 ${lerp(714, 674)} 184 ${lerp(718, 678)} 178 Z`,
        sapPath: `M 852 304 Q 828 214 ${lerp(748, 728)} 170`,
        buds: [
          { x: lerp(748, 728), y: 170, glyph: 'atom', url: `sims/class-${cls}/atomic.html` },
          { x: lerp(798, 792), y: 168, glyph: 'helix', url: `sims/class-${cls}/molecular.html` },
        ],
      },
      {
        id: 'ai',
        regionPath: `M ${lerp(782, 738)} ${lerp(116, 104)} C ${lerp(796, 762)} ${lerp(68, 52)} 854 ${lerp(58, 44)} 912 ${lerp(68, 54)} C ${lerp(952, 958)} ${lerp(78, 64)} ${lerp(970, 982)} ${lerp(114, 106)} ${lerp(956, 966)} ${lerp(144, 138)} C 930 ${lerp(160, 158)} 854 ${lerp(162, 160)} 798 ${lerp(148, 144)} C ${lerp(778, 742)} ${lerp(140, 136)} ${lerp(776, 734)} ${lerp(128, 118)} ${lerp(782, 738)} ${lerp(116, 104)} Z`,
        sapPath: `M 856 238 Q 862 156 864 ${lerp(110, 98)}`,
        buds: [
          { x: lerp(826, 804), y: lerp(114, 104), glyph: 'neural', url: `sims/class-${cls}/neural-net.html` },
          { x: 866, y: lerp(98, 88), glyph: 'parabola', url: `sims/class-${cls}/gradient.html` },
          { x: lerp(906, 922), y: lerp(116, 108), glyph: 'optics', url: `sims/class-${cls}/vision.html` },
        ],
      },
      {
        id: 'biology',
        regionPath: `M 858 206 C 866 170 920 156 988 166 C 1034 176 1052 214 1032 238 C 996 254 918 252 874 236 C 856 228 854 216 858 206 Z`,
        sapPath: `M 862 280 Q 912 232 ${lerp(972, 994)} 202`,
        buds: [
          { x: 924, y: 204, glyph: 'cell', url: `sims/class-${cls}/cells.html` },
          { x: lerp(972, 992), y: 202, glyph: 'helix', url: `sims/class-${cls}/genetics.html` },
        ],
      },
      {
        id: 'electronics',
        regionPath: `M 886 280 C 896 244 964 234 ${lerp(996, 1068)} 242 C ${rx2 - 10} 248 ${rx2 + 8} 288 ${rx2 - 8} 312 C ${rx2 - 38} 326 958 326 904 310 C 884 302 880 290 886 280 Z`,
        sapPath: `M 874 338 Q 950 292 ${lerp(996, 1086)} 278`,
        buds: [
          { x: lerp(950, 994), y: 280, glyph: 'wave', url: `sims/class-${cls}/circuits.html` },
          { x: lerp(998, 1084), y: 276, glyph: 'neural', url: `sims/class-${cls}/sensors.html` },
        ],
      },
      {
        id: 'robotics',
        regionPath: `M 914 388 C 926 350 1004 342 ${lerp(1062, 1140)} 354 C ${rx1 - 12} 366 ${rx1 + 6} 414 ${rx1 - 14} 442 C ${rx1 - 48} 458 1020 452 948 430 C 916 420 908 404 914 388 Z`,
        sapPath: `M 884 398 Q 974 410 ${lerp(1064, 1188)} ${lerp(398, 418)}`,
        buds: [
          { x: lerp(986, 1066), y: lerp(388, 380), glyph: 'robotArm', url: `sims/class-${cls}/kinematics.html` },
          { x: lerp(1032, 1138), y: lerp(398, 404), glyph: 'rover', url: `sims/class-${cls}/rover.html` },
          { x: lerp(1070, 1192), y: lerp(402, 420), glyph: 'gears', url: `sims/class-${cls}/actuators.html` },
        ],
      },
    ];
  };

  const STUDENT_PAIR_ORDER = [1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 12, 6];

  (global.Spark = global.Spark || {}).CURRICULUM_CLASSES = Array.from({ length: 12 }, (_, idx) => {
    const num = idx + 1;
    const pad = String(num).padStart(2, '0');
    const pairPad = String(STUDENT_PAIR_ORDER[idx]).padStart(2, '0');
    return {
      bonsaiSrc: `assets/bonsai/class-${pad}.webp`,
      studentsSrc: `assets/students/pair-${pairPad}.webp`,
      branches:
        num <= 2
          ? saplingBranches(pad, num === 2)
          : num <= 4
            ? youngBranches(pad, num === 4)
            : num <= 6
              ? midBranches(pad, num === 6)
              : matureBranches(pad, num),
    };
  });
})(window);
