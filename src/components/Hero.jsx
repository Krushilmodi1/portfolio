import { ArrowDownRight, Eye, Github, Linkedin, Sparkles } from "lucide-react";
import profile512 from "../assets/profile-512.webp";
import profile256 from "../assets/profile-256.webp";
import {
  PROFILE,
  RESUME_DOWNLOAD_URL,
  RESUME_FILENAME,
  RESUME_VIEW_URL,
} from "../data/portfolioData";

export default function Hero({ resolvedTheme, onOpenAssistant }) {
  const bgDesktop =
    resolvedTheme === "dark"
      ? "/backgrounds/obsidian-1600.webp"
      : "/backgrounds/pearl-1600.webp";
  const bgMobile =
    resolvedTheme === "dark"
      ? "/backgrounds/obsidian-960.webp"
      : "/backgrounds/pearl-960.webp";

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      <picture aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        <source media="(max-width: 767px)" srcSet={bgMobile} type="image/webp" />
        <img
          src={bgDesktop}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--hero-scrim)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{ background: "var(--hero-bottom-fade)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial introduction (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface text-xs font-medium text-[var(--text-secondary)]">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                {PROFILE.headline}
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-xl font-medium text-[var(--text-secondary)]">
                {PROFILE.subHeadline}
              </p>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {PROFILE.heroIntro}
            </p>

            {/* Primary Actions (Explore My Work + View Resume) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#projects" className="btn-primary">
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <Eye className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>View Resume</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenAssistant && onOpenAssistant()}
                className="btn-glass text-xs px-3.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Ask My Portfolio</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
              <a
                href={RESUME_DOWNLOAD_URL}
                download={RESUME_FILENAME}
                className="hover:text-[var(--text-primary)] underline-offset-4 hover:underline transition"
              >
                Download PDF
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Authentic portrait without any memorial-style academic date badges */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <figure className="glass-surface rounded-3xl p-3 sm:p-4 max-w-[290px] sm:max-w-[330px] w-full m-0">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src={profile512}
                  srcSet={`${profile256} 256w, ${profile512} 512w`}
                  sizes="(max-width: 640px) 256px, 330px"
                  alt="Portrait of Krushil Modi"
                  width="512"
                  height="512"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</span>
                <span>Ahmedabad, Gujarat</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
