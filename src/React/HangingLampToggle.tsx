import { useEffect, useState } from "react";

export default function HangingLampToggle() {
  const [isLight, setIsLight] = useState(false);
  const [tugging, setTugging] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsLight(document.documentElement.getAttribute("data-theme") === "light");
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTugging(true);
    const next = isLight ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore
    }
    setIsLight(next === "light");
    window.setTimeout(() => setTugging(false), 380);
  };

  return (
    <div
      className="fixed right-12 sm:right-[74px] top-0 z-[104] flex flex-col items-center pointer-events-none select-none"
      aria-label="Hanging lamp theme toggle"
    >
      {/* Top Ceiling Cord Mount */}
      <div className="w-3 h-1 rounded-b-full bg-white/25" />

      <button
        type="button"
        onClick={toggleTheme}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
        title={isLight ? "Turn off lamp (Dark mode)" : "Turn on lamp (Light mode)"}
        className="pointer-events-auto group flex flex-col items-center origin-top cursor-pointer focus:outline-none lamp-sway"
        style={{
          transform: tugging ? "translateY(10px)" : "translateY(0)",
          transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {/* Thin Black Hanging Cord */}
        <div
          className="w-[2px] h-14 sm:h-16"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #27272a 0%, #3f3f46 100%)"
              : "linear-gradient(180deg, #52525b 0%, #27272a 100%)",
          }}
        />

        {/* Woven Rope Pendant Shade + Edison Bulb SVG */}
        <div className="relative -mt-1">
          {/* Warm Downward Light Cone (visible in Light Mode) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 w-32 h-36 rounded-full blur-2xl transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(ellipse at 50% 25%, rgba(251,191,36,0.52) 0%, rgba(245,158,11,0.2) 48%, transparent 78%)",
              opacity: isLight ? 1 : 0,
            }}
          />

          <svg
            width="54"
            height="52"
            viewBox="-27 0 54 52"
            className="relative overflow-visible block drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
          >
            <defs>
              <radialGradient id="edisonGlow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor={isLight ? "#fffbeb" : "#d4d4d8"} stopOpacity={isLight ? 1 : 0.35} />
                <stop offset="55%" stopColor={isLight ? "#fbbf24" : "#71717a"} stopOpacity={isLight ? 0.92 : 0.18} />
                <stop offset="100%" stopColor={isLight ? "#d97706" : "#27272a"} stopOpacity={isLight ? 0.45 : 0.05} />
              </radialGradient>
              <linearGradient id="ropeShadeRim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={isLight ? "#92623a" : "#3f3b37"} />
                <stop offset="50%" stopColor={isLight ? "#e6c39a" : "#8b8378"} />
                <stop offset="100%" stopColor={isLight ? "#8a5a32" : "#3a3632"} />
              </linearGradient>
            </defs>

            {/* Lamp Socket Cap */}
            <rect x="-4" y="0" width="8" height="6" rx="2" fill="#1c1c1e" stroke="#52525b" strokeWidth="0.6" />
            <ellipse cx="0" cy="6" rx="8.5" ry="2.2" fill="#27272a" />

            {/* Inner Edison Bulb */}
            <path
              d="M -6,18 C -6,14 -3.5,11 0,11 C 3.5,11 6,14 6,18 C 6,23 5,29 5,32 C 5,35.8 2.8,38.5 0,38.5 C -2.8,38.5 -5,35.8 -5,32 C -5,29 -6,23 -6,18 Z"
              fill="url(#edisonGlow)"
              stroke={isLight ? "#fef3c7" : "rgba(255,255,255,0.22)"}
              strokeWidth="0.8"
            />
            {/* Edison Filament */}
            <path
              d="M -1.8,19 L -1.2,29 L 0,25 L 1.2,29 L 1.8,19"
              fill="none"
              stroke={isLight ? "#fffbeb" : "rgba(255,255,255,0.35)"}
              strokeWidth={isLight ? "1.2" : "0.7"}
              strokeLinecap="round"
            />

            {/* Woven Rope Shade Vertical Strands (matches uploaded pendant lamp) */}
            <g stroke={isLight ? "#dfb98a" : "#756e65"} strokeWidth="1.25" strokeLinecap="round" opacity="0.95">
              {[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10].map((t) => {
                const topX = t * 1.05;
                const botX = t * 2.15;
                return (
                  <line
                    key={t}
                    x1={topX}
                    y1="7"
                    x2={botX}
                    y2="34"
                    stroke={
                      isLight
                        ? Math.abs(t) <= 4
                          ? "#f6dfb8"
                          : "#cfa26d"
                        : Math.abs(t) <= 4
                          ? "#9b9286"
                          : "#5c564f"
                    }
                  />
                );
              })}
            </g>

            {/* Top Woven Rim Band */}
            <path
              d="M -11,7 L 11,7"
              stroke="url(#ropeShadeRim)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Bottom Woven Rim Band */}
            <path
              d="M -22.5,34 L 22.5,34"
              stroke="url(#ropeShadeRim)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Tiny glowing tip when ON */}
            {isLight && (
              <circle cx="0" cy="39.2" r="2.2" fill="#fffbeb" opacity="0.9" />
            )}
          </svg>
        </div>

        {/* Minimal Hover Label */}
        {hovered && (
          <span className="pointer-events-none mt-1 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/90 shadow-lg">
            {isLight ? "Dark" : "Light"}
          </span>
        )}
      </button>

      <style>{`
        @keyframes lampGentleSway {
          0%, 100% { transform: rotate(-1.2deg); }
          50% { transform: rotate(1.2deg); }
        }
        .lamp-sway {
          animation: lampGentleSway 5.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .lamp-sway {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
