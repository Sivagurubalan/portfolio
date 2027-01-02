import { useEffect, useMemo, useRef, useState } from "react";

interface SkillGroup {
  label: string;
  items: string[];
}

interface SkillCategory {
  id: string;
  num: string;
  title: string;
  tagline: string;
  groups: SkillGroup[];
}

const CATEGORIES: SkillCategory[] = [
  {
    id: "ai-tools",
    num: "01",
    title: "AI Tools, Agents & Platforms",
    tagline:
      "Hands-on exploration of AI-assisted development environments, agents and deployment platforms.",
    groups: [
      {
        label: "AI Development & Agents",
        items: [
          "Antigravity",
          "Cursor",
          "Claude",
          "Google AI Studio",
          "Genspark AI",
          "OpenCode",
          "Hermes",
        ],
      },
      {
        label: "Development & Version Control",
        items: ["VS Code", "Git", "GitHub"],
      },
      {
        label: "Cloud & Deployment",
        items: ["Render", "Vercel", "Cloudflare", "Google Cloud Console"],
      },
      {
        label: "Cross-Platform Packaging",
        items: ["Capacitor"],
      },
    ],
  },
  {
    id: "ai-creative",
    num: "02",
    title: "AI & Creative Skills",
    tagline: "Applying AI and design thinking to turn ideas into useful, engaging products.",
    groups: [
      {
        label: "Core Focus",
        items: [
          "Prompt Engineering",
          "AI-Assisted Development",
          "UI/UX Design",
          "Responsive Design",
          "Creative Thinking",
          "Problem Solving",
          "Product Prototyping",
        ],
      },
    ],
  },
  {
    id: "programming",
    num: "03",
    title: "Programming Fundamentals",
    tagline: "Foundational knowledge of programming and web technologies.",
    groups: [
      {
        label: "Languages & Core",
        items: ["C", "C++", "Python", "Java", "JavaScript", "HTML", "CSS"],
      },
    ],
  },
  {
    id: "web-mobile",
    num: "04",
    title: "Web & Mobile Application Development",
    tagline: "Building interactive and connected digital experiences.",
    groups: [
      {
        label: "Capabilities",
        items: [
          "Interactive Websites",
          "Web Applications",
          "Mobile Applications",
          "API Integration",
          "Google OAuth 2.0",
          "Google Sign-In",
          "Database Basics",
          "Testing & Debugging",
          "Application Deployment",
        ],
      },
    ],
  },
  {
    id: "robotics",
    num: "05",
    title: "AI, Robotics & Electronics",
    tagline: "Practical knowledge of hardware components and circuit building.",
    groups: [
      {
        label: "Hardware & Prototyping",
        items: [
          "ESP32",
          "Sensor Interfacing",
          "Motor Drivers",
          "Jumper Wiring",
          "Circuit Design Basics",
          "Circuit Assembly",
          "Troubleshooting",
        ],
      },
    ],
  },
  {
    id: "strengths",
    num: "06",
    title: "Professional Strengths",
    tagline: "Mindset that drives every experiment, build, and iteration.",
    groups: [
      {
        label: "Principles",
        items: ["Continuous Learning", "Adaptability", "Curiosity", "Innovation"],
      },
    ],
  },
];

interface OrbitWord {
  text: string;
  catId: string;
  theta: number;
  phi: number;
}

