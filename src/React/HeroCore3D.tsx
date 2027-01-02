import { useEffect, useRef, useState } from "react";

interface OrbitNode {
  label: string;
  sub: string;
  angle: number;
  tilt: number;
  speed: number;
  radius: number;
  color: string;
}

const NODES: OrbitNode[] = [
  { label: "AI", sub: "Intelligent Systems", angle: 0.2, tilt: 0.35, speed: 0.28, radius: 1.0, color: "#60a5fa" },
  { label: "Robotics", sub: "Kinematics & Control", angle: 1.25, tilt: -0.4, speed: 0.22, radius: 1.08, color: "#22d3ee" },
  { label: "Automation", sub: "Closed-Loop Logic", angle: 2.35, tilt: 0.55, speed: 0.2, radius: 0.96, color: "#818cf8" },
  { label: "Embedded", sub: "ESP32 & Firmware", angle: 3.4, tilt: -0.25, speed: 0.25, radius: 1.05, color: "#38bdf8" },
  { label: "Software", sub: "Full-Stack & APIs", angle: 4.5, tilt: 0.18, speed: 0.24, radius: 1.0, color: "#e2e8f0" },
  { label: "IoT", sub: "Telemetry & Sensors", angle: 5.5, tilt: -0.5, speed: 0.26, radius: 1.06, color: "#60a5fa" },
];

