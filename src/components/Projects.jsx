import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

export default function Projects({ onOpenCaseStudy }) {
  const flagship = PROJECTS.find((p) => p.id === "urban-heat");
  const secondaryVisual = PROJECTS.filter(
    (p) => p.id === "shortform-video" || p.id === "upi-fraudguard",
  );
  const engineeringText = PROJECTS.filter(
    (p) => p.featuredLayout === "editorial-text",
  );

  return (
    <section
      id="projects"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Featured Projects &amp; Case Studies
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          The three featured projects from my approved resume, alongside supporting engineering work—every card links to authentic outputs and source code.
        </p>
      </div>

      {/* 01 · Flagship Full-Width Editorial Showcase (Urban Heat PINN) */}
      {flagship && (
        <article className="editorial-panel rounded-3xl p-6 sm:p-8 lg:p-10 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                {flagship.category}
              </span>
              <span className="px-2.5 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]">
                {flagship.deploymentStatus}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={flagship.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCaseStudy(flagship);
                }}
                className="btn-glass text-xs py-2 px-3.5"
              >
                <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Explore Case Study</span>
              </a>
              <a
                href={flagship.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-2 px-3.5"
              >
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
              {flagship.live && (
                <a
                  href={flagship.live}
                  className="btn-primary text-xs py-2 px-4"
                >
                  <span>{flagship.liveLabel || "Live Demo"}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {flagship.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {flagship.summary}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {flagship.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl p-3 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]"
                  >
                    <div className="text-lg font-bold text-[var(--text-primary)]">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {flagship.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-12 gap-3.5 items-stretch">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(flagship)}
                className="sm:col-span-12 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-slate-50 dark:bg-slate-200/95 text-left"
                aria-label={`Open ${flagship.shortTitle} case study`}
              >
                <img
                  src={flagship.coverImage}
                  alt={flagship.coverAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover dark:brightness-[0.96] transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
              <button
                type="button"
                onClick={() => onOpenCaseStudy(flagship)}
                className="sm:col-span-6 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] text-left"
                aria-label="Inspect research dashboard preview"
              >
                <img
                  src={flagship.secondaryImage}
                  alt={flagship.secondaryAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 sm:h-44 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
              <button
                type="button"
                onClick={() => onOpenCaseStudy(flagship)}
                className="sm:col-span-6 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] text-left"
                aria-label="Inspect Ahmedabad UHVI hotspot map"
              >
                <img
                  src="/media/projects/uhm-hotspot-map.webp"
                  alt="Ahmedabad 1km Grid UHVI Hazard Index Spatial Explorer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 sm:h-44 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>

          {flagship.architectureSteps?.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-2 lg:grid-cols-4 gap-3">
              {flagship.architectureSteps.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-xl p-3 bg-[var(--bg-secondary)]/45 border border-[var(--border-subtle)]"
                >
                  <div className="text-[11px] font-mono font-semibold text-[var(--accent-strong)]">
                    {step.stage}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">
                    {step.detail}
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      )}

      {/* 02 & 03 · Short-Form Video Research + UPI FraudGuard */}
      <div className="space-y-8 mb-10">
        {secondaryVisual.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={project.id}
              className="editorial-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid lg:grid-cols-12 gap-7 items-center">
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {project.deploymentStatus}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl p-2.5 bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)]"
                      >
                        <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-2.5 py-0.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <a
                      href={project.slug}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(project);
                      }}
                      className={project.live ? "btn-glass text-xs py-2 px-3.5" : "btn-primary text-xs py-2 px-4"}
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Explore Case Study</span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass text-xs py-2 px-3.5"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target={project.live.startsWith("/") ? undefined : "_blank"}
                        rel={project.live.startsWith("/") ? undefined : "noopener noreferrer"}
                        className="btn-primary text-xs py-2 px-4"
                      >
                        <span>{project.liveLabel || "Live Demo"}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.companionDemo && (
                      <a
                        href={project.companionDemo}
                        className="btn-glass text-xs py-2 px-3.5"
                      >
                        <span>{project.companionLabel || "Public Explorer"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-slate-50 dark:bg-slate-200/95 text-left"
                    aria-label={`Open ${project.shortTitle} primary visual`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.coverAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-48 sm:h-52 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-slate-50 dark:bg-slate-200/95 text-left"
                    aria-label={`Open ${project.shortTitle} evaluation chart`}
                  >
                    <img
                      src={project.secondaryImage}
                      alt={project.secondaryAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-48 sm:h-52 object-contain p-1.5 dark:brightness-[0.96] transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 04 & 05 · Additional Verified Engineering Builds */}
      <div className="grid md:grid-cols-12 gap-6">
        {engineeringText.map((project, idx) => (
          <article
            key={project.id}
            className={`${
              idx === 0 ? "md:col-span-7" : "md:col-span-5"
            } editorial-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] whitespace-nowrap shrink-0">
                  {project.category}
                </span>
                <span className="text-[var(--text-muted)] text-right">
                  {project.deploymentStatus}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium px-2.5 py-0.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
              <a
                href={project.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCaseStudy(project);
                }}
                className="text-xs font-semibold text-[var(--accent-strong)] hover:underline"
              >
                Explore Case Study →
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-strong)] transition"
              >
                <span>Source Code</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
