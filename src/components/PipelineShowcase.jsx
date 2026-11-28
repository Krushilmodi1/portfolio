import { useState } from "react";
import { CheckCircle2, Database, ExternalLink, FolderGit2 } from "lucide-react";
import { PIPELINE_STAGES } from "../data/portfolioData";

export default function PipelineShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PIPELINE_STAGES[activeIdx];

  return (
    <section
      id="pipeline"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-18"
    >
      <div className="editorial-panel rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)] inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Data Engineering Demonstration</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Interactive Data Pipeline &amp; SQLite Quality Warehouse
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Select any stage below to inspect schema validation, normalization, SQLite tables, automated unit tests, and actual computed quality outputs across 1,661 spatial grid records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://github.com/Krushilmodi1/portfolio/tree/main/pipelines"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass text-xs py-2 px-3.5"
            >
              <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pipeline Code ↗</span>
            </a>
            <a
              href="/demos/data-pipeline/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2 px-4"
            >
              <span>Open Live ETL Dashboard</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 6 Connected Pipeline Stage Pills */}
        <div
          role="tablist"
          aria-label="Data pipeline stages"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-2xl p-3 border transition-all ${
                  selected
                    ? "glass-surface border-[var(--accent)] text-[var(--text-primary)]"
                    : "bg-[var(--bg-secondary)]/45 border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-[var(--accent-strong)]">
                  {stage.step}
                </div>
                <div className="text-xs sm:text-sm font-semibold mt-0.5 truncate">
                  {stage.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details */}
        <div className="grid lg:grid-cols-12 gap-5 items-stretch pt-1">
          <div className="lg:col-span-7 rounded-2xl p-5 bg-[var(--bg-secondary)]/45 border border-[var(--border-subtle)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Stage {current.step}: {current.title}
              </h3>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                {current.tools}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {current.summary}
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{current.check}</span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl p-5 bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-col justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
              Verified Pipeline Implementation
            </span>
            <pre className="text-xs font-mono text-[var(--text-primary)] overflow-x-auto whitespace-pre-wrap leading-relaxed m-0">
              {current.snippet}
            </pre>
            <span className="text-[11px] text-[var(--text-muted)]">
              Static explanation UI backed by reproducible `pipelines/etl_warehouse_demo.py` &amp; `unittest` verification.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
