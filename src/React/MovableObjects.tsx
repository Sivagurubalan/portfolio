import { useEffect, useRef, useState } from "react";

type Category = "All" | "Tech Stack" | "AI Tools" | "AI Knowledge" | "Robotics & IoT";

interface PillItem {
  id: string;
  label: string;
  category: Exclude<Category, "All">;
  dot: string;
}

const ITEMS: PillItem[] = [
  // Tech Stack
  { id: "python", label: "Python", category: "Tech Stack", dot: "#c084fc" },
  { id: "ts", label: "TypeScript", category: "Tech Stack", dot: "#60a5fa" },
  { id: "react", label: "React", category: "Tech Stack", dot: "#38bdf8" },
  { id: "astro", label: "Astro", category: "Tech Stack", dot: "#a855f7" },
  { id: "tailwind", label: "TailwindCSS", category: "Tech Stack", dot: "#2dd4bf" },
  { id: "fastapi", label: "FastAPI", category: "Tech Stack", dot: "#34d399" },
  { id: "cpp", label: "C / C++", category: "Tech Stack", dot: "#818cf8" },
  { id: "git", label: "Git & GitHub", category: "Tech Stack", dot: "#e5e7eb" },
  { id: "docker", label: "Docker", category: "Tech Stack", dot: "#60a5fa" },
  { id: "vercel", label: "Vercel", category: "Tech Stack", dot: "#f3f4f6" },

  // AI Tools
  { id: "pytorch", label: "PyTorch", category: "AI Tools", dot: "#fb923c" },
  { id: "opencv", label: "OpenCV", category: "AI Tools", dot: "#38bdf8" },
  { id: "sklearn", label: "Scikit-learn", category: "AI Tools", dot: "#f59e0b" },
  { id: "gemini", label: "Gemini API", category: "AI Tools", dot: "#c084fc" },
  { id: "openai", label: "OpenAI API", category: "AI Tools", dot: "#34d399" },
  { id: "langchain", label: "LangChain", category: "AI Tools", dot: "#22d3ee" },
  { id: "yolo", label: "YOLO Vision", category: "AI Tools", dot: "#a855f7" },
  { id: "cursor", label: "AI Coding Agents", category: "AI Tools", dot: "#e879f9" },

  // AI Knowledge
  { id: "llms", label: "LLMs & RAG", category: "AI Knowledge", dot: "#e879f9" },
  { id: "prompting", label: "Prompt Engineering", category: "AI Knowledge", dot: "#c084fc" },
  { id: "cv", label: "Computer Vision", category: "AI Knowledge", dot: "#a78bfa" },
  { id: "anomaly", label: "Anomaly Detection", category: "AI Knowledge", dot: "#f472b6" },
  { id: "edge-ai", label: "Edge AI", category: "AI Knowledge", dot: "#34d399" },
  { id: "agents", label: "Agentic Workflows", category: "AI Knowledge", dot: "#c084fc" },
  { id: "mlops", label: "Model Evaluation", category: "AI Knowledge", dot: "#60a5fa" },

  // Robotics & IoT
  { id: "ros2", label: "ROS 2", category: "Robotics & IoT", dot: "#a855f7" },
  { id: "esp32", label: "ESP32", category: "Robotics & IoT", dot: "#fb7185" },
  { id: "arduino", label: "Arduino", category: "Robotics & IoT", dot: "#2dd4bf" },
  { id: "mqtt", label: "MQTT", category: "Robotics & IoT", dot: "#c084fc" },
  { id: "kinematics", label: "Omni Kinematics", category: "Robotics & IoT", dot: "#38bdf8" },
  { id: "sensors", label: "Sensor Fusion", category: "Robotics & IoT", dot: "#facc15" },
  { id: "pid", label: "PID Control", category: "Robotics & IoT", dot: "#fb923c" },
];

const CATEGORIES: Category[] = [
  "All",
  "Tech Stack",
  "AI Tools",
  "AI Knowledge",
  "Robotics & IoT",
];

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  dragging: boolean;
}

