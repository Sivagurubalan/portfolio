import { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  z: number; // depth 0.2 (far) .. 1.0 (near)
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  hue: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
}

export default function EmberField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const count = isMobile ? 28 : 68;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ["#E8321E", "#FF5A36", "#B91C1C", "#FF8A65"];
    const embers: Ember[] = Array.from({ length: count }, () => {
      const z = 0.2 + Math.random() * 0.8;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        z,
        r: (0.9 + Math.random() * 2.6) * z,
        vy: -(0.18 + Math.random() * 0.55) * z,
        vx: (Math.random() - 0.5) * 0.28 * z,
        alpha: 0.18 + Math.random() * 0.55 * z,
        hue: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    const sparks: Spark[] = [];
    let mx = 0;
    let my = 0;
    let targetMx = 0;
    let targetMy = 0;
    let lastSpark = 0;

    const onMove = (e: PointerEvent) => {
      targetMx = (e.clientX / w - 0.5) * 2;
      targetMy = (e.clientY / h - 0.5) * 2;
      if (canHover && performance.now() - lastSpark > 26 && sparks.length < 32) {
        lastSpark = performance.now();
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 1.1,
          life: 1,
          maxLife: 24 + Math.random() * 16,
          r: 1.1 + Math.random() * 1.6,
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const render = () => {
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, w, h);

      if (!isLight) {
        mx += (targetMx - mx) * 0.05;
        my += (targetMy - my) * 0.05;
        const scrollShift = (window.scrollY || 0) * 0.04;

        // 3D depth ember particles
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.x += e.vx + Math.sin(e.y * 0.012 + i) * 0.12;
          e.y += e.vy;

          if (e.y < -20) {
            e.y = h + 20;
            e.x = Math.random() * w;
          }
          if (e.x < -20) e.x = w + 20;
          if (e.x > w + 20) e.x = -20;

          const px = e.x + mx * e.z * 26;
          const py = ((e.y - scrollShift * e.z) % (h + 40) + (h + 40)) % (h + 40) - 20 + my * e.z * 14;

          ctx.save();
          ctx.globalAlpha = e.alpha;
          ctx.shadowBlur = e.r * 5;
          ctx.shadowColor = e.hue;
          ctx.fillStyle = e.hue;
          ctx.beginPath();
          ctx.arc(px, py, e.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Subtle cursor spark trail
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 1 / s.maxLife;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = s.life * 0.65;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#E8321E";
          ctx.fillStyle = "#FF8A65";
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
