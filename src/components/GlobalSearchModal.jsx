import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EVIDENCE_SKILLS,
  PROFILE,
  PROJECTS,
  RESUME_VIEW_URL,
} from "../data/portfolioData";

export default function GlobalSearchModal({ onClose, onNavigateSection, onOpenCaseStudy }) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const searchIndex = useMemo(() => {
    const items = [
      {
        title: "Approved Resume (Krushil_Modi_Resume.pdf)",
        type: "Resume",
        detail: "1-page clickable PDF resume — opens in new tab",
        action: () => window.open(RESUME_VIEW_URL, "_blank", "noopener,noreferrer"),
        external: true,
      },
      {
        title: "Interactive Spatial ETL & SQLite Quality Warehouse",
        type: "Data Engineering",
        detail: "Python + SQLite3 + unittest pipeline processing 1,661 cells",
        action: () => onNavigateSection("pipeline"),
      },
      ...PROJECTS.map((p) => ({
        title: p.title,
        type: "Project",
        detail: `${p.category} · ${p.tech.join(", ")}`,
        action: () => {
          if (p.id === "data-pipeline") {
            window.open(p.live, "_blank", "noopener,noreferrer");
          } else {
            onOpenCaseStudy(p);
          }
        },
        external: p.id === "data-pipeline",
      })),
      ...EVIDENCE_SKILLS.flatMap((g) =>
        g.items.map((sk) => ({
          title: sk.name,
          type: "Skill Evidence",
          detail: `${g.domain} — ${sk.proof}`,
          action: () => {
            if (sk.external) {
              window.open(sk.link, "_blank", "noopener,noreferrer");
            } else if (sk.link.startsWith("#")) {
              onNavigateSection(sk.link.slice(1));
            } else {
              const target = PROJECTS.find((p) => p.slug === sk.link);
              if (target) onOpenCaseStudy(target);
            }
          },
          external: sk.external,
        })),
      ),
      ...EDUCATION.map((e) => ({
        title: e.degree,
        type: "Education",
        detail: `${e.institution} (${e.period} · ${e.status})`,
        action: () => onNavigateSection("education"),
      })),
      ...CERTIFICATIONS.map((c) => ({
        title: `${c.title} (${c.issuer})`,
        type: "Certificate",
        detail: `${c.issued} · ${c.detail}`,
        action: () => {
          if (c.verifyUrl) {
            window.open(c.verifyUrl, "_blank", "noopener,noreferrer");
          } else {
            onNavigateSection("certifications");
          }
        },
        external: Boolean(c.verifyUrl),
      })),
      {
        title: `Contact Krushil Modi (${PROFILE.email})`,
        type: "Contact",
        detail: "Email, LinkedIn, GitHub, and contact form",
        action: () => onNavigateSection("contact"),
      },
    ];
    return items;
  }, [onNavigateSection, onOpenCaseStudy]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter((it) => `${it.title} ${it.type} ${it.detail}`.toLowerCase().includes(q))
      .slice(0, 10);
  }, [query, searchIndex]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown" && results.length) {
        e.preventDefault();
        setSelectedIdx((i) => (i + 1) % results.length);
      } else if (e.key === "ArrowUp" && results.length) {
        e.preventDefault();
        setSelectedIdx((i) => (i - 1 + results.length) % results.length);
      } else if (e.key === "Enter" && results[selectedIdx]) {
        e.preventDefault();
        results[selectedIdx].action();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, results, selectedIdx]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm p-4 sm:pt-20 flex items-start justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-popover w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, Python, SQL, Urban Heat, Resume, Certificates..."
            aria-label="Search portfolio content"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="bubble-btn w-7 h-7"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--text-muted)]">
              No matching public portfolio entries for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.type}-${item.title}`}
                type="button"
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition ${
                  idx === selectedIdx
                    ? "bg-[var(--accent-soft)] border border-[var(--border-subtle)]"
                    : "hover:bg-[var(--accent-soft)]/50 border border-transparent"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--bg-elevated)] text-[var(--accent-strong)]">
                      {item.type}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                    {item.detail}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
          <span>Use &uarr; &darr; and Enter to navigate</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
