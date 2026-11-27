const VERIFIED_HIGHLIGHTS = [
  {
    metric: "1,661 cells",
    label: "Spatial Grid Modeled",
    detail: "Ahmedabad 1,570 km² thermal PINN & Ridge holdout study",
  },
  {
    metric: "26,393",
    label: "Transactions Analyzed",
    detail: "0.9591 ROC-AUC XGBoost model deployed in UPI FraudGuard",
  },
  {
    metric: "207",
    label: "Survey Respondents",
    detail: "K-Means, LDA & ANOVA research (R² = 0.7942 Random Forest)",
  },
  {
    metric: "8.86 / 10",
    label: "BCA Academic CGPA",
    detail: "Indus University graduate; pursuing MSc Big Data Analysis",
  },
];

export default function About() {
  return (
    <section id="about" className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            Connecting statistical rigor with usable software.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            After completing my{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              Bachelor of Computer Applications (8.86 CGPA)
            </strong>{" "}
            at Indus University, I began pursuing an{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              MSc in Big Data Analysis
            </strong>{" "}
            at St. Xavier&apos;s College (Autonomous), Ahmedabad. My work bridges the
            gap between statistical investigation and deployable software engineering.
          </p>
          <p>
            Across climate modeling, transaction fraud risk, and behavioral survey
            analysis, I focus on disciplined model evaluation—from testing spatial block
            holdouts to prevent autocorrelation leakage in PyTorch neural networks, to
            shipping XGBoost scoring behind FastAPI and React interfaces.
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
