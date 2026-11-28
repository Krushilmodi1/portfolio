import { useEffect, useState } from "react";
import { Award, ExternalLink, Eye, GraduationCap, X } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../data/portfolioData";

export default function EducationCerts() {
  const [activeCertPreview, setActiveCertPreview] = useState(null);

  useEffect(() => {
    if (!activeCertPreview) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveCertPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCertPreview]);

  const categories = [
    "Machine Learning & AI",
    "Data Analytics & Engineering",
    "Software Architecture & Systems",
    "Additional Coursework (Listed on Resume)",
  ];

  return (
    <section
      id="education"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14"
    >
      {/* Compact Academic Journey */}
      <div>
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)] mb-2">
            Academic Background
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {EDUCATION.map((edu) => (
            <article
              key={edu.degree}
              className="editorial-panel rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)]">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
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

      {/* Verified Credentials Grouped by Domain */}
      <div id="certifications" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)] mb-2">
              Credentials &amp; Coursework
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Verified Certificates &amp; Training
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
            Course-completion certificates with verified issuer links or scanned certificate images are distinguished cleanly from additional resume coursework.
          </p>
        </div>

        <div className="space-y-7">
          {categories.map((cat) => {
            const items = CERTIFICATIONS.filter((c) => c.category === cat);
            if (!items.length) return null;
            return (
              <div key={cat} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                  {cat}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {items.map((cert) => (
                    <article
                      key={cert.id}
                      className="editorial-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                            <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{cert.issuer}</span>
                          </span>
                          <span className="text-[11px] font-medium text-[var(--text-muted)]">
                            {cert.issued}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-[var(--text-muted)]">{cert.detail}</p>
                      </div>

                      {(cert.previewImage || cert.verifyUrl) && (
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                          {cert.previewImage && (
                            <button
                              type="button"
                              onClick={() => setActiveCertPreview(cert)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-strong)] hover:opacity-90 transition"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>View Certificate</span>
                            </button>
                          )}
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition"
                            >
                              <span>Verify Credential</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      {activeCertPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertPreview.title}
          onClick={() => setActiveCertPreview(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-2xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-subtle)]">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--accent-strong)]">
                  {activeCertPreview.issuer} · {activeCertPreview.issued}
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                  {activeCertPreview.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertPreview(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-3">
              <img
                src={activeCertPreview.previewImage}
                alt={`${activeCertPreview.title} certificate issued to Krushil Modi`}
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
