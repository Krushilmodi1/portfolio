import { Download, Eye } from "lucide-react";
import { RESUME_DOWNLOAD_URL, RESUME_FILENAME, RESUME_VIEW_URL } from "../data/portfolioData";

const VERIFIED_HIGHLIGHTS = [
  {
    metric: "1,661 cells",
    label: "Spatial Grid Modeled",
    detail: "Ahmedabad 1,570 km² thermal PINN & Ridge holdout study",
  },
  {
    metric: "26,393",
    label: "Transactions Analyzed",
    detail: "0.9591 ROC-AUC XGBoost model built for UPI FraudGuard",
  },
  {
    metric: "207",
    label: "Survey Respondents",
    detail: "K-Means, LDA & ANOVA research (R² = 0.7942 Random Forest)",
  },
  {
    metric: "8.86 / 10",
    label: "BCA Academic CGPA",
    detail: "Indus University graduate; pursuing MSc Big Data Analytics & AI",
  },
];

export default function About() {
  return (
    <section id="about" className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-3">
              About
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              Turning research-grade modeling into usable software.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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
              className="btn-glass text-xs py-2 px-4"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            After completing my{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              Bachelor of Computer Applications (8.86 CGPA)
            </strong>{" "}
            at Indus University, I began pursuing an{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              MSc in Big Data Analytics &amp; AI
            </strong>{" "}
            at St. Xavier&apos;s College (Autonomous), Ahmedabad.
          </p>
          <p>
            My project work spans physics-informed deep learning on urban thermal
            satellite imagery, multivariate behavioral research, and full-stack risk
            classification — moving cleanly between data engineering pipelines, model
            evaluation, and web interfaces built with FastAPI, Express, and React.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4">
            {VERIFIED_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="editorial-panel rounded-2xl p-4 transition-colors"
              >
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {item.metric}
                </div>
                <div className="text-xs font-semibold text-[var(--accent-strong)] mt-1">
                  {item.label}
                </div>
                <p className="text-[11px] leading-snug text-[var(--text-muted)] mt-1.5">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
