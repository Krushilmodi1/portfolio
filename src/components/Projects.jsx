import { ArrowUpRight, ExternalLink, FolderGit2, Layers } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

export default function Projects({ onSelectProject }) {
  const flagship = PROJECTS.find((p) => p.id === "urban-heat-mitigation");
  const secondaryVisual = PROJECTS.filter(
    (p) => p.id === "upi-fraud-detection" || p.id === "shortform-video-impact",
  );
  const engineeringText = PROJECTS.filter((p) => p.featuredLayout === "editorial-text");

  return (
    <section id="projects" className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Projects &amp; Intelligent Systems
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Verified builds from public repositories, combining original research plots and live deployed applications.
        </p>
      </div>

      {/* 01 · Flagship Full-Width Editorial Showcase */}
      {flagship && (
        <article className="editorial-panel rounded-3xl p-6 sm:p-8 lg:p-10 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                {flagship.category}
              </span>
              <span className="text-[var(--text-muted)]">{flagship.ownership}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectProject(flagship)}
                className="btn-glass text-xs py-2 px-3.5"
              >
                <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Inspect Case Study</span>
              </button>
              <a
                href={flagship.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2 px-4"
              >
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Repository</span>
              </a>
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
                onClick={() => onSelectProject(flagship)}
                className="sm:col-span-12 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 text-left focus-visible:ring-2"
                aria-label={`Inspect ${flagship.title} spatial plot`}
              >
                <img
                  src={flagship.coverImage}
                  alt={flagship.coverAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(flagship)}
                className="sm:col-span-6 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] text-left"
                aria-label="Inspect interactive research dashboard screenshot"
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
                onClick={() => onSelectProject(flagship)}
                className="sm:col-span-6 group rounded-2xl overflow-hidden border border-[var(--border-subtle)] text-left"
                aria-label="Inspect Leaflet 1km UHVI hotspot explorer map"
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
        </article>
      )}

      {/* 02 & 03 · Alternating Visual Editorial Features */}
      <div className="space-y-8 mb-10">
        {secondaryVisual.map((project, idx) => {
          const isReversed = idx % 2 === 0;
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
                    <span className="text-[var(--text-muted)]">{project.ownership}</span>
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
                        <div className="text-[11px] text-[var(--text-muted)]">{m.label}</div>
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
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-glass text-xs py-2 px-3.5"
                    >
                      <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Case Study</span>
                    </button>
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
                        <span>Live Application</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
                    onClick={() => onSelectProject(project)}
                    className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] text-left"
                    aria-label={`Inspect ${project.title} primary visual`}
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
                    onClick={() => onSelectProject(project)}
                    className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-white text-left"
                    aria-label={`Inspect ${project.title} analytical evaluation visual`}
                  >
                    <img
                      src={project.secondaryImage}
                      alt={project.secondaryAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-48 sm:h-52 object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 04 & 05 · Honest Architectural Software Modules (No synthetic screenshots) */}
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
                <span className="text-[var(--text-muted)] text-right">{project.ownership}</span>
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
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-xs font-semibold text-[var(--accent-strong)] hover:underline"
              >
                Architecture &amp; Scope →
              </button>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-strong)] transition"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
