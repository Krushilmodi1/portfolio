import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Home,
  Layers,
  Menu,
  Monitor,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";
import { RESUME_VIEW_URL } from "../data/coreProfile";
import { unlockAllSections } from "../utils/sectionEvents";
import MiloMascot from "./MiloMascot";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ACCENT_PRESETS = [
  { id: "glacier", label: "Alpine Blue", swatch: "#1d5d8c" },
  { id: "alpine-teal", label: "Ocean Teal", swatch: "#0f766e" },
  { id: "graphite-blue", label: "Deep Slate", swatch: "#274c77" },
];

export default function Navbar({
  themePref,
  onSetThemePref,
  accent,
  onSetAccent,
  reducedFx,
  onToggleReducedFx,
  isCaseStudy,
  onGoHome,
  onOpenSearch,
  onOpenMilo,
}) {
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ width: 0, left: 0, opacity: 0 });

  const settingsRef = useRef(null);
  const navTrackRef = useRef(null);
  const navBtnRefs = useRef({});

  useEffect(() => {
    if (isCaseStudy) {
      setActiveId("projects");
      return undefined;
    }
    const attachObserver = () => {
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      if (!sections.length) return undefined;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveId(visible[0].target.id);
          }
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
      );

      sections.forEach((s) => observer.observe(s));
      return observer;
    };

    let currentObserver = attachObserver();
    const reattach = () => {
      currentObserver?.disconnect();
      currentObserver = attachObserver();
    };
    window.addEventListener("portfolio:section-mounted", reattach);
    return () => {
      currentObserver?.disconnect();
      window.removeEventListener("portfolio:section-mounted", reattach);
    };
  }, [isCaseStudy]);

  const updateIndicator = () => {
    if (typeof window !== "undefined" && !window.matchMedia("(min-width: 1024px)").matches) return;
    const track = navTrackRef.current;
    const btn = navBtnRefs.current[activeId];
    if (!track || !btn) return;
    const width = btn.offsetWidth;
    const left = btn.offsetLeft;
    setPillStyle({ width, left, opacity: 1 });
  };

  useEffect(() => {
    if (typeof window !== "undefined" && !window.matchMedia("(min-width: 1024px)").matches) {
      return undefined;
    }
    const raf = requestAnimationFrame(updateIndicator);
    const onResize = () => requestAnimationFrame(updateIndicator);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, isCaseStudy]);

  useEffect(() => {
    if (!settingsOpen) return undefined;
    const onDown = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [settingsOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    setActiveId(id);
    if (isCaseStudy) {
      onGoHome(id);
      return;
    }
    unlockAllSections();
    const attempt = (tries = 0) => {
      const target = document.getElementById(id);
      const pending = document.querySelectorAll('[data-deferred="true"]').length;
      if (target && ((pending === 0 && !target.dataset.deferred) || tries >= 30)) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }
      setTimeout(() => attempt(tries + 1), 60);
    };
    attempt();
  };

  return (
    <>
      <header className="fixed top-2.5 sm:top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2.5 pointer-events-auto glass-nav-capsule rounded-full px-3 sm:px-4 h-12 sm:h-14">
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 text-left rounded-full px-2 py-1 hover:bg-[var(--accent-soft)] transition shrink-0"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--accent-strong)] text-white dark:text-[#06101a] text-xs font-bold flex items-center justify-center shadow-sm">
              KM
            </span>
            <span className="font-semibold text-xs sm:text-sm tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              Krushil Modi
            </span>
          </button>

          {/* Desktop Navigation — Fluid Sliding Capsule Indicator */}
          <nav
            ref={navTrackRef}
            aria-label="Primary navigation"
            className="hidden lg:flex relative items-center gap-0.5 px-1 py-1 rounded-full bg-[var(--bg-glass-subtle)] border border-[var(--border-subtle)]"
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full border pointer-events-none transition-[transform,width,opacity] duration-300"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.opacity,
                backgroundColor: "var(--nav-pill)",
                borderColor: "var(--nav-pill-border)",
                transitionTimingFunction: "cubic-bezier(0.22, 1.15, 0.36, 1)",
              }}
            />

            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    navBtnRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "text-[var(--accent-strong)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls (no duplicate desktop hamburger) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0" ref={settingsRef}>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search (Ctrl+K)"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bubble-btn whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[var(--accent-strong)]" aria-hidden="true" />
              <span className="text-[var(--text-secondary)]">Search</span>
              <kbd className="hidden xl:inline text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                Ctrl K
              </kbd>
            </button>

            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bubble-btn whitespace-nowrap text-[var(--text-primary)]"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--accent-strong)]" aria-hidden="true" />
              <span>Resume</span>
            </a>

            {/* Appearance Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((prev) => !prev)}
                aria-label="Appearance settings"
                aria-expanded={settingsOpen}
                className="bubble-btn w-8 h-8 sm:w-9 sm:h-9"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              </button>

              {settingsOpen && (
                <div
                  role="dialog"
                  aria-label="Theme and display preferences"
                  className="glass-popover absolute right-0 mt-3 w-72 rounded-3xl p-4 shadow-2xl space-y-4 z-50"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Appearance
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                      {[
                        { id: "system", label: "System", Icon: Monitor },
                        { id: "light", label: "Light", Icon: Sun },
                        { id: "dark", label: "Dark", Icon: Moon },
                      ].map((mode) => {
                        const selected = themePref === mode.id;
                        const Icon = mode.Icon;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => onSetThemePref(mode.id)}
                            className={`flex items-center justify-center gap-1 py-1.5 rounded-xl text-xs font-semibold transition ${
                              selected
                                ? "bg-[var(--bg-elevated)] text-[var(--accent-strong)] shadow-sm"
                                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{mode.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Accent Tint
                    </div>
                    <div className="flex items-center gap-2">
                      {ACCENT_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => onSetAccent(preset.id)}
                          aria-label={preset.label}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-medium border transition ${
                            accent === preset.id
                              ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: preset.swatch }}
                          />
                          <span>{preset.label.split(" ")[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                    <div>
                      <div className="text-xs font-semibold text-[var(--text-primary)]">
                        Reduced Transparency
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Solid surface contrast
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={reducedFx}
                      onClick={onToggleReducedFx}
                      className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                        reducedFx ? "bg-[var(--accent-strong)]" : "bg-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          reducedFx ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile/Tablet Menu Button ONLY (< lg) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="lg:hidden bubble-btn w-8 h-8 sm:w-9 sm:h-9"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden mt-2.5 max-w-md ml-auto glass-popover rounded-3xl p-3 space-y-1 pointer-events-auto shadow-2xl">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition ${
                    activeId === item.id
                      ? "bg-[var(--nav-pill)] text-[var(--accent-strong)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-semibold bg-[var(--bg-secondary)] text-[var(--text-primary)]"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Search</span>
              </button>

              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-semibold bg-[var(--accent-strong)] text-white dark:text-[#06101a]"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* One-Handed Mobile Floating Bottom Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-3 inset-x-0 z-30 flex justify-center px-4 pointer-events-none"
      >
        <div className="pointer-events-auto glass-nav-capsule rounded-full px-2 py-1.5 flex items-center gap-1 shadow-xl">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              activeId === "home"
                ? "bg-[var(--nav-pill)] text-[var(--accent-strong)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              activeId === "projects"
                ? "bg-[var(--nav-pill)] text-[var(--accent-strong)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenMilo}
            aria-label="Ask Milo companion"
            className="inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-strong)] text-white dark:text-[#06101a] whitespace-nowrap shadow-sm"
          >
            <MiloMascot mood="happy" size={22} />
            <span>Milo</span>
          </button>
        </div>
      </nav>
    </>
  );
}
