import { useEffect, useRef, useState } from "react";

interface DockItem {
  label: string;
  href: string;
  external?: boolean;
  icon: "home" | "about" | "stack" | "projects" | "journey" | "contact" | "github" | "linkedin" | "mail";
}

interface MagicDockProps {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  prefix?: string;
}

function DockSvg({ icon }: { icon: DockItem["icon"] }) {
  switch (icon) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      );
    case "stack":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 2 9 5-9 5-9-5 9-5z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 17 9 5 9-5" />
        </svg>
      );
    case "projects":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 8 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </svg>
      );
    case "journey":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="19" r="3" />
          <path d="M9 19h8.5a4.5 4.5 0 0 0 0-9H7a3 3 0 0 1 0-6h11" />
          <circle cx="18" cy="5" r="3" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
          <path d="M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor">
          <path d="M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.11-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      );
  }
}

export default function MagicDock({
  githubUrl,
  linkedinUrl,
  email,
  prefix = "",
}: MagicDockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const itemRefs = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const syncTheme = () => {
      setTheme(
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark"
      );
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const navItems: DockItem[] = [
    { label: "Home", href: `${prefix}#home`, icon: "home" },
    { label: "Stack & AI", href: `${prefix}#stack`, icon: "stack" },
    { label: "Projects", href: `${prefix}#work`, icon: "projects" },
    { label: "Journey", href: `${prefix}#journey`, icon: "journey" },
    { label: "Contact", href: `${prefix}#contact`, icon: "contact" },
  ];

  const socialItems: DockItem[] = [
    githubUrl ? { label: "GitHub", href: githubUrl, external: true, icon: "github" } : null,
    linkedinUrl ? { label: "LinkedIn", href: linkedinUrl, external: true, icon: "linkedin" } : null,
    { label: "Email", href: `mailto:${email}`, external: true, icon: "mail" },
  ].filter(Boolean) as DockItem[];

  const getScale = (index: number) => {
    if (mouseX === null) return 1;
    const el = itemRefs.current[index];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - center);
    const maxDist = 110;
    if (dist > maxDist) return 1;
    return 1 + (1 - dist / maxDist) * 0.42;
  };

  let idx = 0;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 sm:bottom-4 z-[100] flex justify-center px-2 sm:px-3">
      <nav
        aria-label="Floating Dock Navigation"
        onMouseMove={(e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            setMouseX(e.clientX);
          }
        }}
        onMouseLeave={() => setMouseX(null)}
        className="liquid-glass pointer-events-auto flex items-end gap-1 sm:gap-2 max-w-[calc(100vw-1rem)] rounded-full px-2 sm:px-3 py-1.5 sm:py-2"
      >
        {navItems.map((item) => {
          const i = idx++;
          const scale = getScale(i);
          return (
            <a
              key={item.label}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              href={item.href}
              aria-label={item.label}
              style={{
                transform: `scale(${scale.toFixed(3)}) translateY(${((1 - scale) * 14).toFixed(1)}px)`,
                transformOrigin: "bottom center",
                transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="group relative flex items-center justify-center size-9 sm:size-10 rounded-full border border-white/10 bg-[#1e1f29]/90 text-white/75 hover:text-[var(--sec-2)] hover:border-[var(--sec)]/60 hover:bg-[#252736] transition-colors shrink-0"
            >
              <DockSvg icon={item.icon} />
              <span className="hidden sm:block pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-lg border border-white/10 bg-[#121316] px-2.5 py-1 text-[11px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                {item.label}
              </span>
            </a>
          );
        })}

        <span className="mx-0.5 h-6 w-px bg-white/12 self-center" aria-hidden="true" />

        {socialItems.map((item) => {
          const i = idx++;
          const scale = getScale(i);
          return (
            <a
              key={item.label}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              style={{
                transform: `scale(${scale.toFixed(3)}) translateY(${((1 - scale) * 14).toFixed(1)}px)`,
                transformOrigin: "bottom center",
                transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="group relative flex items-center justify-center size-9 sm:size-10 rounded-full border border-white/10 bg-[#1e1f29]/90 text-white/75 hover:text-[var(--sec-2)] hover:border-[var(--sec)]/60 hover:bg-[#252736] transition-colors shrink-0"
            >
              <DockSvg icon={item.icon} />
              <span className="hidden sm:block pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-lg border border-white/10 bg-[#121316] px-2.5 py-1 text-[11px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                {item.label}
              </span>
            </a>
          );
        })}

        <span className="mx-0.5 h-6 w-px bg-white/12 self-center" aria-hidden="true" />

        {(() => {
          const i = idx++;
          const scale = getScale(i);
          return (
            <button
              type="button"
              onClick={toggleTheme}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "light"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              style={{
                transform: `scale(${scale.toFixed(3)}) translateY(${((1 - scale) * 14).toFixed(1)}px)`,
                transformOrigin: "bottom center",
                transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="dock-theme-btn group relative flex items-center justify-center size-9 sm:size-10 rounded-full border border-white/10 bg-[#1e1f29]/90 text-white/80 hover:text-[var(--sec-2)] hover:border-[var(--sec)]/60 hover:bg-[#252736] transition-colors shrink-0 cursor-pointer"
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
              <span className="hidden sm:block pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-lg border border-white/10 bg-[#121316] px-2.5 py-1 text-[11px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </span>
            </button>
          );
        })()}
      </nav>
    </div>
  );
}
