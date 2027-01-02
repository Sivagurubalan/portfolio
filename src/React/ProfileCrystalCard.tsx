import { useEffect, useRef, useState } from "react";

export interface CrystalProject {
  slug: string;
  title: string;
  image: string;
  tech: string[];
  summary: string;
}

interface ProfileCrystalCardProps {
  avatar: string;
  name: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  projects: CrystalProject[];
  baseUrl?: string;
}

const ECOSYSTEM = [
  {
    id: "web",
    title: "Web Dev",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
    float: "crystalFloatA 6.4s ease-in-out infinite",
    delay: "0.08s",
    radius: "18px 12px 20px 14px",
  },
  {
    id: "mobile",
    title: "Mobile & PWA",
    items: ["Capacitor", "PWA", "Mobile UI/UX", "API Integration", "OAuth 2.0"],
    float: "crystalFloatB 7.2s ease-in-out infinite",
    delay: "0.14s",
    radius: "14px 20px 12px 18px",
  },
  {
    id: "backend",
    title: "Backend & DB",
    items: ["Node.js", "Express", "Python", "Supabase", "Firebase", "MySQL"],
    float: "crystalFloatC 6.9s ease-in-out infinite",
    delay: "0.2s",
    radius: "20px 14px 16px 12px",
  },
  {
    id: "ai",
    title: "AI Systems",
    items: ["Gemini API", "Prompt Eng.", "AI Apps", "scikit-learn", "ML Basics"],
    float: "crystalFloatA 7.8s ease-in-out infinite",
    delay: "0.26s",
    radius: "14px 18px 18px 12px",
  },
  {
    id: "robotics",
    title: "Robotics & IoT",
    items: ["ESP32", "ESP8266", "Arduino", "Sensors", "Motor Drivers"],
    float: "crystalFloatB 6.6s ease-in-out infinite",
    delay: "0.32s",
    radius: "18px 14px 14px 20px",
  },
  {
    id: "tools",
    title: "Tools & Cloud",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Cloudflare"],
    float: "crystalFloatC 7.5s ease-in-out infinite",
    delay: "0.38s",
    radius: "12px 20px 18px 14px",
  },
];

