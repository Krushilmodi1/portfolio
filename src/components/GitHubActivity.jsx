import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, GitFork, Github } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const FALLBACK_REPOS = [
  {
    name: "urban_heat_mitigation",
    desc: "Ahmedabad 1 km spatial thermal modeling with PyTorch PINN and Leaflet decision dashboard.",
    lang: "Python · HTML",
    url: "https://github.com/Krushilmodi1/urban_heat_mitigation",
  },
  {
    name: "upi-fraud-detection",
    desc: "Explainable fraud detection (0.9738 ROC-AUC XGBoost + TreeSHAP, FastAPI, NLP triage, Docker & CI).",
    lang: "Python · JavaScript · Docker",
    url: "https://github.com/Krushilmodi1/upi-fraud-detection",
  },
  {
    name: "Impact-of-shortform_video",
    desc: "Statistical and ML evaluation across 207 student survey responses using K-Means, LDA, and ANOVA.",
    lang: "Jupyter Notebook",
    url: "https://github.com/Krushilmodi1/Impact-of-shortform_video",
  },
  {
    name: "real-estate-marketplace",
    desc: "React 18 & TypeScript property marketplace architecture with Google Maps & Supabase.",
    lang: "TypeScript",
    url: "https://github.com/Krushilmodi1/real-estate-marketplace",
  },
];

export default function GitHubActivity() {
  const [ghMeta, setGhMeta] = useState({
    followers: 2,
    publicRepos: 9,
    liveSynced: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Krushilmodi1", {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          setGhMeta({
            followers: data.followers ?? 2,
            publicRepos: data.public_repos,
            liveSynced: true,
          });
        }
      })
      .catch(() => {
        // Graceful fallback already initialized
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <div className="editorial-panel rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
              Open Source &amp; Coding Practice
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              GitHub &amp; Algorithmic Activity
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass py-2 px-4 text-xs"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@Krushilmodi1 ({ghMeta.publicRepos} public)</span>
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass py-2 px-4 text-xs"
            >
              <Code2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>LeetCode @krushilModi (24 solved)</span>
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          {FALLBACK_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl p-4 bg-[var(--bg-secondary)]/50 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <GitFork className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-sm font-bold text-[var(--text-primary)] break-words">
                  {repo.name}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {repo.desc}
                </p>
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                {repo.lang}
              </div>
            </a>
          ))}
        </div>

        <p className="text-[11px] text-[var(--text-muted)] mt-5">
          Featured personal repositories only (external/collaborative projects excluded from personal ownership metrics).{" "}
          {ghMeta.liveSynced ? `Live GitHub API verified (${ghMeta.followers} followers).` : ""}
        </p>
      </div>
    </section>
  );
}
