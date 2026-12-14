import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Layers,
  Maximize2,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { PROJECTS } from "../data/portfolioData";

const GROUP_SUMMARIES = [
  { label: "Low Usage Group (n = 41)", usageMean: "1.54", attentionFrag: "1.90", medianGpa: "~8.2 / 10" },
  { label: "Moderate Usage Group (n = 102)", usageMean: "2.82", attentionFrag: "2.84", medianGpa: "~7.2 / 10" },
  { label: "High Usage Group (n = 64)", usageMean: "3.96", attentionFrag: "3.65", medianGpa: "~5.7 / 10" },
];

export default function ProjectCaseStudyPage({ project: propProject, projectSlug, onBack }) {
  const project = propProject || PROJECTS.find((p) => p.slug === projectSlug);
  const [usageIdx, setUsageIdx] = useState(1);
  const [showTech, setShowTech] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const selectedGroup = GROUP_SUMMARIES[usageIdx];

  useEffect(() => {
    if (lightboxIdx === null || !project?.gallery?.length) return undefined;
    const len = project.gallery.length;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight" && len > 1) setLightboxIdx((i) => (i + 1) % len);
      else if (e.key === "ArrowLeft" && len > 1) setLightboxIdx((i) => (i - 1 + len) % len);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, project?.gallery?.length]);

  if (!project) return null;

  const fiveQuestions = [
    { q: "1. What problem does this address?", a: project.whatProblem || project.problem },
    { q: "2. What did I build?", a: project.whatBuilt || project.contribution },
    { q: "3. How does it work?", a: project.howWorks || project.objective },
    { q: "4. What did I find?", a: project.whatFound || project.results?.[0] },
    { q: "5. What did I learn?", a: project.whatLearned || project.limitations },
  ];

  return (
    <div className="pt-24 pb-24 max-w-5xl mx-auto px-5 sm:px-8 space-y-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onBack} className="btn-glass text-xs py-2 px-4">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
          {project.deploymentStatus}
        </span>
      </div>

      {/* Case Study Header */}
      <header className="glass-surface rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
            {project.category}
          </span>
          <span className="text-[var(--text-muted)]">{project.ownership}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
          {project.caseStudyTitle || project.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {project.metrics?.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/65 border border-[var(--border-subtle)]"
              >
                <div className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-xs text-[var(--text-muted)]">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5"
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
              className="btn-glass text-xs py-2.5 px-5"
            >
              <span>{project.companionLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass text-xs py-2.5 px-5"
          >
            <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub Source Code</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Five Universal Project Story Questions */}
      <section className="editorial-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
          Project Overview at a Glance
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {fiveQuestions.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)] space-y-1.5"
            >
              <h3 className="text-sm font-bold text-[var(--text-primary)]">{item.q}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Short-Form Video Group Explorer */}
      {project.id === "shortform-video" && (
        <section className="editorial-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Aggregated Group Comparison (n = 207)</span>
              </span>
              <h2 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                Student Usage Tiers (Group Averages Only)
              </h2>
            </div>
            <a
              href="/demos/shortform-video/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2 px-4"
            >
              <span>Open Full Research Dashboard</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {GROUP_SUMMARIES.map((c, idx) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setUsageIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
                  usageIdx === idx
                    ? "bg-[var(--accent-strong)] text-white dark:text-[#06101a] border-transparent"
                    : "bg-[var(--bg-secondary)]/60 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-1">
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Average Usage Intensity (1–5)</div>
              <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {selectedGroup.usageMean}
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Average Attention Difficulty</div>
              <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {selectedGroup.attentionFrag}
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Group Median GPA</div>
              <div className="text-2xl font-bold text-[var(--accent-strong)] mt-1">
                {selectedGroup.medianGpa}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Key Findings & Scope Note */}
      {project.results?.length > 0 && (
        <section className="editorial-panel rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
            Key Results &amp; Verified Outcomes
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
            {project.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          {(project.caseStudyLimitations || project.limitations) && (
            <div className="rounded-2xl p-4 bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)] mt-4">
              <AlertCircle className="w-4 h-4 text-[var(--accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-[var(--text-primary)]">Research Scope, Sources &amp; Limitations: </strong>
                {project.caseStudyLimitations || project.limitations}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Expandable Technical Methodology (collapsed by default) */}
      {(project.architectureSteps?.length > 0 || project.architecture) && (
        <section className="editorial-panel rounded-3xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTech((v) => !v)}
            aria-expanded={showTech}
            className="w-full px-6 py-4 flex items-center justify-between gap-3 text-left text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition"
          >
            <span>Expand Technical Architecture &amp; Process Details</span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--accent-strong)] transition-transform ${
                showTech ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {showTech && (
            <div className="px-6 pb-6 pt-2 space-y-4 border-t border-[var(--border-subtle)]">
              <div className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
                <Layers className="w-3.5 h-3.5 inline mr-2 text-[var(--accent)]" aria-hidden="true" />
                {project.architecture}
              </div>

              {project.architectureSteps?.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.architectureSteps.map((step) => (
                    <div
                      key={step.stage}
                      className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]"
                    >
                      <div className="text-xs font-bold text-[var(--accent-strong)]">
                        {step.stage}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {step.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Authentic Research Figures */}
      {project.gallery?.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Project Charts &amp; Visual Outputs
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {project.gallery.map((item, idx) => (
              <figure
                key={item.src}
                className="editorial-panel rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div className="relative bg-slate-50 dark:bg-slate-200/95 p-2">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    onClick={() => setLightboxIdx(idx)}
                    className="w-full h-64 object-contain dark:brightness-[0.96] cursor-zoom-in"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Expand ${item.label || item.caption}`}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <figcaption className="p-4 text-xs leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                  {item.label ? <strong className="text-[var(--text-primary)] block mb-0.5">{item.label}</strong> : null}
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {lightboxIdx !== null && project.gallery?.[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project screenshot"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="glass-popover rounded-3xl max-w-5xl w-full p-4 sm:p-6 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {project.gallery[lightboxIdx].label || project.caseStudyTitle || project.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {project.gallery[lightboxIdx].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close expanded screenshot"
                className="bubble-btn w-8 h-8 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <img
                src={project.gallery[lightboxIdx].src}
                alt={project.gallery[lightboxIdx].caption}
                className="w-full max-h-[76vh] object-contain rounded-2xl bg-slate-50 p-2"
              />
              {project.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 shadow"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % project.gallery.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 shadow"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="editorial-panel rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-medium px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>
        <button type="button" onClick={onBack} className="btn-glass text-xs py-2 px-4">
          &larr; Back to Portfolio
        </button>
      </div>
    </div>
  );
}
