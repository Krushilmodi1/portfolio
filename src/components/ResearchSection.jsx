import { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { RESEARCH_STUDIES } from "../data/portfolioData";

export default function ResearchSection() {
  const [activeId, setActiveId] = useState(RESEARCH_STUDIES[0].id);
  const [lightbox, setLightbox] = useState(null);

  const study =
    RESEARCH_STUDIES.find((s) => s.id === activeId) || RESEARCH_STUDIES[0];

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section
      id="research"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            Research &amp; Visual Explorer
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Research Findings &amp; Visualizations
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Select research study"
          className="inline-flex flex-wrap w-fit gap-1.5 p-1.5 rounded-full bg-[var(--bg-secondary)]/80 border border-[var(--border-subtle)]"
        >
          {RESEARCH_STUDIES.map((s) => {
            const selected = s.id === study.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(s.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selected
                    ? "bg-[var(--bg-elevated)] text-[var(--accent-strong)] shadow-sm border border-[var(--border-subtle)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {s.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-surface rounded-[28px] p-6 sm:p-8 lg:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              {study.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {study.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-4"
              >
                <span>Open Interactive Dashboard</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass text-xs py-2 px-4"
            >
              <span>Source &amp; Notebook</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={study.visuals?.length ? "grid lg:grid-cols-12 gap-8 items-start" : "max-w-3xl space-y-5"}>
          <div className={`${study.visuals?.length ? "lg:col-span-5" : ""} space-y-5 text-sm leading-relaxed text-[var(--text-secondary)]`}>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)] mb-1">
                What This Study Explores
              </h4>
              <p>{study.objective}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)] mb-1">
                Data Covered
              </h4>
              <p>{study.dataset}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)] mb-1.5">
                How It Was Analyzed
              </h4>
              <ul className="space-y-1.5 list-disc pl-4">
                {study.methodology.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)] mb-1.5">
                Key Takeaways
              </h4>
              <ul className="space-y-1.5 list-disc pl-4">
                {study.findings.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-4 bg-[var(--accent-soft)] border border-[var(--border-subtle)] text-xs leading-relaxed">
              <strong className="text-[var(--text-primary)]">Important Limitation: </strong>
              {study.limitation}
            </div>
          </div>

          {study.visuals?.length > 0 && (
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {study.visuals.map((v) => (
                <figure
                  key={v.src}
                  className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(v)}
                    className="relative group block w-full bg-slate-50 dark:bg-slate-200/95 text-left"
                    aria-label={`Inspect larger preview: ${v.title}`}
                  >
                    <img
                      src={v.src}
                      srcSet={
                        v.src === "/media/projects/uhm-lst-density.webp"
                          ? "/media/projects/uhm-lst-density-760.webp 760w, /media/projects/uhm-lst-density.webp 1400w"
                          : v.src === "/media/projects/sf-corr-heatmap.webp"
                            ? "/media/projects/sf-corr-heatmap-560.webp 560w, /media/projects/sf-corr-heatmap.webp 777w"
                            : undefined
                      }
                      sizes="(max-width: 767px) 90vw, 320px"
                      alt={v.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-52 object-contain p-2 dark:brightness-[0.96] transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-900/80 text-white opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                  <figcaption className="p-3.5 border-t border-[var(--border-subtle)]">
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      {v.title}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-snug">
                      {v.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Larger Figure Preview Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="glass-popover rounded-3xl max-w-4xl w-full p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">
                  {lightbox.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)]">
                  {lightbox.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close figure preview"
                className="bubble-btn w-8 h-8"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl bg-white p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}
