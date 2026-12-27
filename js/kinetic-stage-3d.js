/* ==========================================================================
   ABO5 ULTRAVIOLET MONOLITH (v8) — 3D ARCHITECTURAL SCULPTURE & VIOLET LIGHT
   Deep royal purple & obsidian velvet studio spotlight + 6 cut-amethyst 3D
   shards & 3 gyroscopic rings that explode, lock together, travel down an
   S-curve, and reverse 100% deterministically on scroll up (0ms TBT).
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

// 6 sculptural 3D architectural amethyst-obsidian shards arranged around origin
const SHARDS = [
  { ax: 0, ay: -1, az: 0.25, rx: 0.4, ry: 0.2, dir: [-1.18, -0.90, -0.45], size: 50 },
  { ax: 0.9, ay: -0.45, az: -0.2, rx: -0.3, ry: 0.5, dir: [1.24, -0.70, 0.35], size: 44 },
  { ax: 0.85, ay: 0.52, az: 0.3, rx: 0.25, ry: -0.4, dir: [1.20, 0.80, -0.30], size: 48 },
  { ax: 0, ay: 1, az: -0.25, rx: -0.45, ry: 0.15, dir: [0.22, 1.18, 0.40], size: 46 },
  { ax: -0.88, ay: 0.48, az: -0.2, rx: 0.35, ry: 0.35, dir: [-1.24, 0.74, 0.38], size: 48 },
  { ax: -0.86, ay: -0.5, az: 0.22, rx: -0.2, ry: -0.45, dir: [-1.20, -0.64, -0.35], size: 42 }
];

// Deterministic luminous amethyst dust motes (camera-dolly depth parallax)
const MOTES = Array.from({ length: 30 }, (_, i) => ({
  x: ((i * 73.13 + 17) % 100) / 100,
  y: ((i * 41.79 + 31) % 100) / 100,
  depth: 0.35 + ((i * 19) % 10) * 0.09,
  r: 0.8 + ((i * 11) % 5) * 0.35,
  phase: i * 1.13
}));

// Bold Royal Purple & Deep Ultraviolet Cinema Moods across the 6 Acts
const DARK_MOODS = [
  [147, 51, 234],  // Act 0 Hero — Imperial Royal Violet
  [124, 58, 237],  // Act 1 Traceo — Electric Deep Indigo-Violet
  [139, 92, 246],  // Act 2 Hardware — Machined Ultraviolet
  [168, 85, 247],  // Act 3 Anaa — Luminous Royal Amethyst
  [126, 34, 206],  // Act 4 Odysseus — Deep Imperial Plum-Purple
  [147, 51, 234]   // Act 5 Finale — Crown Violet
];

const LIGHT_MOODS = [
  [109, 40, 217],
  [91, 33, 182],
  [124, 58, 237],
  [107, 33, 168],
  [88, 28, 135],
  [109, 40, 217]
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
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = x * cy + z1 * sy;
  const z2 = -x * sy + z1 * cy;
  const cz = Math.cos(rz), sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;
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

  function drawShard(cx, cy, shard, assemble, globalRx, globalRy) {
    const fov = 720;
    const explodeDist = (1 - assemble) * Math.min(width, height) * 0.34;
    const baseRadius = Math.min(width, height) * 0.088;
    const ox = shard.ax * baseRadius + shard.dir[0] * explodeDist;
    const oy = shard.ay * baseRadius + shard.dir[1] * explodeDist;
    const oz = shard.az * baseRadius + shard.dir[2] * explodeDist;

    const s = shard.size * (0.74 + assemble * 0.26) * Math.min(1.18, width / 1280);
    const lrx = globalRx + shard.rx * (1 - assemble) * 2.2;
    const lry = globalRy + shard.ry * (1 - assemble) * 2.2;

    const localPts = [
      [0, -s * 0.74, 0],
      [s * 0.56, 0, s * 0.16],
      [0, s * 0.74, 0],
      [-s * 0.56, 0, -s * 0.16]
    ];

    const screenPts = localPts.map(([lx, ly, lz]) => {
      const [rxp, ryp, rzp] = rotate3D(lx, ly, lz, lrx, lry, 0);
      const [wx, wy, wz] = rotate3D(ox + rxp, oy + ryp, oz + rzp, globalRx * 0.5, globalRy * 0.5, 0);
      const sc = fov / (fov + wz + 220);
      return [cx + wx * sc, cy + wy * sc, wz];
    });

    const avgZ = (screenPts[0][2] + screenPts[1][2] + screenPts[2][2] + screenPts[3][2]) * 0.25;
    return { pts: screenPts, z: avgZ };
  }

  function draw(now) {
    const t = reduced ? 0 : (now - startTs) * 0.001;
    const [r, g, b] = sampleMood(isLight ? LIGHT_MOODS : DARK_MOODS, curScroll);

    // 1. Velvet Pitch-Black Void or Pale Amethyst Porcelain
    ctx.fillStyle = isLight ? "#F6F3FC" : "#040208";
    ctx.fillRect(0, 0, width, height);

    // 2. Sculptural center path — dead-center at top, sweeps boldly down S-curve across acts
    const isDesktop = width >= 900;
    const sCurveX = isDesktop
      ? Math.sin(curScroll * Math.PI * 3.0) * width * 0.25
      : Math.sin(curScroll * Math.PI * 2.5) * width * 0.12;
    const cx = width * 0.5 + sCurveX + (mouseX - 0.5) * 28;
    const cy = height * (0.48 + Math.sin(curScroll * Math.PI * 2.0) * 0.05) + (mouseY - 0.5) * 22;

    // 3. Powerful Deep Royal Purple Cinema Key Spotlight + Counter Deep-Plum Aura
    const spotR = Math.max(width, height) * 0.66;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, spotR);
    if (isLight) {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.14)`);
      grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.05)`);
      grad.addColorStop(1, "rgba(246, 243, 252, 0)");
    } else {
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.26)`);
      grad.addColorStop(0.32, `rgba(76, 29, 149, 0.14)`);
      grad.addColorStop(0.68, `rgba(38, 12, 82, 0.055)`);
      grad.addColorStop(1, "rgba(4, 2, 8, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Secondary deep-purple theatrical corner rim light (opposite side of S-curve)
    if (!isLight) {
      const oppX = width - cx;
      const oppY = height * 0.84;
      const rim = ctx.createRadialGradient(oppX, oppY, 0, oppX, oppY, spotR * 0.58);
      rim.addColorStop(0, "rgba(88, 28, 135, 0.16)");
      rim.addColorStop(0.55, "rgba(46, 16, 101, 0.05)");
      rim.addColorStop(1, "rgba(4, 2, 8, 0)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, width, height);
    }

    // 4. Exploded -> Assembled -> Finale Open progress
    const heroLock = easeInOutQuart(clamp01(curScroll / 0.13));
    const finaleOpen = easeInOutQuart(clamp01((curScroll - 0.87) / 0.13));
    const assemble = reduced ? 1 : clamp01(heroLock * (1 - finaleOpen * 0.45));

    const rotY = curScroll * Math.PI * 3.4 + t * 0.14 + (mouseX - 0.5) * 0.42;
    const rotX = 0.28 + Math.sin(curScroll * Math.PI * 2.2) * 0.42 + (mouseY - 0.5) * 0.32;

    // 5. Three Precision Amethyst Gyroscopic Rings
    const ringBase = Math.min(width, height) * (isDesktop ? 0.24 : 0.29);
    const ringAlpha = isLight ? 0.18 : 0.26;
    const ringTilt = (1 - assemble) * 0.95;

    projectRing(
      cx, cy,
      ringBase * (1.28 - assemble * 0.24),
      rotX + ringTilt, rotY * 0.7, 0.2,
      72,
      `rgba(192, 132, 252, ${(ringAlpha * 1.05).toFixed(3)})`,
      1.15
    );
    projectRing(
      cx, cy,
      ringBase * (0.92 + (1 - assemble) * 0.18),
      -rotX * 0.8 - ringTilt * 0.7, rotY * 1.05 + 0.8, 0.6,
      64,
      `rgba(${r}, ${g}, ${b}, ${(ringAlpha * 0.92).toFixed(3)})`,
      0.95
    );
    projectRing(
      cx, cy,
      ringBase * (0.64 + finaleOpen * 0.25),
      rotX * 0.4, -rotY * 0.9, 1.1,
      56,
      `rgba(216, 180, 254, ${(ringAlpha * 0.62).toFixed(3)})`,
      0.8
    );

    // 6. Six Cut-Amethyst & Obsidian 3D Shards (Painter-sorted by Z)
    const rendered = SHARDS.map((sh) => drawShard(cx, cy, sh, assemble, rotX, rotY));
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
      const fillAlpha = isLight ? 0.06 + depthShade * 0.09 : 0.09 + depthShade * 0.14;
      const strokeAlpha = isLight ? 0.22 + depthShade * 0.22 : 0.26 + depthShade * 0.34;

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillAlpha.toFixed(3)})`;
      ctx.fill();
      ctx.strokeStyle = isLight
        ? `rgba(${r}, ${g}, ${b}, ${strokeAlpha.toFixed(3)})`
        : `rgba(216, 180, 254, ${strokeAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.05;
      ctx.stroke();
    }

    // 7. Luminous Amethyst Dust Motes (inverse camera-dolly parallax)
    const moteAlphaBase = isLight ? 0.22 : 0.36;
    for (const m of MOTES) {
      const mx = ((m.x * width + (mouseX - 0.5) * 34 * m.depth) % width + width) % width;
      const rawY = m.y * height - curScroll * height * 1.65 * m.depth + Math.sin(t * 0.42 + m.phase) * 8;
      const my = ((rawY % height) + height) % height;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(${r}, ${g}, ${b}, ${(moteAlphaBase * m.depth).toFixed(3)})`
        : `rgba(216, 180, 254, ${(moteAlphaBase * m.depth).toFixed(3)})`;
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
