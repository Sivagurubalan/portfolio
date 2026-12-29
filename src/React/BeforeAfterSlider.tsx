import { useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  afterImage: string;
  title?: string;
  caption?: string;
}

export default function BeforeAfterSlider({
  beforeLabel = "V1 · Early Wireframe",
  afterLabel = "V3 · Final 3D Build",
  afterImage,
  title = "ScamShield AI — Evolution",
  caption = "Drag the handle to compare the initial low-fidelity concept wireframe against the final Liquid Glass 3D presentation.",
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updatePos = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, next)));
  };

  return (
    <div className="liquid-glass rounded-[24px] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--sec-2)]">
            Interactive Comparison
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-white mt-0.5">
            {title}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-white/45">
          {Math.round(pos)}% revealed
        </span>
      </div>

      {/* Drag Comparison Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison slider"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
          if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
        }}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updatePos(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updatePos(e.clientX);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/12 bg-[#090a10] cursor-ew-resize select-none touch-none"
      >
        {/* AFTER Layer (Final High-Res 3D Visual) */}
        <img
          src={afterImage}
          alt={afterLabel}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* BEFORE Layer (Blueprint Wireframe Sketch, clipped cleanly) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <div className="w-full h-full bg-[#0d111a] flex flex-col justify-between p-5 sm:p-8"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-2.5 w-20 rounded bg-slate-500/40" />
                <span className="h-2.5 w-10 rounded bg-slate-500/25" />
              </div>
              <span className="font-mono text-[10px] text-slate-400/80 border border-slate-500/30 rounded px-2 py-0.5">
                SKETCH.WIREFRAME
              </span>
            </div>
            <div className="grid grid-cols-12 gap-4 items-center my-auto">
              <div className="col-span-7 space-y-3">
                <div className="h-5 w-3/4 rounded border border-dashed border-slate-400/40 bg-slate-500/15" />
                <div className="h-3 w-full rounded bg-slate-500/20" />
                <div className="h-3 w-5/6 rounded bg-slate-500/15" />
                <div className="flex gap-2 pt-2">
                  <div className="h-7 w-24 rounded-full border border-slate-400/40 bg-slate-400/10" />
                  <div className="h-7 w-20 rounded-full border border-dashed border-slate-500/40" />
                </div>
              </div>
              <div className="col-span-5 aspect-square max-h-40 rounded-2xl border-2 border-dashed border-slate-400/40 flex items-center justify-center">
                <span className="font-mono text-[10px] text-slate-400/70">[SHIELD_NODE]</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>INPUT → MODEL → VERDICT</span>
              <span>LOW-FI DRAFT</span>
            </div>
          </div>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-[var(--sec)]/45 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#e9d5ff] backdrop-blur-md">
          {afterLabel}
        </span>

        {/* Divider Line & Draggable Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/85 shadow-[0_0_16px_rgba(168,85,247,0.85)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full border border-white/50 bg-[#12131c]/90 backdrop-blur-md flex items-center justify-center text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] text-xs font-bold">
            ⇆
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--white-icon)]">
        {caption}
      </p>
    </div>
  );
}
