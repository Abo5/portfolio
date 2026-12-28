/* ==========================================================================
   ABO5 SPATIAL 3D (v10) — LIVE INTERACTIVE WEBGL 3D SCULPTURE ENGINE
   Inspired by Lusion & Apple Titanium Keynotes:
   - True 3D WebGL mesh geometry (smooth central obsidian sphere, 2 interlocking
     chamfered 3D metallic torus rings, and 8 sculpted floating 3D octa-bevel
     satellites) with real depth buffer, Blinn-Phong + Schlick Fresnel +
     dual deep-purple studio rim lighting & live cursor specular reflection.
   - Scroll choreography:
       * Top (0.00): 8 sculpted 3D satellites & tilted rings float exploded
         around the obsidian core, reacting smoothly to mouse movement.
       * Hero Scroll (0.00 -> 0.16): All 3D satellites & rings converge and
         INTERLOCK tightly into one unified dark-purple metallic sculpture!
       * Acts 1-4 (0.16 -> 0.86): The 3D sculpture glides across an atmospheric
         3D S-curve behind the hardware showcases, rotating & shifting posture.
       * Finale (0.86 -> 1.00): Centers and opens gracefully behind contact.
       * Scroll UP: 100% deterministic reverse back to exact starting 3D layout!
   ========================================================================== */

const VERT_SRC = `
attribute vec3 aPos;
attribute vec3 aNorm;

uniform mat4 uProj;
uniform mat4 uModel;
uniform mat3 uNormMat;

varying vec3 vWorldPos;
varying vec3 vNormal;

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(uNormMat * aNorm);
  gl_Position = uProj * wp;
}
`;

const FRAG_SRC = `
precision highp float;

varying vec3 vWorldPos;
varying vec3 vNormal;

uniform vec3 uCamPos;
uniform vec2 uMouse;
uniform float uTime;
uniform float uLightMode;
uniform vec3 uBaseCol;
uniform vec3 uRimCol;
uniform float uMetal;
uniform float uIntensity;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float ndv = max(dot(N, V), 0.0);

  // Three-point luxury studio lighting (Deep Royal Purple + Cool Key + Mouse Glint)
  vec3 L1 = normalize(vec3(uMouse.x * 2.2 + 1.4, uMouse.y * 1.8 + 2.0, 2.8));
  vec3 L2 = normalize(vec3(-2.6, -1.2, 1.4));
  vec3 L3 = normalize(vec3(1.8, -2.4, -1.5));

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float diff3 = max(dot(N, L3), 0.0);

  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float spec1 = pow(max(dot(N, H1), 0.0), mix(36.0, 96.0, uMetal));
  float spec2 = pow(max(dot(N, H2), 0.0), 22.0);
  float fresnel = pow(1.0 - ndv, 3.2);

  // Subtle dark environment reflection band (Apple brushed dark-purple titanium look)
  vec3 R = reflect(-V, N);
  float envBand = smoothstep(-0.25, 0.75, R.y) * 0.55 + pow(max(R.z, 0.0), 4.0) * 0.45;

  // Dark Studio PBR Shading (Deep Obsidian + Rich Royal Dark Purple — Zero Neon!)
  vec3 ambient = uBaseCol * (0.28 + 0.34 * envBand);
  vec3 keyLight = vec3(0.86, 0.80, 0.98) * (diff1 * 0.36 + spec1 * (0.85 + uMetal * 0.5));
  vec3 purpleFill = uRimCol * (diff2 * 0.78 + spec2 * 0.65 + fresnel * 1.25);
  vec3 backRim = vec3(0.32, 0.12, 0.62) * (diff3 * 0.55 + fresnel * 0.48);

  vec3 darkColor = (ambient + keyLight + purpleFill + backRim) * uIntensity;

  // Light Mode Gallery Shading (Satin Deep-Plum Ceramic + Crisp Specular)
  vec3 lAmbient = mix(vec3(0.24, 0.12, 0.40), vec3(0.38, 0.22, 0.58), envBand) * 0.65;
  vec3 lKey = vec3(1.0, 0.98, 1.0) * (diff1 * 0.48 + spec1 * 0.95);
  vec3 lRim = vec3(0.35, 0.14, 0.60) * (diff2 * 0.55 + fresnel * 0.85);
  vec3 lightColor = mix(vec3(0.92, 0.90, 0.96), lAmbient + lKey + lRim, uIntensity);

  vec3 col = mix(darkColor, lightColor, uLightMode);
  // Filmic soft tone-mapping (prevents harsh clipping)
  col = col / (col + vec3(0.82));
  gl_FragColor = vec4(col, mix(0.42, 1.0, uIntensity));
}
`;

