import * as THREE from "./vendor/three/three.module.js";

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isMobileViewport = () => window.innerWidth <= 768;

/* ==========================================================================
   SHARED GLSL NOISE HELPERS (2D SIMPLEX + FBM)
   ========================================================================== */
const GLSL_NOISE_CHUNK = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      val += amp * snoise(p);
      p = rot * p * 2.04 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return val;
  }
`;

/* ==========================================================================
   CANVAS TEXTURE BUILDER FOR 3D CINEMA FILMSTRIP (6 REAL CASES)
   ========================================================================== */
function createFilmstripTexture() {
  const width = 3072;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const frames = [
    {
      index: "01",
      label: "САУБАНЫЧ · КАТАЛОГ",
      src: "./img/cases/saubanych_hero.png",
      bg: "#1b0d09",
    },
    {
      index: "02",
      label: "BOTANICA COFFEE",
      src: "./img/cases/botanica_desktop.jpg",
      bg: "#121714",
    },
    {
      index: "03",
      label: "SAUBER AUTO · ДЕТЕЙЛИНГ",
      src: "./img/cases/sauber_hero.jpg",
      bg: "#0b0908",
    },
    {
      index: "04",
      label: "AUREN FRAME · GLASS",
      src: "./img/cases/auren_desktop.png",
      bg: "#090a0c",
    },
    {
      index: "05",
      label: "VPN · WIREGUARD",
      src: null,
      bg: "#0b090c",
    },
    {
      index: "06",
      label: "РЕМОНТ КОЛЕС · STUDIO",
      src: "./img/cases/wheels_hero.jpg",
      bg: "#141418",
    },
  ];

  const frameW = width / frames.length;
  const padTop = 52;
  const padBottom = 52;
  const imgH = height - padTop - padBottom;

  function drawFrameChrome(idx, xStart, item) {
    ctx.fillStyle = "#060608";
    ctx.fillRect(xStart, 0, frameW, padTop);
    ctx.fillRect(xStart, height - padBottom, frameW, padBottom);

    // Cinema sprocket perforations
    const holeCount = 8;
    const step = frameW / holeCount;
    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    for (let h = 0; h < holeCount; h++) {
      const hx = xStart + h * step + step * 0.25;
      ctx.fillRect(hx, 14, 24, 15);
      ctx.fillRect(hx, height - 29, 24, 15);
    }

    // Japanese / editorial filmstrip metadata
    ctx.fillStyle = "#E10626";
    ctx.font = "700 13px monospace";
    ctx.fillText(`EGOR // ${item.index}A`, xStart + 18, 43);

    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.font = "600 12px monospace";
    ctx.fillText(item.label, xStart + 18, height - 35);

    // Frame vertical divider
    ctx.fillStyle = "#040405";
    ctx.fillRect(xStart, 0, 8, height);
    ctx.fillRect(xStart + frameW - 8, 0, 8, height);
  }

  function drawVpnFrame(xStart) {
    const innerX = xStart + 14;
    const innerW = frameW - 28;
    ctx.fillStyle = "#0b090c";
    ctx.fillRect(innerX, padTop, innerW, imgH);

    // Carmine glow
    const grad = ctx.createRadialGradient(
      innerX + innerW * 0.5,
      padTop + imgH * 0.45,
      16,
      innerX + innerW * 0.5,
      padTop + imgH * 0.45,
      innerW * 0.58
    );
    grad.addColorStop(0, "rgba(225, 6, 38, 0.36)");
    grad.addColorStop(1, "rgba(8, 8, 10, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(innerX, padTop, innerW, imgH);

    // Circle power badge
    const cx = innerX + innerW * 0.5;
    const cy = padTop + imgH * 0.46;
    ctx.strokeStyle = "#E10626";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 66, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WIREGUARD", cx, cy - 4);
    ctx.fillStyle = "#E10626";
    ctx.font = "700 18px monospace";
    ctx.fillText("AMS · 24 MS", cx, cy + 26);

    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "600 15px monospace";
    ctx.fillText("290 ₽ / $3.50 · AUTO KEY", cx, padTop + imgH - 36);
    ctx.textAlign = "left";
  }

  // Initial synchronous fill so frame 1 is immediately textured
  ctx.fillStyle = "#08080A";
  ctx.fillRect(0, 0, width, height);

  frames.forEach((item, idx) => {
    const xStart = idx * frameW;
    ctx.fillStyle = item.bg;
    ctx.fillRect(xStart + 10, padTop, frameW - 20, imgH);
    if (!item.src) {
      drawVpnFrame(xStart);
    }
    drawFrameChrome(idx, xStart, item);

    if (item.src) {
      const img = new Image();
      img.onload = () => {
        const ix = xStart + 10;
        const iw = frameW - 20;
        const scale = Math.max(iw / img.width, imgH / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        const dx = ix + (iw - dw) * 0.5;
        const dy = padTop;

        ctx.save();
        ctx.beginPath();
        ctx.rect(ix, padTop, iw, imgH);
        ctx.clip();
        ctx.drawImage(img, dx, dy, dw, dh);
        // Subtle cinema crimson-dark color grade
        ctx.fillStyle = "rgba(8, 8, 10, 0.16)";
        ctx.fillRect(ix, padTop, iw, imgH);
        ctx.restore();

        drawFrameChrome(idx, xStart, item);
        texture.needsUpdate = true;
      };
      img.src = item.src;
    }
  });

  texture.needsUpdate = true;
  return texture;
}

/* ==========================================================================
   PARAMETRIC 3D CURVED FILMSTRIP GEOMETRY (CONTINUOUS TWISTED LOOP)
   ========================================================================== */
function createCurvedFilmstripGeometry(uSegments = 200, vSegments = 10) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const halfWidth = 0.44;
  const radius = 1.65;
  const worldUp = new THREE.Vector3(0, 0, 1);

  function sampleCurve(t) {
    const a = t * Math.PI * 2;
    return new THREE.Vector3(
      Math.cos(a) * radius,
      Math.sin(a) * radius * 0.92 + Math.sin(a * 2.0) * 0.28,
      Math.sin(a * 2.0) * 0.65
    );
  }

  for (let i = 0; i <= uSegments; i++) {
    const t = i / uSegments;
    const a = t * Math.PI * 2;
    const eps = 0.002;
    const pPrev = sampleCurve(t - eps);
    const pCurr = sampleCurve(t);
    const pNext = sampleCurve(t + eps);

    const tangent = new THREE.Vector3().subVectors(pNext, pPrev).normalize();
    const binormalBase = new THREE.Vector3().crossVectors(tangent, worldUp).normalize();
    const normalBase = new THREE.Vector3().crossVectors(binormalBase, tangent).normalize();

    const twist = a * 1.0 + Math.sin(a * 2.0) * 0.35;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    const sideVec = new THREE.Vector3()
      .addScaledVector(binormalBase, cosT)
      .addScaledVector(normalBase, sinT)
      .normalize();

    const surfNormal = new THREE.Vector3()
      .addScaledVector(binormalBase, -sinT)
      .addScaledVector(normalBase, cosT)
      .normalize();

    for (let j = 0; j <= vSegments; j++) {
      const vFrac = j / vSegments;
      const offset = (vFrac * 2 - 1) * halfWidth;

      positions.push(
        pCurr.x + sideVec.x * offset,
        pCurr.y + sideVec.y * offset,
        pCurr.z + sideVec.z * offset
      );
      normals.push(surfNormal.x, surfNormal.y, surfNormal.z);
      uvs.push(t * 2.0, vFrac);
    }
  }

  const rowStride = vSegments + 1;
  for (let i = 0; i < uSegments; i++) {
    for (let j = 0; j < vSegments; j++) {
      const a = i * rowStride + j;
      const b = (i + 1) * rowStride + j;
      const c = (i + 1) * rowStride + (j + 1);
      const d = i * rowStride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geometry.setIndex(indices);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  return geometry;
}

/* ==========================================================================
   SCENE 1: HERO (CRIMSON/OBSIDIAN SHADER + 3D FILMSTRIP + CURSOR PARTICLES)
   ========================================================================== */
function initHeroScene() {
  const container = document.getElementById("hero-webgl");
  if (!container || typeof window.StudioStack === "undefined") return;

  window.StudioStack.mountThreeScene(container, THREE, ({ scene, camera, pointer }) => {
    camera.position.set(0, 0, 5.4);

    // 1. Fullscreen Obsidian + Carmine Fluid Backdrop
    const bgUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAspect: { value: container.clientWidth / Math.max(container.clientHeight, 1) },
    };

    const bgMat = new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.9999, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uAspect;
        varying vec2 vUv;
        ${GLSL_NOISE_CHUNK}

        void main() {
          vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
          p -= uMouse * 0.08;

          float t = uTime * 0.18;
          vec2 q = vec2(
            fbm(p * 1.45 + vec2(t, -t * 0.6)),
            fbm(p * 1.45 + vec2(-t * 0.5, t * 0.9) + 4.2)
          );
          float f = fbm(p * 1.9 + q * 1.6);

          // Focus warm carmine glow towards right side where filmstrip lives
          float rightGlow = smoothstep(-0.35, 0.85, p.x);
          float energy = clamp(f * 0.55 + 0.42, 0.0, 1.0) * (0.45 + 0.55 * rightGlow);

          vec3 obsidian = vec3(0.031, 0.031, 0.039); // #08080A
          vec3 deepRed  = vec3(0.32, 0.01, 0.045);
          vec3 carmine  = vec3(0.882, 0.024, 0.149); // #E10626

          vec3 col = mix(obsidian, deepRed, smoothstep(0.2, 0.62, energy));
          col = mix(col, carmine, smoothstep(0.62, 0.95, energy) * 0.82);

          // Subtle ink grain
          float grain = (fract(sin(dot(vUv * 512.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.03;
          gl_FragColor = vec4(col + grain, 1.0);
        }
      `,
    });

    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat);
    bgMesh.frustumCulled = false;
    bgMesh.renderOrder = -1;
    scene.add(bgMesh);

    // 2. Curved 3D Cinema Filmstrip Group
    const ribbonGroup = new THREE.Group();
    const filmTexture = createFilmstripTexture();
    const ribbonGeo = createCurvedFilmstripGeometry(isMobileViewport() ? 120 : 200, 10);

    const ribbonUniforms = {
      uTime: { value: 0 },
      uTexture: { value: filmTexture },
      uCrimson: { value: new THREE.Color(0xe10626) },
    };

    const ribbonMat = new THREE.ShaderMaterial({
      uniforms: ribbonUniforms,
      side: THREE.DoubleSide,
      transparent: true,
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.z += sin(uv.x * 6.2831 + uTime * 1.15) * 0.06;
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform sampler2D uTexture;
        uniform vec3 uCrimson;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;

        void main() {
          vec2 scrolledUv = vec2(fract(vUv.x - uTime * 0.045), vUv.y);
          vec4 tex = texture2D(uTexture, scrolledUv);

          vec3 n = normalize(vNormalView);
          if (!gl_FrontFacing) n = -n;

          float ndotv = abs(dot(n, normalize(vViewDir)));
          float fresnel = pow(1.0 - ndotv, 2.2);
          float spec = pow(max(dot(n, normalize(vec3(0.45, 0.55, 0.7))), 0.0), 10.0);

          vec3 baseCol = gl_FrontFacing ? tex.rgb : tex.rgb * 0.42;
          vec3 lit = baseCol * (0.78 + 0.32 * ndotv) + uCrimson * fresnel * 0.85 + vec3(1.0) * spec * 0.16;

          gl_FragColor = vec4(lit, 0.96);
        }
      `,
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonGroup.add(ribbonMesh);
    scene.add(ribbonGroup);

    // 3. Cursor-Reactive Crimson & White Particles
    const particleCount = isMobileViewport() ? 110 : 340;
    const pPositions = new Float32Array(particleCount * 3);
    const pBase = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const pSizes = new Float32Array(particleCount);

    const cRed = new THREE.Color(0xe10626);
    const cDeep = new THREE.Color(0x8c0418);
    const cWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.35) * 9.5;
      const y = (Math.random() - 0.5) * 6.2;
      const z = (Math.random() - 0.5) * 4.2;
      pPositions[i3] = pBase[i3] = x;
      pPositions[i3 + 1] = pBase[i3 + 1] = y;
      pPositions[i3 + 2] = pBase[i3 + 2] = z;

      const pick = Math.random();
      const col = pick < 0.55 ? cRed : pick < 0.85 ? cDeep : cWhite;
      pColors[i3] = col.r;
      pColors[i3 + 1] = col.g;
      pColors[i3 + 2] = col.b;
      pSizes[i] = 1.8 + Math.random() * 4.0;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("aColor", new THREE.BufferAttribute(pColors, 3));
    pGeo.setAttribute("aSize", new THREE.BufferAttribute(pSizes, 1));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        uniform float uPixelRatio;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPos.z, 1.0));
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.05, d) * 0.82;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Responsive positioning helper
    function updateLayout() {
      const mobile = isMobileViewport();
      bgUniforms.uAspect.value = container.clientWidth / Math.max(container.clientHeight, 1);
      if (mobile) {
        ribbonGroup.position.set(0.35, -0.35, -0.8);
        ribbonGroup.scale.setScalar(0.74);
      } else {
        ribbonGroup.position.set(1.65, 0.08, 0.15);
        ribbonGroup.scale.setScalar(1.06);
      }
    }
    updateLayout();
    window.addEventListener("resize", updateLayout);

    return (_dt, elapsed) => {
      const t = prefersReduced ? 0 : elapsed;
      const scrollP = window.__heroScrollProgress || 0;

      bgUniforms.uTime.value = t;
      bgUniforms.uMouse.value.set(pointer.smoothX, pointer.smoothY);
      ribbonUniforms.uTime.value = t;

      // Smooth 3D filmstrip motion + mouse parallax + scroll exit twist
      const mobile = isMobileViewport();
      const baseX = mobile ? 0.35 : 1.65;
      ribbonGroup.position.x = baseX + pointer.smoothX * 0.16 + scrollP * 0.8;
      ribbonGroup.position.y = (mobile ? -0.35 : 0.08) + pointer.smoothY * 0.12 - scrollP * 0.7;
      ribbonGroup.rotation.x = 0.42 + pointer.smoothY * 0.18 + Math.sin(t * 0.45) * 0.08 + scrollP * 0.5;
      ribbonGroup.rotation.y = -0.38 + pointer.smoothX * 0.24 + t * 0.16;
      ribbonGroup.rotation.z = -0.22 + Math.cos(t * 0.35) * 0.06;

      // Update cursor-reactive particles
      const posAttr = pGeo.attributes.position;
      const mouseWorldX = pointer.smoothX * 3.8;
      const mouseWorldY = pointer.smoothY * 2.4;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        let px = pBase[i3] + Math.sin(t * 0.4 + i) * 0.18;
        let py = pBase[i3 + 1] + Math.cos(t * 0.35 + i * 0.7) * 0.18;
        const pz = pBase[i3 + 2] + Math.sin(t * 0.28 + i * 0.3) * 0.16;

        const dx = px - mouseWorldX;
        const dy = py - mouseWorldY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 3.6 && distSq > 0.0001) {
          const force = (1.0 - distSq / 3.6) * 0.42;
          px += (dx / Math.sqrt(distSq)) * force;
          py += (dy / Math.sqrt(distSq)) * force;
        }

        posAttr.array[i3] = px;
        posAttr.array[i3 + 1] = py;
        posAttr.array[i3 + 2] = pz;
      }
      posAttr.needsUpdate = true;
    };
  });
}

