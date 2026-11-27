import { useEffect } from "react";
import { X, ExternalLink, FolderGit2, AlertCircle } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="editorial-panel rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-2">
              <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                {project.category}
              </span>
              <span className="text-[var(--text-muted)]">{project.ownership}</span>
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 pt-6">
          <div className="grid sm:grid-cols-2 gap-5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                Problem Statement
              </h4>
              <p>{project.problem}</p>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                Contribution &amp; Implementation
              </h4>
              <p>{project.contribution}</p>
            </div>
          </div>

          {project.metrics?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)]"
                >
                  <div className="text-lg font-bold text-[var(--text-primary)]">
                    {m.value}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {project.results?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                Verified Outcomes
              </h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {project.limitations && (
            <div className="rounded-2xl p-4 bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
              <AlertCircle
                className="w-4 h-4 text-[var(--accent-strong)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-[var(--text-primary)]">
                  Scope &amp; Limitations:{" "}
                </span>
                {project.limitations}
              </div>
            </div>
          )}

          {project.gallery?.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                Authentic Visuals &amp; Model Outputs
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.gallery.map((item) => (
                  <figure
                    key={item.src}
                    className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30"
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-52 object-contain bg-white/90 dark:bg-slate-900/40"
                    />
                    <figcaption className="p-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-2 px-4"
              >
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View GitHub Repo</span>
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