export default function HeroCore3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeNode, setActiveNode] = useState<string>("Engineering Core");
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    rotX: 0.28,
    rotY: 0.35,
    velX: 0,
    velY: 0.0028,
    pointerX: 0,
    pointerY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    assembly: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) stateRef.current.assembly = 1;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let time = 0;

    // Precompute geodesic sphere points
    const spherePts: { x: number; y: number; z: number }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const totalPts = 46;
    for (let i = 0; i < totalPts; i++) {
      const y = 1 - (i / (totalPts - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      spherePts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const project = (x: number, y: number, z: number, cx: number, cy: number, scale: number) => {
      const s = stateRef.current;
      const cosY = Math.cos(s.rotY);
      const sinY = Math.sin(s.rotY);
      const cosX = Math.cos(s.rotX);
      const sinX = Math.sin(s.rotX);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const persp = 3.2 / (3.2 - z2);
      return {
        px: cx + x1 * scale * persp,
        py: cy + y2 * scale * persp,
        pz: z2,
        persp,
      };
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      color: string,
      alpha: number,
      lineWidth = 1
    ) => {
      const segs = 72;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        let x = Math.cos(a);
        let y = 0;
        let z = Math.sin(a);

        // tilt X
        const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        // tilt Z
        const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);

        const p = project(x2, y2, z1, cx, cy, radius);
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const render = () => {
      const s = stateRef.current;
      time += 0.012;

      if (!prefersReduced) {
        s.assembly += (1 - s.assembly) * 0.04;
        if (!s.dragging) {
          s.rotY += 0.0028 + s.pointerX * 0.0025 + s.velY * 0.08;
          s.rotX += (0.28 + s.pointerY * 0.22 - s.rotX) * 0.04;
          s.velY *= 0.92;
        }
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * 0.27 * (0.65 + 0.35 * s.assembly);

      // Ambient radial glow reactive to pointer
      const glowX = cx + s.pointerX * 36;
      const glowY = cy + s.pointerY * 26;
      const bgGrad = ctx.createRadialGradient(glowX, glowY, 6, cx, cy, baseR * 2.1);
      bgGrad.addColorStop(0, "rgba(34, 211, 238, 0.16)");
      bgGrad.addColorStop(0.4, "rgba(59, 130, 246, 0.08)");
      bgGrad.addColorStop(0.75, "rgba(129, 140, 248, 0.03)");
      bgGrad.addColorStop(1, "rgba(5, 7, 12, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Gyroscope orbital rings
      drawRing(cx, cy, baseR * 1.48, 0.48 + Math.sin(time * 0.6) * 0.08, 0.22, "#60a5fa", 0.24 * s.assembly, 1.1);
      drawRing(cx, cy, baseR * 1.32, -0.72, 0.65 + Math.cos(time * 0.4) * 0.08, "#22d3ee", 0.22 * s.assembly, 1.0);
      drawRing(cx, cy, baseR * 1.62, 1.25, -0.35, "#818cf8", 0.14 * s.assembly, 0.9);

      // Geodesic wireframe mesh connections
      const projPts = spherePts.map((pt) => project(pt.x, pt.y, pt.z, cx, cy, baseR));
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projPts.length; i++) {
        for (let j = i + 1; j < projPts.length; j++) {
          const dx = spherePts[i].x - spherePts[j].x;
          const dy = spherePts[i].y - spherePts[j].y;
          const dz = spherePts[i].z - spherePts[j].z;
          const dist = dx * dx + dy * dy + dz * dz;
          if (dist < 0.44) {
            const depth = (projPts[i].pz + projPts[j].pz) * 0.5;
            const alpha = Math.max(0.03, (depth + 1.1) * 0.16) * s.assembly;
            ctx.strokeStyle = `rgba(148, 197, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(projPts[i].px, projPts[i].py);
            ctx.lineTo(projPts[j].px, projPts[j].py);
            ctx.stroke();
          }
        }
      }

      // Geodesic dots
      for (const p of projPts) {
        const a = Math.max(0.12, (p.pz + 1.2) * 0.42) * s.assembly;
        ctx.fillStyle = p.pz > 0.2 ? `rgba(226, 232, 240, ${a})` : `rgba(96, 165, 250, ${a * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.pz > 0.2 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner luminous core sphere
      const coreGrad = ctx.createRadialGradient(cx - baseR * 0.15, cy - baseR * 0.15, 2, cx, cy, baseR * 0.52);
      coreGrad.addColorStop(0, `rgba(224, 242, 254, ${0.85 * s.assembly})`);
      coreGrad.addColorStop(0.35, `rgba(34, 211, 238, ${0.38 * s.assembly})`);
      coreGrad.addColorStop(0.7, `rgba(59, 130, 246, ${0.14 * s.assembly})`);
      coreGrad.addColorStop(1, "rgba(5, 7, 12, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.52, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting Domain Nodes (AI, Robotics, Automation, Embedded, Software, IoT)
      const nodePositions = NODES.map((n) => {
        const a = n.angle + time * n.speed * (prefersReduced ? 0 : 1);
        const r = n.radius * 1.48;
        const x = Math.cos(a) * r;
        const y = Math.sin(a * 1.3 + n.tilt) * 0.65 * r;
        const z = Math.sin(a) * r;
        const p = project(x, y, z, cx, cy, baseR);
        return { node: n, ...p };
      }).sort((a, b) => a.pz - b.pz);

      for (const item of nodePositions) {
        const alpha = Math.max(0.28, (item.pz + 1.5) / 2.6) * s.assembly;

        // Energy tether line to center
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(item.px, item.py);
        ctx.strokeStyle = item.node.color;
        ctx.globalAlpha = alpha * 0.24;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node glow & pill
        ctx.globalAlpha = alpha;
        ctx.fillStyle = item.node.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = item.node.color;
        ctx.beginPath();
        ctx.arc(item.px, item.py, item.pz > 0 ? 4.2 : 3.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.font = `600 ${item.pz > 0 ? 11 : 10}px "Inter", system-ui, sans-serif`;
        const text = item.node.label.toUpperCase();
        const tw = ctx.measureText(text).width;
        const lx = item.px + 10;
        const ly = item.py + 3.5;

        ctx.fillStyle = `rgba(7, 11, 20, ${(alpha * 0.85).toFixed(2)})`;
        ctx.strokeStyle = `rgba(226, 232, 240, ${(alpha * 0.2).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(lx - 5, ly - 11, tw + 10, 16, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(2)})`;
        ctx.fillText(text, lx, ly);
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.pointerX = (e.clientX - rect.left) / rect.width - 0.5;
    stateRef.current.pointerY = (e.clientY - rect.top) / rect.height - 0.5;

    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.rotY += dx * 0.0085;
    stateRef.current.rotX = Math.max(-1.05, Math.min(1.05, stateRef.current.rotX - dy * 0.0065));
    stateRef.current.velY = dx * 0.0025;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          stateRef.current.pointerX = 0;
          stateRef.current.pointerY = 0;
        }}
        className={`relative w-full h-full touch-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        aria-label="Interactive 3D Engineering Core representing AI, Robotics, Automation, Embedded Systems, Software and IoT"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Subtle Domain Selector Strip */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
        {NODES.map((n) => (
          <button
            key={n.label}
            type="button"
            onClick={() => setActiveNode(`${n.label} · ${n.sub}`)}
            className="rounded-full border border-white/10 bg-[#0b101b]/80 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-300 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
          >
            <span
              className="inline-block size-1.5 rounded-full mr-1.5 align-middle"
              style={{ backgroundColor: n.color }}
            />
            {n.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400">
        {activeNode} · Drag to rotate
      </p>
    </div>
  );
}
