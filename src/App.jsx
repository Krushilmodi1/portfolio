import { lazy, Suspense, useCallback, useEffect, useState } from "react";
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
import MiloWidget from "./components/MiloWidget";
import { PROJECTS } from "./data/portfolioData";

const GlobalSearchModal = lazy(() => import("./components/GlobalSearchModal"));

const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "research",
  "skills",
  "education",
  "resume",
  "contact",
];

const RESUME_VIEW_URL = "/resume/Krushil_Modi_Resume.pdf";

// Milo action → human-readable button label
const ACTION_LABELS = {
  navigate_home: "Go Home",
  navigate_projects: "View Projects",
  navigate_research: "View Research",
  navigate_skills: "See Skills",
  navigate_education: "Education & Certs",
  navigate_certifications: "Certifications",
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
  const [miloOpen, setMiloOpen] = useState(false);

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
      // Escape closes Milo
      if (e.key === "Escape" && miloOpen) {
        setMiloOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [miloOpen]);

  useEffect(() => {
    if (routeProject) {
      document.title = `${routeProject.shortTitle} | Krushil Modi`;
    } else {
      document.title =
        "Krushil Modi — Data Analytics · Data Science · AI & ML";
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

  // Milo action dispatcher — called when user taps an action button in a Milo response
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
        case "navigate_certifications":
          navigateHomeSection("education");
          break;
        case "navigate_contact":
          navigateHomeSection("contact");
          break;
        case "navigate_pipeline":
          navigateHomeSection("projects");
          break;
        case "open_resume_view":
          window.open(RESUME_VIEW_URL, "_blank", "noopener");
          break;
        case "open_case_urban_heat":
          openCaseStudyBySlug("/projects/urban-heat");
          break;
        case "open_case_shortform":
          openCaseStudyBySlug("/projects/shortform-video");
          break;
        case "open_case_fraudguard":
          openCaseStudyBySlug("/projects/upi-fraudguard");
          break;
        case "open_demo_urban_heat":
          window.open("/demos/urban-heat/", "_blank", "noopener");
          break;
        case "open_demo_shortform":
          window.open("/demos/shortform-video/", "_blank", "noopener");
          break;
        case "open_demo_fraudguard":
          window.open("/demos/upi-fraudguard/", "_blank", "noopener");
          break;
        case "open_demo_pipeline":
          window.open("/demos/data-pipeline/", "_blank", "noopener");
          break;
        default:
          break;
      }
    },
    [navigateHomeSection, openCaseStudyBySlug],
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
        onOpenAssistant={() => setMiloOpen(true)}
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
              onOpenAssistant={() => setMiloOpen(true)}
            />
            <About onOpenAssistant={() => setMiloOpen(true)} />
            <Projects
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              onOpenCaseStudy={openCaseStudy}
            />
            <PipelineShowcase />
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

      {/* Milo — Fluid Glass Puppy Companion */}
      <MiloWidget
        open={miloOpen}
        onOpen={() => setMiloOpen(true)}
        onClose={() => setMiloOpen(false)}
        onTriggerAction={handleMiloAction}
        actionLabels={ACTION_LABELS}
      />
    </div>
  );
}
