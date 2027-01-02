import { useEffect, useRef, useState } from "react";

export default function PullRopeTop() {
  const [pull, setPull] = useState(0); // extra pull stretch in px (0..78)
  const [dragging, setDragging] = useState(false);
  const [releasing, setReleasing] = useState(false);
  const [triggered, setTriggered] = useState(false);
  const [hint, setHint] = useState(false);

  const startYRef = useRef<number | null>(null);
  const movedRef = useRef(false);
  const releaseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
    };
  }, []);

  const triggerPullAndScrollTop = () => {
    setReleasing(false);
    setTriggered(true);
    setPull(64);

    // Snap back with elastic spring release, then scroll smoothly to the first page
    if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = window.setTimeout(() => {
      setReleasing(true);
      setPull(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
      releaseTimerRef.current = window.setTimeout(() => {
        setTriggered(false);
        setReleasing(false);
      }, 650);
    }, 170);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    startYRef.current = e.clientY;
    movedRef.current = false;
    setDragging(true);
    setReleasing(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    if (Math.abs(dy) > 4) movedRef.current = true;
    // Soft rubbery resistance past 0
    const clamped = Math.max(0, Math.min(82, dy * 0.85));
    setPull(clamped);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startYRef.current === null) return;
    const draggedEnough = pull >= 28;
    const wasTap = !movedRef.current;

    startYRef.current = null;
    setDragging(false);

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (wasTap) {
      triggerPullAndScrollTop();
    } else if (draggedEnough) {
      setReleasing(true);
      setTriggered(true);
      setPull(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = window.setTimeout(() => {
        setTriggered(false);
        setReleasing(false);
      }, 650);
    } else {
      setReleasing(true);
      setPull(0);
      if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = window.setTimeout(() => setReleasing(false), 500);
    }
  };

  const baseHeight = 112;
  const ropeHeight = baseHeight + pull;

  return (
    <div
      className="fixed right-3 sm:right-6 top-0 z-[105] flex flex-col items-center pointer-events-none select-none"
      aria-label="Pull rope to return to top"
    >
      {/* Subtle Top-Right Anchor Grommet */}
      <div className="w-4 h-1.5 rounded-b-full bg-white/30 border-x border-b border-white/25" />

      {/* Hanging Twisted White Braided Rope */}
      <div
        className="pull-rope-sway flex flex-col items-center origin-top"
        style={{
          animationPlayState: dragging || triggered ? "paused" : "running",
        }}
      >
        <svg
          width="24"
          height={ropeHeight}
          viewBox={`0 0 24 ${ropeHeight}`}
          className="overflow-visible block"
          style={{
            transition: dragging
              ? "none"
              : releasing
                ? "height 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)"
                : "height 0.16s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <defs>
            <linearGradient id="topRopeBody" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a8a8a2" />
              <stop offset="45%" stopColor="#f2f2ee" />
              <stop offset="75%" stopColor="#d8d8d3" />
              <stop offset="100%" stopColor="#8c8c86" />
            </linearGradient>
          </defs>

          {/* Outer dark rim */}
          <line
            x1="12"
            y1="0"
            x2="12"
            y2={ropeHeight}
            stroke="#4c4c47"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          {/* Main off-white cotton body */}
          <line
            x1="12"
            y1="0"
            x2="12"
            y2={ropeHeight}
            stroke="url(#topRopeBody)"
            strokeWidth="6.8"
            strokeLinecap="round"
          />
          {/* Twisted diagonal braid grooves */}
          <line
            x1="12"
            y1="0"
            x2="12"
            y2={ropeHeight}
            stroke="#6e6e68"
            strokeWidth="6.8"
            strokeDasharray="2.2 7.2"
            strokeOpacity="0.6"
          />
          {/* Raised white twist shine */}
          <line
            x1="11.2"
            y1="0"
            x2="11.2"
            y2={ropeHeight}
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="4.2 5.2"
            strokeDashoffset="2"
            strokeOpacity="0.88"
          />
        </svg>

        {/* Interactive Tied Knot & Frayed Tassel Handle */}
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerEnter={() => setHint(true)}
          onPointerLeave={() => setHint(false)}
          aria-label="Pull and release rope to scroll to top"
          title="Pull & release to go to top"
          className="pointer-events-auto relative -mt-1.5 group cursor-grab active:cursor-grabbing focus:outline-none touch-none"
        >
          <svg
            width="34"
            height="42"
            viewBox="-17 -8 34 42"
            className="overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.8)] transition-transform duration-200 group-hover:scale-110"
          >
            {/* Frayed cotton tassel */}
            <g stroke="#e8e8e4" strokeLinecap="round">
              <path d="M-2,6 Q-7,15 -9,24" strokeWidth="1.6" />
              <path d="M-1,6 Q-4,16 -5,26" strokeWidth="1.5" />
              <path d="M0,6 Q-1,16 -1,27" strokeWidth="1.8" />
              <path d="M1,6 Q2,16 3,26" strokeWidth="1.5" />
              <path d="M2,6 Q5,15 7,25" strokeWidth="1.6" />
              <path d="M3,6 Q7,14 10,23" strokeWidth="1.3" strokeOpacity="0.85" />
            </g>
            <g stroke="#9b9b95" strokeLinecap="round" strokeWidth="0.9" strokeOpacity="0.6">
              <path d="M-3,7 Q-6,15 -7,22" />
              <path d="M0,7 Q1,15 1,24" />
              <path d="M3,7 Q5,14 8,21" />
            </g>
            {/* Tied knot coils */}
            <ellipse cx="0" cy="0" rx="7.6" ry="5.2" fill="#d8d8d3" stroke="#5f5f59" strokeWidth="1" />
            <path d="M-6,-2.2 C-2,-5.8 3,-5.8 6,-1.6" stroke="#f8f8f5" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M-6.4,1.6 C-2,4.8 3,4.8 6.4,1" stroke="#a6a69f" strokeWidth="2" strokeLinecap="round" />
            <path d="M-3,-4.4 C0,-1 2,2 4.6,4.4" stroke="#6f6f69" strokeWidth="1.2" strokeLinecap="round" />
            <ellipse cx="-1.5" cy="-1.2" rx="3.5" ry="2.2" fill="#f5f5f2" opacity="0.85" />
          </svg>

          {/* Subtle Tooltip on Hover / Pull */}
          {(hint || dragging || triggered) && (
            <span className="pointer-events-none absolute right-full mr-2 top-1 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/90 shadow-lg">
              {triggered ? "Top ↑" : pull >= 28 ? "Release ↑" : "Pull ↑"}
            </span>
          )}
        </button>
      </div>

      <style>{`
        @keyframes ropeGentleSway {
          0%, 100% { transform: rotate(-1.6deg); }
          50% { transform: rotate(1.6deg); }
        }
        .pull-rope-sway {
          animation: ropeGentleSway 4.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pull-rope-sway {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
