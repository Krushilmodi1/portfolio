import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";
import MiloMascot from "./components/MiloMascot";
import DeferredSection from "./components/DeferredSection";
import { unlockAllSections } from "./utils/sectionEvents";
import { PROJECTS, RESUME_VIEW_URL } from "./data/portfolioData";

const Projects = lazy(() => import("./components/Projects"));
const ResearchSection = lazy(() => import("./components/ResearchSection"));
const SkillsSection = lazy(() => import("./components/SkillsSection"));
const EducationCerts = lazy(() => import("./components/EducationCerts"));
const GitHubActivity = lazy(() => import("./components/GitHubActivity"));
const ResumeSection = lazy(() => import("./components/ResumeSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));
const ProjectCaseStudyPage = lazy(() => import("./components/ProjectCaseStudyPage"));
const GlobalSearchModal = lazy(() => import("./components/GlobalSearchModal"));
const MiloWidget = lazy(() => import("./components/MiloWidget"));

const ACTION_LABELS = {
  navigate_home: "Go Home",
  navigate_projects: "View Projects",
  navigate_research: "View Research",
  navigate_skills: "See Skills",
  navigate_education: "Education & Certs",
  navigate_certifications: "Certifications",
  navigate_resume: "Resume Section",
  navigate_contact: "Contact Krushil",
  navigate_pipeline: "Data Pipeline",
  open_resume_view: "View Resume",
  open_case_urban_heat: "Urban Heat Study",
  open_case_shortform: "Short-Form Study",
  open_case_fraudguard: "UPI FraudGuard",
  open_demo_urban_heat: "Open Dashboard",
  open_demo_shortform: "Open Dashboard",
  open_demo_fraudguard: "Open Dashboard",
  open_demo_pipeline: "Open Dashboard",
};

function resolveTheme(pref) {
  if (pref === "dark" || pref === "light") return pref;
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "dark";
}

function findProjectByPath(pathname) {
  const clean = pathname.replace(/\/+$/, "");
  return PROJECTS.find((p) => `/projects/${p.slug}` === clean || p.slug === clean) || null;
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

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [miloMounted, setMiloMounted] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("open") === "assistant";
  });
  const [miloOpen, setMiloOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("open") === "assistant";
  });

  const [routeProject, setRouteProject] = useState(() =>
    typeof window !== "undefined" ? findProjectByPath(window.location.pathname) : null,
  );

  const openMilo = useCallback(() => {
    setMiloMounted(true);
    setMiloOpen(true);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRouteProject(findProjectByPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Global keyboard shortcuts: Ctrl+K Search, Escape closes Milo
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape" && miloOpen) {
        setMiloOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [miloOpen]);

  useEffect(() => {
    if (routeProject) {
      document.title = `${routeProject.title} | Krushil Modi`;
    } else {
      document.title = "Krushil Modi | Data Engineering, Analytics, Data Science & AI";
    }
  }, [routeProject]);

  // Sync theme, accent tint, and reduced transparency
  useEffect(() => {
    const apply = (pref) => {
      const target = resolveTheme(pref);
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
      // ignore storage restrictions
    }

    if (themePref !== "system" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => apply("system");
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [themePref, accent, reducedFx]);

  // Reveal sections smoothly on scroll (including lazily mounted sections)
  useEffect(() => {
    if (routeProject) return undefined;
    const observed = new WeakSet();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );

    const scanReveals = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          revealObserver.observe(el);
        }
      });
    };

    scanReveals();
    const rootMain = document.getElementById("main-content");
    const domObserver = rootMain
      ? new MutationObserver(scanReveals)
      : null;
    domObserver?.observe(rootMain, { childList: true, subtree: true });

    return () => {
      revealObserver.disconnect();
      domObserver?.disconnect();
    };
  }, [routeProject]);

  const openCaseStudy = useCallback((project) => {
    if (!project?.slug) return;
    const nextPath = project.slug.startsWith("/") ? project.slug : `/projects/${project.slug}`;
    window.history.pushState({}, "", nextPath);
    setRouteProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openCaseStudyBySlug = useCallback(
    (slug) => {
      const proj = PROJECTS.find((p) => p.slug === slug || `/projects/${p.slug}` === slug);
      if (proj) openCaseStudy(proj);
    },
    [openCaseStudy],
  );

  const navigateHomeSection = useCallback(
    (sectionId = "home") => {
      const scrollWhenReady = (targetId, tries = 0) => {
        const el = document.getElementById(targetId);
        const pending = document.querySelectorAll('[data-deferred="true"]').length;
        if (el && ((pending === 0 && !el.dataset.deferred) || tries >= 30)) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
        if (tries < 35) {
          setTimeout(() => scrollWhenReady(targetId, tries + 1), 60);
        }
      };

      if (routeProject) {
        window.history.pushState({}, "", "/");
        setRouteProject(null);
        if (sectionId === "home") {
          setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 80);
        } else {
          setTimeout(() => {
            unlockAllSections();
            scrollWhenReady(sectionId);
          }, 80);
        }
      } else if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        unlockAllSections();
        scrollWhenReady(sectionId);
      }
    },
    [routeProject],
  );

  const handleMiloAction = useCallback(
    (actionId) => {
      setMiloOpen(false);
      switch (actionId) {
        case "navigate_home":
          navigateHomeSection("home");
          break;
        case "navigate_projects":
          navigateHomeSection("projects");
          break;
        case "navigate_research":
          navigateHomeSection("research");
          break;
        case "navigate_skills":
          navigateHomeSection("skills");
          break;
        case "navigate_education":
          navigateHomeSection("education");
          break;
        case "navigate_certifications":
          navigateHomeSection("certifications");
          break;
        case "navigate_resume":
          navigateHomeSection("resume");
          break;
        case "navigate_contact":
          navigateHomeSection("contact");
          break;
        case "navigate_pipeline":
          navigateHomeSection("pipeline");
          break;
        case "open_resume_view":
          window.open(RESUME_VIEW_URL, "_blank", "noopener,noreferrer");
          break;
        case "open_case_urban_heat":
          openCaseStudyBySlug("urban-heat");
          break;
        case "open_case_shortform":
          openCaseStudyBySlug("shortform-video");
          break;
        case "open_case_fraudguard":
          openCaseStudyBySlug("upi-fraudguard");
          break;
        case "open_demo_urban_heat":
          window.open("/demos/urban-heat/", "_blank", "noopener,noreferrer");
          break;
        case "open_demo_shortform":
          window.open("/demos/shortform-video/", "_blank", "noopener,noreferrer");
          break;
        case "open_demo_fraudguard":
          window.open("/demos/upi-fraudguard/", "_blank", "noopener,noreferrer");
          break;
        case "open_demo_pipeline":
          window.open("/demos/data-pipeline/", "_blank", "noopener,noreferrer");
          break;
        default:
          break;
      }
    },
    [navigateHomeSection, openCaseStudyBySlug],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        themePref={themePref}
        onSetThemePref={setThemePref}
        accent={accent}
        onSetAccent={setAccent}
        reducedFx={reducedFx}
        onToggleReducedFx={() => setReducedFx((v) => !v)}
        isCaseStudy={Boolean(routeProject)}
        onGoHome={navigateHomeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMilo={openMilo}
      />

      <main id="main-content" className="flex-1">
        {routeProject ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            <ProjectCaseStudyPage
              project={routeProject}
              onBack={() => navigateHomeSection("projects")}
            />
          </Suspense>
        ) : (
          <>
            <Hero onOpenMilo={openMilo} />
            <About />
            <DeferredSection id="projects" minHeight="720px">
              <Projects
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onSelectProject={openCaseStudy}
              />
            </DeferredSection>
            <DeferredSection id="research" minHeight="560px">
              <ResearchSection />
            </DeferredSection>
            <DeferredSection id="skills" minHeight="480px">
              <SkillsSection onSelectProject={openCaseStudy} />
            </DeferredSection>
            <DeferredSection id="education" minHeight="540px">
              <EducationCerts />
            </DeferredSection>
            <DeferredSection id="github" minHeight="320px">
              <GitHubActivity />
            </DeferredSection>
            <DeferredSection id="resume" minHeight="360px">
              <ResumeSection />
            </DeferredSection>
            <DeferredSection id="contact" minHeight="480px">
              <ContactSection />
            </DeferredSection>
          </>
        )}
      </main>

      <Footer />

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            onClose={() => setSearchOpen(false)}
            onNavigateSection={navigateHomeSection}
            onOpenCaseStudy={openCaseStudy}
          />
        </Suspense>
      )}

      {/* Lightweight inline desktop Milo launcher — loads complete Milo UI lazily on first open */}
      {!miloOpen && (
        <button
          type="button"
          onClick={openMilo}
          aria-label="Open Milo — Your Portfolio Companion"
          className="hidden lg:flex fixed bottom-5 right-5 z-40 items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full glass-nav-capsule text-[var(--text-primary)] hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all group"
        >
          <MiloMascot mood="happy" size={34} />
          <div className="text-left leading-tight">
            <div className="text-xs font-bold tracking-tight">Milo</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">Portfolio Guide</div>
          </div>
        </button>
      )}

      {miloMounted && (
        <Suspense fallback={null}>
          <MiloWidget
            open={miloOpen}
            onOpen={openMilo}
            onClose={() => setMiloOpen(false)}
            onTriggerAction={handleMiloAction}
            actionLabels={ACTION_LABELS}
            hideLauncher
          />
        </Suspense>
      )}
    </div>
  );
}
