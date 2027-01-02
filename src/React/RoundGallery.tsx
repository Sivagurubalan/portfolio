import { useEffect, useRef, useState } from "react";

export interface GalleryProject {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  status: string;
  summary: string;
  image: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
  steps: { label: string; detail: string }[];
  built: string[];
}

interface RoundGalleryProps {
  projects: GalleryProject[];
  baseUrl?: string;
}

export default function RoundGallery({ projects, baseUrl = "" }: RoundGalleryProps) {
  const count = projects.length;
  const stepAngle = 360 / count;

  const [angle, setAngle] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [radius, setRadius] = useState(520);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; startAngle: number } | null>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(285);
      else if (w < 768) setRadius(365);
      else if (w < 1100) setRadius(470);
      else setRadius(590);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  // Normalize active index closest to front (0deg)
  const rawIndex = Math.round(-angle / stepAngle);
  const activeIndex = ((rawIndex % count) + count) % count;
  const activeProject = projects[activeIndex];
  const modalProject = selectedIdx !== null ? projects[selectedIdx] : null;

  const goToIndex = (targetIdx: number) => {
    const currentNorm = ((rawIndex % count) + count) % count;
    let delta = targetIdx - currentNorm;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setAngle(-((rawIndex + delta) * stepAngle));
  };

  const stepBy = (dir: number) => {
    setAngle(-((rawIndex + dir) * stepAngle));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIdx !== null) {
        if (e.key === "Escape") setSelectedIdx(null);
        return;
      }
      if (e.key === "ArrowRight") stepBy(1);
      if (e.key === "ArrowLeft") stepBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawIndex, selectedIdx]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, startAngle: angle };
    movedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setAngle(dragStartRef.current.startAngle + dx * 0.16);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const snapped = Math.round(-angle / stepAngle);
    setAngle(-snapped * stepAngle);
    dragStartRef.current = null;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="rg-shell relative w-full overflow-hidden rounded-[28px] border border-white/[0.08]"
      style={{
        background:
          "linear-gradient(180deg, #050506 0%, #000000 58%, #070709 76%, #020203 100%)",
        color: "#f2f2f0",
      }}
    >
      {/* Overhead Gallery Spotlight Glow */}
      <div
        aria-hidden="true"
        className="rg-spotlight pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] max-w-[110vw] h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 52% 65% at 50% 0%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 45%, transparent 75%)",
        }}
      />

      {/* Subtle Ceiling Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-white/[0.08]"
      />

      {/* Minimal Gallery Header Placard */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 pt-8 sm:pt-10 pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-white/45">
            Round Gallery · Project Archive
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white normal-case">
            Selected Works
          </h2>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
          <span>Drag to walk</span>
          <span className="h-px w-6 bg-white/20" />
          <span className="tabular-nums font-semibold text-white">
            {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* 3D Round Gallery Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative z-10 h-[360px] sm:h-[430px] lg:h-[480px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ perspective: "1550px" }}
      >
        <div
          className="relative w-[240px] sm:w-[320px] lg:w-[380px] aspect-[16/10]"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(${-radius * 0.48}px) rotateY(${angle}deg)`,
            transition: isDragging
              ? "none"
              : "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {projects.map((project, idx) => {
            const itemAngle = idx * stepAngle;
            const isFront = idx === activeIndex;
            const isLogo =
              project.image.includes("scamshield-brand") ||
              project.image.includes("day-to-dech-logo");

            return (
              <button
                key={project.slug}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (movedRef.current) return;
                  if (isFront) setSelectedIdx(idx);
                  else goToIndex(idx);
                }}
                aria-label={`${project.title} — ${isFront ? "inspect details" : "focus frame"}`}
                className="group absolute inset-0 cursor-pointer focus:outline-none"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                {/* Framed Dark Artwork */}
                <div
                  className="relative w-full h-full bg-[#0a0a0c] p-2 sm:p-2.5 transition-all duration-500"
                  style={{
                    border: isFront
                      ? "1px solid rgba(255,255,255,0.28)"
                      : "1px solid rgba(255,255,255,0.09)",
                    boxShadow: isFront
                      ? "0 30px 70px -18px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.06)"
                      : "0 18px 34px -18px rgba(0,0,0,0.85)",
                    opacity: isFront ? 1 : 0.58,
                  }}
                >
                  <div className="w-full h-full overflow-hidden bg-black relative">
                    <img
                      src={`${baseUrl}${project.image}`}
                      alt={project.title}
                      draggable={false}
                      className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.04] ${
                        isLogo ? "object-contain p-4 bg-white" : "object-cover"
                      }`}
                    />
                  </div>
                </div>

                {/* Subtle Floor Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 right-2 top-[calc(100%+10px)] h-20 overflow-hidden"
                  style={{
                    transform: "scaleY(-1)",
                    opacity: isFront ? 0.14 : 0.05,
                    maskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 90%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 90%)",
                  }}
                >
                  <img
                    src={`${baseUrl}${project.image}`}
                    alt=""
                    draggable={false}
                    className={`w-full h-full ${isLogo ? "object-contain p-2 bg-white" : "object-cover"}`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Polished Gallery Floor Seam */}
        <div
          aria-hidden="true"
          className="rg-floor pointer-events-none absolute inset-x-0 bottom-0 h-20 border-t border-white/[0.06]"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,12,0.35) 0%, rgba(0,0,0,0.92) 100%)",
          }}
        />
      </div>

      {/* Centered Active Artwork Placard + Navigation Controls */}
      <div className="relative z-20 px-6 sm:px-10 pt-5 pb-8 sm:pb-10 flex flex-col items-center text-center gap-4">
        <div className="space-y-1.5 max-w-xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
            {activeProject.kicker} · {activeProject.year} · {activeProject.status}
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
            {activeProject.title}
          </h3>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            {activeProject.summary}
          </p>
        </div>

        {/* Gallery Action & Walk Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="size-10 rounded-full border border-white/15 bg-white/[0.03] text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center cursor-pointer"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => setSelectedIdx(activeIndex)}
            className="rg-primary-btn rounded-full bg-white text-black px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-white/85 transition-colors cursor-pointer"
          >
            Inspect Work &amp; Workflow
          </button>

          <a
            href={`${baseUrl}/work/${activeProject.slug}`}
            className="rounded-full border border-white/15 bg-white/[0.03] text-white px-4 py-2.5 text-xs sm:text-sm font-medium hover:border-white/45 transition-colors"
          >
            Case Study ↗
          </a>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="size-10 rounded-full border border-white/15 bg-white/[0.03] text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center cursor-pointer"
          >
            →
          </button>
        </div>

        {/* Minimal Gallery Wall Dots */}
        <div className="flex items-center gap-2 pt-1" role="tablist" aria-label="Select project frame">
          {projects.map((p, idx) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View ${p.title}`}
              onClick={() => goToIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-7 bg-white"
                  : "w-1.5 bg-white/20 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Pure-Dark Artwork Detail Modal (Click active frame / Inspect Work) */}
      {modalProject && (
        <div
          className="fixed inset-0 z-[220] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modalProject.title}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#08080a] text-white border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-5 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                  {modalProject.kicker} · {modalProject.year} · {modalProject.status}
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-white mt-1">
                  {modalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close detail view"
                className="size-9 rounded-full border border-white/15 bg-white/[0.04] text-white hover:bg-white hover:text-black transition-colors shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-black border border-white/10 p-1.5">
              <img
                src={`${baseUrl}${modalProject.image}`}
                alt={modalProject.title}
                className={`w-full h-full rounded-lg ${
                  modalProject.image.includes("scamshield-brand") ||
                  modalProject.image.includes("day-to-dech-logo")
                    ? "object-contain p-6 bg-white"
                    : "object-cover"
                }`}
              />
            </div>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              {modalProject.summary}
            </p>

            {/* Step-by-Step Build Workflow */}
            {modalProject.steps.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-white/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                  Build Workflow
                </p>
                <ol className="space-y-2.5">
                  {modalProject.steps.map((step, i) => (
                    <li key={step.label} className="flex gap-3 text-sm">
                      <span className="font-mono text-xs text-white/40 pt-0.5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{step.label}</p>
                        <p className="text-xs text-white/60 mt-0.5 leading-relaxed">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5">
              {modalProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
              <a
                href={`${baseUrl}/work/${modalProject.slug}`}
                className="rg-primary-btn rounded-full bg-white text-black px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-white/85 transition-colors"
              >
                Open Full Case Study →
              </a>
              {modalProject.liveUrl && (
                <a
                  href={modalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/[0.04] text-white px-4 py-2.5 text-xs sm:text-sm font-medium hover:border-white/45 transition-colors"
                >
                  Live Demo ↗
                </a>
              )}
              {modalProject.codeUrl && (
                <a
                  href={modalProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/[0.04] text-white px-4 py-2.5 text-xs sm:text-sm font-medium hover:border-white/45 transition-colors"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
