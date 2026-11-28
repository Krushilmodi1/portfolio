import { ArrowUpRight } from "lucide-react";
import { EVIDENCE_SKILLS } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)] mb-2">
            Technical Expertise
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Evidence-Based Capabilities
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Every listed technology connects directly to verified projects, distinguishing applied work from academic study—no arbitrary skill percentages.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {EVIDENCE_SKILLS.map((group, idx) => (
          <div
            key={group.domain}
            className="editorial-panel rounded-3xl p-6 sm:p-7 space-y-5"
          >
            <div className="space-y-1.5 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-[var(--accent-strong)]">
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  Grounded in Evidence
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {group.domain}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {group.summary}
              </p>
            </div>

            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const openBlank = Boolean(item.external);
                return (
                  <li key={item.name}>
                    <a
                      href={item.link}
                      target={openBlank ? "_blank" : undefined}
                      rel={openBlank ? "noopener noreferrer" : undefined}
                      className="group flex items-start justify-between gap-3 rounded-2xl p-3 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)] hover:border-[var(--accent)] transition"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {item.name}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                            {item.status}
                          </span>
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">
                          {item.proof}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-strong)] mt-0.5 transition"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
