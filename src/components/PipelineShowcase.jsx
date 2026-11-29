import { useState } from "react";
import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Database,
  ExternalLink,
  Filter,
  FolderOpen,
  ShieldCheck,
} from "lucide-react";
import { PIPELINE_STAGES } from "../data/portfolioData";

const STAGE_ICONS = {
  collect: FolderOpen,
  check: ShieldCheck,
  clean: Filter,
  store: Database,
  analyze: BarChart2,
  visualize: CheckCircle2,
};

export default function PipelineShowcase() {
  const [selectedId, setSelectedId] = useState(PIPELINE_STAGES[0].id);
  const [showCode, setShowCode] = useState(false);

  const currentIdx = PIPELINE_STAGES.findIndex((s) => s.id === selectedId);
  const activeStage = PIPELINE_STAGES[currentIdx >= 0 ? currentIdx : 0];
  const nextStage = PIPELINE_STAGES[(currentIdx + 1) % PIPELINE_STAGES.length];

  return (
    <div id="pipeline" className="glass-surface rounded-[28px] p-5 sm:p-8 lg:p-9 space-y-6">
      {/* Plain-English Intro */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
            Interactive Workflow Inside Projects
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Data Processing &amp; Analysis Pipeline
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            See how raw data is collected, cleaned, checked, stored and turned into useful insights.
          </p>
        </div>

        <a
          href="/demos/data-pipeline/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-xs py-2.5 px-5 self-start lg:self-auto shrink-0"
        >
          <span>Open Full Pipeline Dashboard</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Connected Fluid Stage Strip */}
      <div className="space-y-2">
        <div
          role="progressbar"
          aria-label="Pipeline step progress"
          aria-valuemin={1}
          aria-valuemax={PIPELINE_STAGES.length}
          aria-valuenow={currentIdx + 1}
          className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[var(--accent-strong)] transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / PIPELINE_STAGES.length) * 100}%` }}
          />
        </div>

        <div
          className="flex flex-col md:flex-row items-stretch md:items-center gap-2 pt-2"
          role="tablist"
          aria-label="Six stages of the data pipeline"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const selected = stage.id === activeStage.id;
            const completed = idx < currentIdx;
            const Icon = STAGE_ICONS[stage.id] || Database;

            return (
              <div key={stage.id} className="flex flex-col md:flex-row items-center flex-1 min-w-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(stage.id)}
                  className={`w-full flex items-center md:flex-col md:items-start gap-3 md:gap-1.5 p-3 rounded-2xl border text-left transition-all ${
                    selected
                      ? "bg-[var(--nav-pill)] border-[var(--accent-strong)] shadow-sm scale-[1.01]"
                      : completed
                        ? "bg-[var(--bg-glass-subtle)] border-[var(--border-strong)] text-[var(--text-primary)]"
                        : "bg-[var(--bg-glass-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between w-auto md:w-full gap-2">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        selected
                          ? "bg-[var(--accent-strong)] text-white dark:text-[#06101a]"
                          : "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="hidden md:inline text-[11px] font-semibold text-[var(--text-muted)]">
                      Step {stage.step}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                      {stage.shortLabel}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate md:hidden">
                      {stage.visualMetric}
                    </div>
                  </div>
                </button>

                {idx < PIPELINE_STAGES.length - 1 && (
                  <ArrowRight
                    className="hidden md:block w-4 h-4 text-[var(--accent)] mx-1 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Stage Visual Card */}
      <div className="editorial-panel rounded-3xl p-5 sm:p-6 grid lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              Stage {activeStage.step} of 06 · {activeStage.shortLabel}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              &rarr; {activeStage.nextConnection}
            </span>
          </div>

          <h4 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {activeStage.plainHeading}
          </h4>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeStage.summary}
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          <div className="rounded-2xl p-4 bg-[var(--bg-secondary)]/75 border border-[var(--border-subtle)]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
              Data Quality Output
            </div>
            <div className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-1">
              {activeStage.visualMetric}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">
              {activeStage.visualDetail}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-2xl px-4 py-2.5 bg-[var(--bg-glass-subtle)] border border-[var(--border-subtle)]">
            <span className="text-xs text-[var(--text-secondary)]">
              Output: <strong className="text-[var(--text-primary)]">{activeStage.outputArtifact}</strong>
            </span>
            {currentIdx < PIPELINE_STAGES.length - 1 ? (
              <button
                type="button"
                onClick={() => setSelectedId(nextStage.id)}
                className="text-xs font-semibold text-[var(--accent-strong)] hover:underline whitespace-nowrap"
              >
                Next: {nextStage.shortLabel} &rarr;
              </button>
            ) : (
              <a
                href="/demos/data-pipeline/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[var(--accent-strong)] hover:underline whitespace-nowrap"
              >
                Launch Dashboard &rarr;
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Technical Details (collapsed by default) */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowCode((s) => !s)}
          aria-expanded={showCode}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition"
        >
          <span>Technical Implementation Details (Python &amp; SQL — Stage {activeStage.step})</span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--accent-strong)] transition-transform ${
              showCode ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {showCode && (
          <div className="px-4 pb-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-xs text-[var(--text-secondary)]">
              Offline batch ETL script (<code>pipelines/etl_warehouse_demo.py</code>) verified with Python&apos;s built-in <code>unittest</code> framework (5 / 5 quality assertions pass). Not a live streaming server.
            </p>
            <pre className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] overflow-x-auto leading-relaxed">
              <code>{activeStage.pythonSnippet}</code>
            </pre>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href="https://github.com/Krushilmodi1/portfolio/tree/main/pipelines"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-strong)] hover:underline"
              >
                <span>Inspect Pipeline Source on GitHub</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="/demos/data-pipeline/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-strong)] hover:underline"
              >
                <span>Explore Full Tables &amp; Quality Checks</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
