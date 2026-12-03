(function (global) {
  const MAX_FRUITS = 20;
  const MAX_NEEDLES = 2400;
  const MAX_PRIMARY_BRANCHES = 7;
  const MAX_SUB_BRANCHES = 14;
  const MAX_ROOTS = 6;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeCanvasTexture(w, h, drawFn, repeatX = 1, repeatY = 1, isColor = true) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    drawFn(canvas.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createProceduralTextures() {
    const rand = mulberry32(4219);
    const barkBump = makeCanvasTexture(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#555555';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 420; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const pw = 6 + rand() * 14;
        const ph = 24 + rand() * 58;
        ctx.fillStyle = rand() > 0.35 ? `rgba(210,210,210,${0.18 + rand() * 0.25})` : `rgba(18,18,18,${0.35 + rand() * 0.35})`;
        ctx.beginPath();
        ctx.ellipse(x, y, pw * 0.5, ph * 0.5, (rand() - 0.5) * 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(10,10,10,0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 80; i++) {
        const x = rand() * w;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        for (let y = 32; y <= h; y += 32) ctx.lineTo(x + (rand() - 0.5) * 8, y);
        ctx.stroke();
      }
    }, 2, 3, false);

    const barkMap = makeCanvasTexture(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#564130';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 460; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const pw = 6 + rand() * 14;
        const ph = 24 + rand() * 58;
        ctx.fillStyle = rand() > 0.38
          ? `rgba(${124 + Math.floor(rand() * 30)},${96 + Math.floor(rand() * 24)},${72 + Math.floor(rand() * 20)},0.40)`
          : `rgba(28,20,14,0.48)`;
        ctx.beginPath();
        ctx.ellipse(x, y, pw * 0.5, ph * 0.5, (rand() - 0.5) * 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 2, 3, true);

    const woodMap = makeCanvasTexture(512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#87603c';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        const shade = Math.sin(y * 0.19 + rand() * 0.6) * 14 + (rand() - 0.5) * 12;
        ctx.fillStyle = `rgb(${135 + shade},${96 + shade * 0.72},${60 + shade * 0.48})`;
        ctx.fillRect(0, y, w, 2);
      }
    }, 1, 1, true);

    const slateMap = makeCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#4e565c';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 600; i++) {
        const v = 64 + Math.floor(rand() * 34);
        ctx.fillStyle = `rgba(${v},${v + 5},${v + 9},0.22)`;
        ctx.fillRect(rand() * w, rand() * h, 10 + rand() * 36, 3 + rand() * 10);
      }
      ctx.fillStyle = 'rgba(20,24,27,0.75)';
      ctx.fillRect(w * 0.5 - 2, 0, 4, h);
    }, 1, 1, true);

    const mossMap = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#315819';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2200; i++) {
        const g = 58 + Math.floor(rand() * 88);
        ctx.fillStyle = `rgba(${Math.floor(g * 0.52)},${g},${Math.floor(g * 0.26)},0.52)`;
        ctx.beginPath();
        ctx.arc(rand() * w, rand() * h, 1.2 + rand() * 3.0, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 360; i++) {
        ctx.fillStyle = 'rgba(18,34,10,0.36)';
        ctx.beginPath();
        ctx.arc(rand() * w, rand() * h, 2 + rand() * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 3, 3, true);

    const glowSpriteMap = makeCanvasTexture(128, 128, (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      grad.addColorStop(0.0, 'rgba(195, 255, 214, 0.72)');
      grad.addColorStop(0.32, 'rgba(57, 255, 122, 0.38)');
      grad.addColorStop(0.68, 'rgba(34, 217, 124, 0.10)');
      grad.addColorStop(1.0, 'rgba(34, 217, 124, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }, 1, 1, true);

    const floorShadowMap = makeCanvasTexture(256, 256, (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.16, w / 2, h / 2, w * 0.49);
      grad.addColorStop(0.0, 'rgba(6, 10, 8, 0.72)');
      grad.addColorStop(0.55, 'rgba(6, 10, 8, 0.42)');
      grad.addColorStop(1.0, 'rgba(6, 10, 8, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }, 1, 1, true);

    const tabletScreenMap = makeCanvasTexture(256, 160, (ctx, w, h) => {
      ctx.fillStyle = '#0c1f16';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#39ff7a';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      // Rover + ultrasonic waves matching original stem-tablet icon
      ctx.strokeStyle = '#39ff7a';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(118, 48);
      ctx.quadraticCurveTo(154, 32, 184, 56);
      ctx.stroke();
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(106, 30);
      ctx.quadraticCurveTo(158, 10, 200, 42);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#39ff7a';
      ctx.fillRect(62, 84, 100, 34);
      ctx.fillStyle = '#dcffe8';
      ctx.fillRect(86, 70, 8, 16);
      ctx.beginPath();
      ctx.arc(90, 66, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      [82, 140].forEach((wx) => {
        ctx.beginPath();
        ctx.arc(wx, 120, 14, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.beginPath();
      ctx.arc(198, 96, 12, 0, Math.PI * 2);
      ctx.fill();
    }, 1, 1, true);

    const inkLabelMap = makeCanvasTexture(128, 96, (ctx, w, h) => {
      ctx.fillStyle = '#efe2c8';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#382a1a';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#142230';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 22);
      ctx.quadraticCurveTo(w * 0.68, 44, w * 0.60, 62);
      ctx.lineTo(w * 0.5, 74);
      ctx.lineTo(w * 0.40, 62);
      ctx.quadraticCurveTo(w * 0.32, 44, w * 0.5, 22);
      ctx.fill();
      ctx.strokeStyle = '#efe2c8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 44);
      ctx.lineTo(w * 0.5, 72);
      ctx.stroke();
    }, 1, 1, true);

    const featherMap = makeCanvasTexture(256, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const rand = mulberry32(421);
      const steps = 110;
      for (let i = 0; i < steps; i++) {
        const s = i / (steps - 1);
        const y = h * (0.94 - s * 0.89);
        const cx = w * 0.46 + Math.sin(s * Math.PI) * 6;
        const env = Math.sin(Math.pow(s, 0.72) * Math.PI);
        const notchA = Math.exp(-Math.pow((s - 0.68) / 0.035, 2)) * 0.34;
        const notchB = Math.exp(-Math.pow((s - 0.36) / 0.03, 2)) * 0.24;
        const leftLen = (24 + env * 74) * (1 - notchA);
        const rightLen = (26 + env * 86) * (1 - notchB);
        const inkBlend = Math.max(0, 1 - s / 0.16);

        const rBase = Math.round(lerp(248, 22, inkBlend));
        const gBase = Math.round(lerp(240, 32, inkBlend));
        const bBase = Math.round(lerp(222, 48, inkBlend));
        const rTip = Math.round(lerp(98, 18, inkBlend));
        const gTip = Math.round(lerp(82, 24, inkBlend));
        const bTip = Math.round(lerp(64, 38, inkBlend));

        [-1, 1].forEach((side) => {
          const span = side < 0 ? leftLen : rightLen;
          const jitter = (rand() - 0.5) * 8;
          const endX = cx + side * Math.max(8, span + jitter);
          const endY = y - (16 + span * 0.34);
          const g = ctx.createLinearGradient(cx, y, endX, endY);
          g.addColorStop(0, `rgb(${rBase},${gBase},${bBase})`);
          g.addColorStop(0.76, `rgb(${Math.round(lerp(rBase, 214, 0.4))},${Math.round(lerp(gBase, 198, 0.4))},${Math.round(lerp(bBase, 168, 0.4))})`);
          g.addColorStop(1, `rgb(${rTip},${gTip},${bTip})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 3.6 + env * 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, y);
          ctx.quadraticCurveTo(cx + side * span * 0.55, y - 4, endX, endY);
          ctx.stroke();
        });
      }
      // Central quill rachis highlight
      const sg = ctx.createLinearGradient(0, h * 0.94, 0, h * 0.05);
      sg.addColorStop(0, '#141e2c');
      sg.addColorStop(0.18, '#e6d3b2');
      sg.addColorStop(1, '#fff9ec');
      ctx.strokeStyle = sg;
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const s = i / 24;
        const x = w * 0.46 + Math.sin(s * Math.PI) * 6;
        const y = h * (0.94 - s * 0.89);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }, 1, 1, true);

    return { barkMap, barkBump, woodMap, slateMap, mossMap, glowSpriteMap, floorShadowMap, tabletScreenMap, inkLabelMap, featherMap };
  }

  // Reusable tapered tube geometry whose buffers can be updated in-place on growth
  function createTaperedTubeBuffer(tubularSegs, radialSegs) {
    const vertCount = (tubularSegs + 1) * (radialSegs + 1);
    const positions = new Float32Array(vertCount * 3);
    const normals = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);
    const indices = [];

    for (let i = 0; i <= tubularSegs; i++) {
      const v = i / tubularSegs;
      for (let j = 0; j <= radialSegs; j++) {
        const u = j / radialSegs;
        const idx = i * (radialSegs + 1) + j;
        uvs[idx * 2] = u;
        uvs[idx * 2 + 1] = v;
      }
    }
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * (radialSegs + 1) + j;
        const b = (i + 1) * (radialSegs + 1) + j;
        const c = (i + 1) * (radialSegs + 1) + (j + 1);
        const d = i * (radialSegs + 1) + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }

  const _tmpTangent = new THREE.Vector3();
  const _tmpNormal = new THREE.Vector3();
  const _tmpBinormal = new THREE.Vector3();
  const _tmpUp = new THREE.Vector3(0, 1, 0);
  const _tmpSide = new THREE.Vector3(1, 0, 0);
  const _tmpPos = new THREE.Vector3();
  const _tmpWorld = new THREE.Vector3();
  const _instDummy = new THREE.Object3D();
  const _needleBright = new THREE.Color(0xffffff);
  const _needleDim = new THREE.Color(0xc2cfc6);

  function updateTaperedTube(geo, curve, tubularSegs, radialSegs, radiusFn) {
    const posAttr = geo.attributes.position;
    const normAttr = geo.attributes.normal;
    const posArr = posAttr.array;
    const normArr = normAttr.array;

    // Parallel-transport initial frame
    curve.getTangent(0, _tmpTangent).normalize();
    const ref = Math.abs(_tmpTangent.y) > 0.92 ? _tmpSide : _tmpUp;
    _tmpNormal.crossVectors(ref, _tmpTangent).normalize();
    _tmpBinormal.crossVectors(_tmpTangent, _tmpNormal).normalize();

    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      curve.getPoint(t, _tmpPos);
      curve.getTangent(t, _tmpTangent).normalize();
      // Orthogonalize normal to new tangent
      const dot = _tmpNormal.dot(_tmpTangent);
      _tmpNormal.addScaledVector(_tmpTangent, -dot).normalize();
      _tmpBinormal.crossVectors(_tmpTangent, _tmpNormal).normalize();

      const r = radiusFn(t);
      for (let j = 0; j <= radialSegs; j++) {
        const theta = (j / radialSegs) * Math.PI * 2;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        const nx = _tmpNormal.x * cos + _tmpBinormal.x * sin;
        const ny = _tmpNormal.y * cos + _tmpBinormal.y * sin;
        const nz = _tmpNormal.z * cos + _tmpBinormal.z * sin;
        const idx = (i * (radialSegs + 1) + j) * 3;
        normArr[idx] = nx;
        normArr[idx + 1] = ny;
        normArr[idx + 2] = nz;
        posArr[idx] = _tmpPos.x + r * nx;
        posArr[idx + 1] = _tmpPos.y + r * ny;
        posArr[idx + 2] = _tmpPos.z + r * nz;
      }
    }
    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;
    geo.computeBoundingSphere();
  }

  // Single 3D pine-needle tuft spray geometry (18 tapered vertex-colored needles radiating in an upward fan)
  function createPineClusterGeometry() {
    const rand = mulberry32(907);
    const positions = [];
    const colors = [];
    const indices = [];
    let vertOffset = 0;

    const bladeCount = 18;
    for (let i = 0; i < bladeCount; i++) {
      const ring = i < 10 ? 0 : 1;
      const az = (i / (ring === 0 ? 10 : 8)) * Math.PI * 2 + rand() * 0.32;
      const pitch = ring === 0 ? (0.35 + rand() * 0.25) : (0.78 + rand() * 0.30);
      const len = (ring === 0 ? 0.20 : 0.16) * (0.85 + rand() * 0.30);
      const halfW = 0.015;

      const dx = Math.cos(az) * Math.cos(pitch);
      const dy = Math.sin(pitch);
      const dz = Math.sin(az) * Math.cos(pitch);
      const px = -Math.sin(az) * halfW;
      const pz = Math.cos(az) * halfW;

      // Base left, base right, tip
      positions.push(px, 0, pz, -px, 0, -pz, dx * len, dy * len, dz * len);
      // Dark emerald base -> bright sunlit pine tip
      colors.push(0.11, 0.27, 0.10, 0.11, 0.27, 0.10, 0.42 + rand() * 0.12, 0.70 + rand() * 0.12, 0.26);
      indices.push(vertOffset, vertOffset + 1, vertOffset + 2);
      vertOffset += 3;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Sculpted slightly-lobed fruit geometry (with subtle apple/persimmon top & bottom dimples)
  function createFruitBodyGeometry() {
    const geo = new THREE.SphereGeometry(0.068, 20, 16);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      const angle = Math.atan2(z, x);
      const lobe = 1 + 0.05 * Math.cos(angle * 5);
      const dimple = y > 0.03 ? (1 - 0.16 * Math.exp(-r * r * 380)) : y < -0.03 ? (1 - 0.12 * Math.exp(-r * r * 360)) : 1;
      pos.setXYZ(i, x * lobe, y * 0.92 * dimple, z * lobe);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // 3D V-cambered feather plume contoured along the curved quill shaft
  function createFeatherPlumeGeometry(rachisCurve) {
    const segY = 26;
    const segU = 8;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let iy = 0; iy <= segY; iy++) {
      const s = iy / segY;
      const spinePt = rachisCurve.getPoint(0.24 + s * 0.76);
      const envelope = Math.sin(Math.pow(s, 0.74) * Math.PI);
      const halfW = (0.012 + 0.096 * envelope) * smoothstep(0.0, 0.10, s);

      for (let iu = 0; iu <= segU; iu++) {
        const u = (iu / segU) * 2 - 1;
        const sideScale = u > 0 ? 1.08 : 0.92;
        const x = spinePt.x + u * halfW * sideScale;
        const y = spinePt.y + Math.abs(u) * halfW * 0.14;
        const camberZ = -Math.abs(u) * 0.020 * (0.4 + 0.6 * envelope) - (u * u) * 0.010;
        const z = spinePt.z + camberZ;
        positions.push(x, y, z);
        uvs.push(u * 0.5 + 0.5, s);
      }
    }

    const row = segU + 1;
    for (let iy = 0; iy < segY; iy++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iy * row + iu;
        const b = a + row;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  class Bonsai3D {
    constructor({ canvas, stage, onFruitHover, onFruitClick, onTabletClick, onInkwellClick, onRotateStart }) {
      this.canvas = canvas;
      this.stage = stage;
      this.onFruitHover = onFruitHover;
      this.onFruitClick = onFruitClick;
      this.onTabletClick = onTabletClick;
      this.onInkwellClick = onInkwellClick;
      this.onRotateStart = onRotateStart;
      this.inkwellHovered = false;
      this.tabletHovered = false;

      this.progress = 0;
      this.classData = null;
      this.rotationY = 0;
      this.rotVelocity = 0;
      this.isRotating = false;
      this.activeFruitIndex = -1;
      this.activeBranchId = null;
      this.fruitEntries = [];
      this.needleSlots = [];
      this.needleCount = 0;
      this.lastRenderedP = -1;
      this.needsRender = true;
      this.animRaf = null;
      this.lastAnimTime = performance.now();

      this.raycaster = new THREE.Raycaster();
      this.pointerNdc = new THREE.Vector2(-9, -9);

      this.initRendererAndScene();
      this.buildBasePlinthAndPot();
      this.buildTreePools();
      this.buildFruitPool();
      this.resize();
      this.bindResize();
      this.startAnimLoop();
    }

    initRendererAndScene() {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (THREE.SRGBColorSpace) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.15;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(32, 1280 / 720, 0.1, 40);
      this.camera.position.set(0, 2.38, 8.15);
      this.camera.lookAt(0, 1.82, 0);
      // Shift optical window left so world origin (0, y, 0) lands cleanly on right side (x ~ 890/1280)
      this.camera.setViewOffset(1280, 720, -245, 0, 1280, 720);

      // Daylight studio lighting calibrated to the sunlit glass lab in background.mp4
      const hemi = new THREE.HemisphereLight(0xf6fcf8, 0x4c5850, 1.55);
      this.scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfffef8, 1.85);
      keyLight.position.set(4.8, 5.4, 4.2);
      this.scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc9ffe0, 0.72);
      rimLight.position.set(-4.2, 3.6, -3.8);
      this.scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xdce8ef, 0.75);
      fillLight.position.set(-3.2, 1.5, 4.8);
      this.scene.add(fillLight);

      this.textures = createProceduralTextures();
      this.turntableGroup = new THREE.Group();
      this.scene.add(this.turntableGroup);
    }

    buildBasePlinthAndPot() {
      const tex = this.textures;

      // Soft radial contact shadow beneath the rotating plinth
      const floorShadowMat = new THREE.MeshBasicMaterial({
        map: tex.floorShadowMap,
        transparent: true,
        depthWrite: false,
      });
      const floorShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 2.85), floorShadowMat);
      floorShadow.rotation.x = -Math.PI / 2;
      floorShadow.position.y = 0.002;
      this.turntableGroup.add(floorShadow);

      // Recessed dark charcoal riser
      const riserMat = new THREE.MeshStandardMaterial({ color: 0x111513, roughness: 0.85, metalness: 0.08 });
      const riser = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.11, 1.66), riserMat);
      riser.position.y = 0.055;
      this.turntableGroup.add(riser);

      // Oak wood plinth frame
      const woodMat = new THREE.MeshStandardMaterial({
        map: tex.woodMap,
        roughness: 0.58,
        metalness: 0.04,
      });
      const woodPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.22, 1.90), woodMat);
      woodPlinth.position.y = 0.22;
      this.turntableGroup.add(woodPlinth);

      // Cleaved charcoal slate stone slab
      const slateMat = new THREE.MeshStandardMaterial({
        map: tex.slateMap,
        bumpMap: tex.slateMap,
        bumpScale: 0.015,
        roughness: 0.78,
        metalness: 0.05,
      });
      const slateSlab = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.11, 1.74), slateMat);
      slateSlab.position.y = 0.385;
      this.turntableGroup.add(slateSlab);

      // Oval glazed dark stoneware pot (scaled cylinder + bevel lip + 4 ceramic feet)
      const potMat = new THREE.MeshStandardMaterial({
        color: 0x4b5256,
        roughness: 0.42,
        metalness: 0.14,
      });
      const potGroup = new THREE.Group();
      potGroup.position.y = 0.44;

      const footGeo = new THREE.BoxGeometry(0.18, 0.05, 0.10);
      [[-0.72, 0.42], [0.72, 0.42], [-0.72, -0.42], [0.72, -0.42]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(footGeo, potMat);
        foot.position.set(fx, 0.025, fz);
        potGroup.add(foot);
      });

      const potBody = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 0.96, 0.28, 48), potMat);
      potBody.scale.set(1.06, 1, 0.65);
      potBody.position.y = 0.18;
      potGroup.add(potBody);

      const potRim = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.036, 12, 56), potMat);
      potRim.rotation.x = Math.PI / 2;
      potRim.scale.set(1.06, 0.65, 1);
      potRim.position.y = 0.32;
      potGroup.add(potRim);

      // Gravel bed & sculpted green moss cushions
      const gravelMat = new THREE.MeshStandardMaterial({ color: 0x5c5246, roughness: 0.95 });
      const gravelBed = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.03, 44), gravelMat);
      gravelBed.scale.set(1.04, 1, 0.63);
      gravelBed.position.y = 0.315;
      potGroup.add(gravelBed);

      const mossMat = new THREE.MeshStandardMaterial({
        map: tex.mossMap,
        bumpMap: tex.mossMap,
        bumpScale: 0.045,
        roughness: 0.96,
      });
      const rand = mulberry32(731);
      const moundGeo = new THREE.SphereGeometry(0.24, 14, 10);
      for (let i = 0; i < 24; i++) {
        const ring = i < 8 ? 0.34 : i < 16 ? 0.64 : 0.85;
        const ang = (i / (i < 8 ? 8 : 8)) * Math.PI * 2 + rand() * 0.45;
        const m = new THREE.Mesh(moundGeo, mossMat);
        const sx = 0.65 + rand() * 0.72;
        const sz = 0.55 + rand() * 0.60;
        const sy = 0.14 + (1 - ring) * 0.14 + rand() * 0.08;
        m.scale.set(sx, sy, sz);
        m.position.set(Math.cos(ang) * ring * 0.95, 0.325, Math.sin(ang) * ring * 0.56);
        potGroup.add(m);
      }
      const centerMound = new THREE.Mesh(moundGeo, mossMat);
      centerMound.scale.set(1.45, 0.28, 1.15);
      centerMound.position.set(0, 0.33, 0);
      potGroup.add(centerMound);

      this.turntableGroup.add(potGroup);

      // 3D STEM Tablet nestled on front-right moss -> opens workshop.html
      this.tabletGroup = new THREE.Group();
      this.tabletGroup.position.set(0.38, 0.88, 0.48);
      this.tabletGroup.rotation.set(-0.36, -0.09, 0.04);

      const tabletBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.35 });
      const tabletBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.022), tabletBodyMat);
      this.tabletGroup.add(tabletBody);

      const screenMat = new THREE.MeshStandardMaterial({
        map: tex.tabletScreenMap,
        emissiveMap: tex.tabletScreenMap,
        emissive: new THREE.Color(0x39ff7a),
        emissiveIntensity: 0.62,
        roughness: 0.25,
      });
      const tabletScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.17), screenMat);
      tabletScreen.position.z = 0.012;
      this.tabletGroup.add(tabletScreen);
      this.tabletScreenMat = screenMat;

      const standLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.018), tabletBodyMat);
      standLeg.position.set(0, -0.05, -0.045);
      standLeg.rotation.x = 0.52;
      this.tabletGroup.add(standLeg);

      const tabletHit = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.30, 0.14),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      tabletHit.userData = { kind: 'tablet' };
      this.tabletGroup.add(tabletHit);
      this.tabletHitMesh = tabletHit;

      this.turntableGroup.add(this.tabletGroup);
      this.buildInkwellAndFeather(tex);
    }

    // 3D octagonal glass ink bottle + ivory calligraphy feather quill -> opens blackboard.html
    buildInkwellAndFeather(tex) {
      this.inkwellGroup = new THREE.Group();
      this.inkwellGroup.position.set(-0.46, 0.785, 0.44);
      this.inkwellGroup.rotation.y = 0.24;

      const coasterMat = new THREE.MeshStandardMaterial({ color: 0x3b2f24, roughness: 0.58, metalness: 0.38 });
      const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.132, 0.020, 24), coasterMat);
      coaster.position.y = 0.010;
      this.inkwellGroup.add(coaster);

      this.inkPoolMat = new THREE.MeshStandardMaterial({
        color: 0x0b1524,
        emissive: new THREE.Color(0x164030),
        emissiveIntensity: 0.25,
        roughness: 0.18,
        metalness: 0.10,
      });
      const inkPool = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.090, 0.106, 8), this.inkPoolMat);
      inkPool.position.y = 0.072;
      inkPool.renderOrder = 1;
      this.inkwellGroup.add(inkPool);

      this.inkGlassMat = new THREE.MeshStandardMaterial({
        color: 0xd0efe6,
        emissive: new THREE.Color(0x22cc66),
        emissiveIntensity: 0.08,
        roughness: 0.14,
        metalness: 0.16,
        transparent: true,
        opacity: 0.54,
        depthWrite: false,
      });
      const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.108, 0.136, 8), this.inkGlassMat);
      bottleBody.position.y = 0.086;
      bottleBody.renderOrder = 4;
      this.inkwellGroup.add(bottleBody);

      const bottleShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.084, 0.036, 8), this.inkGlassMat);
      bottleShoulder.position.y = 0.172;
      bottleShoulder.renderOrder = 4;
      this.inkwellGroup.add(bottleShoulder);

      const bottleLabel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.076, 0.052),
        new THREE.MeshStandardMaterial({ map: tex.inkLabelMap, roughness: 0.72 })
      );
      bottleLabel.position.set(0, 0.086, 0.092);
      bottleLabel.rotation.x = -0.17;
      bottleLabel.renderOrder = 5;
      this.inkwellGroup.add(bottleLabel);

      this.inkBrassMat = new THREE.MeshStandardMaterial({
        color: 0xd6a64e,
        emissive: new THREE.Color(0x39ff7a),
        emissiveIntensity: 0.05,
        roughness: 0.30,
        metalness: 0.72,
      });
      const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.036, 18), this.inkBrassMat);
      brassCollar.position.y = 0.202;
      this.inkwellGroup.add(brassCollar);

      const brassLip = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 10, 24), this.inkBrassMat);
      brassLip.rotation.x = Math.PI / 2;
      brassLip.position.y = 0.220;
      this.inkwellGroup.add(brassLip);

      // Slanted curved feather quill dipping through the brass collar into the dark inkwell
      this.featherGroup = new THREE.Group();
      this.featherGroup.position.set(0, 0.20, 0);
      this.featherGroup.rotation.set(-0.08, 0.18, 0.42);
      this.inkwellGroup.add(this.featherGroup);

      const quillCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.11, 0),
        new THREE.Vector3(-0.008, 0.08, 0.012),
        new THREE.Vector3(0.006, 0.28, -0.006),
        new THREE.Vector3(0.036, 0.49, -0.028),
      ]);
      const rachisGeo = createTaperedTubeBuffer(20, 6);
      updateTaperedTube(rachisGeo, quillCurve, 20, 6, (t) => lerp(0.0085, 0.0022, t));
      const rachisMesh = new THREE.Mesh(
        rachisGeo,
        new THREE.MeshStandardMaterial({ color: 0xf4ead4, roughness: 0.55 })
      );
      this.featherGroup.add(rachisMesh);

      const inkedNib = new THREE.Mesh(
        new THREE.ConeGeometry(0.009, 0.06, 8),
        new THREE.MeshStandardMaterial({ color: 0x101c2c, roughness: 0.3 })
      );
      inkedNib.position.set(0, -0.095, 0);
      inkedNib.rotation.x = Math.PI;
      this.featherGroup.add(inkedNib);

      this.featherMat = new THREE.MeshStandardMaterial({
        map: tex.featherMap,
        emissive: new THREE.Color(0x8ff5b0),
        emissiveIntensity: 0.04,
        alphaTest: 0.34,
        roughness: 0.64,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });
      const featherPlume = new THREE.Mesh(createFeatherPlumeGeometry(quillCurve), this.featherMat);
      featherPlume.renderOrder = 3;
      this.featherGroup.add(featherPlume);

      const inkwellHit = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.64, 0.36),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      inkwellHit.position.set(-0.08, 0.30, 0);
      inkwellHit.userData = { kind: 'inkwell' };
      this.inkwellGroup.add(inkwellHit);
      this.inkwellHitMesh = inkwellHit;

      this.turntableGroup.add(this.inkwellGroup);
    }

    buildTreePools() {
      const tex = this.textures;
      this.treeGroup = new THREE.Group();
      this.treeGroup.position.set(0, 0.78, 0);
      this.turntableGroup.add(this.treeGroup);

      this.barkMat = new THREE.MeshStandardMaterial({
        map: tex.barkMap,
        bumpMap: tex.barkBump,
        bumpScale: 0.055,
        roughness: 0.88,
        metalness: 0.02,
      });

      this.sapMat = new THREE.MeshBasicMaterial({
        color: 0x8affb2,
        transparent: true,
        opacity: 0.92,
      });

      // Trunk + secondary sapling
      this.trunkSegs = 26;
      this.trunkRad = 10;
      this.trunkGeo = createTaperedTubeBuffer(this.trunkSegs, this.trunkRad);
      this.trunkMesh = new THREE.Mesh(this.trunkGeo, this.barkMat);
      this.treeGroup.add(this.trunkMesh);

      this.subSapGeo = createTaperedTubeBuffer(14, 7);
      this.subSapMesh = new THREE.Mesh(this.subSapGeo, this.barkMat);
      this.treeGroup.add(this.subSapMesh);

      // Flared nebari roots
      this.rootPool = Array.from({ length: MAX_ROOTS }, () => {
        const geo = createTaperedTubeBuffer(8, 6);
        const mesh = new THREE.Mesh(geo, this.barkMat);
        this.treeGroup.add(mesh);
        return { geo, mesh };
      });

      // Primary branches + glowing sap conduits
      this.branchSegs = 14;
      this.branchRad = 7;
      this.branchPool = Array.from({ length: MAX_PRIMARY_BRANCHES }, () => {
        const geo = createTaperedTubeBuffer(this.branchSegs, this.branchRad);
        const mesh = new THREE.Mesh(geo, this.barkMat);
        const sapGeo = createTaperedTubeBuffer(this.branchSegs, 5);
        const sapMesh = new THREE.Mesh(sapGeo, this.sapMat);
        sapMesh.visible = false;
        this.treeGroup.add(mesh, sapMesh);
        return { geo, mesh, sapGeo, sapMesh, curve: null, id: null };
      });

      // Secondary forks
      this.subBranchPool = Array.from({ length: MAX_SUB_BRANCHES }, () => {
        const geo = createTaperedTubeBuffer(8, 5);
        const mesh = new THREE.Mesh(geo, this.barkMat);
        this.treeGroup.add(mesh);
        return { geo, mesh };
      });

      // Instanced 3D pine needle sprays
      this.needleMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.72,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });
      this.needleMesh = new THREE.InstancedMesh(createPineClusterGeometry(), this.needleMat, MAX_NEEDLES);
      this.needleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const baseCol = new THREE.Color(0xffffff);
      for (let i = 0; i < MAX_NEEDLES; i++) this.needleMesh.setColorAt(i, baseCol);
      this.treeGroup.add(this.needleMesh);
    }

    buildFruitPool() {
      const fruitGeo = createFruitBodyGeometry();
      const coreGeo = new THREE.SphereGeometry(0.032, 12, 10);
      const stemGeo = new THREE.CylinderGeometry(0.006, 0.009, 0.09, 6);
      const calyxGeo = new THREE.ConeGeometry(0.025, 0.022, 5);
      const hitGeo = new THREE.SphereGeometry(0.16, 10, 8);
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x4b3828, roughness: 0.85 });
      const calyxMat = new THREE.MeshStandardMaterial({ color: 0x22d97c, emissive: 0x168048, emissiveIntensity: 0.38, roughness: 0.45 });
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });

      this.fruitPool = Array.from({ length: MAX_FRUITS }, (_, idx) => {
        const group = new THREE.Group();
        group.visible = false;

        const stem = new THREE.Mesh(stemGeo, stemMat);
        stem.position.y = -0.032;
        group.add(stem);

        const bodyMat = new THREE.MeshStandardMaterial({
          color: 0x2de873,
          emissive: 0x1bb85d,
          emissiveIntensity: 0.42,
          roughness: 0.18,
          metalness: 0.04,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        });
        const body = new THREE.Mesh(fruitGeo, bodyMat);
        body.position.y = -0.095;
        body.renderOrder = 2;
        group.add(body);

        const coreMat = new THREE.MeshBasicMaterial({
          color: 0xc8ffdc,
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        core.position.y = -0.095;
        core.renderOrder = 1;
        group.add(core);

        const calyx = new THREE.Mesh(calyxGeo, calyxMat);
        calyx.position.y = -0.038;
        group.add(calyx);

        const haloMat = new THREE.SpriteMaterial({
          map: this.textures.glowSpriteMap,
          color: 0x39ff7a,
          transparent: true,
          opacity: 0.55,
          blending: THREE.NormalBlending,
          depthWrite: false,
        });
        const halo = new THREE.Sprite(haloMat);
        halo.position.y = -0.095;
        halo.scale.set(0.28, 0.28, 1);
        halo.renderOrder = 3;
        group.add(halo);

        const hit = new THREE.Mesh(hitGeo, hitMat);
        hit.position.y = -0.095;
        hit.userData = { kind: 'fruit', fruitIndex: idx };
        group.add(hit);

        this.treeGroup.add(group);
        return { group, bodyMat, coreMat, halo, haloMat, hit, data: null, basePos: new THREE.Vector3(), phase: idx * 0.73 };
      });
    }

    setProgress(p) {
      const clamped = Math.max(0, Math.min(11, p));
      if (Math.abs(clamped - this.lastRenderedP) < 0.008 && this.lastRenderedP >= 0) return;
      this.progress = clamped;
      this.lastRenderedP = clamped;
      this.rebuildGeometry(clamped);
      this.renderer.render(this.scene, this.camera);
    }

    setClassData(classData) {
      this.classData = classData;
      this.rebuildGeometry(this.progress);
      this.renderer.render(this.scene, this.camera);
    }

    rebuildGeometry(p) {
      const classes = global.Spark.CURRICULUM_CLASSES;
      const clsIdx = Math.max(0, Math.min(classes.length - 1, Math.round(p)));
      const layout = classes[clsIdx] || this.classData;
      const u = p / 11; // 0..1 overall age growth

      // 1. Trunk S-curve & thickness
      const height = lerp(0.95, 2.55, Math.pow(u, 0.82));
      const baseR = lerp(0.036, 0.255, Math.pow(u, 1.05));
      const tipR = lerp(0.011, 0.030, u);
      const bend = smoothstep(0.08, 0.92, u);

      const trunkPts = [
        new THREE.Vector3(0, -0.04, 0),
        new THREE.Vector3(-0.14 * bend, height * 0.26, 0.08 * bend),
        new THREE.Vector3(0.11 * bend, height * 0.58, -0.07 * bend),
        new THREE.Vector3(-0.07 * bend, height * 0.82, 0.05 * bend),
        new THREE.Vector3(0.02 * bend, height, 0),
      ];
      const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
      updateTaperedTube(this.trunkGeo, trunkCurve, this.trunkSegs, this.trunkRad, (t) => {
        const rootFlare = t < 0.16 ? Math.pow(1 - t / 0.16, 2) * baseR * 0.55 : 0;
        return lerp(baseR, tipR, Math.pow(t, 0.8)) + rootFlare;
      });

      // 2. Flared nebari roots emerging from Classes 4..12
      const rootVis = smoothstep(1.5, 4.5, p);
      this.rootPool.forEach((root, rIdx) => {
        root.mesh.visible = rootVis > 0.02;
        if (!root.mesh.visible) return;
        const ang = (rIdx / MAX_ROOTS) * Math.PI * 2 + 0.35;
        const rLen = lerp(0.16, 0.56, rootVis) * (0.85 + (rIdx % 2) * 0.25);
        const rCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(ang) * baseR * 0.45, 0.12 * rootVis, Math.sin(ang) * baseR * 0.45),
          new THREE.Vector3(Math.cos(ang) * rLen * 0.55, 0.04 * rootVis, Math.sin(ang) * rLen * 0.55),
          new THREE.Vector3(Math.cos(ang) * rLen, -0.03, Math.sin(ang) * rLen),
        ]);
        updateTaperedTube(root.geo, rCurve, 8, 6, (t) => lerp(baseR * 0.36 * rootVis, 0.012, t));
      });

      // 3. Secondary small sapling sprouting beside the trunk in Classes 5..12
      const sapVis = smoothstep(3.4, 5.2, p);
      this.subSapMesh.visible = sapVis > 0.02;
      let sapTip = null;
      if (this.subSapMesh.visible) {
        const sx = 0.32;
        const sz = -0.10;
        const sh = lerp(0.28, 0.68, sapVis);
        const sCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, -0.02, sz),
          new THREE.Vector3(sx + 0.02, sh * 0.5, sz + 0.01),
          new THREE.Vector3(sx + 0.01, sh, sz),
        ]);
        updateTaperedTube(this.subSapGeo, sCurve, 14, 7, (t) => lerp(0.024, 0.007, t));
        sapTip = sCurve.getPoint(0.75);
      }

      // 4. Primary branches & sub-forks & needle cloud pads
      this.needleSlots.length = 0;
      const needleRand = mulberry32(1337 + clsIdx * 31);
      const branches = layout.branches;
      let subIdx = 0;

      // Top apex pine crown pad
      const apexPt = trunkCurve.getPoint(0.98);
      const crownPads = Math.round(lerp(18, 120, Math.pow(u, 0.7)));
      const crownSpread = lerp(0.14, 0.58, u);
      this.addNeedlePad(apexPt, crownSpread, lerp(0.16, 0.28, u), crownPads, needleRand, 'crown');

      // Juvenile stem needles along upper sapling for Classes 1..3
      if (p < 3.2) {
        const jFade = 1 - smoothstep(1.2, 3.2, p);
        const jCount = Math.round(12 * jFade);
        for (let k = 0; k < jCount; k++) {
          const tt = lerp(0.58, 0.94, k / Math.max(1, jCount - 1));
          const pt = trunkCurve.getPoint(tt);
          const ang = k * 2.39996;
          this.needleSlots.push({
            pos: new THREE.Vector3(pt.x + Math.cos(ang) * 0.045, pt.y, pt.z + Math.sin(ang) * 0.045),
            rotY: ang,
            tilt: 0.48,
            scale: lerp(0.36, 0.50, needleRand()),
            branchId: 'stem-foundations',
            phase: needleRand() * 6.28,
          });
        }
      }

      if (sapTip) {
        this.addNeedlePad(sapTip, 0.16, 0.16, 26, needleRand, 'biology');
      }

      // Build each primary branch from curriculum layout
      const branchGrowth = 0.72 + 0.28 * smoothstep(0, 1, p - Math.floor(p) * 0.2);
      for (let i = 0; i < MAX_PRIMARY_BRANCHES; i++) {
        const slot = this.branchPool[i];
        const b = branches[i];
        if (!b) {
          slot.mesh.visible = false;
          slot.sapMesh.visible = false;
          slot.curve = null;
          slot.id = null;
          continue;
        }
        slot.mesh.visible = true;
        slot.id = b.id;

        const startPt = trunkCurve.getPoint(b.startY);
        const dx = Math.cos(b.azimuth);
        const dz = Math.sin(b.azimuth);
        const px = -dz;
        const pz = dx;
        const reach = b.reach * (0.92 + 0.08 * branchGrowth);
        const bStartR = Math.max(0.016, baseR * lerp(0.44, 0.28, b.startY));
        const bEndR = Math.max(0.008, bStartR * 0.24);

        const bCurve = new THREE.CatmullRomCurve3([
          startPt,
          new THREE.Vector3(
            startPt.x + dx * reach * 0.34 + px * b.twist * 0.35,
            startPt.y + b.rise * 0.30 - 0.04,
            startPt.z + dz * reach * 0.34 + pz * b.twist * 0.35
          ),
          new THREE.Vector3(
            startPt.x + dx * reach * 0.72 - px * b.twist * 0.22,
            startPt.y + b.rise * 0.72 + 0.04,
            startPt.z + dz * reach * 0.72 - pz * b.twist * 0.22
          ),
          new THREE.Vector3(
            startPt.x + dx * reach,
            startPt.y + b.rise,
            startPt.z + dz * reach
          ),
        ]);
        slot.curve = bCurve;
        updateTaperedTube(slot.geo, bCurve, this.branchSegs, this.branchRad, (t) => lerp(bStartR, bEndR, Math.pow(t, 0.75)));
        updateTaperedTube(slot.sapGeo, bCurve, this.branchSegs, 5, (t) => lerp(bStartR * 0.42, bEndR * 0.7, t) + 0.007);

        // Tip pine cloud pad
        const tipPt = bCurve.getPoint(0.98);
        const midPt = bCurve.getPoint(0.68);
        const padTufts = Math.round(lerp(24, 98, u));
        this.addNeedlePad(tipPt, lerp(0.18, 0.46, u), lerp(0.09, 0.18, u), padTufts, needleRand, b.id);
        if (u > 0.35) {
          this.addNeedlePad(midPt, lerp(0.14, 0.32, u), lerp(0.07, 0.14, u), Math.round(padTufts * 0.55), needleRand, b.id);
        }

        // Two secondary sub-forks fanning from each main limb for mature silhouettes
        if (u > 0.22 && subIdx + 1 < MAX_SUB_BRANCHES) {
          [-1, 1].forEach((side) => {
            const sub = this.subBranchPool[subIdx++];
            sub.mesh.visible = true;
            const forkPt = bCurve.getPoint(side < 0 ? 0.52 : 0.72);
            const sAng = b.azimuth + side * 0.62;
            const sLen = reach * 0.34;
            const sCurve = new THREE.CatmullRomCurve3([
              forkPt,
              new THREE.Vector3(
                forkPt.x + Math.cos(sAng) * sLen * 0.55,
                forkPt.y + 0.05,
                forkPt.z + Math.sin(sAng) * sLen * 0.55
              ),
              new THREE.Vector3(
                forkPt.x + Math.cos(sAng) * sLen,
                forkPt.y + 0.10,
                forkPt.z + Math.sin(sAng) * sLen
              ),
            ]);
            updateTaperedTube(sub.geo, sCurve, 8, 5, (t) => lerp(bStartR * 0.38, 0.007, t));
            this.addNeedlePad(sCurve.getPoint(0.95), lerp(0.12, 0.28, u), 0.10, Math.round(padTufts * 0.42), needleRand, b.id);
          });
        }
      }
      while (subIdx < MAX_SUB_BRANCHES) {
        this.subBranchPool[subIdx++].mesh.visible = false;
      }

      // 5. Place up to 20 glowing fruits across branches in 3D space
      this.fruitEntries = [];
      let fIdx = 0;
      for (let i = 0; i < branches.length && fIdx < MAX_FRUITS; i++) {
        const b = branches[i];
        const bSlot = this.branchPool[i];
        if (!bSlot.curve) continue;
        for (const f of b.fruits) {
          if (fIdx >= MAX_FRUITS) break;
          const slot = this.fruitPool[fIdx];
          const attachPt = bSlot.curve.getPoint(f.u);
          const ang = b.azimuth + f.angleOffset;
          const offsetR = lerp(0.06, 0.16, u);
          slot.basePos.set(
            attachPt.x + Math.cos(ang) * offsetR,
            attachPt.y - f.drop * 0.25,
            attachPt.z + Math.sin(ang) * offsetR
          );
          slot.group.position.copy(slot.basePos);
          slot.group.visible = true;
          slot.data = f;
          this.fruitEntries.push(slot);
          fIdx++;
        }
      }
      for (let k = fIdx; k < MAX_FRUITS; k++) {
        this.fruitPool[k].group.visible = false;
        this.fruitPool[k].data = null;
      }

      this.needleCount = Math.min(MAX_NEEDLES, this.needleSlots.length);
      this.needleMesh.count = this.needleCount;
      this.applyNeedleTransforms(0);
      this.updateActiveBranchVisuals();
    }

    addNeedlePad(center, spreadXZ, spreadY, count, rand, branchId) {
      for (let i = 0; i < count; i++) {
        if (this.needleSlots.length >= MAX_NEEDLES) return;
        const r = Math.sqrt(rand()) * spreadXZ;
        const a = rand() * Math.PI * 2;
        const yOff = (rand() - 0.35) * spreadY * (1 - 0.4 * (r / Math.max(0.01, spreadXZ)));
        this.needleSlots.push({
          pos: new THREE.Vector3(center.x + Math.cos(a) * r, center.y + yOff, center.z + Math.sin(a) * r),
          rotY: rand() * Math.PI * 2,
          tilt: (rand() - 0.5) * 0.32,
          scale: 0.72 + rand() * 0.52,
          branchId,
          phase: rand() * Math.PI * 2,
        });
      }
    }

    applyNeedleTransforms(timeSec) {
      const hasFocus = this.activeBranchId !== null;

      for (let i = 0; i < this.needleCount; i++) {
        const s = this.needleSlots[i];
        const sway = Math.sin(timeSec * 1.45 + s.phase) * 0.035;
        _instDummy.position.copy(s.pos);
        _instDummy.rotation.set(s.tilt + sway, s.rotY, sway * 0.8);
        _instDummy.scale.setScalar(s.scale);
        _instDummy.updateMatrix();
        this.needleMesh.setMatrixAt(i, _instDummy.matrix);
        this.needleMesh.setColorAt(i, !hasFocus || s.branchId === this.activeBranchId ? _needleBright : _needleDim);
      }
      this.needleMesh.instanceMatrix.needsUpdate = true;
      if (this.needleMesh.instanceColor) this.needleMesh.instanceColor.needsUpdate = true;
    }

    updateActiveBranchVisuals() {
      this.branchPool.forEach((slot) => {
        slot.sapMesh.visible = Boolean(slot.mesh.visible && this.activeBranchId && slot.id === this.activeBranchId);
      });
      this.applyNeedleTransforms(performance.now() * 0.001);
      this.needsRender = true;
    }

    // Drag-only 360-degree turntable control from right-side pointer drag
    startRotate() {
      this.isRotating = true;
      this.rotVelocity = 0;
      this.inkwellHovered = false;
      this.tabletHovered = false;
      this.clearFruitFocus();
      this.onRotateStart?.();
    }

    rotateBy(deltaRadians, dtSec) {
      this.rotationY += deltaRadians;
      this.turntableGroup.rotation.y = this.rotationY;
      if (dtSec > 0.002) {
        const instantVel = deltaRadians / dtSec;
        this.rotVelocity = lerp(this.rotVelocity, Math.max(-16, Math.min(16, instantVel)), 0.45);
      }
      this.needsRender = true;
    }

    endRotate() {
      this.isRotating = false;
    }

    // Raycast against interactive 3D fruits, STEM tablet, & inkwell quill
    updatePointerNDC(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      return true;
    }

    pickAt(clientX, clientY) {
      if (!this.updatePointerNDC(clientX, clientY)) return null;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const targets = [this.tabletHitMesh, this.inkwellHitMesh];
      for (const f of this.fruitEntries) targets.push(f.hit);
      const hits = this.raycaster.intersectObjects(targets, false);
      if (!hits.length) return null;
      const hitObj = hits[0].object;
      if (hitObj.userData.kind === 'tablet') return { kind: 'tablet' };
      if (hitObj.userData.kind === 'inkwell') return { kind: 'inkwell' };
      if (hitObj.userData.kind === 'fruit') {
        const entry = this.fruitPool[hitObj.userData.fruitIndex];
        return entry?.data ? { kind: 'fruit', entry, index: hitObj.userData.fruitIndex } : null;
      }
      return null;
    }

    getViewportPosOf(object3d) {
      object3d.getWorldPosition(_tmpWorld);
      const ndc = _tmpWorld.project(this.camera);
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: rect.left + (ndc.x * 0.5 + 0.5) * rect.width,
        y: rect.top + (-ndc.y * 0.5 + 0.5) * rect.height,
      };
    }

    getFruitViewportPos(entry) {
      return this.getViewportPosOf(entry.hit);
    }

    getTabletViewportPos() {
      return this.getViewportPosOf(this.tabletHitMesh);
    }

    getInkwellViewportPos() {
      return this.getViewportPosOf(this.inkwellHitMesh);
    }

    handlePointerMove(clientX, clientY) {
      if (this.isRotating) return;
      const picked = this.pickAt(clientX, clientY);
      this.tabletHovered = picked?.kind === 'tablet';
      this.inkwellHovered = picked?.kind === 'inkwell';

      if (picked?.kind === 'fruit') {
        this.stage.style.cursor = 'pointer';
        if (this.activeFruitIndex !== picked.index) {
          this.activeFruitIndex = picked.index;
          this.activeBranchId = picked.entry.data.branchId;
          this.updateActiveBranchVisuals();
        }
        const pos = this.getFruitViewportPos(picked.entry);
        this.onFruitHover?.(picked.entry.data, pos);
      } else if (picked?.kind === 'tablet' || picked?.kind === 'inkwell') {
        this.stage.style.cursor = 'pointer';
        this.clearFruitFocus();
      } else {
        this.stage.style.cursor = '';
        this.clearFruitFocus();
      }
      this.tabletScreenMat.emissiveIntensity = this.tabletHovered ? 1.1 : 0.62;
    }

    handleTap(clientX, clientY) {
      const picked = this.pickAt(clientX, clientY);
      if (picked?.kind === 'tablet') {
        this.onTabletClick?.(this.getTabletViewportPos());
        return true;
      }
      if (picked?.kind === 'inkwell') {
        this.onInkwellClick?.(this.getInkwellViewportPos());
        return true;
      }
      if (picked?.kind === 'fruit') {
        const pos = this.getFruitViewportPos(picked.entry);
        this.activeFruitIndex = picked.index;
        this.activeBranchId = picked.entry.data.branchId;
        this.updateActiveBranchVisuals();
        this.onFruitClick?.(picked.entry.data, pos);
        return true;
      }
      this.clearFruitFocus();
      return false;
    }

    clearFruitFocus() {
      if (this.activeFruitIndex === -1 && this.activeBranchId === null) return;
      this.activeFruitIndex = -1;
      this.activeBranchId = null;
      this.updateActiveBranchVisuals();
      this.onFruitHover?.(null, null);
    }

    startAnimLoop() {
      const frame = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastAnimTime) / 1000));
        this.lastAnimTime = now;
        const tSec = now * 0.001;

        // Flywheel rotation inertia after right-side drag release
        if (!this.isRotating && Math.abs(this.rotVelocity) > 0.002) {
          const friction = 4.2;
          const decay = Math.exp(-friction * dt);
          this.rotationY += this.rotVelocity * ((1 - decay) / friction);
          this.rotVelocity *= decay;
          if (Math.abs(this.rotVelocity) < 0.004) this.rotVelocity = 0;
          this.turntableGroup.rotation.y = this.rotationY;
        }

        // Gentle feather quill breeze & inkwell hover feedback
        if (this.inkwellGroup && this.featherGroup) {
          const inkTargetScale = this.inkwellHovered ? 1.12 : 1.0;
          this.inkwellGroup.scale.setScalar(lerp(this.inkwellGroup.scale.x, inkTargetScale, 0.18));
          this.featherGroup.rotation.z = 0.42 + Math.sin(tSec * 1.9) * (this.inkwellHovered ? 0.05 : 0.018);
          this.featherMat.emissiveIntensity = lerp(this.featherMat.emissiveIntensity, this.inkwellHovered ? 0.36 : 0.04, 0.2);
          this.inkBrassMat.emissiveIntensity = lerp(this.inkBrassMat.emissiveIntensity, this.inkwellHovered ? 0.48 : 0.05, 0.2);
          this.inkGlassMat.emissiveIntensity = lerp(this.inkGlassMat.emissiveIntensity, this.inkwellHovered ? 0.38 : 0.08, 0.2);
        }

        // Gentle breeze on needle clusters and breathing bioluminescence on fruits
        this.applyNeedleTransforms(tSec);
        for (let i = 0; i < this.fruitEntries.length; i++) {
          const f = this.fruitEntries[i];
          const isFocused = i === this.activeFruitIndex;
          const pulse = 0.5 + 0.5 * Math.sin(tSec * 2.6 + f.phase);
          const sway = Math.sin(tSec * 1.45 + f.phase) * 0.04;
          f.group.rotation.set(sway, 0, sway * 0.7);
          const targetScale = isFocused ? 1.32 : 1.0 + 0.04 * pulse;
          f.group.scale.setScalar(lerp(f.group.scale.x, targetScale, 0.22));
          f.bodyMat.emissiveIntensity = isFocused ? 0.95 : 0.38 + 0.16 * pulse;
          f.coreMat.color.setHex(isFocused ? 0xffffff : 0xc8ffdc);
          f.haloMat.opacity = isFocused ? 0.85 : 0.42 + 0.16 * pulse;
          const haloSize = isFocused ? 0.42 : 0.26 + 0.03 * pulse;
          f.halo.scale.set(haloSize, haloSize, 1);
        }

        // Keep #glyph-ring pinned smoothly over focused fruit while rotating/swaying
        if (this.activeFruitIndex >= 0 && this.fruitPool[this.activeFruitIndex]?.data) {
          const pos = this.getFruitViewportPos(this.fruitPool[this.activeFruitIndex]);
          this.onFruitHover?.(this.fruitPool[this.activeFruitIndex].data, pos);
        }

        this.renderer.render(this.scene, this.camera);
        this.animRaf = requestAnimationFrame(frame);
      };
      this.animRaf = requestAnimationFrame(frame);
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width || 1280));
      const h = Math.max(1, Math.round(rect.height || 720));
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;

      const vw = window.innerWidth || w;
      const vh = window.innerHeight || h;
      if (vw / vh <= 1.05) {
        this.camera.fov = 34;
        const desiredVisWidth = 4.95;
        const desiredVisHeight = desiredVisWidth * (h / vw);
        const dist = desiredVisHeight / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)));
        this.camera.position.set(0, 2.55, Math.max(9.5, Math.min(21, dist)));
        this.camera.lookAt(0, 1.82, 0);
        const targetCanvasX = vw * 0.56 - rect.left;
        const offsetX = w * 0.5 - targetCanvasX;
        const offsetY = -h * 0.045;
        this.camera.setViewOffset(w, h, offsetX, offsetY, w, h);
      } else {
        this.camera.fov = 32;
        this.camera.position.set(0, 2.38, 8.15);
        this.camera.lookAt(0, 1.82, 0);
        // Keep 1280x720 offset scaled proportionally to frame dimensions
        this.camera.setViewOffset(w, h, -w * (245 / 1280), 0, w, h);
      }
      this.camera.updateProjectionMatrix();
      if (this.lastRenderedP >= 0) this.renderer.render(this.scene, this.camera);
    }

    bindResize() {
      window.addEventListener('resize', () => this.resize());
    }
  }

  (global.Spark = global.Spark || {}).Bonsai3D = Bonsai3D;
})(window);
