import { useRef, useState } from "react";

interface SkillGroup {
  label: string;
  items: string[];
}

interface PaperCard {
  id: string;
  num: string;
  category: string;
  title: string;
  tagline: string;
  groups: SkillGroup[];
  tone: string;
  // Scattered desktop composition (matches overlapping angled paper collage)
  left: string;
  top: string;
  rot: number;
  width: string;
  zBase: number;
  floatDelay: string;
  floatDur: string;
}

const CARDS: PaperCard[] = [
  {
    id: "ai-tools",
    num: "01",
    category: "Tools & Agents",
    title: "AI Tools, Agents & Platforms",
    tagline: "Hands-on exploration of AI-assisted development environments, agents and deployment platforms.",
    groups: [
      {
        label: "AI Development & Agents",
        items: ["Antigravity", "Cursor", "Claude", "Google AI Studio", "Genspark AI", "OpenCode", "Hermes"],
      },
      {
        label: "Dev & Cloud",
        items: ["VS Code", "Git", "GitHub", "Render", "Vercel", "Cloudflare", "Google Cloud Console", "Capacitor"],
      },
    ],
    tone: "#e8e9e4",
    left: "2%",
    top: "4%",
    rot: -6.5,
    width: "340px",
    zBase: 2,
    floatDelay: "0s",
    floatDur: "7.5s",
  },
  {
    id: "ai-creative",
    num: "02",
    category: "Design & AI",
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
    tone: "#dfe0da",
    left: "34%",
    top: "2%",
    rot: 5.5,
    width: "310px",
    zBase: 3,
    floatDelay: "-1.8s",
    floatDur: "8.4s",
  },
  {
    id: "programming",
    num: "03",
    category: "Languages",
    title: "Programming Fundamentals",
    tagline: "Foundational knowledge of programming and web technologies.",
    groups: [
      {
        label: "Core Languages",
        items: ["C", "C++", "Python", "Java", "JavaScript", "HTML", "CSS"],
      },
    ],
    tone: "#eaebe6",
    left: "65%",
    top: "6%",
    rot: -4.2,
    width: "290px",
    zBase: 4,
    floatDelay: "-3.1s",
    floatDur: "7.9s",
  },
  {
    id: "web-mobile",
    num: "04",
    category: "Engineering",
    title: "Web & Mobile Development",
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
    tone: "#d9dbd5",
    left: "6%",
    top: "44%",
    rot: 4.8,
    width: "330px",
    zBase: 5,
    floatDelay: "-2.4s",
    floatDur: "8.8s",
  },
  {
    id: "robotics",
    num: "05",
    category: "Hardware",
    title: "AI, Robotics & Electronics",
    tagline: "Practical knowledge of hardware components and circuit building.",
    groups: [
      {
        label: "Hands-on Hardware",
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
    tone: "#e4e6e0",
    left: "37%",
    top: "40%",
    rot: -5.8,
    width: "310px",
    zBase: 6,
    floatDelay: "-0.9s",
    floatDur: "7.2s",
  },
  {
    id: "strengths",
    num: "06",
    category: "Mindset",
    title: "Professional Strengths",
    tagline: "Principles that drive every experiment, prototype, and iteration.",
    groups: [
      {
        label: "Strengths",
        items: ["Continuous Learning", "Adaptability", "Curiosity", "Innovation"],
      },
    ],
    tone: "#d6d8d2",
    left: "68%",
    top: "42%",
    rot: 7.2,
    width: "280px",
    zBase: 4,
    floatDelay: "-4.2s",
    floatDur: "8.1s",
  },
  {
    id: "experience",
    num: "07",
    category: "Experience",
    title: "Recognition & Experience",
    tagline: "Hands-on milestones spanning competitions, robotics, and full-stack AI builds.",
    groups: [
      {
        label: "Highlights",
        items: [
          "Web Craft Challenge 2K26 — 1st Prize",
          "Robotics & Automation Eng. (2nd Year)",
          "7 Built Software & Hardware Projects",
          "Chennai, India",
        ],
      },
    ],
    tone: "#eceee9",
    left: "31%",
    top: "71%",
    rot: -2.4,
    width: "360px",
    zBase: 7,
    floatDelay: "-2.7s",
    floatDur: "9.0s",
  },
];

interface DragOffset {
  dx: number;
  dy: number;
}

export default function SkillsCapsule3D() {
  const [layout, setLayout] = useState<"collage" | "grid">("collage");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [topZ, setTopZ] = useState(20);
  const [zOrders, setZOrders] = useState<Record<string, number>>({});
  const [offsets, setOffsets] = useState<Record<string, DragOffset>>({});

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origDx: number;
    origDy: number;
  } | null>(null);

  const bringToFront = (id: string) => {
    const next = topZ + 1;
    setTopZ(next);
    setZOrders((prev) => ({ ...prev, [id]: next }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (layout !== "collage") return;
    bringToFront(id);
    setActiveId(id);
    const cur = offsets[id] ?? { dx: 0, dy: 0 };
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origDx: cur.dx,
      origDy: cur.dy,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (!dragRef.current || dragRef.current.id !== id) return;
    const dx = dragRef.current.origDx + (e.clientX - dragRef.current.startX);
    const dy = dragRef.current.origDy + (e.clientY - dragRef.current.startY);
    setOffsets((prev) => ({ ...prev, [id]: { dx, dy } }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const resetCollage = () => {
    setOffsets({});
    setActiveId(null);
    setLayout("collage");
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-black px-5 sm:px-8 lg:px-10 py-8 sm:py-10 text-white">
      {/* Header & View Controls */}
      <div className="relative z-30 flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-white/45">
            Skills, Knowledge &amp; Experience · 07 Cards
          </p>
          <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
            Skills &amp; Knowledge
          </h3>
          <p className="text-xs sm:text-sm text-white/55 max-w-xl">
            Hover any card to bring it forward, drag to move cards freely across the desk, or switch to a neat grid anytime.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetCollage}
            className={`rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              layout === "collage"
                ? "bg-[#e8e9e4] text-[#141512] border-[#e8e9e4]"
                : "bg-white/[0.04] text-white/70 border-white/15 hover:text-white"
            }`}
          >
            Floating Stack
          </button>
          <button
            type="button"
            onClick={() => setLayout("grid")}
            className={`rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              layout === "grid"
                ? "bg-[#e8e9e4] text-[#141512] border-[#e8e9e4]"
                : "bg-white/[0.04] text-white/70 border-white/15 hover:text-white"
            }`}
          >
            Neat Grid
          </button>
        </div>
      </div>

      {/* Quick Focus Chips */}
      <div className="relative z-30 flex flex-wrap gap-1.5 mb-8">
        {CARDS.map((c) => {
          const isActive = activeId === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveId(isActive ? null : c.id);
                if (!isActive) bringToFront(c.id);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                isActive
                  ? "bg-white text-black border-white"
                  : "bg-white/[0.03] text-white/65 border-white/12 hover:text-white hover:border-white/30"
              }`}
            >
              <span className="font-mono text-[10px] mr-1 opacity-60">{c.num}</span>
              {c.category}
            </button>
          );
        })}
      </div>

      {/* Desktop Overlapping Floating Paper-Card Desk (Collage Mode) */}
      {layout === "collage" ? (
        <>
          <div className="hidden lg:block relative w-full h-[760px] select-none">
            {CARDS.map((card) => {
              const offset = offsets[card.id] ?? { dx: 0, dy: 0 };
              const isActive = activeId === card.id;
              const zIndex = zOrders[card.id] ?? card.zBase;

              return (
                <article
                  key={card.id}
                  onPointerDown={(e) => handlePointerDown(e, card.id)}
                  onPointerMove={(e) => handlePointerMove(e, card.id)}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onPointerEnter={() => {
                    if (!dragRef.current) setActiveId(card.id);
                  }}
                  onPointerLeave={() => {
                    if (!dragRef.current) setActiveId(null);
                  }}
                  className="paper-card-float group absolute cursor-grab active:cursor-grabbing"
                  style={{
                    left: card.left,
                    top: card.top,
                    width: card.width,
                    zIndex: isActive ? topZ + 10 : zIndex,
                    transform: `translate3d(${offset.dx}px, ${offset.dy}px, 0) rotate(${
                      isActive ? 0 : card.rot
                    }deg) scale(${isActive ? 1.055 : 1})`,
                    transition:
                      dragRef.current?.id === card.id
                        ? "none"
                        : "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease",
                  }}
                >
                  <div
                    className="paper-card-inner p-6 text-[#171815]"
                    style={{
                      backgroundColor: card.tone,
                      animationDelay: card.floatDelay,
                      animationDuration: card.floatDur,
                      boxShadow: isActive
                        ? "0 36px 70px -12px rgba(0,0,0,0.88), 0 12px 24px -8px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.65)"
                        : "0 22px 44px -14px rgba(0,0,0,0.78), 0 6px 14px -4px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.55)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#55574f]">
                        {card.num} · {card.category}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7a7c73]">
                        drag
                      </span>
                    </div>

                    <h4 className="text-lg font-bold tracking-[-0.02em] text-[#11120f] leading-snug">
                      {card.title}
                    </h4>

                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#474942]">
                      {card.tagline}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-black/10 space-y-2.5">
                      {card.groups.map((grp) => (
                        <div key={grp.label} className="space-y-1.5">
                          {card.groups.length > 1 && (
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#66685f]">
                              {grp.label}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-1.5">
                            {grp.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-sm bg-black/[0.06] border border-black/[0.08] px-2 py-0.5 text-[10.5px] font-medium text-[#1b1c18]"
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

          {/* Mobile & Tablet Gently Overlapping Angled Card Flow */}
          <div className="lg:hidden space-y-4">
            {CARDS.map((card, i) => (
              <article
                key={card.id}
                className="paper-card-inner p-5 sm:p-6 text-[#171815]"
                style={{
                  backgroundColor: card.tone,
                  transform: `rotate(${i % 2 === 0 ? -1.4 : 1.4}deg)`,
                  animationDelay: card.floatDelay,
                  animationDuration: card.floatDur,
                  boxShadow:
                    "0 20px 38px -12px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#55574f]">
                    {card.num} · {card.category}
                  </span>
                </div>
                <h4 className="text-lg font-bold tracking-[-0.02em] text-[#11120f] leading-snug">
                  {card.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#474942]">
                  {card.tagline}
                </p>
                <div className="mt-3 pt-3 border-t border-black/10 space-y-2">
                  {card.groups.map((grp) => (
                    <div key={grp.label} className="space-y-1">
                      {card.groups.length > 1 && (
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#66685f]">
                          {grp.label}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-sm bg-black/[0.06] border border-black/[0.08] px-2 py-0.5 text-[11px] font-medium text-[#1b1c18]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        /* Neat Editorial Grid Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map((card) => (
            <article
              key={card.id}
              className="p-6 text-[#171815] transition-transform duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: card.tone,
                boxShadow:
                  "0 18px 36px -14px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.6)",
              }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#55574f]">
                {card.num} · {card.category}
              </span>
              <h4 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-[#11120f] leading-snug">
                {card.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#474942]">
                {card.tagline}
              </p>
              <div className="mt-3.5 pt-3 border-t border-black/10 space-y-2.5">
                {card.groups.map((grp) => (
                  <div key={grp.label} className="space-y-1">
                    {card.groups.length > 1 && (
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#66685f]">
                        {grp.label}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {grp.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-sm bg-black/[0.06] border border-black/[0.08] px-2 py-0.5 text-[11px] font-medium text-[#1b1c18]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Scoped Floating Motion & Subtle Matte Paper Texture */}
      <style>{`
        @keyframes paperFloatDrift {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          33% {
            transform: translate3d(0, -7px, 0);
          }
          66% {
            transform: translate3d(0, 4px, 0);
          }
        }
        .paper-card-inner {
          background-image:
            radial-gradient(rgba(0, 0, 0, 0.025) 1px, transparent 0),
            linear-gradient(145deg, rgba(255, 255, 255, 0.35) 0%, rgba(0, 0, 0, 0.04) 100%);
          background-size: 16px 16px, 100% 100%;
          animation-name: paperFloatDrift;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .paper-card-float:hover .paper-card-inner {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .paper-card-inner {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
