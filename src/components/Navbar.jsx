import { useState } from "react";
import { Menu, X, Sun, Moon, Monitor, FileText } from "lucide-react";
import { RESUME_VIEW_URL } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  activeSection,
  themePref,
  onCycleTheme,
  onNavigateSection,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const ThemeIcon =
    themePref === "dark" ? Moon : themePref === "light" ? Sun : Monitor;
  const themeLabel =
    themePref === "dark"
      ? "Obsidian Dark"
      : themePref === "light"
        ? "Pearl Light"
        : "System Theme";

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="glass-nav pointer-events-auto max-w-6xl mx-auto rounded-2xl px-3.5 sm:px-5 h-14 flex items-center justify-between gap-2"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
          >
            KM
          </span>
          <span>Krushil Modi</span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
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
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-strong)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-soft)]/50"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={RESUME_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] bg-[var(--accent-soft)] hover:opacity-90 border border-[var(--border-subtle)] transition"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={`Appearance mode: ${themeLabel}. Click to switch theme`}
            title={`Appearance: ${themeLabel}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition"
          >
            <ThemeIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{themePref === "system" ? "Auto" : themePref === "dark" ? "Dark" : "Light"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="glass-nav pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl p-3 flex flex-col gap-1"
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
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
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
            className="mt-1 px-3.5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 text-[var(--accent-strong)] bg-[var(--accent-soft)]"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            View Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
