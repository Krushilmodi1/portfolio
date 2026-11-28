import { ArrowRight, Download, Eye } from "lucide-react";
import { PROFILE, RESUME_DOWNLOAD_URL, RESUME_FILENAME, RESUME_VIEW_URL } from "../data/portfolioData";

const OVERVIEW_ROWS = [
  {
    label: "Postgraduate Study",
    value: "MSc in Big Data Analytics & AI · St. Xavier's College (Autonomous), Ahmedabad (2025–2027)",
  },
  {
    label: "Undergraduate Record",
    value: "Bachelor of Computer Applications (BCA) · Indus University (2022–2025, 8.86 / 10 CGPA)",
  },
  {
    label: "Flagship Engineering",
    value: "Ahmedabad Urban Heat PINN (1,661 cells) · Short-Form Video ML Study (n = 207) · UPI FraudGuard (XGBoost 0.9591 AUC)",
  },
  {
    label: "Target Roles",
    value: "Open to Data Engineering, Data Science / AI-ML, and Full-Stack Software Development internships & entry roles",
  },
];

export default function About() {
  return (
    <section id="about" className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <div className="editorial-panel rounded-2xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              Recruiter Quick Overview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-snug">
              Turning quantitative research into clear, inspectable software.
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
              <span>View Resume</span>
            </a>
            <a
              href={RESUME_DOWNLOAD_URL}
              download={RESUME_FILENAME}
              className="btn-primary text-xs py-2 px-4"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <dl className="grid sm:grid-cols-2 gap-4">
          {OVERVIEW_ROWS.map((row) => (
            <div
              key={row.label}
              className="rounded-xl p-4 bg-[var(--bg-secondary)]/50 border border-[var(--border-subtle)] space-y-1"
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

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[var(--accent-strong)]">
          <a href="/demos/urban-heat/" className="inline-flex items-center gap-1 hover:underline">
            <span>Urban Heat Demo</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a href="/demos/shortform-video/" className="inline-flex items-center gap-1 hover:underline">
            <span>Short-Form Video Explorer</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a href="/demos/upi-fraudguard/" className="inline-flex items-center gap-1 hover:underline">
            <span>UPI FraudGuard Explorer</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