/* ---- Procedural Smooth 3D Mesh Generators ---- */
function createSphere(radius, latBands, lonBands) {
  const pos = [], norm = [], idx = [];
  for (let y = 0; y <= latBands; y++) {
    const v = y / latBands;
    const phi = v * Math.PI;
    const sp = Math.sin(phi), cp = Math.cos(phi);
    for (let x = 0; x <= lonBands; x++) {
      const u = x / lonBands;
      const theta = u * Math.PI * 2;
      const nx = Math.cos(theta) * sp;
      const ny = cp;
      const nz = Math.sin(theta) * sp;
      pos.push(nx * radius, ny * radius, nz * radius);
      norm.push(nx, ny, nz);
    }
  }
  for (let y = 0; y < latBands; y++) {
    for (let x = 0; x < lonBands; x++) {
      const a = y * (lonBands + 1) + x;
      const b = a + lonBands + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), idx: new Uint16Array(idx) };
}

function createTorus(majorR, minorR, majorSegs, minorSegs) {
  const pos = [], norm = [], idx = [];
  for (let j = 0; j <= majorSegs; j++) {
    const u = (j / majorSegs) * Math.PI * 2;
    const cu = Math.cos(u), su = Math.sin(u);
    for (let i = 0; i <= minorSegs; i++) {
      const v = (i / minorSegs) * Math.PI * 2;
      const cv = Math.cos(v), sv = Math.sin(v);
      const r = majorR + minorR * cv;
      pos.push(r * cu, minorR * sv, r * su);
      norm.push(cv * cu, sv, cv * su);
    }
  }
  for (let j = 0; j < majorSegs; j++) {
    for (let i = 0; i < minorSegs; i++) {
      const a = j * (minorSegs + 1) + i;
      const b = a + minorSegs + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), idx: new Uint16Array(idx) };
}

// Smoothly beveled rounded-box / squircle jewel (Apple industrial shape!)
function createRoundedBox(rx, ry, rz, segs = 12) {
  const pos = [], norm = [], idx = [];
  const p = 0.38; // Superellipsoid exponent -> crisp machined bevels!
  const sgnPow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  for (let y = 0; y <= segs; y++) {
    const phi = (y / segs - 0.5) * Math.PI;
    const cp = Math.cos(phi), sp = Math.sin(phi);
    for (let x = 0; x <= segs * 2; x++) {
      const th = (x / (segs * 2)) * Math.PI * 2;
      const ct = Math.cos(th), st = Math.sin(th);
      const px = rx * sgnPow(cp, p) * sgnPow(ct, p);
      const py = ry * sgnPow(sp, p);
      const pz = rz * sgnPow(cp, p) * sgnPow(st, p);
      // Smooth analytic normal approximation for superellipsoid
      let nx = sgnPow(cp, 2 - p) * sgnPow(ct, 2 - p) / rx;
      let ny = sgnPow(sp, 2 - p) / ry;
      let nz = sgnPow(cp, 2 - p) * sgnPow(st, 2 - p) / rz;
      const len = Math.hypot(nx, ny, nz) || 1;
      pos.push(px, py, pz);
      norm.push(nx / len, ny / len, nz / len);
    }
  }
  const stride = segs * 2 + 1;
  for (let y = 0; y < segs; y++) {
    for (let x = 0; x < segs * 2; x++) {
      const a = y * stride + x;
      const b = a + stride;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), idx: new Uint16Array(idx) };
}

