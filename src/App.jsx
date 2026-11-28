import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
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
  const [resolvedTheme, setResolvedTheme] = useState(() => resolveTheme(themePref));
  const [activeSection, setActiveSection] = useState("home");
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

  // Keep page title accurate for both portfolio home and deep project case-study routes
  useEffect(() => {
    if (routeProject) {
      document.title = `${routeProject.shortTitle} | Krushil Modi`;
    } else {
      document.title =
        "Krushil Modi — Data Analytics, AI & ML, Software Engineering";
    }
  }, [routeProject]);

  // Sync theme class & system listener
  useEffect(() => {
    const apply = (pref) => {
      const target = resolveTheme(pref);
      setResolvedTheme(target);
      const root = document.documentElement;
      if (target === "dark") {
        root.classList.add("dark");
        root.dataset.theme = "dark";
      } else {
        root.classList.remove("dark");
        root.dataset.theme = "light";
      }
    };

    apply(themePref);
    try {
      localStorage.setItem("krushil_theme_pref", themePref);
    } catch {
      // ignore storage errors
    }

    if (themePref !== "system" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => apply("system");
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [themePref]);

  // Lightweight section reveal + scroll-spy observer (re-attaches whenever returning to homepage)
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
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const handleScroll = () => {
      const marker = window.scrollY + 140;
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

  const cycleTheme = () => {
    setThemePref((prev) => {
      if (prev === "system") return resolvedTheme === "dark" ? "light" : "dark";
      if (prev === "light") return "dark";
      return "system";
    });
  };

  const openCaseStudy = (project) => {
    if (!project?.slug) return;
    window.history.pushState({}, "", project.slug);
    setRouteProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHomeSection = (sectionId = "home") => {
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
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={routeProject ? "projects" : activeSection}
        themePref={themePref}
        onCycleTheme={cycleTheme}
        onNavigateSection={navigateHomeSection}
      />

      <main id="main-content" className="flex-1">
        {routeProject ? (
          <ProjectCaseStudyPage
            project={routeProject}
            onBack={() => navigateHomeSection("projects")}
          />
        ) : (
          <>
            <Hero resolvedTheme={resolvedTheme} />
            <About />
            <Projects onOpenCaseStudy={openCaseStudy} />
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
    </div>
  );
}
