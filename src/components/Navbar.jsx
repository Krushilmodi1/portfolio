import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Menu,
  Monitor,
  Moon,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { RESUME_VIEW_URL } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "pipeline", label: "Data Pipeline" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ACCENT_OPTIONS = [
  { id: "glacier", label: "Glacier", dot: "#5b92b8" },
  { id: "emerald", label: "Mint", dot: "#14b8a6" },
  { id: "cobalt", label: "Cobalt", dot: "#376de8" },
];

export default function Navbar({
  activeSection,
  themePref,
  onSetThemePref,
  accent,
  onSetAccent,
  reducedFx,
  onToggleReducedFx,
  onResetAppearance,
  onNavigateSection,
  onOpenSearch,
  onOpenAssistant,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navTrackRef = useRef(null);
  const itemRefs = useRef({});
  const popoverRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close appearance popover on click-outside or Escape
  useEffect(() => {
    if (!appearanceOpen) return undefined;
    const onDown = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setAppearanceOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setAppearanceOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [appearanceOpen]);

  // Sliding active pill indicator across desktop navigation links
  useEffect(() => {
    const updatePill = () => {
      const container = navTrackRef.current;
      const el = itemRefs.current[activeSection];
      if (!container || !el) {
        setPillStyle((p) => ({ ...p, opacity: 0 }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      setPillStyle({
        left: eRect.left - cRect.left,
        width: eRect.width,
        opacity: 1,
      });
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeSection]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setAppearanceOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const ThemeIcon = themePref === "dark" ? Moon : themePref === "light" ? Sun : Monitor;

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none transition-all duration-200 ${
          isScrolled ? "top-2" : "top-3.5"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`glass-nav-capsule ${isScrolled ? "is-scrolled h-12" : "h-14"} pointer-events-auto max-w-6xl mx-auto rounded-full px-3 sm:px-4 flex items-center justify-between gap-2`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap pl-1"
          >
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
            >
              KM
            </span>
            <span>Krushil Modi</span>
          </a>

          {/* Desktop sliding-capsule navigation */}
          <div
            ref={navTrackRef}
            className="hidden lg:flex relative items-center gap-0.5 p-1 rounded-full"
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full bg-[var(--accent-soft)] border border-[var(--border-subtle)] transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${pillStyle.left}px`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={(node) => {
                    if (node) itemRefs.current[item.id] = node;
                  }}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative z-10 px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[var(--accent-strong)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 relative" ref={popoverRef}>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open portfolio search (Ctrl+K)"
              title="Search portfolio (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline text-[11px] opacity-75">Ctrl K</span>
            </button>

            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--accent-strong)] bg-[var(--accent-soft)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setAppearanceOpen((prev) => !prev)}
              aria-expanded={appearanceOpen}
              aria-label="Appearance personalization settings"
              className="bubble-btn h-8 px-2.5 gap-1.5 text-xs font-medium"
            >
              <ThemeIcon className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <SlidersHorizontal className="w-3 h-3 opacity-70" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden bubble-btn w-8 h-8"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            {/* Compact Appearance Popover */}
            {appearanceOpen && (
              <div
                role="dialog"
                aria-label="Appearance customization"
                className="glass-popover absolute right-0 top-11 w-64 rounded-2xl p-4 space-y-3.5 text-xs z-50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[var(--text-primary)]">Appearance</span>
                  <button
                    type="button"
                    onClick={onResetAppearance}
                    className="text-[11px] font-semibold text-[var(--accent-strong)] hover:underline"
                  >
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "system", label: "System", icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" /> },
                    { id: "light", label: "Light", icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
                    { id: "dark", label: "Dark", icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSetThemePref(item.id)}
                      className={`flex flex-col items-center gap-1 py-2 rounded-xl border text-[11px] font-semibold transition ${
                        themePref === item.id
                          ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-strong)]"
                          : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">Accent Tint</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {ACCENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSetAccent(opt.id)}
                        className={`flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[11px] font-semibold transition ${
                          accent === opt.id
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                            : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: opt.dot }}
                        />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between pt-1 border-t border-[var(--border-subtle)] cursor-pointer">
                  <span className="text-[var(--text-secondary)]">Reduced blur effects</span>
                  <input
                    type="checkbox"
                    checked={reducedFx}
                    onChange={(e) => onToggleReducedFx(e.target.checked)}
                    className="accent-[var(--accent-strong)]"
                  />
                </label>
              </div>
            )}
          </div>
        </nav>

        {/* Compact Mobile Expandable Nav Popover (never covers entire screen) */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="glass-popover pointer-events-auto lg:hidden max-w-md ml-auto mt-2 rounded-2xl p-3 grid grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? "bg-[var(--accent-soft)] text-[var(--accent-strong)] font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 mt-1 px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 text-[var(--accent-strong)] bg-[var(--accent-soft)] border border-[var(--border-subtle)]"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Resume PDF ↗</span>
            </a>
          </div>
        )}
      </header>

      {/* One-handed Mobile Bottom Floating Capsule Dock */}
      <div
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 px-2 pb-[env(safe-area-inset-bottom)] pointer-events-none"
        aria-label="Mobile quick dock"
      >
        <div className="glass-nav-capsule pointer-events-auto flex items-center gap-1 rounded-full p-1.5">
          <button
            type="button"
            onClick={() => handleNavClick("projects")}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-soft)]"
          >
            Work
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search portfolio"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent-strong)]"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </>
  );
}
