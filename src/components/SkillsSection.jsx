import { SKILL_CATEGORIES } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
            Technical Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Capabilities Grounded in Practice
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Categorized by real repository implementation and verifiable postgraduate study—no arbitrary percentage bars.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={category.title}
            className="editorial-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-[var(--accent-strong)]">
                  0{idx + 1}
                </span>
                <span className="text-xs text-[var(--text-muted)] text-right">
                  {category.context}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-secondary)]/65 text-[var(--text-primary)] border border-[var(--border-subtle)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
