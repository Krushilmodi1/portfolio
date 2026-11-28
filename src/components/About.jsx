import { Download, Eye, Sparkles } from "lucide-react";
import { PROFILE, RESUME_DOWNLOAD_URL, RESUME_FILENAME, RESUME_VIEW_URL } from "../data/portfolioData";

const OVERVIEW_ROWS = [
  {
    label: "Postgraduate Study",
    value: "MSc in Big Data Analytics & AI · St. Xavier's College (Autonomous), Ahmedabad (2025–2027, pursuing)",
  },
  {
    label: "Undergraduate Degree",
    value: "Bachelor of Computer Applications (BCA) · Indus University (2022–2025, 8.86 / 10 CGPA)",
  },
  {
    label: "Key Engineering Work",
    value: "Python + SQLite ETL Warehouse · Urban Heat PINN (1,661 cells) · Short-Form Video ML Study · UPI FraudGuard",
  },
  {
    label: "Primary Direction",
    value: "Aspiring Data Engineer open to Data Engineering, Data Analytics, AI/ML & Software Development roles",
  },
];

export default function About({ onOpenAssistant }) {
  return (
    <section id="about" className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <div className="editorial-panel rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              Recruiter Quick Overview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-snug">
              Practical data pipelines, machine learning, and reliable software.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass text-xs py-2 px-4"
            >
              <Eye className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>View Resume ↗</span>
            </a>
            <a
              href={RESUME_DOWNLOAD_URL}
              download={RESUME_FILENAME}
              className="btn-primary text-xs py-2 px-4"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            {onOpenAssistant && (
              <button
                type="button"
                onClick={onOpenAssistant}
                className="btn-glass text-xs py-2 px-3.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>30s AI Summary</span>
              </button>
            )}
          </div>
        </div>

        <dl className="grid sm:grid-cols-2 gap-4">
          {OVERVIEW_ROWS.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl p-4 bg-[var(--bg-secondary)]/50 border border-[var(--border-subtle)] space-y-1"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                {row.label}
              </dt>
              <dd className="text-sm leading-relaxed text-[var(--text-primary)]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
