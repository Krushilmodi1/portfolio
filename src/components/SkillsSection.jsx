import { useState } from "react";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { EVIDENCE_SKILLS, PROJECTS } from "../data/portfolioData";

export default function SkillsSection({ onSelectProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const connectedProjects = selectedSkill
    ? PROJECTS.filter((p) => selectedSkill.projectIds?.includes(p.id))
    : [];

  return (
    <section
      id="skills"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            Skills &amp; Evidence
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Connected Capabilities Across Data &amp; AI
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Every skill below comes directly from coursework, certificates, or applied projects—with zero artificial percentage bars. Click any skill to see where it was used.
        </p>
      </div>

      {/* Interactive Skill Connections Banner */}
      {selectedSkill && (
        <div
          aria-live="polite"
          className="glass-surface rounded-3xl p-5 sm:p-6 space-y-4 border border-[var(--accent)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                Skill Connection
              </span>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Where I applied {selectedSkill.name}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                {selectedSkill.proof}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="btn-glass text-xs py-1.5 px-3.5"
            >
              Clear selection
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {connectedProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl p-4 bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    {proj.category}
                  </span>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-1">
                    {proj.title}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>Live Explorer</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Balanced Skill Domains Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {EVIDENCE_SKILLS.map((group, idx) => (
          <div
            key={group.domain}
            className="editorial-panel rounded-3xl p-6 sm:p-7 space-y-4"
          >
            <div className="space-y-1.5 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-[var(--accent-strong)]">
                  0{idx + 1}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)]">
                  <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Select to trace projects</span>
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
                const active = selectedSkill?.name === item.name;
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(active ? null : item)}
                      aria-pressed={active}
                      className={`w-full text-left flex items-start justify-between gap-3 rounded-2xl p-3 border transition ${
                        active
                          ? "bg-[var(--nav-pill)] border-[var(--accent-strong)]"
                          : "bg-[var(--bg-secondary)]/55 border-[var(--border-subtle)] hover:border-[var(--accent)]"
                      }`}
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
                      <ArrowRight
                        className="w-4 h-4 shrink-0 text-[var(--text-muted)] mt-0.5"
                        aria-hidden="true"
                      />
                    </button>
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
