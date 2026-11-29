import { BarChart3, BrainCircuit, Database, Sparkles } from "lucide-react";
import { PROFILE, RECRUITER_QUICK_VIEW } from "../data/portfolioData";

const FOCUS_ICONS = [BarChart3, BrainCircuit, Database, Sparkles];

export default function About() {
  return (
    <section
      id="about"
      aria-label="Recruiter Quick View and Overview"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8"
    >
      <div className="glass-surface rounded-[28px] p-6 sm:p-8 lg:p-10 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
              Recruiter Quick View
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Turning messy questions into clear, usable insights.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              My work spans data exploration, statistical research, predictive machine learning, and reliable data workflows—supported by practical web engineering so non-technical teams can explore results easily.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 lg:max-w-sm lg:justify-end">
            {PROFILE.careerAreas.map((role) => (
              <span
                key={role}
                className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--border-subtle)] text-[var(--accent-strong)]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {RECRUITER_QUICK_VIEW.map((card, idx) => {
            const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
            return (
              <div
                key={card.label}
                className="editorial-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    {card.label}
                  </span>
                  <Icon className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {card.value}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-snug">
                    {card.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
