/* ==========================================================================
   ABO5 KINETIC MONOLITH (v7) — 3D ARCHITECTURAL SCULPTURE & STUDIO LIGHT
   Lightweight HiDPI 3D procedural sculpture & volumetric studio light canvas.
   - 6 precision beveled 3D shards start exploded at scroll = 0
   - Assemble & lock into a tight monolithic core as you scroll down
   - Travel smoothly down an S-curve across all Acts with shifting key-light
   - 100% deterministic reverse when scrolling back up (0ms TBT, auto-idle)
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

// 6 sculptural 3D architectural shard templates arranged around origin
const SHARDS = [
  { ax: 0, ay: -1, az: 0.25, rx: 0.4, ry: 0.2, dir: [-1.15, -0.88, -0.45], size: 46 },
  { ax: 0.9, ay: -0.45, az: -0.2, rx: -0.3, ry: 0.5, dir: [1.22, -0.68, 0.35], size: 40 },
  { ax: 0.85, ay: 0.52, az: 0.3, rx: 0.25, ry: -0.4, dir: [1.18, 0.78, -0.30], size: 44 },
  { ax: 0, ay: 1, az: -0.25, rx: -0.45, ry: 0.15, dir: [0.22, 1.15, 0.40], size: 42 },
  { ax: -0.88, ay: 0.48, az: -0.2, rx: 0.35, ry: 0.35, dir: [-1.22, 0.72, 0.38], size: 44 },
  { ax: -0.86, ay: -0.5, az: 0.22, rx: -0.2, ry: -0.45, dir: [-1.18, -0.62, -0.35], size: 38 }
];

// Deterministic warm cinema dust motes (whisper-subtle depth cue)
const MOTES = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 73.13 + 17) % 100) / 100,
  y: ((i * 41.79 + 31) % 100) / 100,
  depth: 0.35 + ((i * 19) % 10) * 0.09,
  r: 0.7 + ((i * 11) % 5) * 0.32,
  phase: i * 1.13
}));

// Act studio lighting moods (RGB warm champagne -> cool silver -> bronze -> ivory -> gold)
const DARK_MOODS = [
  [216, 195, 165], // Act 0 Hero — Champagne Titanium
  [188, 204, 224], // Act 1 Traceo — Precision Silver
  [212, 168, 128], // Act 2 Hardware — Warm Machined Bronze
  [224, 218, 204], // Act 3 Anaa — Serene Moonlight Ivory
  [226, 194, 144], // Act 4 Odysseus — Horizon Gold
  [216, 195, 165]  // Act 5 Finale — Champagne Pearl
];

const LIGHT_MOODS = [
  [139, 107, 67],
  [92, 110, 134],
  [146, 98, 56],
  [114, 104, 88],
  [152, 112, 54],
  [139, 107, 67]
];

function sampleMood(palette, norm) {
  const scaled = clamp01(norm) * (palette.length - 1);
  const idx = Math.min(palette.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  const a = palette[idx];
  const b = palette[idx + 1];
  return [
    Math.round(lerp(a[0], b[0], f)),
    Math.round(lerp(a[1], b[1], f)),
    Math.round(lerp(a[2], b[2], f))
  ];
}

function rotate3D(x, y, z, rx, ry, rz) {
  // X rotation
  const cx = Math.cos(rx), sx = Math.sin(rx);
  let y1 = y * cx - z * sx;
  let z1 = y * sx + z * cx;
  // Y rotation
  const cy = Math.cos(ry), sy = Math.sin(ry);
  let x2 = x * cy + z1 * sy;
  let z2 = -x * sy + z1 * cy;
  // Z rotation
  const cz = Math.cos(rz), sz = Math.sin(rz);
  let x3 = x2 * cz - y1 * sz;
  let y3 = x2 * sz + y1 * cz;
  return [x3, y3, z2];
}

export function createKineticStage3D(canvas) {
  if (!canvas) return { setTheme: () => {}, setScroll: () => {}, destroy: () => {} };
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return { setTheme: () => {}, setScroll: () => {}, destroy: () => {} };

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isLight = document.documentElement.getAttribute("data-theme") === "light";
  let width = 1, height = 1, dpr = 1;
  let targetScroll = 0, curScroll = 0;
  let targetMouseX = 0.5, targetMouseY = 0.45;
  let mouseX = 0.5, mouseY = 0.45;
  let rafId = null;
  let lastActiveTs = performance.now();
  let startTs = performance.now();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(320, window.innerWidth);
    height = Math.max(320, window.innerHeight);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  function projectRing(cx, cy, radius, rx, ry, rz, segments, strokeColor, lineWidth) {
    const fov = 720;
    ctx.beginPath();
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      const [x, y, z] = rotate3D(px, py, 0, rx, ry, rz);
      const scale = fov / (fov + z + 180);
      const sx = cx + x * scale;
      const sy = cy + y * scale;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function drawShard(cx, cy, shard, assemble, globalRx, globalRy, accentRGB) {
    const fov = 720;
    const explodeDist = (1 - assemble) * Math.min(width, height) * 0.34;
    const baseRadius = Math.min(width, height) * 0.085;
    const ox = shard.ax * baseRadius + shard.dir[0] * explodeDist;
    const oy = shard.ay * baseRadius + shard.dir[1] * explodeDist;
    const oz = shard.az * baseRadius + shard.dir[2] * explodeDist;

    const s = shard.size * (0.72 + assemble * 0.28) * Math.min(1.15, width / 1280);
    const lrx = globalRx + shard.rx * (1 - assemble) * 2.2;
    const lry = globalRy + shard.ry * (1 - assemble) * 2.2;

    // 4-vertex beveled architectural diamond plate
    const localPts = [
      [0, -s * 0.72, 0],
      [s * 0.56, 0, s * 0.14],
      [0, s * 0.72, 0],
      [-s * 0.56, 0, -s * 0.14]
    ];

    const screenPts = localPts.map(([lx, ly, lz]) => {
      const [rxp, ryp, rzp] = rotate3D(lx, ly, lz, lrx, lry, 0);
      const [wx, wy, wz] = rotate3D(ox + rxp, oy + ryp, oz + rzp, globalRx * 0.5, globalRy * 0.5, 0);
      const sc = fov / (fov + wz + 220);
      return [cx + wx * sc, cy + wy * sc, wz];
    });

    const avgZ = (screenPts[0][2] + screenPts[1][2] + screenPts[2][2] + screenPts[3][2]) * 0.25;
    return { pts: screenPts, z: avgZ, accentRGB };
  }

  function draw(now) {
    const t = reduced ? 0 : (now - startTs) * 0.001;
    const [r, g, b] = sampleMood(isLight ? LIGHT_MOODS : DARK_MOODS, curScroll);

    // 1. Pitch-black theater canvas or museum alabaster
    ctx.fillStyle = isLight ? "#F4F1EB" : "#030304";
    ctx.fillRect(0, 0, width, height);

    // 2. Sculptural center path — starts dead-center in Hero, sweeps gracefully down S-curve across acts
    const isDesktop = width >= 900;
    const sCurveX = isDesktop
      ? Math.sin(curScroll * Math.PI * 3.0) * width * 0.24
      : Math.sin(curScroll * Math.PI * 2.5) * width * 0.12;
    const cx = width * 0.5 + sCurveX + (mouseX - 0.5) * 26;
    const cy = height * (0.48 + Math.sin(curScroll * Math.PI * 2.0) * 0.05) + (mouseY - 0.5) * 20;

    // 3. Soft directional volumetric cinema studio spotlight (no cheap neon, museum chiaroscuro)
    const spotR = Math.max(width, height) * 0.62;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, spotR);
    if (isLight) {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.11)`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.035)`);
      grad.addColorStop(1, "rgba(244, 241, 235, 0)");
    } else {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.125)`);
      grad.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, 0.042)`);
      grad.addColorStop(0.75, "rgba(12, 13, 18, 0.015)");
      grad.addColorStop(1, "rgba(3, 3, 4, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 4. Assembly progress of the persistent 3D protagonist sculpture:
    //    Exploded at top (0.0) -> Fully assembled & locked by 0.14 -> Opens gracefully at Finale (0.90..1.0)
    const heroLock = easeInOutQuart(clamp01(curScroll / 0.13));
    const finaleOpen = easeInOutQuart(clamp01((curScroll - 0.87) / 0.13));
    const assemble = reduced ? 1 : clamp01(heroLock * (1 - finaleOpen * 0.45));

    const rotY = curScroll * Math.PI * 3.4 + t * 0.14 + (mouseX - 0.5) * 0.4;
    const rotX = 0.28 + Math.sin(curScroll * Math.PI * 2.2) * 0.42 + (mouseY - 0.5) * 0.3;

    // 5. Three precision gyroscopic titanium rings that tilt into alignment as you scroll
    const ringBase = Math.min(width, height) * (isDesktop ? 0.23 : 0.28);
    const ringAlpha = isLight ? 0.13 : 0.14;
    const ringTilt = (1 - assemble) * 0.95;

    projectRing(
      cx, cy,
      ringBase * (1.28 - assemble * 0.24),
      rotX + ringTilt, rotY * 0.7, 0.2,
      72,
      `rgba(${r}, ${g}, ${b}, ${(ringAlpha * 1.1).toFixed(3)})`,
      1
    );
    projectRing(
      cx, cy,
      ringBase * (0.92 + (1 - assemble) * 0.18),
      -rotX * 0.8 - ringTilt * 0.7, rotY * 1.05 + 0.8, 0.6,
      64,
      `rgba(${r}, ${g}, ${b}, ${(ringAlpha * 0.78).toFixed(3)})`,
      0.85
    );
    projectRing(
      cx, cy,
      ringBase * (0.64 + finaleOpen * 0.25),
      rotX * 0.4, -rotY * 0.9, 1.1,
      56,
      `rgba(${r}, ${g}, ${b}, ${(ringAlpha * 0.58).toFixed(3)})`,
      0.75
    );

    // 6. Six 3D interlocking titanium shards (painter's sorted by Z depth)
    const rendered = SHARDS.map((sh) => drawShard(cx, cy, sh, assemble, rotX, rotY, [r, g, b]));
    rendered.sort((a, b) => b.z - a.z);

    for (const item of rendered) {
      const pts = item.pts;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.closePath();

      const depthShade = clamp01(0.5 - item.z / 520);
      const fillAlpha = isLight ? 0.045 + depthShade * 0.06 : 0.04 + depthShade * 0.075;
      const strokeAlpha = isLight ? 0.16 + depthShade * 0.16 : 0.14 + depthShade * 0.22;

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillAlpha.toFixed(3)})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${strokeAlpha.toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // 7. Whisper-subtle depth dust motes moving inversely to scroll (camera dolly illusion)
    const moteAlphaBase = isLight ? 0.18 : 0.22;
    for (const m of MOTES) {
      const mx = ((m.x * width + (mouseX - 0.5) * 32 * m.depth) % width + width) % width;
      const rawY = m.y * height - curScroll * height * 1.6 * m.depth + Math.sin(t * 0.4 + m.phase) * 8;
      const my = ((rawY % height) + height) % height;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(moteAlphaBase * m.depth).toFixed(3)})`;
      ctx.fill();
    }
  }

  function tick(now) {
    rafId = null;
    const dScroll = targetScroll - curScroll;
    const dMx = targetMouseX - mouseX;
    const dMy = targetMouseY - mouseY;

    curScroll += dScroll * 0.14;
    mouseX += dMx * 0.08;
    mouseY += dMy * 0.08;

    draw(now);

    const moving = Math.abs(dScroll) > 0.0002 || Math.abs(dMx) > 0.001 || Math.abs(dMy) > 0.001;
    // Gently breathe for 1.8s after interaction, then throttle cleanly to preserve battery & Lighthouse TBT
    if (!reduced && !document.hidden && (moving || now - lastActiveTs < 1800)) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function wake() {
    lastActiveTs = performance.now();
    if (!rafId && !reduced) {
      rafId = requestAnimationFrame(tick);
    } else if (reduced) {
      curScroll = targetScroll;
      draw(performance.now());
    }
  }

  const onPointer = (e) => {
    targetMouseX = e.clientX / Math.max(width, 1);
    targetMouseY = e.clientY / Math.max(height, 1);
    wake();
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  wake();

  return {
    setTheme(light) {
      isLight = Boolean(light);
      draw(performance.now());
    },
    setScroll(norm) {
      targetScroll = clamp01(norm);
      if (reduced) {
        curScroll = targetScroll;
        draw(performance.now());
      } else {
        wake();
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    }
  };
}
