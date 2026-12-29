import { useEffect, useState } from "react";

const MODES = [
  { id: "focus", label: "Focus", seconds: 25 * 60 },
  { id: "deep", label: "Deep", seconds: 45 * 60 },
  { id: "break", label: "Break", seconds: 5 * 60 },
] as const;

type ModeId = (typeof MODES)[number]["id"];

export default function LiveFocusTimer() {
  const [mode, setMode] = useState<ModeId>("focus");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const total = MODES.find((m) => m.id === mode)!.seconds;
  const progress = (total - remaining) / total;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const switchMode = (next: ModeId) => {
    setRunning(false);
    setMode(next);
    setRemaining(MODES.find((m) => m.id === next)!.seconds);
  };

  const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");

  return (
    <div className="liquid-glass rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-5 h-full">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--sec-2)]">
            Try It Live
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-white mt-0.5">
            Engineering Focus Timer
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border ${
            running
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
              : "border-white/12 bg-white/[0.04] text-white/55"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              running ? "bg-emerald-400 animate-pulse" : "bg-white/40"
            }`}
          />
          {running ? "Active" : remaining === 0 ? "Done" : "Ready"}
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="flex gap-1.5 rounded-full border border-white/10 bg-black/25 p-1">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMode(m.id)}
              className={`flex-1 rounded-full py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? "bg-[var(--sec)] text-[#0d0e12] shadow-[0_0_16px_rgba(168,85,247,0.4)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* Circular SVG Progress Countdown */}
      <div className="relative mx-auto flex items-center justify-center size-40">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="7"
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="url(#timerGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
          <defs>
            <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
            {mins}:{secs}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45 mt-0.5">
            {mode === "break" ? "Recharge" : "Deep Work"}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (remaining === 0) setRemaining(total);
            setRunning((r) => !r);
          }}
          className="flex-1 rounded-full bg-white text-[#0b0c12] py-2.5 text-xs sm:text-sm font-semibold hover:bg-[var(--sec-2)] transition cursor-pointer"
        >
          {running ? "Pause" : remaining === 0 ? "Restart" : "Start Session"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setRemaining(total);
          }}
          className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-white/80 hover:border-white/35 transition cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