export default function SkillsCapsule3D() {
  const [activeId, setActiveId] = useState<string>("all");
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [rot, setRot] = useState<{ x: number; y: number }>({ x: -0.18, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const autoRotRef = useRef(0);

  const allWords = useMemo<OrbitWord[]>(() => {
    const flat: { text: string; catId: string }[] = [];
    for (const cat of CATEGORIES) {
      for (const grp of cat.groups) {
        for (const item of grp.items) {
          flat.push({ text: item, catId: cat.id });
        }
      }
    }
    const total = flat.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return flat.map((entry, i) => {
      const y = 1 - (i / Math.max(1, total - 1)) * 2;
      const phi = Math.acos(Math.max(-0.92, Math.min(0.92, y * 0.92)));
      const theta = goldenAngle * i;
      return { ...entry, theta, phi };
    });
  }, []);

  const totalCount = allWords.length;

  // Particle-X & ambient starfield canvas (DesignUp Decade inspired)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    const particles: {
      x: number;
      y: number;
      bx: number;
      by: number;
      r: number;
      a: number;
      speed: number;
      phase: number;
    }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const armLen = Math.min(width, height) * 0.42;

      // Subtle particle X arms + scattered depth field
      for (let i = 0; i < 150; i++) {
        const isArm = i < 105;
        let bx: number;
        let by: number;
        if (isArm) {
          const diag = i % 2 === 0 ? 1 : -1;
          const t = (Math.random() - 0.5) * 2;
          const spread = (Math.random() - 0.5) * 34;
          bx = cx + t * armLen * 1.15 + spread;
          by = cy + t * armLen * diag * 0.72 + (Math.random() - 0.5) * 28;
        } else {
          bx = Math.random() * width;
          by = Math.random() * height;
        }
        particles.push({
          x: bx,
          y: by,
          bx,
          by,
          r: isArm ? Math.random() * 1.4 + 0.55 : Math.random() * 1.1 + 0.35,
          a: isArm ? Math.random() * 0.38 + 0.1 : Math.random() * 0.18 + 0.04,
          speed: Math.random() * 0.7 + 0.25,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    const render = () => {
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const dx = prefersReduced ? 0 : Math.sin(time * p.speed + p.phase) * 5;
        const dy = prefersReduced ? 0 : Math.cos(time * p.speed + p.phase * 1.2) * 4;
        ctx.beginPath();
        ctx.arc(p.bx + dx, p.by + dy, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.phase > 3.1 ? `rgba(96,165,250,${p.a})` : p.phase > 1.6 ? `rgba(34,211,238,${p.a})` : `rgba(226,232,240,${p.a})`;
        ctx.fill();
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

  // Gentle auto-rotation of the 3D skills globe
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || isDragging || hoveredWord) return;

    let raf = 0;
    const tick = () => {
      autoRotRef.current += 0.0022;
      setRot((prev) => ({ x: prev.x, y: prev.y + 0.0022 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isDragging, hoveredWord]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRot({
      x: Math.max(-0.95, Math.min(0.95, dragRef.current.rx - dy * 0.0055)),
      y: dragRef.current.ry + dx * 0.0065,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = null;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const visibleCategories =
    activeId === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === activeId);

  // Compute 3D spherical projection for each skill node
  const cosY = Math.cos(rot.y);
  const sinY = Math.sin(rot.y);
  const cosX = Math.cos(rot.x);
  const sinX = Math.sin(rot.x);
  const globeR = 178;

  const projected = allWords.map((w) => {
    const x0 = Math.sin(w.phi) * Math.cos(w.theta);
    const y0 = Math.cos(w.phi);
    const z0 = Math.sin(w.phi) * Math.sin(w.theta);

    const x1 = x0 * cosY - z0 * sinY;
    const z1 = x0 * sinY + z0 * cosY;
    const y2 = y0 * cosX - z1 * sinX;
    const z2 = y0 * sinX + z1 * cosX;

    const scale = (z2 + 2.4) / 3.4;
    const depthOpacity = Math.max(0.14, Math.min(1, (z2 + 1.15) / 2.05));
    const isMatched = activeId === "all" || w.catId === activeId;
    const isHovered = hoveredWord === w.text;

    return {
      ...w,
      px: x1 * globeR,
      py: y2 * (globeR * 0.86),
      pz: z2,
      scale,
      opacity: isHovered ? 1 : isMatched ? depthOpacity : depthOpacity * 0.16,
      isMatched,
      isHovered,
    };
  });

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-white/[0.10] bg-[#060911] text-white">
      {/* Particle-X Depth Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      />

      {/* Subtle Ambient Radial Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[230px] -translate-x-1/2 -translate-y-1/2 h-[440px] w-[440px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.14) 0%, rgba(59,130,246,0.06) 42%, rgba(129,140,248,0.02) 60%, transparent 74%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 px-6 sm:px-10 pt-8 sm:pt-10 pb-2">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-white/45">
            3D Knowledge Capsule · {totalCount} Capabilities
          </p>
          <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
            Skills &amp; Knowledge
          </h3>
          <p className="text-xs sm:text-sm text-white/55 max-w-xl">
            Drag the sphere to orbit through every tool, language, framework, and hardware skill — or select a chapter below to focus the capsule.
          </p>
        </div>

        <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45 flex items-center gap-2">
          <span>Drag globe</span>
          <span className="h-px w-6 bg-white/20" />
          <span className="text-white/80 tabular-nums">
            {hoveredWord ?? (activeId === "all" ? "ALL 06" : activeId.toUpperCase())}
          </span>
        </div>
      </div>

      {/* Interactive 3D Spiraling Skills Globe */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative z-10 h-[360px] sm:h-[430px] flex items-center justify-center select-none touch-none cursor-grab active:cursor-grabbing"
      >
        {/* Inner Dark Globe Core + Equator Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative h-[220px] w-[220px] sm:h-[260px] sm:w-[260px] rounded-full border border-cyan-400/20"
          style={{
            background:
              "radial-gradient(circle at 38% 34%, rgba(56,189,248,0.16) 0%, rgba(11,16,27,0.92) 48%, rgba(4,6,11,0.98) 100%)",
            boxShadow:
              "inset 0 0 60px rgba(34,211,238,0.09), 0 0 90px rgba(2,6,23,0.95)",
          }}
        >
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-cyan-300/20" />
          <div
            className="absolute inset-0 rounded-full border border-blue-400/18"
            style={{ transform: "rotateX(68deg)" }}
          />
          <div
            className="absolute inset-0 rounded-full border border-indigo-400/16"
            style={{ transform: "rotateY(68deg)" }}
          />
        </div>

        {/* Orbiting Skill Words */}
        {projected.map((node, idx) => (
          <button
            key={`${node.catId}-${node.text}-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveId((prev) => (prev === node.catId ? "all" : node.catId));
            }}
            onPointerEnter={() => setHoveredWord(node.text)}
            onPointerLeave={() => setHoveredWord(null)}
            className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer focus:outline-none"
            style={{
              transform: `translate(-50%, -50%) translate3d(${node.px.toFixed(1)}px, ${node.py.toFixed(1)}px, 0) scale(${(
                node.isHovered ? 1.16 : 0.78 + node.scale * 0.36
              ).toFixed(3)})`,
              opacity: node.opacity,
              zIndex: Math.round((node.pz + 1.5) * 20) + (node.isHovered ? 100 : 0),
              color: node.isHovered
                ? "#000000"
                : node.isMatched
                  ? "#ffffff"
                  : "rgba(255,255,255,0.45)",
              backgroundColor: node.isHovered
                ? "#ffffff"
                : node.isMatched && node.pz > 0.35
                  ? "rgba(18,18,22,0.88)"
                  : "transparent",
              border:
                node.isHovered || (node.isMatched && node.pz > 0.35)
                  ? "1px solid rgba(255,255,255,0.22)"
                  : "1px solid transparent",
            }}
          >
            {node.text}
          </button>
        ))}
      </div>

      {/* Category Filter Strip */}
      <div className="relative z-10 px-6 sm:px-10 pb-6 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveId("all")}
          className={`rounded-full px-4 py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer border ${
            activeId === "all"
              ? "bg-white text-black border-white"
              : "bg-white/[0.03] text-white/65 border-white/12 hover:text-white hover:border-white/35"
          }`}
        >
          All · {totalCount}
        </button>
        {CATEGORIES.map((cat) => {
          const active = activeId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(active ? "all" : cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer border ${
                active
                  ? "bg-white text-black border-white"
                  : "bg-white/[0.03] text-white/65 border-white/12 hover:text-white hover:border-white/35"
              }`}
            >
              <span className="font-mono text-[10px] mr-1.5 opacity-60">{cat.num}</span>
              {cat.title.split(",")[0].split("&")[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Objects of Knowledge — Clean Pure-Dark Structured Grid */}
      <div className="relative z-10 px-5 sm:px-8 lg:px-10 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleCategories.map((cat) => {
            const isHighlighted = activeId === cat.id;
            return (
              <article
                key={cat.id}
                onClick={() => setActiveId(isHighlighted ? "all" : cat.id)}
                className={`group flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer ${
                  isHighlighted
                    ? "border-white/40 bg-[#0d0d10]"
                    : "border-white/[0.09] bg-[#060608]/90 hover:border-white/25 hover:bg-[#0b0b0e]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                        Capsule {cat.num}
                      </p>
                      <h4 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-white mt-0.5 leading-snug">
                        {cat.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs text-white/55 leading-relaxed">
                    {cat.tagline}
                  </p>

                  <div className="space-y-3 pt-1">
                    {cat.groups.map((grp) => (
                      <div key={grp.label} className="space-y-1.5">
                        {cat.groups.length > 1 && (
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/40">
                            {grp.label}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1.5">
                          {grp.items.map((item) => (
                            <span
                              key={item}
                              onPointerEnter={() => setHoveredWord(item)}
                              onPointerLeave={() => setHoveredWord(null)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                hoveredWord === item
                                  ? "border-white bg-white text-black"
                                  : "border-white/[0.11] bg-white/[0.03] text-white/75"
                              }`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
