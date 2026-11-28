import { ArrowDownRight, Download, Eye, Github, Linkedin } from "lucide-react";
import profile512 from "../assets/profile-512.webp";
import profile256 from "../assets/profile-256.webp";
import {
  PROFILE,
  RESUME_DOWNLOAD_URL,
  RESUME_FILENAME,
  RESUME_VIEW_URL,
} from "../data/portfolioData";

export default function Hero({ resolvedTheme }) {
  // Load ONLY the active theme's responsive mountain background (<35 KB desktop / <=15 KB mobile)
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
      className="relative min-h-[92vh] sm:min-h-[88vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Active-theme atmospheric mountain photograph */}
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

      {/* Directional scrim + bottom horizon melt */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--hero-scrim)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
        style={{ background: "var(--hero-bottom-fade)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial typography left column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface text-xs font-medium text-[var(--text-secondary)]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-emerald-500"
              />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                {PROFILE.headline}
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {PROFILE.name}
              </h1>

              <p className="text-lg sm:text-2xl font-normal italic text-[var(--text-secondary)] pt-1">
                {PROFILE.tagline}
              </p>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {PROFILE.bio}
            </p>

            {/* Focused Primary & Utility Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects" className="btn-primary">
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={RESUME_DOWNLOAD_URL}
                download={RESUME_FILENAME}
                className="btn-glass"
              >
                <Download className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-sm font-medium text-[var(--text-secondary)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[var(--text-primary)] transition"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-[var(--text-primary)] transition"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
              <span className="whitespace-nowrap">Ahmedabad, India</span>
            </div>
          </div>

          {/* Authentic portrait right column (5 cols) */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="glass-surface rounded-3xl p-3 sm:p-4 max-w-[300px] sm:max-w-[340px] w-full">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src={profile512}
                  srcSet={`${profile256} 256w, ${profile512} 512w`}
                  sizes="(max-width: 640px) 256px, 340px"
                  alt="Krushil Modi"
                  width="512"
                  height="512"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="pt-3.5 px-1 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    MSc Big Data Analytics &amp; AI
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    St. Xavier&apos;s College · Ahmedabad
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  2025–2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
