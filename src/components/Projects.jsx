import { useState } from "react";
import { ArrowRight, BarChart3, ChevronDown, ExternalLink, FolderGit2, Layers } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECT_COMPARISON,
  PROJECTS,
} from "../data/portfolioData";
import PipelineShowcase from "./PipelineShowcase";

export default function Projects({
  onSelectProject,
  selectedCategory,
  onSelectCategory,
}) {
  const [showComparison, setShowComparison] = useState(false);

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories?.includes(selectedCategory));

  const primaryList = visibleProjects.filter((p) => p.featured);
  const supportingList = visibleProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10"
    >
      {/* Section Header & Discovery Filters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Projects &amp; Applied Systems
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Explore projects across Data Analytics, Data Science, AI &amp; Machine Learning, Data Engineering, and interactive visualization.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowComparison((v) => !v)}
          aria-expanded={showComparison}
          className="btn-glass text-xs py-2 px-4 self-start lg:self-auto"
        >
          <BarChart3 className="w-3.5 h-3.5 text-[var(--accent-strong)]" aria-hidden="true" />
          <span>{showComparison ? "Hide Project Comparison" : "Compare Projects Side-by-Side"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${showComparison ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by focus area">
        {PROJECT_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                active
                  ? "bg-[var(--accent-strong)] text-white dark:text-[#06101a] border-transparent shadow-sm"
                  : "bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Project Comparison */}
      {showComparison && (
        <div className="glass-surface rounded-3xl p-5 sm:p-6 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Side-by-Side Project Comparison
            </h3>
            <span className="text-xs text-[var(--text-muted)]">Verified scope &amp; outcomes</span>
          </div>
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[11px] uppercase tracking-wider text-[var(--accent-strong)]">
                <th className="py-2.5 pr-4">Project</th>
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Dataset Scope</th>
                <th className="py-2.5 pr-4">Key Methods</th>
                <th className="py-2.5 pr-4">Verified Outcome</th>
                <th className="py-2.5">Explorer</th>
              </tr>
            </thead>
            <tbody>
              {PROJECT_COMPARISON.map((row) => (
                <tr key={row.project} className="border-b border-[var(--border-subtle)]/60">
                  <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">{row.project}</td>
                  <td className="py-3 pr-4 text-[var(--text-secondary)]">{row.focus}</td>
                  <td className="py-3 pr-4 text-[var(--text-secondary)]">{row.dataScale}</td>
                  <td className="py-3 pr-4 text-[var(--text-secondary)]">{row.keyMethod}</td>
                  <td className="py-3 pr-4 text-[var(--text-primary)] font-medium">{row.verifiedOutcome}</td>
                  <td className="py-3">
                    <a
                      href={row.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-strong)] hover:underline whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Primary Flagship Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {primaryList.map((project) => (
          <article
            key={project.id}
            className="editorial-panel rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              {project.heroImage ? (
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-slate-50 dark:bg-slate-200/95">
                  <img
                    src={project.heroImage}
                    srcSet={
                      project.heroImage === "/media/projects/uhm-lst-density.webp"
                        ? "/media/projects/uhm-lst-density-760.webp 760w, /media/projects/uhm-lst-density.webp 1400w"
                        : project.heroImage === "/media/projects/sf-corr-heatmap.webp"
                          ? "/media/projects/sf-corr-heatmap-560.webp 560w, /media/projects/sf-corr-heatmap.webp 777w"
                          : undefined
                    }
                    sizes="(max-width: 767px) 90vw, 500px"
                    alt={project.heroAlt || project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 sm:h-52 object-contain p-2 dark:brightness-[0.96]"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                      Automated Workflow · SQLite + Python
                    </span>
                    <div className="text-base font-bold text-[var(--text-primary)] mt-1">
                      6-Stage Quality-Checked Pipeline
                    </div>
                  </div>
                  <Layers className="w-7 h-7 text-[var(--accent)] shrink-0" aria-hidden="true" />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  {project.category}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  {project.deploymentStatus}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-snug">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Plain-English 2-Line Insight Box */}
              <div className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)] text-xs leading-relaxed space-y-1.5">
                <div>
                  <strong className="text-[var(--text-primary)]">What I found: </strong>
                  <span className="text-[var(--text-secondary)]">{project.whatFound}</span>
                </div>
                {project.limitations && (
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Note: {project.limitations}
                  </div>
                )}
              </div>

              {project.metrics?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl p-2.5 bg-[var(--bg-glass-subtle)] border border-[var(--border-subtle)] text-center"
                    >
                      <div className="text-sm font-bold text-[var(--text-primary)]">{m.value}</div>
                      <div className="text-[10.5px] text-[var(--text-muted)] mt-0.5 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4"
                >
                  <span>{project.liveLabel || "Open Live Dashboard"}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {project.companionDemo && (
                <a
                  href={project.companionDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass text-xs py-2 px-3.5"
                >
                  <span>{project.companionLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="btn-glass text-xs py-2 px-3.5"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Data Processing & Analysis Pipeline integrated cleanly inside Projects */}
      <PipelineShowcase />

      {/* Supporting Work */}
      {supportingList.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
            Additional Supporting Projects &amp; Practice Work
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {supportingList.map((project) => (
              <article
                key={project.id}
                className="editorial-panel rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[var(--accent-strong)]">
                      {project.category}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {project.deploymentStatus}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                  >
                    <span>Read Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
