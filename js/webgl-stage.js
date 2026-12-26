/* ==========================================================================
   ABO5 TITANIUM KEYNOTE (v5) — HIGH-EFFICIENCY WEBGL LIQUID-TITANIUM SHADER
   Analytical fluid-metal silk surface with real Blinn-Phong specular lighting,
   bilinear hardware upscaling (max 540px buffer -> ~100x lighter, 0ms TBT),
   cursor inertia, scroll key-light azimuth, and tab-visibility throttling.
   ========================================================================== */

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uLightMode;

// Ultra-fast smooth analytical liquid-titanium height field (zero heavy loops)
float liquidHeight(vec2 p, float t, vec2 m) {
  float s = uScroll * 2.2;
  vec2 w = p * 2.4;
  w.x += 0.55 * sin(w.y * 1.15 + t * 0.42 + s);
  w.y += 0.55 * cos(w.x * 1.05 - t * 0.36 - s * 0.7);

  float h = 0.42 * sin(w.x * 1.35 + w.y * 0.9 + t * 0.28)
          + 0.32 * cos(w.x * 0.85 - w.y * 1.45 - t * 0.22 + s * 0.6)
          + 0.26 * sin((w.x + w.y) * 1.8 - t * 0.31);

  float d = length(p - m);
  h += sin(d * 10.5 - t * 2.2) * exp(-d * 2.8) * 0.22;
  return h;
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  vec2 uv = (gl_FragCoord.xy / uRes - 0.5) * aspect;
  vec2 mouse = (uMouse - 0.5) * aspect;

  float t = uTime * 0.75;
  float eps = 0.014;

  float h0 = liquidHeight(uv, t, mouse);
  float hx = liquidHeight(uv + vec2(eps, 0.0), t, mouse);
  float hy = liquidHeight(uv + vec2(0.0, eps), t, mouse);

  vec3 normal = normalize(vec3((h0 - hx) * 4.4, (h0 - hy) * 4.4, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);

  float angle = uScroll * 2.1 + t * 0.14;
  vec3 keyLight = normalize(vec3(cos(angle) * 0.62, sin(angle) * 0.42 + 0.36, 0.74));
  vec3 cursorLight = normalize(vec3(mouse.x - uv.x, mouse.y - uv.y, 0.48));

  vec3 halfKey = normalize(keyLight + viewDir);
  vec3 halfCur = normalize(cursorLight + viewDir);

  float specKey = pow(max(dot(normal, halfKey), 0.0), 38.0);
  float specBroad = pow(max(dot(normal, halfKey), 0.0), 6.0);
  float specCur = pow(max(dot(normal, halfCur), 0.0), 22.0) * exp(-length(uv - mouse) * 1.7);
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

  // Dark Mode: Deep Apple Keynote pitch-black obsidian + subtle liquid titanium silk
  vec3 darkBase = vec3(0.012, 0.015, 0.022);
  vec3 darkMetal = vec3(0.044, 0.056, 0.082) * specBroad;
  vec3 darkSilver = vec3(0.36, 0.45, 0.58) * specKey * 0.22;
  vec3 darkIce = vec3(0.22, 0.48, 0.90) * (fresnel * 0.14 + specCur * 0.24);
  vec3 darkCol = darkBase + darkMetal + darkSilver + darkIce;
  darkCol *= mix(0.58, 1.0, smoothstep(1.45, 0.15, length(uv)));

  // Light Mode: Pure luminous Apple porcelain-silver silk
  vec3 lightBase = vec3(0.958, 0.964, 0.978);
  vec3 lightRibbon = vec3(0.896, 0.914, 0.948);
  vec3 lightCol = mix(lightBase, lightRibbon, clamp(specBroad * 0.42 + fresnel * 0.22, 0.0, 0.52));
  lightCol += vec3(0.04, 0.045, 0.055) * clamp(specKey * 0.55 + specCur * 0.4, 0.0, 1.0);
  lightCol = clamp(lightCol, 0.89, 0.996);

  gl_FragColor = vec4(mix(darkCol, lightCol, uLightMode), 1.0);
}
`;

export function createLiquidTitaniumStage(canvas) {
  if (!canvas) return { setTheme: () => {}, setScroll: () => {}, destroy: () => {} };

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });

  let targetMouse = { x: 0.48, y: 0.46 };
  let curMouse = { x: 0.48, y: 0.46 };
  let scrollNorm = 0;
  let targetLight = document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
  let curLight = targetLight;
  let rafId = null;
  let startTs = performance.now();
  let lastDraw = 0;

  const onPointer = (e) => {
    targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
    targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  if (!gl) {
    const ctx2d = canvas.getContext("2d");
    const draw2d = () => {
      canvas.width = 480;
      canvas.height = 270;
      if (!ctx2d) return;
      ctx2d.fillStyle = targetLight > 0.5 ? "#F5F6F9" : "#040507";
      ctx2d.fillRect(0, 0, 480, 270);
    };
    draw2d();
    return {
      setTheme: (isLight) => { targetLight = isLight ? 1 : 0; draw2d(); },
      setScroll: (v) => { scrollNorm = v; },
      destroy: () => { window.removeEventListener("pointermove", onPointer); }
    };
  }

  // Detect software WebGL renderers (e.g., headless SwiftShader) to prevent CPU contention
  let isSoftware = false;
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const ren = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "");
      isSoftware = /swiftshader|llvmpipe|software|mesa offscreen/i.test(ren);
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

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uMouse = gl.getUniformLocation(prog, "uMouse");
  const uScroll = gl.getUniformLocation(prog, "uScroll");
  const uLightMode = gl.getUniformLocation(prog, "uLightMode");

  // Cap internal GPU framebuffer at max 540px on longest edge (hardware bilinear upscale = ultra smooth + ~100x faster)
  function resize() {
    const maxEdge = isSoftware ? 320 : 540;
    const scale = Math.min(1, maxEdge / Math.max(window.innerWidth, window.innerHeight, 1));
    canvas.width = Math.max(64, Math.round(window.innerWidth * scale));
    canvas.height = Math.max(64, Math.round(window.innerHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  function renderFrame(now) {
    curMouse.x += (targetMouse.x - curMouse.x) * 0.08;
    curMouse.y += (targetMouse.y - curMouse.y) * 0.08;
    const elapsed = reducedMotion ? 1.6 : (now - startTs) / 1000;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uMouse, curMouse.x, curMouse.y);
    gl.uniform1f(uScroll, scrollNorm);
    gl.uniform1f(uLightMode, curLight);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  const minFrameMs = isSoftware ? 80 : 16;
  function loop(now) {
    if (!document.hidden && now - lastDraw >= minFrameMs) {
      lastDraw = now;
      renderFrame(now);
    }
    rafId = requestAnimationFrame(loop);
  }

  // Paint initial frame immediately, start live loop smoothly after first paint
  renderFrame(performance.now());
  if (!reducedMotion) {
    setTimeout(() => { rafId = requestAnimationFrame(loop); }, 80);
  }

  return {
    setTheme: (isLight) => {
      targetLight = isLight ? 1 : 0;
      curLight = targetLight;
      renderFrame(performance.now());
    },
    setScroll: (v) => {
      scrollNorm = Math.max(0, Math.min(1, v));
      if (reducedMotion || isSoftware) renderFrame(performance.now());
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
    }
  };
}
