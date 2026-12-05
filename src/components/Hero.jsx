import { useEffect, useState } from "react";
import { ArrowDownRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import profile192 from "../assets/profile-192.webp";
import profile256 from "../assets/profile-256.webp";
import profile512 from "../assets/profile-512.webp";
import { PROFILE, RESUME_VIEW_URL } from "../data/portfolioData";
import MiloMascot from "./MiloMascot";

export default function Hero({ onOpenMilo }) {
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true,
  );

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains("dark"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="relative hero-mountain min-h-[calc(100svh-1rem)] lg:min-h-[86vh] flex items-center overflow-hidden pt-20 pb-12 lg:pt-24 lg:pb-16"
    >
      <img
        src={isDark ? "/backgrounds/obsidian-960.webp" : "/backgrounds/pearl-960.webp"}
        srcSet={
          isDark
            ? "/backgrounds/obsidian-960.webp 960w, /backgrounds/obsidian-1600.webp 1600w"
            : "/backgrounds/pearl-960.webp 960w, /backgrounds/pearl-1600.webp 1600w"
        }
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[50%_42%]"
      />
      {/* Atmospheric transition veil preserving mountain clarity & text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-gradient)" }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Column — Balanced Professional Narrative */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-medium glass-surface text-[var(--text-primary)] mx-auto lg:mx-0">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                {PROFILE.identityLine}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl font-semibold text-[var(--accent-strong)] max-w-2xl mx-auto lg:mx-0 leading-snug pt-0.5">
                {PROFILE.personalStatement}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0">
              {PROFILE.heroIntro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
              <a href="#projects" className="btn-primary text-xs sm:text-sm py-2.5 px-5">
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs sm:text-sm py-2.5 px-5"
              >
                <FileText className="w-4 h-4 text-[var(--accent-strong)]" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>

            {/* Secondary Actions: GitHub, LinkedIn, Contact, Meet Milo */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Krushil Modi"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium glass-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Krushil Modi"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium glass-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium glass-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contact</span>
              </a>

              <button
                type="button"
                onClick={onOpenMilo}
                className="inline-flex items-center gap-1.5 rounded-full pl-2 pr-3 py-1 text-xs font-semibold glass-surface text-[var(--accent-strong)] hover:border-[var(--accent)] transition"
              >
                <MiloMascot mood="happy" size={20} />
                <span>Meet Milo</span>
              </button>
            </div>
          </div>

          {/* Right Column / Compact Mobile Top — Pure Circular Fluid Glass Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center shrink-0">
            <div className="portrait-halo ambient-float w-28 h-28 sm:w-36 sm:h-36 lg:w-[292px] lg:h-[292px]">
              <div className="portrait-inner-ring w-full h-full">
                <img
                  src={profile256}
                  srcSet={`${profile192} 192w, ${profile256} 256w, ${profile512} 512w`}
                  sizes="(max-width: 639px) 112px, (max-width: 1023px) 144px, 292px"
                  alt="Circular portrait of Krushil Modi"
                  width="512"
                  height="512"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[52%_20%] select-none"
                />
                <div className="portrait-sheen" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
