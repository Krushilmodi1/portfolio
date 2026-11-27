import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ResearchSection from "./components/ResearchSection";
import SkillsSection from "./components/SkillsSection";
import EducationCerts from "./components/EducationCerts";
import GitHubActivity from "./components/GitHubActivity";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";

const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "research",
  "skills",
  "education",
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
  const [selectedProject, setSelectedProject] = useState(null);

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

  // Lightweight section reveal + scroll-spy observer
  useEffect(() => {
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
  }, []);

  const cycleTheme = () => {
    setThemePref((prev) => {
      if (prev === "system") return resolvedTheme === "dark" ? "light" : "dark";
      if (prev === "light") return "dark";
      return "system";
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        themePref={themePref}
        onCycleTheme={cycleTheme}
      />

      <main id="main-content" className="flex-1">
        <Hero resolvedTheme={resolvedTheme} />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <ResearchSection />
        <SkillsSection />
        <EducationCerts />
        <GitHubActivity />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
