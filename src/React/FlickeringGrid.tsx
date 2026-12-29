import { useEffect, useRef } from "react";

interface FlickeringGridProps {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  maxOpacity?: number;
  className?: string;
  maskDirection?: "bottom" | "radial" | "none";
}

export default function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.25,
  color = "168, 85, 247",
  maxOpacity = 0.28,
  className = "",
  maskDirection = "bottom",
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let squares = new Float32Array(0);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;
    let lastTime = performance.now();

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      if (width === 0 || height === 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.ceil(width / (squareSize + gridGap));
      rows = Math.ceil(height / (squareSize + gridGap));
      squares = new Float32Array(cols * rows);
      for (let i = 0; i < squares.length; i++) {
        squares[i] = Math.random() * maxOpacity;
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const step = (squareSize + gridGap) * dpr;
      const size = squareSize * dpr;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const opacity = squares[i * rows + j];
          if (opacity < 0.015) continue;
          ctx.fillStyle = `rgba(${color}, ${opacity.toFixed(3)})`;
          ctx.fillRect(i * step, j * step, size, size);
        }
      }
    };

    const tick = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      if (inView && !prefersReduced) {
        for (let i = 0; i < squares.length; i++) {
          if (Math.random() < flickerChance * dt) {
            squares[i] = Math.random() * maxOpacity;
          }
        }
        draw();
      }
      rafId = requestAnimationFrame(tick);
    };

    setup();
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(setup);
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [squareSize, gridGap, flickerChance, color, maxOpacity]);

  const maskImage =
    maskDirection === "bottom"
      ? "linear-gradient(to bottom, black 0%, transparent 100%)"
      : maskDirection === "radial"
        ? "radial-gradient(ellipse at center, black 35%, transparent 80%)"
        : undefined;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={
        maskImage
          ? { maskImage, WebkitMaskImage: maskImage }
          : undefined
      }
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
