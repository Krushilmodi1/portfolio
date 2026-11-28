import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PipelineShowcase from "./components/PipelineShowcase";
import Projects from "./components/Projects";
import ResearchSection from "./components/ResearchSection";
import SkillsSection from "./components/SkillsSection";
import EducationCerts from "./components/EducationCerts";
import GitHubActivity from "./components/GitHubActivity";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProjectCaseStudyPage from "./components/ProjectCaseStudyPage";
import { PROJECTS } from "./data/portfolioData";

const GlobalSearchModal = lazy(() => import("./components/GlobalSearchModal"));
const AssistantWidget = lazy(() => import("./components/AssistantWidget"));

const SECTION_IDS = [
  "home",
  "about",
  "pipeline",
  "projects",
  "research",
  "skills",
  "education",
  "resume",
  "contact",
];

function resolveTheme(pref) {
  if (pref === "dark" || pref === "light") return pref;
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "dark";
}

function findProjectByPath(pathname) {
  const clean = pathname.replace(/\/+$/, "");
  return PROJECTS.find((p) => p.slug === clean) || null;
}

export default function App() {
  const [themePref, setThemePref] = useState(() => {
    try {
      return localStorage.getItem("krushil_theme_pref") || "system";
    } catch {
      return "system";
    }
  });
  const [accent, setAccent] = useState(() => {
    try {
      return localStorage.getItem("krushil_accent") || "glacier";
    } catch {
      return "glacier";
    }
  });
  const [reducedFx, setReducedFx] = useState(() => {
    try {
      return localStorage.getItem("krushil_reduced_fx") === "true";
    } catch {
      return false;
    }
  });

  const [resolvedTheme, setResolvedTheme] = useState(() => resolveTheme(themePref));
  const [activeSection, setActiveSection] = useState("home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("open") === "assistant";
  });

  const [routeProject, setRouteProject] = useState(() =>
    typeof window !== "undefined"
      ? findProjectByPath(window.location.pathname)
      : null,
  );

  useEffect(() => {
    const onPopState = () => {
      setRouteProject(findProjectByPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Global keyboard shortcut: Ctrl+K / Cmd+K opens Search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (routeProject) {
      document.title = `${routeProject.shortTitle} | Krushil Modi`;
    } else {
      document.title =
        "Krushil Modi — Aspiring Data Engineer | M.Sc. Big Data Analytics & AI";
    }
  }, [routeProject]);

  // Sync theme, accent tint, and reduced effects
  useEffect(() => {
    const apply = (pref) => {
      const target = resolveTheme(pref);
      setResolvedTheme(target);
      const root = document.documentElement;
      root.classList.toggle("dark", target === "dark");
      root.dataset.theme = target;
      root.dataset.accent = accent;
      root.dataset.reducedFx = String(reducedFx);
    };
    apply(themePref);
    try {
      localStorage.setItem("krushil_theme_pref", themePref);
      localStorage.setItem("krushil_accent", accent);
      localStorage.setItem("krushil_reduced_fx", String(reducedFx));
    } catch {
      // ignore storage errors
    }

    if (themePref !== "system" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => apply("system");
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [themePref, accent, reducedFx]);

  useEffect(() => {
    if (routeProject) return undefined;

    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const handleScroll = () => {
      const marker = window.scrollY + 150;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && marker >= el.offsetTop) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [routeProject]);

  const openCaseStudy = useCallback((project) => {
    if (!project?.slug) return;
    window.history.pushState({}, "", project.slug);
    setRouteProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openCaseStudyBySlug = useCallback(
    (slug) => {
      const proj = PROJECTS.find((p) => p.slug === slug);
      if (proj) openCaseStudy(proj);
    },
    [openCaseStudy],
  );

  const navigateHomeSection = useCallback(
    (sectionId = "home") => {
      if (routeProject) {
        window.history.pushState({}, "", "/");
        setRouteProject(null);
        setTimeout(() => {
          if (sectionId === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
          }
        }, 60);
      } else if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [routeProject],
  );

  const resetAppearance = () => {
    setThemePref("system");
    setAccent("glacier");
    setReducedFx(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={routeProject ? "projects" : activeSection}
        themePref={themePref}
        onSetThemePref={setThemePref}
        accent={accent}
        onSetAccent={setAccent}
        reducedFx={reducedFx}
        onToggleReducedFx={setReducedFx}
        onResetAppearance={resetAppearance}
        onNavigateSection={navigateHomeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {routeProject ? (
          <ProjectCaseStudyPage
            project={routeProject}
            onBack={() => navigateHomeSection("projects")}
          />
        ) : (
          <>
            <Hero
              resolvedTheme={resolvedTheme}
              onOpenAssistant={() => setAssistantOpen(true)}
            />
            <About onOpenAssistant={() => setAssistantOpen(true)} />
            <PipelineShowcase />
            <Projects
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              onOpenCaseStudy={openCaseStudy}
            />
            <ResearchSection />
            <SkillsSection />
            <EducationCerts />
            <GitHubActivity />
            <ResumeSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer />

      {/* Lightweight lazy-loaded Global Search */}
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            onClose={() => setSearchOpen(false)}
            onNavigateSection={navigateHomeSection}
            onOpenCaseStudy={openCaseStudy}
          />
        </Suspense>
      )}

      {/* Lazy-load complete AI Assistant module only when opened (keeps initial bundle fast) */}
      {assistantOpen ? (
        <Suspense fallback={null}>
          <AssistantWidget
            isOpen={assistantOpen}
            onToggleOpen={setAssistantOpen}
            onNavigateSection={navigateHomeSection}
            onOpenCaseStudyBySlug={openCaseStudyBySlug}
            onFilterCategory={setActiveCategory}
          />
        </Suspense>
      ) : (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          aria-label="Open Ask My Portfolio assistant"
          className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 glass-nav-capsule rounded-full px-4 py-2.5 items-center gap-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
        >
          <Sparkles className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Ask My Portfolio</span>
        </button>
      )}
    </div>
  );
}