export default function MovableObjects() {
  const [filter, setFilter] = useState<Category>("All");
  const [floating, setFloating] = useState(true);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const bodiesRef = useRef<Record<string, Body>>({});
  const dragRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);

  const visibleItems =
    filter === "All" ? ITEMS : ITEMS.filter((item) => item.category === filter);

  const layoutGrid = (shuffle = false) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const width = arena.clientWidth || 640;
    const height = arena.clientHeight || 340;
    const padX = 18;
    const padY = 20;

    const list = shuffle
      ? [...visibleItems].sort(() => Math.random() - 0.5)
      : visibleItems;

    let cursorX = padX;
    let cursorY = padY;
    const rowGap = 48;

    list.forEach((item, idx) => {
      const el = itemRefs.current[item.id];
      const pillW = el?.offsetWidth || Math.max(96, item.label.length * 8.6 + 38);
      if (cursorX + pillW > width - padX && cursorX > padX) {
        cursorX = padX;
        cursorY += rowGap;
      }

      const maxY = Math.max(padY, height - 48);
      const jitterX = shuffle ? (Math.random() - 0.5) * 26 : 0;
      const jitterY = shuffle ? (Math.random() - 0.5) * 16 : 0;
      const x = Math.min(Math.max(padX, cursorX + jitterX), Math.max(padX, width - pillW - padX));
      const y = Math.min(Math.max(padY, cursorY + jitterY), maxY);

      bodiesRef.current[item.id] = {
        x,
        y,
        vx: (Math.random() - 0.5) * (shuffle ? 1.4 : 0.45),
        vy: (Math.random() - 0.5) * (shuffle ? 1.2 : 0.35),
        angle: ((idx % 5) - 2) * (shuffle ? 2.6 : 1.1),
        va: (Math.random() - 0.5) * 0.04,
        dragging: false,
      };

      if (el) {
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${bodiesRef.current[item.id].angle.toFixed(2)}deg)`;
      }

      cursorX += pillW + 10;
    });
  };

  useEffect(() => {
    const t = window.setTimeout(() => layoutGrid(false), 30);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const step = () => {
      const width = arena.clientWidth;
      const height = arena.clientHeight;

      visibleItems.forEach((item) => {
        const el = itemRefs.current[item.id];
        const b = bodiesRef.current[item.id];
        if (!el || !b) return;

        if (!b.dragging) {
          if (floating && !prefersReduced) {
            b.x += b.vx;
            b.y += b.vy;
            b.angle += b.va;
            // Gentle damping toward ambient drift speed
            const speed = Math.hypot(b.vx, b.vy);
            if (speed > 0.75) {
              b.vx *= 0.965;
              b.vy *= 0.965;
            }
            if (Math.abs(b.angle) > 7) b.va *= -0.9;
          } else {
            b.vx *= 0.9;
            b.vy *= 0.9;
            b.x += b.vx;
            b.y += b.vy;
            b.angle *= 0.94;
          }

          const pillW = el.offsetWidth || 110;
          const pillH = el.offsetHeight || 36;
          const pad = 10;

          if (b.x < pad) {
            b.x = pad;
            b.vx = Math.abs(b.vx) * 0.8 + 0.12;
          } else if (b.x + pillW > width - pad) {
            b.x = Math.max(pad, width - pillW - pad);
            b.vx = -Math.abs(b.vx) * 0.8 - 0.12;
          }

          if (b.y < pad) {
            b.y = pad;
            b.vy = Math.abs(b.vy) * 0.8 + 0.12;
          } else if (b.y + pillH > height - pad) {
            b.y = Math.max(pad, height - pillH - pad);
            b.vy = -Math.abs(b.vy) * 0.8 - 0.12;
          }
        }

        el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(2)}deg) scale(${b.dragging ? 1.09 : 1})`;
      });

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    const onResize = () => layoutGrid(false);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, floating]);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    id: string
  ) => {
    const arena = arenaRef.current;
    const b = bodiesRef.current[id];
    if (!arena || !b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    b.dragging = true;
    b.vx = 0;
    b.vy = 0;
    dragRef.current = {
      id,
      offsetX: e.clientX - rect.left - b.x,
      offsetY: e.clientY - rect.top - b.y,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const arena = arenaRef.current;
    if (!drag || !arena) return;
    const b = bodiesRef.current[drag.id];
    const el = itemRefs.current[drag.id];
    if (!b || !el) return;

    const rect = arena.getBoundingClientRect();
    const pillW = el.offsetWidth || 110;
    const pillH = el.offsetHeight || 36;
    const nextX = e.clientX - rect.left - drag.offsetX;
    const nextY = e.clientY - rect.top - drag.offsetY;

    b.x = Math.min(Math.max(8, nextX), Math.max(8, rect.width - pillW - 8));
    b.y = Math.min(Math.max(8, nextY), Math.max(8, rect.height - pillH - 8));

    const now = performance.now();
    const dt = Math.max(8, now - drag.lastT);
    b.vx = ((e.clientX - drag.lastX) / dt) * 14;
    b.vy = ((e.clientY - drag.lastY) / dt) * 14;
    b.angle = Math.max(-12, Math.min(12, b.vx * 1.1));

    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.lastT = now;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const b = bodiesRef.current[drag.id];
    if (b) {
      b.dragging = false;
      b.vx = Math.max(-9, Math.min(9, b.vx));
      b.vy = Math.max(-9, Math.min(9, b.vy));
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    dragRef.current = null;
  };

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter movable stack">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition duration-200 border ${
                  active
                    ? "bg-[var(--sec)] text-[#0d0e12] border-[var(--sec)] shadow-[0_0_16px_rgba(168,85,247,0.4)]"
                    : "bg-[#181920] text-[var(--white-icon)] border-white/10 hover:text-white hover:border-[var(--sec)]/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFloating((f) => !f)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium border transition ${
              floating
                ? "border-[var(--sec)]/40 bg-[var(--sec)]/10 text-[var(--sec-2)]"
                : "border-white/10 bg-[#181920] text-[var(--white-icon)]"
            }`}
          >
            {floating ? "Float: On" : "Float: Off"}
          </button>
          <button
            type="button"
            onClick={() => layoutGrid(true)}
            className="rounded-full px-3 py-1 text-[11px] font-medium border border-white/10 bg-[#181920] text-[var(--white-icon)] hover:text-white hover:border-[var(--sec)]/40 transition"
          >
            Shuffle
          </button>
        </div>
      </div>

      {/* Interactive Physics Sandbox Arena */}
      <div
        ref={arenaRef}
        className="movable-arena relative w-full h-[420px] sm:h-[380px] lg:h-[430px] xl:h-[470px] rounded-2xl border border-white/10 bg-[#14151c]/90 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_18px_45px_rgba(0,0,0,0.5)] select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(168,85,247,0.09), transparent 50%), radial-gradient(circle at 80% 80%, rgba(192,132,252,0.07), transparent 45%), radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 22px 22px",
        }}
      >
        {visibleItems.map((item) => (
          <div
            key={item.id}
            ref={(el) => {
              itemRefs.current[item.id] = el;
            }}
            onPointerDown={(e) => handlePointerDown(e, item.id)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            title={`${item.label} · ${item.category} (Drag to move)`}
            className="absolute top-0 left-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/12 bg-[#1c1d26]/95 text-xs sm:text-[13px] font-medium text-[#f3f4f6] shadow-[0_8px_22px_rgba(0,0,0,0.45)] cursor-grab active:cursor-grabbing touch-none backdrop-blur-md hover:border-[var(--sec)]/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-colors"
            style={{ willChange: "transform" }}
          >
            <span
              className="size-2 rounded-full shrink-0"
              style={{
                backgroundColor: item.dot,
                boxShadow: `0 0 8px ${item.dot}`,
              }}
            />
            <span className="whitespace-nowrap">{item.label}</span>
          </div>
        ))}

        {/* Subtle bottom-right interactive hint */}
        <span className="pointer-events-none absolute bottom-3 right-3.5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/35">
          Drag &amp; toss objects ↗
        </span>
      </div>
    </div>
  );
}