export default function ProfileCrystalCard({
  avatar,
  name,
  githubUrl,
  linkedinUrl,
  email,
  projects,
  baseUrl = "",
}: ProfileCrystalCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && flipped) setFlipped(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const toggleFlip = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e && (e.target as HTMLElement).closest("a")) return;
    setFlipped((prev) => !prev);
  };

  const featuredThree = projects.slice(0, 3);

  return (
    <div className="crystal-stage relative w-full max-w-[350px] sm:max-w-[395px] lg:max-w-[425px] aspect-[4/5] mx-auto">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full h-full relative"
        style={{ perspective: "1600px" }}
      >
        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? "Show front profile portrait"
              : "Flip card to open Pure Dark Crystal Liquid Developer Universe"
          }
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleFlip(e);
            }
          }}
          className="crystal-flipper relative w-full h-full cursor-pointer focus:outline-none"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${flipped ? 180 : 0}deg) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transition: "transform 0.95s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* ================= FRONT SIDE — Portrait Card ================= */}
          <div
            className="crystal-face absolute inset-0 rounded-[26px] overflow-hidden border border-white/15 bg-[#050608] p-2 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.98)]"
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black">
              <img
                src={avatar}
                alt={`${name} — Robotics & Automation Engineer`}
                className="w-full h-full object-cover object-[50%_15%]"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width="768"
                height="1024"
              />
              {/* Subtle Obsidian Vignette & Blue Edge Glint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(125,211,252,0.12), transparent 55%), linear-gradient(to top, rgba(0,0,0,0.84) 0%, transparent 42%)`,
                }}
              />

              {/* Subtle Bottom Front Label & Flip Cue */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <div className="rounded-full border border-white/15 bg-black/75 backdrop-blur-md px-3 py-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/90">
                    {name}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.22)]">
                  <span>Flip</span>
                  <span aria-hidden="true">↻</span>
                </span>
              </div>
            </div>
          </div>

          {/* ================= BACK SIDE — PURE DARK CRYSTAL LIQUID UNIVERSE ================= */}
          <div
            className={`crystal-face crystal-back absolute inset-0 rounded-[26px] overflow-hidden border border-sky-300/20 bg-black p-3 sm:p-3.5 text-white ${
              flipped ? "is-flipped" : ""
            }`}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background:
                "radial-gradient(ellipse 70% 55% at 50% 10%, rgba(14,165,233,0.10) 0%, #030507 52%, #000000 100%)",
              boxShadow:
                "inset 0 0 42px rgba(56,189,248,0.08), inset 0 1px 0 rgba(186,230,253,0.24), 0 32px 80px -20px rgba(0,0,0,1)",
            }}
          >
            {/* Dynamic Cursor-Following Crystal Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(280px circle at ${100 - tilt.mx}% ${tilt.my}%, rgba(56,189,248,0.13), rgba(14,165,233,0.04) 40%, transparent 72%)`,
              }}
            />

            {/* Subtle Caustic Light Sweep Layer */}
            <div aria-hidden="true" className="crystal-caustic pointer-events-none absolute inset-0" />

            {/* Scrollable Inner Crystal Universe */}
            <div className="crystal-scroll relative z-10 h-full overflow-y-auto pr-0.5 space-y-2.5">
              {/* Top Bar + Flip Back Button */}
              <div className="flex items-center justify-between gap-2 pb-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/[0.06] px-2.5 py-0.5">
                  <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-sky-200/90">
                    Crystal Universe
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFlipped(false);
                  }}
                  aria-label="Flip back to photo"
                  className="rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-sky-100 hover:border-sky-300/50 transition-colors cursor-pointer"
                >
                  Photo ↺
                </button>
              </div>

              {/* Central Liquid-Crystal Identity Capsule */}
              <div className="liquid-crystal-frame p-2.5 text-center" style={{ borderRadius: "18px 14px 20px 14px" }}>
                <p className="font-mono text-[8px] uppercase tracking-[0.28em] text-sky-300/85">
                  Developer Mindset
                </p>
                <h3 className="mt-0.5 text-[13px] font-bold tracking-[0.06em] text-white">
                  BUILD. INNOVATE. SOLVE.
                </h3>
                <p className="mt-0.5 text-[10px] leading-snug text-slate-300/85">
                  Turning creative ideas into functional digital experiences.
                </p>
              </div>

              {/* 6 Independent Floating Liquid-Crystal Development Frames */}
              <div className="grid grid-cols-2 gap-2">
                {ECOSYSTEM.map((cat) => (
                  <div
                    key={cat.id}
                    className="liquid-crystal-frame crystal-stagger p-2"
                    style={{
                      borderRadius: cat.radius,
                      animation: flipped ? cat.float : "none",
                      transitionDelay: cat.delay,
                    }}
                  >
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-sky-300/90 mb-1">
                      {cat.title}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-sky-200/15 bg-sky-400/[0.06] px-1.5 py-[1px] text-[8.5px] text-slate-100/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* 3 Miniature Liquid-Crystal Featured Project Enclosures */}
              <div className="space-y-1.5 pt-0.5">
                <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-sky-300/80 px-0.5">
                  Featured Builds
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {featuredThree.map((proj) => {
                    const isLogo =
                      proj.image.includes("scamshield-brand") ||
                      proj.image.includes("day-to-dech-logo");
                    return (
                      <a
                        key={proj.slug}
                        href={`${baseUrl}/work/${proj.slug}`}
                        className="liquid-crystal-frame group block p-1.5 hover:border-sky-300/50 transition-colors"
                        style={{ borderRadius: "14px" }}
                      >
                        <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-black/90 mb-1">
                          <img
                            src={`${baseUrl}${proj.image}`}
                            alt={proj.title}
                            className={`w-full h-full ${
                              isLogo ? "object-contain p-1 bg-white" : "object-cover"
                            }`}
                          />
                        </div>
                        <p className="text-[8.5px] font-semibold text-white truncate leading-tight">
                          {proj.title}
                        </p>
                        <p className="text-[7.5px] text-sky-200/70 truncate">
                          {proj.tech.slice(0, 2).join(" · ")}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Connect With Me Crystal Capsule */}
              <div
                className="liquid-crystal-frame flex items-center justify-between gap-2 px-2.5 py-2"
                style={{ borderRadius: "999px" }}
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-sky-200/80">
                  Connect
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-sky-200/20 bg-sky-400/[0.08] px-2 py-0.5 text-[8.5px] text-white hover:border-sky-300/60 transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-sky-200/20 bg-sky-400/[0.08] px-2 py-0.5 text-[8.5px] text-white hover:border-sky-300/60 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="rounded-full border border-sky-200/20 bg-sky-400/[0.08] px-2 py-0.5 text-[8.5px] text-white hover:border-sky-300/60 transition-colors"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .crystal-scroll::-webkit-scrollbar {
          width: 3px;
        }
        .crystal-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .crystal-scroll::-webkit-scrollbar-thumb {
          background: rgba(125, 211, 252, 0.25);
          border-radius: 999px;
        }

        /* Liquid-Filled Crystal Glass Enclosure */
        .liquid-crystal-frame {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            145deg,
            rgba(186, 230, 253, 0.085) 0%,
            rgba(14, 165, 233, 0.03) 48%,
            rgba(2, 6, 14, 0.68) 100%
          );
          border: 1px solid rgba(125, 211, 252, 0.22);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow:
            inset 0 1px 0 rgba(224, 242, 254, 0.28),
            inset 0 -10px 20px rgba(14, 165, 233, 0.06),
            0 10px 24px -10px rgba(0, 0, 0, 0.9);
          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            transform 0.35s ease;
        }

        .liquid-crystal-frame::after {
          content: "";
          position: absolute;
          inset: -60%;
          pointer-events: none;
          background: linear-gradient(
            120deg,
            transparent 40%,
            rgba(186, 230, 253, 0.14) 50%,
            transparent 60%
          );
          animation: crystalLiquidSweep 8.5s ease-in-out infinite;
        }

        .liquid-crystal-frame:hover {
          border-color: rgba(125, 211, 252, 0.55);
          box-shadow:
            inset 0 1px 0 rgba(224, 242, 254, 0.42),
            inset 0 -8px 20px rgba(56, 189, 248, 0.14),
            0 0 22px -6px rgba(56, 189, 248, 0.38);
        }

        .crystal-caustic {
          background:
            radial-gradient(ellipse 45% 28% at 25% 32%, rgba(56, 189, 248, 0.09), transparent 70%),
            radial-gradient(ellipse 38% 24% at 78% 72%, rgba(14, 165, 233, 0.08), transparent 70%);
          animation: causticDrift 11s ease-in-out infinite alternate;
        }

        .crystal-back .crystal-stagger {
          opacity: 0;
          transform: translate3d(0, 10px, 0) scale(0.96);
          transition:
            opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .crystal-back.is-flipped .crystal-stagger {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }

        @keyframes crystalFloatA {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -3.5px, 0); }
        }
        @keyframes crystalFloatB {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(2px, 3px, 0); }
        }
        @keyframes crystalFloatC {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-2px, -2.5px, 0); }
        }
        @keyframes crystalLiquidSweep {
          0%, 60%, 100% { transform: translate3d(-35%, -10%, 0); }
          30% { transform: translate3d(35%, 10%, 0); }
        }
        @keyframes causticDrift {
          0% { transform: translate3d(-6px, -4px, 0) scale(1); }
          100% { transform: translate3d(6px, 5px, 0) scale(1.06); }
        }

        @media (prefers-reduced-motion: reduce) {
          .liquid-crystal-frame,
          .liquid-crystal-frame::after,
          .crystal-caustic {
            animation: none !important;
          }
          .crystal-flipper {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
