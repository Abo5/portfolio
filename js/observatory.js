/* ==========================================================================
   ENGINEERING OBSERVATORY — Interactive 60fps HiDPI Canvas Astrolabe
   Maps all 47 verified Abo5 GitHub repositories onto 6 calibrated domain orbits
   ========================================================================== */

const ORBIT_DOMAINS = ["ai", "systems", "mobile", "security", "libraries", "web"];

export function createObservatory({ canvas, repos, langColors, getState, onHoverRepo, onSelectRepo }) {
  if (!canvas) return { update: () => {}, destroy: () => {} };
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 800;
  let height = 420;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let time = 0;
  let pointer = { x: -9999, y: -9999, active: false };
  let hoveredNode = null;

  // Assign deterministic orbital coordinates to every real repository
  const byDomain = Object.fromEntries(ORBIT_DOMAINS.map((d) => [d, []]));
  repos.forEach((r) => {
    const key = byDomain[r.domain] ? r.domain : "web";
    byDomain[key].push(r);
  });

  const nodes = [];
  ORBIT_DOMAINS.forEach((dom, ringIdx) => {
    const list = byDomain[dom];
    const count = Math.max(list.length, 1);
    const baseOffset = ringIdx * 0.92;
    list.forEach((repo, i) => {
      nodes.push({
        repo,
        domain: dom,
        ringIdx,
        baseAngle: baseOffset + (i / count) * Math.PI * 2,
        speed: (ringIdx % 2 === 0 ? 1 : -1) * (0.048 - ringIdx * 0.0055),
        color: langColors[repo.lang] || "#9398A6",
        x: 0,
        y: 0
      });
    });
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(300, Math.round(rect.width));
    height = Math.max(280, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function palette() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? {
          ring: "rgba(10, 12, 16, 0.09)",
          ringActive: "rgba(0, 82, 204, 0.48)",
          axis: "rgba(10, 12, 16, 0.055)",
          nucleusFill: "#FFFFFF",
          nucleusStroke: "rgba(0, 82, 204, 0.55)",
          nucleusText: "#0A0C10",
          accent: "#0052CC",
          label: "#3F4654",
          ray: "rgba(0, 82, 204, 0.45)"
        }
      : {
          ring: "rgba(255, 255, 255, 0.075)",
          ringActive: "rgba(96, 165, 250, 0.52)",
          axis: "rgba(255, 255, 255, 0.04)",
          nucleusFill: "#0B0D12",
          nucleusStroke: "rgba(96, 165, 250, 0.62)",
          nucleusText: "#F5F7FA",
          accent: "#60A5FA",
          label: "#C9D1DF",
          ray: "rgba(96, 165, 250, 0.52)"
        };
  }

  function draw() {
    const st = getState();
    const pal = palette();
    const cx = width * 0.5;
    const cy = height * 0.47;
    const maxR = Math.min(width * 0.42, height * 0.41);
    const minR = Math.max(46, maxR * 0.28);

    ctx.clearRect(0, 0, width, height);

    // Subtle Horology Crosshair Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - maxR - 24, cy);
    ctx.lineTo(cx + maxR + 24, cy);
    ctx.moveTo(cx, cy - maxR - 18);
    ctx.lineTo(cx, cy + maxR + 18);
    ctx.stroke();

    // 6 Calibrated Concentric Orbits
    ORBIT_DOMAINS.forEach((dom, idx) => {
      const frac = idx / (ORBIT_DOMAINS.length - 1);
      const r = minR + frac * (maxR - minR);
      const active = st.domain === "all" || st.domain === dom;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = st.domain === dom ? pal.ringActive : pal.ring;
      ctx.lineWidth = st.domain === dom ? 1.5 : 1;
      if (!active) ctx.setLineDash([3, 5]);
      else ctx.setLineDash([]);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Update node positions & detect closest hovered repo
    let closest = null;
    let closestDist = 26;
    nodes.forEach((n) => {
      const frac = n.ringIdx / (ORBIT_DOMAINS.length - 1);
      const r = minR + frac * (maxR - minR);
      const angle = n.baseAngle + (reducedMotion ? 0 : time * n.speed);
      n.x = cx + Math.cos(angle) * r;
      n.y = cy + Math.sin(angle) * r;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < closestDist) {
          closestDist = d;
          closest = n;
        }
      }
    });

    if (closest !== hoveredNode) {
      hoveredNode = closest;
      canvas.style.cursor = hoveredNode ? "pointer" : "crosshair";
      if (hoveredNode) onHoverRepo(hoveredNode.repo);
    }

    // Draw hover target lock ray
    if (hoveredNode) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(hoveredNode.x, hoveredNode.y);
      ctx.strokeStyle = pal.ray;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(hoveredNode.x, hoveredNode.y, 12, 0, Math.PI * 2);
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Render all 47 repository points
    nodes.forEach((n) => {
      const isMatch = st.domain === "all" || st.domain === n.domain;
      const isHover = hoveredNode === n;
      const radius = isHover ? 6.2 : n.repo.stars > 0 ? 4.8 : 3.6;

      ctx.globalAlpha = isHover ? 1 : isMatch ? 0.9 : 0.22;
      ctx.beginPath();
      ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = isHover ? pal.accent : n.color;
      ctx.fill();

      if (isHover || (st.domain === n.domain && n.repo.stars > 0)) {
        ctx.font = '500 11px "IBM Plex Mono", monospace';
        ctx.fillStyle = pal.label;
        ctx.textAlign = "left";
        ctx.fillText(n.repo.name, n.x + 11, n.y + 4);
      }
    });
    ctx.globalAlpha = 1;

    // Central Observatory Nucleus
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fillStyle = pal.nucleusFill;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = pal.nucleusStroke;
    ctx.stroke();

    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = pal.nucleusText;
    ctx.textAlign = "center";
    ctx.fillText("Abo5", cx, cy - 2);
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = pal.accent;
    ctx.fillText(`${repos.length}`, cx, cy + 12);
  }

  let lastTs = 0;
  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (!hoveredNode && !reducedMotion) {
      time += dt;
    }
    draw();
    rafId = requestAnimationFrame(tick);
  }

  function onMove(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }

  function onLeave() {
    pointer.active = false;
    hoveredNode = null;
    canvas.style.cursor = "crosshair";
  }

  function onClick() {
    if (hoveredNode) {
      onSelectRepo(hoveredNode.repo.name);
    }
  }

  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", onLeave);
  canvas.addEventListener("click", onClick);

  resize();
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  ro?.observe(canvas.parentElement);

  if (reducedMotion) {
    draw();
  } else {
    rafId = requestAnimationFrame(tick);
  }

  return {
    resize: () => { resize(); draw(); },
    update: () => draw(),
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
    }
  };
}