/* ==========================================================================
   SCENE 2: AUTONOMOUS GLSL PERLIN INK & CRIMSON FLASH TRANSITION
   ========================================================================== */
function initInkTransition() {
  const canvas = document.getElementById("ink-transition-canvas");
  if (!canvas) return;

  if (prefersReduced) {
    window.PortfolioInk = {
      playTransition({ onPeak, onComplete }) {
        if (typeof onPeak === "function") onPeak();
        if (typeof onComplete === "function") onComplete();
      },
    };
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uProgress: { value: 0 },
    uMode: { value: 0 },
    uDir: { value: 1 },
    uAspect: { value: window.innerWidth / Math.max(window.innerHeight, 1) },
    uTime: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uProgress;
      uniform float uMode;
      uniform float uDir;
      uniform float uAspect;
      uniform float uTime;
      varying vec2 vUv;
      ${GLSL_NOISE_CHUNK}

      void main() {
        float p = clamp(uProgress, 0.0, 1.0);
        if (p <= 0.002 || p >= 0.998) {
          discard;
        }

        vec2 pCoord = (vUv - 0.5) * vec2(uAspect, 1.0);
        float t = uTime * 0.18;
        vec2 q = vec2(
          fbm(pCoord * 1.45 + vec2(t, -t * 0.6)),
          fbm(pCoord * 1.45 + vec2(-t * 0.5, t * 0.9) + 4.2)
        );
        float f = fbm(pCoord * 1.9 + q * 1.6);
        float inkField = clamp(f * 0.55 + 0.44, 0.0, 1.0);

        float sweepCoord = mix(vUv.y, 1.0 - vUv.y, step(0.0, -uDir));
        float field = mix(sweepCoord, inkField, 0.56);

        // Soft sweeping FBM wave ribbon across section seams (starts immediately at seam)
        float bandCenter = mix(-0.04, 1.04, p);
        float dist = abs(field - bandCenter);
        float waveMask = 1.0 - smoothstep(0.14, 0.44, dist);
        float crest = smoothstep(0.24, 0.0, dist);

        // Exact Hero calm obsidian + deep carmine mist palette (no harsh bright glare)
        vec3 obsidian = vec3(0.031, 0.031, 0.039); // #08080A
        vec3 deepRed  = vec3(0.32, 0.01, 0.045);
        vec3 carmine  = vec3(0.76, 0.022, 0.13);

        vec3 col = mix(obsidian, deepRed, smoothstep(0.2, 0.62, inkField));
        col = mix(col, carmine, smoothstep(0.62, 0.95, inkField) * 0.64);
        col = mix(col, carmine, crest * 0.36);

        float grain = (fract(sin(dot(vUv * 512.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.026;
        float env = smoothstep(0.0, 0.07, p) * (1.0 - smoothstep(0.84, 1.0, p));
        float alpha = clamp(waveMask * 0.78 * env, 0.0, 0.80);
        gl_FragColor = vec4(col + grain, alpha);
      }
    `,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(quad);

  window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    uniforms.uAspect.value = window.innerWidth / Math.max(window.innerHeight, 1);
  });

  let activeTimeline = null;
  let activeRaf = 0;

  function playWave({ mode = 0, dir = 1, duration = 0.78, onPeak, onComplete } = {}) {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = 0;
    }

    uniforms.uMode.value = mode;
    uniforms.uDir.value = dir;
    uniforms.uProgress.value = 0;

    canvas.classList.add("is-active");
    let peakFired = false;
    const proxy = { p: 0 };
    const startSec = performance.now() * 0.001;

    const renderFrame = () => {
      uniforms.uProgress.value = proxy.p;
      uniforms.uTime.value = performance.now() * 0.001 - startSec;
      renderer.render(scene, camera);
    };

    const finish = () => {
      canvas.classList.remove("is-active");
      uniforms.uProgress.value = 0;
      renderer.clear();
      activeTimeline = null;
      activeRaf = 0;
      if (typeof onComplete === "function") onComplete();
    };

    if (window.gsap) {
      activeTimeline = window.gsap.to(proxy, {
        p: 1.0,
        duration,
        ease: "sine.inOut",
        onUpdate: () => {
          renderFrame();
          if (!peakFired && proxy.p >= 0.45) {
            peakFired = true;
            if (typeof onPeak === "function") onPeak();
          }
        },
        onComplete: finish,
      });
    } else {
      const totalMs = Math.max(300, duration * 1000);
      const t0 = performance.now();
      function step(now) {
        const frac = Math.min((now - t0) / totalMs, 1);
        proxy.p = frac;
        renderFrame();
        if (frac >= 0.45 && !peakFired) {
          peakFired = true;
          if (typeof onPeak === "function") onPeak();
        }
        if (frac < 1) {
          activeRaf = requestAnimationFrame(step);
        } else {
          finish();
        }
      }
      activeRaf = requestAnimationFrame(step);
    }
  }

  window.PortfolioInk = {
    playWave,
    playTransition: playWave,
  };
}

/* ==========================================================================
   SCENE 3: FINALE DARKENED HIGH-CONTRAST LIVING CARMINE SHADER (ACT 3)
   ========================================================================== */
function initCtaScene() {
  const container = document.getElementById("cta-webgl");
  if (!container || typeof window.StudioStack === "undefined") return;

  window.StudioStack.mountThreeScene(container, THREE, ({ scene, camera, pointer }) => {
    camera.position.set(0, 0, 3.2);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAspect: { value: 1.6 },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.999, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uAspect;
        varying vec2 vUv;
        ${GLSL_NOISE_CHUNK}

        void main() {
          vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
          p -= uMouse * 0.08;

          float t = uTime * 0.18;
          vec2 q = vec2(
            fbm(p * 1.45 + vec2(t, -t * 0.6)),
            fbm(p * 1.45 + vec2(-t * 0.5, t * 0.9) + 4.2)
          );
          float f = fbm(p * 1.9 + q * 1.6);

          float sideGlow = smoothstep(-0.55, 0.75, p.x);
          float energy = clamp(f * 0.55 + 0.42, 0.0, 1.0) * (0.55 + 0.45 * sideGlow);

          vec3 obsidian = vec3(0.031, 0.031, 0.039); // #08080A
          vec3 deepRed  = vec3(0.32, 0.01, 0.045);
          vec3 carmine  = vec3(0.80, 0.022, 0.138);

          vec3 col = mix(obsidian, deepRed, smoothstep(0.2, 0.62, energy));
          col = mix(col, carmine, smoothstep(0.62, 0.95, energy) * 0.74);

          float grain = (fract(sin(dot(vUv * 512.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.03;
          gl_FragColor = vec4(col + grain, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = -1;
    scene.add(mesh);

    // Floating glowing ember / crimson ink particles
    const count = isMobileViewport() ? 55 : 150;
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const cGlow = new THREE.Color(0xff2944);
    const cWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 7.2;
      const y = (Math.random() - 0.5) * 4.6;
      const z = (Math.random() - 0.5) * 2.0;
      pos[i3] = base[i3] = x;
      pos[i3 + 1] = base[i3 + 1] = y;
      pos[i3 + 2] = base[i3 + 2] = z;

      const c = Math.random() < 0.72 ? cGlow : cWhite;
      cols[i3] = c.r;
      cols[i3 + 1] = c.g;
      cols[i3 + 2] = c.b;
      sizes[i] = 2.0 + Math.random() * 4.2;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("aColor", new THREE.BufferAttribute(cols, 3));
    pGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        uniform float uPixelRatio;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (14.0 / max(-mvPos.z, 1.0));
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vColor, smoothstep(0.5, 0.05, d) * 0.52);
        }
      `,
    });

    const embers = new THREE.Points(pGeo, pMat);
    scene.add(embers);

    return (_dt, elapsed) => {
      const t = prefersReduced ? 0 : elapsed;
      if (container.clientWidth > 0 && container.clientHeight > 0) {
        uniforms.uAspect.value = container.clientWidth / container.clientHeight;
      }
      uniforms.uTime.value = t;
      uniforms.uMouse.value.set(pointer.smoothX, pointer.smoothY);

      const attr = pGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const speed = 0.22 + (i % 7) * 0.04;
        const yDrift = ((base[i3 + 1] + t * speed + 2.3) % 4.6) - 2.3;
        attr.array[i3] = base[i3] + Math.sin(t * 0.55 + i) * 0.22 + pointer.smoothX * 0.28;
        attr.array[i3 + 1] = yDrift + pointer.smoothY * 0.16;
        attr.array[i3 + 2] = base[i3 + 2];
      }
      attr.needsUpdate = true;
    };
  });
}

/* ==========================================================================
   BOOT ALL WEBGL SCENES
   ========================================================================== */
function bootWebGL() {
  initHeroScene();
  initInkTransition();
  initCtaScene();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootWebGL, { once: true });
} else {
  bootWebGL();
}
