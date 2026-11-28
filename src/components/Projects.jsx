import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";

export default function Projects({
  activeCategory,
  onSelectCategory,
  onOpenCaseStudy,
}) {
  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories?.includes(activeCategory));

  const flagship = filtered.find((p) => p.id === "urban-heat");
  const secondaryVisual = filtered.filter(
    (p) => p.id === "shortform-video" || p.id === "upi-fraudguard",
  );
  const engineeringText = filtered.filter(
    (p) => p.featuredLayout === "editorial-text",
  );

  return (
    <section
      id="projects"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)] mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Projects, Pipelines &amp; Research Dashboards
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Filter by discipline or inspect individual systems. External apps and live dashboards always open cleanly in a new browser tab.
        </p>
      </div>

      {/* Working Interactive Discipline Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-9"
      >
        {PROJECT_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                active
                  ? "bg-[var(--accent-strong)] text-white dark:text-[#080c12] border-transparent shadow-sm"
                  : "glass-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Flagship Project: Urban Heat Mitigation */}
      {flagship && (
        <article className="editorial-panel rounded-3xl p-6 sm:p-8 lg:p-10 mb-9">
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4"
                >
                  <span>{flagship.liveLabel || "Open Dashboard"}</span>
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

      {/* Visual Flagship Projects: Short-Form Video + UPI FraudGuard */}
      {secondaryVisual.length > 0 && (
        <div className="space-y-8 mb-9">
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
                        className="btn-glass text-xs py-2 px-3.5"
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
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-xs py-2 px-4"
                        >
                          <span>{project.liveLabel || "Open Live Demo"}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.companionDemo && (
                        <a
                          href={project.companionDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glass text-xs py-2 px-3.5"
                        >
                          <span>{project.companionLabel || "Open Risk Explorer"}</span>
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
      )}

      {/* Supporting Systems: Data Engineering Warehouse, Nestory, CodeAlpha */}
      {engineeringText.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineeringText.map((project) => (
            <article
              key={project.id}
              className="editorial-panel rounded-3xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] whitespace-nowrap">
                    {project.category}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {project.deploymentStatus}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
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

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                  >
                    <span>{project.liveLabel || "Open Dashboard"}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={project.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(project);
                    }}
                    className="text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                  >
                    Explore Case Study &rarr;
                  </a>
                )}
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
      )}
    </section>
  );
}
