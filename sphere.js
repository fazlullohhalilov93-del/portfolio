/**
 * Interactive 3D Fibonacci Digital Sphere with Orbital Rings & Drag Inertia.
 */
(function () {
  const canvas = document.getElementById("sphere-canvas");
  const stage = document.getElementById("sphere-stage");
  if (!canvas || !stage) return;

  const ctx = canvas.getContext("2d");
  let size = 440;
  let radius = 152;

  const NODE_COUNT = 220;
  const nodes = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const hueMix = i / NODE_COUNT;

    nodes.push({
      x,
      y,
      z,
      color: hueMix < 0.35 ? "#3b82f6" : hueMix < 0.7 ? "#8b5cf6" : "#22d3ee",
      size: 1.5 + (i % 3) * 0.55
    });
  }

  // Precompute neighbor edges for wireframe mesh feel
  const edges = [];
  const MAX_EDGE_DIST = 0.42;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      if (dx * dx + dy * dy + dz * dz < MAX_EDGE_DIST * MAX_EDGE_DIST) {
        edges.push([i, j]);
      }
    }
  }

  let rotX = 0.25;
  let rotY = 0;
  let velX = 0.002;
  let velY = 0.0055;
  let isDragging = false;
  let lastPointer = { x: 0, y: 0 };
  let hoverOffset = { x: 0, y: 0 };

  function resize() {
    const rect = stage.getBoundingClientRect();
    size = Math.max(260, Math.min(460, rect.width || 420));
    radius = size * 0.34;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  stage.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastPointer = { x: e.clientX, y: e.clientY };
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    hoverOffset.x = ny * 0.18;
    hoverOffset.y = nx * 0.18;

    if (!isDragging) return;
    const dx = e.clientX - lastPointer.x;
    const dy = e.clientY - lastPointer.y;
    velY = dx * 0.0045;
    velX = dy * 0.0045;
    rotY += velY;
    rotX += velX;
    lastPointer = { x: e.clientX, y: e.clientY };
  });

  const endDrag = () => {
    isDragging = false;
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", () => {
    hoverOffset.x = 0;
    hoverOffset.y = 0;
  });

  function project(x, y, z, cx, cy) {
    const fov = size * 1.15;
    const scale = fov / (fov + z * radius);
    return {
      x: cx + x * radius * scale,
      y: cy + y * radius * scale,
      z,
      scale
    };
  }

  function rotatePoint(p, ax, ay) {
    // Rotate around X
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y1 = p.y * cosX - p.z * sinX;
    const z1 = p.y * sinX + p.z * cosX;

    // Rotate around Y
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x2 = p.x * cosY + z1 * sinY;
    const z2 = -p.x * sinY + z1 * cosY;

    return { x: x2, y: y1, z: z2 };
  }

  function drawRing(cx, cy, tiltX, tiltZ, ringRadius, color, time) {
    ctx.beginPath();
    const steps = 72;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2 + time * 0.35;
      const px = Math.cos(a) * ringRadius;
      const py = Math.sin(a) * ringRadius * Math.sin(tiltX);
      const pz = Math.sin(a) * ringRadius * Math.cos(tiltX);

      const rx = px * Math.cos(tiltZ) - py * Math.sin(tiltZ);
      const ry = px * Math.sin(tiltZ) + py * Math.cos(tiltZ);

      const fov = size * 1.15;
      const scale = fov / (fov + pz * radius);
      const sx = cx + rx * radius * scale;
      const sy = cy + ry * radius * scale;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.15;
    ctx.stroke();
  }

  let time = 0;
  function render() {
    time += 0.016;
    const cx = size / 2;
    const cy = size / 2;

    ctx.clearRect(0, 0, size, size);

    if (!isDragging) {
      rotY += velY;
      rotX += velX;
      velY = velY * 0.96 + 0.0045 * 0.04;
      velX = velX * 0.96 + 0.0012 * 0.04;
    }

    const ax = rotX + hoverOffset.x;
    const ay = rotY + hoverOffset.y;

    // Inner core radial glow
    const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 0.95);
    coreGrad.addColorStop(0, "rgba(34, 211, 238, 0.22)");
    coreGrad.addColorStop(0.45, "rgba(139, 92, 246, 0.12)");
    coreGrad.addColorStop(1, "rgba(8, 9, 13, 0)");
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.95, 0, Math.PI * 2);
    ctx.fill();

    // Orbital rings
    drawRing(cx, cy, 1.15, 0.45, 1.24, "rgba(34, 211, 238, 0.22)", time);
    drawRing(cx, cy, -1.05, -0.55, 1.34, "rgba(139, 92, 246, 0.18)", -time * 0.8);

    // Transform all nodes
    const transformed = nodes.map((n) => {
      const r = rotatePoint(n, ax, ay);
      const p = project(r.x, r.y, r.z, cx, cy);
      return { ...p, color: n.color, baseSize: n.size };
    });

    // Draw edges
    ctx.lineWidth = 0.75;
    for (let i = 0; i < edges.length; i++) {
      const [aIdx, bIdx] = edges[i];
      const a = transformed[aIdx];
      const b = transformed[bIdx];
      const avgZ = (a.z + b.z) * 0.5;
      if (avgZ > 0.45) continue; // fade back-facing clutter
      const alpha = Math.max(0.04, (1 - (avgZ + 1) * 0.5) * 0.26);
      ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Depth-sort & draw nodes
    const sorted = transformed.slice().sort((a, b) => b.z - a.z);
    for (let i = 0; i < sorted.length; i++) {
      const n = sorted[i];
      const depthAlpha = Math.max(0.18, 1 - (n.z + 1) * 0.42);
      ctx.globalAlpha = depthAlpha;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.baseSize * n.scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(render);
  }

  render();
})();
