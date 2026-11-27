import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../data/portfolioData";

export default function EducationCerts() {
  return (
    <section
      id="education"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-16"
    >
      {/* Education Timeline */}
      <div>
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu) => (
            <article
              key={edu.degree}
              className="editorial-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)]">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                <strong className="text-[var(--text-secondary)]">Relevant Coursework: </strong>
                {edu.coursework}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Certifications Gallery */}
      <div id="certifications">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
              Credentials
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Certifications &amp; Workshops
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Verified online credentials open directly to the issuing organization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CERTIFICATIONS.map((cert) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <Award
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                      {cert.issuer}
                    </span>
                  </div>
                  {cert.link && (
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-strong)] transition shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{cert.detail}</p>
                </div>
              </>
            );

            if (cert.link) {
              return (
                <a
                  key={`${cert.issuer}-${cert.title}`}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group editorial-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[var(--border-strong)] transition"
                >
                  {inner}
                </a>
              );
            }

            return (
              <div
                key={`${cert.issuer}-${cert.title}`}
                className="editorial-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                {inner}
              </div>
            );
          })}
        </div>

        {/* Dedicated Workshop Callout (eliminates orphan 10th grid item cleanly) */}
        <div className="mt-4 editorial-panel rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-[var(--text-primary)]">
              Power BI Data Modeling &amp; Reporting Workshop
            </span>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            Completed April 2025 · Business Intelligence &amp; Visual Storytelling
          </span>
        </div>
      </div>
    </section>
  );
}