/* ---- Minimal Column-Major 4x4 Matrix Math ---- */
function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function mat4Model(tx, ty, tz, rx, ry, rz, sx, sy, sz) {
  const cx = Math.cos(rx), sxr = Math.sin(rx);
  const cy = Math.cos(ry), syr = Math.sin(ry);
  const cz = Math.cos(rz), szr = Math.sin(rz);

  // R = Rz * Ry * Rx
  const r00 = cy * cz;
  const r01 = cz * sxr * syr - cx * szr;
  const r02 = cx * cz * syr + sxr * szr;
  const r10 = cy * szr;
  const r11 = cx * cz + sxr * syr * szr;
  const r12 = -cz * sxr + cx * syr * szr;
  const r20 = -syr;
  const r21 = cy * sxr;
  const r22 = cx * cy;

  const model = new Float32Array([
    r00 * sx, r10 * sx, r20 * sx, 0,
    r01 * sy, r11 * sy, r21 * sy, 0,
    r02 * sz, r12 * sz, r22 * sz, 0,
    tx, ty, tz, 1
  ]);
  // Pure rotation matrix for normals (uniform or near-uniform scale)
  const norm = new Float32Array([
    r00, r10, r20,
    r01, r11, r21,
    r02, r12, r22
  ]);
  return { model, norm };
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

// 8 sculpted 3D modular blocks arranged symmetrically in a cubic crystal cluster
const SATELLITES = [
  { p: [1, 1, 1], rot: [0.6, 0.4, 0.2], s: 0.34, plum: true },
  { p: [-1, 1, 1], rot: [-0.5, 0.7, -0.3], s: 0.30, plum: false },
  { p: [1, -1, 1], rot: [0.4, -0.6, 0.5], s: 0.30, plum: false },
  { p: [-1, -1, 1], rot: [-0.6, -0.4, 0.2], s: 0.34, plum: true },
  { p: [1, 1, -1], rot: [0.3, 0.8, -0.4], s: 0.28, plum: false },
  { p: [-1, 1, -1], rot: [-0.4, 0.5, 0.6], s: 0.32, plum: true },
  { p: [1, -1, -1], rot: [0.7, -0.3, -0.5], s: 0.32, plum: true },
  { p: [-1, -1, -1], rot: [-0.3, -0.7, 0.4], s: 0.28, plum: false }
];

export function createLusion3DStage(canvas) {
  if (!canvas) return { setTheme: () => {}, setScroll: () => {}, destroy: () => {} };

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: true, powerPreference: "high-performance" });

  let isLight = document.documentElement.getAttribute("data-theme") === "light";
  let targetScroll = 0, curScroll = 0;
  let targetMx = 0, targetMy = 0, curMx = 0, curMy = 0;
  let rafId = null;
  let startTs = performance.now();
  let lastDraw = 0;

  const onPointer = (e) => {
    targetMx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    targetMy = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  if (!gl) {
    return {
      setTheme: () => {},
      setScroll: () => {},
      destroy: () => window.removeEventListener("pointermove", onPointer)
    };
  }

  let isSoftware = /swiftshader|llvmpipe|software|mesa/i.test(String(gl.getParameter(gl.RENDERER) || ""));
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const ren = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
      if (/swiftshader|llvmpipe|software|mesa/i.test(ren)) isSoftware = true;
    }
  } catch {}

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const loc = {
    aPos: gl.getAttribLocation(prog, "aPos"),
    aNorm: gl.getAttribLocation(prog, "aNorm"),
    uProj: gl.getUniformLocation(prog, "uProj"),
    uModel: gl.getUniformLocation(prog, "uModel"),
    uNormMat: gl.getUniformLocation(prog, "uNormMat"),
    uCamPos: gl.getUniformLocation(prog, "uCamPos"),
    uMouse: gl.getUniformLocation(prog, "uMouse"),
    uTime: gl.getUniformLocation(prog, "uTime"),
    uLightMode: gl.getUniformLocation(prog, "uLightMode"),
    uBaseCol: gl.getUniformLocation(prog, "uBaseCol"),
    uRimCol: gl.getUniformLocation(prog, "uRimCol"),
    uMetal: gl.getUniformLocation(prog, "uMetal"),
    uIntensity: gl.getUniformLocation(prog, "uIntensity")
  };

  function uploadMesh(data) {
    const pBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.pos, gl.STATIC_DRAW);

    const nBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.norm, gl.STATIC_DRAW);

    const iBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.idx, gl.STATIC_DRAW);

    return { pBuf, nBuf, iBuf, count: data.idx.length };
  }

  const meshCore = uploadMesh(createSphere(0.72, isSoftware ? 16 : 22, isSoftware ? 20 : 28));
  const meshRingOuter = uploadMesh(createTorus(1.48, 0.085, isSoftware ? 28 : 40, isSoftware ? 10 : 14));
  const meshRingInner = uploadMesh(createTorus(1.12, 0.068, isSoftware ? 24 : 36, isSoftware ? 10 : 12));
  const meshBlock = uploadMesh(createRoundedBox(1.0, 1.0, 1.0, isSoftware ? 6 : 8));

  function drawMesh(mesh, model, normMat, baseRGB, rimRGB, metal) {
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.pBuf);
    gl.enableVertexAttribArray(loc.aPos);
    gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.nBuf);
    gl.enableVertexAttribArray(loc.aNorm);
    gl.vertexAttribPointer(loc.aNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.iBuf);
    gl.uniformMatrix4fv(loc.uModel, false, model);
    gl.uniformMatrix3fv(loc.uNormMat, false, normMat);
    gl.uniform3fv(loc.uBaseCol, baseRGB);
    gl.uniform3fv(loc.uRimCol, rimRGB);
    gl.uniform1f(loc.uMetal, metal);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  let projMat = mat4Perspective(0.78, 16 / 9, 0.1, 40);
  function resize() {
    const scale = isSoftware ? 0.55 : Math.min(window.devicePixelRatio || 1, 1.6);
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(320, window.innerHeight);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    projMat = mat4Perspective(0.76, w / h, 0.1, 40);
    render(performance.now());
  }

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.clearColor(0, 0, 0, 0);

  const OBSIDIAN_BASE = new Float32Array([0.055, 0.025, 0.11]);
  const PLUM_BASE = new Float32Array([0.20, 0.075, 0.38]);
  const RIM_ROYAL = new Float32Array([0.42, 0.17, 0.74]);
  const RIM_SOFT = new Float32Array([0.54, 0.34, 0.82]);

  function render(now) {
    const t = reduced ? 0.6 : (now - startTs) * 0.001;
    curScroll += (targetScroll - curScroll) * (reduced || isSoftware ? 0.35 : 0.14);
    curMx += (targetMx - curMx) * 0.10;
    curMy += (targetMy - curMy) * 0.10;

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(loc.uProj, false, projMat);
    gl.uniform3f(loc.uCamPos, 0, 0, 6.2);
    gl.uniform2f(loc.uMouse, curMx, curMy);
    gl.uniform1f(loc.uTime, t);
    gl.uniform1f(loc.uLightMode, isLight ? 1.0 : 0.0);

    const isDesktop = window.innerWidth >= 960;
    const isRtl = document.documentElement.dir === "rtl";
    const sgn = isRtl ? -1 : 1; // +1 = right in LTR, -1 = left in RTL (opposite side of headline!)

    // Hero side placement -> tracks behind hardware side across Acts 1-4 -> gentle Finale backdrop
    const heroLock = easeInOutQuart(clamp01(curScroll / 0.14));
    const exitHero = easeInOutQuart(clamp01((curScroll - 0.11) / 0.10));
    const finaleT = easeInOutQuart(clamp01((curScroll - 0.85) / 0.15));

    // Piecewise smooth X aligning with the HARDWARE column of Acts 1(end), 2(start), 3(end), 4(start)
    const s = curScroll;
    const toAct2 = easeInOutQuart(clamp01((s - 0.28) / 0.12));
    const toAct3 = easeInOutQuart(clamp01((s - 0.48) / 0.12));
    const toAct4 = easeInOutQuart(clamp01((s - 0.68) / 0.12));
    const hwSide = sgn * (1 - 2 * toAct2 + 2 * toAct3 - 2 * toAct4);

    const heroSideX = isDesktop ? sgn * 1.82 : 0.0;
    const travelX = isDesktop ? hwSide * 2.15 : 0.0;
    const cx = (heroSideX * (1 - exitHero) + travelX * exitHero) * (1 - finaleT) + curMx * 0.22;
    const cy = (isDesktop ? 0.14 : -1.16 * (1 - exitHero) - 0.55 * exitHero) + Math.sin(s * Math.PI * 2.0) * 0.16 + curMy * 0.14;
    // Recede deeper behind hardware mockups during Acts 1-4 so devices & typography remain razor-crisp
    const cz = -6.35 - exitHero * 2.35 - finaleT * 0.8;

    const intensity = 1.0 - exitHero * 0.52 - finaleT * 0.14;
    gl.uniform1f(loc.uIntensity, clamp01(intensity));

    const baseScale = isDesktop ? 0.88 : 0.62;
    const globalRy = curScroll * Math.PI * 3.8 + t * 0.28 + curMx * 0.45;
    const globalRx = 0.24 + Math.sin(curScroll * Math.PI * 2.2) * 0.42 - curMy * 0.32;

    // Exploded at scroll = 0 -> Assembles & locks tight by 0.14 -> Opens softly at Finale
    const assemble = reduced ? 1 : clamp01(heroLock * (1 - finaleT * 0.55));
    const spread = 1 - assemble;

    // 1. Central Glossy Obsidian Core Sphere
    const coreS = baseScale * (0.86 + assemble * 0.18);
    const mCore = mat4Model(cx, cy, cz, globalRx * 0.6, globalRy * 0.8, 0, coreS, coreS, coreS);
    drawMesh(meshCore, mCore.model, mCore.norm, OBSIDIAN_BASE, RIM_ROYAL, 0.92);

    // 2. Outer Interlocking Chamfered Deep-Purple Titanium Ring
    const r1S = baseScale * (1.22 - assemble * 0.22);
    const mR1 = mat4Model(
      cx, cy, cz,
      globalRx + 0.55 + spread * 0.9,
      globalRy * 0.75,
      0.35 - spread * 0.6,
      r1S, r1S, r1S
    );
    drawMesh(meshRingOuter, mR1.model, mR1.norm, PLUM_BASE, RIM_SOFT, 0.86);

    // 3. Inner Counter-Rotating Gyroscopic Obsidian Ring
    const r2S = baseScale * (0.86 + spread * 0.32);
    const mR2 = mat4Model(
      cx, cy, cz,
      -globalRx * 0.9 + 1.1 - spread * 0.8,
      -globalRy * 1.1 + 0.8,
      0.85,
      r2S, r2S, r2S
    );
    drawMesh(meshRingInner, mR2.model, mR2.norm, OBSIDIAN_BASE, RIM_ROYAL, 0.95);

    // 4. Eight Sculpted 3D Beveled Satellites That Fly In & Lock Around Core
    const orbitDist = (0.68 + spread * 0.98) * baseScale;
    const cRy = Math.cos(globalRy), sRy = Math.sin(globalRy);
    const cRx = Math.cos(globalRx * 0.6), sRx = Math.sin(globalRx * 0.6);

    for (let i = 0; i < SATELLITES.length; i++) {
      const sat = SATELLITES[i];
      const lx = sat.p[0] * orbitDist;
      const ly = sat.p[1] * orbitDist + Math.sin(t * 0.9 + i) * 0.06 * spread;
      const lz = sat.p[2] * orbitDist;

      // Rotate satellite position in 3D space around sculpture center
      const y1 = ly * cRx - lz * sRx;
      const z1 = ly * sRx + lz * cRx;
      const x2 = lx * cRy + z1 * sRy;
      const z2 = -lx * sRy + z1 * cRy;

      const bs = sat.s * baseScale * (0.82 + assemble * 0.22);
      const mSat = mat4Model(
        cx + x2,
        cy + y1,
        cz + z2,
        globalRx + sat.rot[0] * (0.3 + spread * 1.8) + t * 0.15,
        globalRy + sat.rot[1] * (0.3 + spread * 1.8),
        sat.rot[2] * (0.2 + spread * 1.5),
        bs, bs, bs
      );
      drawMesh(
        meshBlock,
        mSat.model,
        mSat.norm,
        sat.plum ? PLUM_BASE : OBSIDIAN_BASE,
        sat.plum ? RIM_SOFT : RIM_ROYAL,
        sat.plum ? 0.78 : 0.95
      );
    }
  }

  let burstFrames = 0;
  function wake(frames = 22) {
    if (reduced) {
      render(performance.now());
      return;
    }
    burstFrames = Math.max(burstFrames, frames);
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  const minFrameMs = isSoftware ? 64 : 16;
  function loop(now) {
    rafId = null;
    if (!document.hidden && now - lastDraw >= minFrameMs) {
      lastDraw = now;
      render(now);
      if (isSoftware) burstFrames--;
    }
    if (!isSoftware || burstFrames > 0 || Math.abs(targetScroll - curScroll) > 0.002) {
      rafId = requestAnimationFrame(loop);
    }
  }

  // Wake smooth GPU loop on pointer move or scroll; on software renderers render on-demand to keep TBT near 0ms
  const onPointerWake = () => wake(18);
  window.addEventListener("pointermove", onPointerWake, { passive: true });

  resize();
  window.addEventListener("resize", resize, { passive: true });
  if (!reduced && !isSoftware) {
    setTimeout(() => wake(60), 120);
  }

  return {
    setTheme(light) {
      isLight = Boolean(light);
      render(performance.now());
    },
    setScroll(norm) {
      targetScroll = clamp01(norm);
      if (reduced) {
        curScroll = targetScroll;
        render(performance.now());
      } else {
        wake(20);
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointermove", onPointerWake);
      window.removeEventListener("resize", resize);
    }
  };
}
