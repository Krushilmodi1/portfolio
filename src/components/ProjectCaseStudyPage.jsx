import { useState } from "react";
import { ArrowLeft, AlertCircle, ExternalLink, FolderGit2, Layers, SlidersHorizontal } from "lucide-react";

const COHORT_BENCHMARKS = [
  { label: "Low Usage Cohort (n = 41)", usageMean: "1.54", attentionFrag: "1.90", medianGpa: "~8.2 / 10" },
  { label: "Moderate Usage Cohort (n = 102)", usageMean: "2.82", attentionFrag: "2.84", medianGpa: "~7.2 / 10" },
  { label: "High Usage Cohort (n = 64)", usageMean: "3.96", attentionFrag: "3.65", medianGpa: "~5.7 / 10" },
];

export default function ProjectCaseStudyPage({ project, onBack }) {
  // Strictly educational anonymized cohort explorer for Short-Form Video (uses aggregate survey distributions, zero PII)
  const [usageIdx, setUsageIdx] = useState(1);
  const selectedCohort = COHORT_BENCHMARKS[usageIdx];

  return (
    <div className="pt-24 pb-20 max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="btn-glass text-xs py-2 px-4"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
          {project.deploymentStatus}
        </span>
      </div>

      {/* Case Study Header */}
      <header className="editorial-panel rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
            {project.category}
          </span>
          <span className="text-[var(--text-muted)]">{project.ownership}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {project.metrics?.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]"
              >
                <div className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-xs text-[var(--text-muted)]">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.live && (
            <a
              href={project.live}
              target={project.live.startsWith("/") ? undefined : "_blank"}
              rel={project.live.startsWith("/") ? undefined : "noopener noreferrer"}
              className="btn-primary text-xs py-2.5 px-5"
            >
              <span>Launch {project.liveLabel || "Live Demo"}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {project.companionDemo && (
            <a
              href={project.companionDemo}
              className="btn-glass text-xs py-2.5 px-5"
            >
              <span>Launch {project.companionLabel || "Public Explorer"}</span>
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
          </a>
        </div>
      </header>

      {/* Visual Architecture Flow (Verified Pipeline Stages) */}
      {project.architectureSteps?.length > 0 && (
        <section className="editorial-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
            Implemented System Architecture &amp; Data Flow
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {project.architectureSteps.map((step) => (
              <div
                key={step.stage}
                className="rounded-xl p-3.5 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]"
              >
                <div className="text-xs font-mono font-bold text-[var(--accent-strong)]">
                  {step.stage}
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Problem, Objective, Contribution & Technical Architecture */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="editorial-panel rounded-3xl p-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
            Problem &amp; Research Objective
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problem}
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Objective: </strong>
            {project.objective}
          </p>
        </div>

        <div className="editorial-panel rounded-3xl p-6 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
            My Contribution &amp; Architecture
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.contribution}
          </p>
          <div className="rounded-2xl p-3.5 bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
            <Layers className="w-3.5 h-3.5 inline mr-2 text-[var(--accent)]" aria-hidden="true" />
            {project.architecture}
          </div>
        </div>
      </section>

      {/* Anonymized Cohort Interactive Explorer exclusively on Short-Form Video Case Study */}
      {project.id === "shortform-video" && (
        <section className="editorial-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Anonymized Cohort Explorer (n = 207)</span>
              </span>
              <h2 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                K-Means Behavioral Segments &amp; Observed GPA Distributions
              </h2>
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Aggregated cohort statistics · zero respondent PII
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {COHORT_BENCHMARKS.map((c, idx) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setUsageIdx(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition border ${
                  usageIdx === idx
                    ? "bg-[var(--accent-strong)] text-white dark:text-[#080C12] border-transparent"
                    : "bg-[var(--bg-secondary)]/60 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-1">
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Mean Usage Subscale (1–5)</div>
              <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {selectedCohort.usageMean}
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Mean Attention Fragmentation</div>
              <div className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {selectedCohort.attentionFrag}
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Observed Cohort Median GPA</div>
              <div className="text-2xl font-bold text-[var(--accent-strong)] mt-1">
                {selectedCohort.medianGpa}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Results & Authentic Visualizations */}
      {project.results?.length > 0 && (
        <section className="editorial-panel rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
            Verified Outcomes &amp; Quantitative Findings
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
            {project.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          {project.limitations && (
            <div className="rounded-2xl p-4 bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)] mt-4">
              <AlertCircle className="w-4 h-4 text-[var(--accent-strong)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-[var(--text-primary)]">Scope &amp; Limitations: </strong>
                {project.limitations}
              </div>
            </div>
          )}
        </section>
      )}

      {project.gallery?.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Authentic Research Plots &amp; Interfaces
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {project.gallery.map((item) => (
              <figure
                key={item.src}
                className="editorial-panel rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div className="bg-slate-50 dark:bg-slate-200/95 p-2">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 object-contain dark:brightness-[0.96]"
                  />
                </div>
                <figcaption className="p-4 text-xs leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Stack */}
      <div className="editorial-panel rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-medium px-3 py-1 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>
        <button type="button" onClick={onBack} className="btn-glass text-xs py-2 px-4">
          ← Return to Portfolio Overview
        </button>
      </div>
    </div>
  );
}
