import { useEffect, useMemo, useRef, useState } from "react";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  action: () => void;
}

interface CommandMenuProps {
  projects: { title: string; slug: string; kicker: string }[];
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export default function CommandMenu({
  projects,
  githubUrl,
  linkedinUrl,
  email,
}: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-menu", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-menu", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const jump = (href: string) => {
    setOpen(false);
    if (href.startsWith("http") || href.startsWith("mailto:")) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = href;
    }
  };

  const toggleTheme = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore
    }
    setOpen(false);
  };

  const toggleRecruiter = () => {
    const active = document.documentElement.toggleAttribute("data-recruiter");
    window.dispatchEvent(new CustomEvent("recruiter-mode-change", { detail: active }));
    setOpen(false);
  };

  const commands = useMemo<CommandItem[]>(() => {
    return [
      { id: "home", label: "Go to Home", hint: "#home", group: "Navigate", action: () => jump("#home") },
      { id: "about", label: "About Me", hint: "#about", group: "Navigate", action: () => jump("#about") },
      { id: "stack", label: "Technology Universe & Stack", hint: "#stack", group: "Navigate", action: () => jump("#stack") },
      { id: "work", label: "Cinematic Projects", hint: "#work", group: "Navigate", action: () => jump("#work") },
      { id: "recognition", label: "Recognition & Award", hint: "#achievements", group: "Navigate", action: () => jump("#achievements") },
      { id: "journey", label: "Engineering Journey", hint: "#journey", group: "Navigate", action: () => jump("#journey") },
      { id: "contact", label: "Contact Me", hint: "#contact", group: "Navigate", action: () => jump("#contact") },
      { id: "recruiter", label: "Toggle Recruiter Mode", hint: "Condensed view", group: "Actions", action: toggleRecruiter },
      { id: "theme", label: "Toggle Light / Dark Mode", hint: "Theme", group: "Actions", action: toggleTheme },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        label: p.title,
        hint: p.kicker,
        group: "Projects",
        action: () => jump(`/work/${p.slug}`),
      })),
      ...(githubUrl ? [{ id: "gh", label: "Open GitHub", hint: "External", group: "Connect", action: () => jump(githubUrl) }] : []),
      ...(linkedinUrl ? [{ id: "li", label: "Open LinkedIn", hint: "External", group: "Connect", action: () => jump(linkedinUrl) }] : []),
      { id: "mail", label: "Send Direct Email", hint: email, group: "Connect", action: () => jump(`mailto:${email}`) },
    ];
  }, [projects, githubUrl, linkedinUrl, email]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
    >
      <div
        className="w-full max-w-lg rounded-[24px] border border-white/15 bg-[#0e1017]/95 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <span className="font-mono text-xs text-[var(--sec-2)]">⌘K</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, section, theme, or recruiter mode..."
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md border border-white/12 px-2 py-0.5 text-[10px] font-mono text-white/50 hover:text-white cursor-pointer"
          >
            ESC
          </button>
        </div>

        <ul className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-white/45">
              No matching commands found.
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.action}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 hover:bg-white/[0.08] hover:text-white transition cursor-pointer"
                >
                  <span className="font-medium truncate">{item.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 shrink-0">
                    {item.hint}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
