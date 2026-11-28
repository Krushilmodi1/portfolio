import knowledge from "../data/assistantKnowledge.json";

export const ALLOWLISTED_ACTIONS = {
  navigate_projects: { label: "Browse All Projects", type: "scroll", target: "projects" },
  navigate_pipeline: { label: "Inspect Data Pipeline", type: "scroll", target: "pipeline" },
  navigate_research: { label: "View Research Section", type: "scroll", target: "research" },
  navigate_skills: { label: "Evidence-Based Skills", type: "scroll", target: "skills" },
  navigate_education: { label: "Education & Credentials", type: "scroll", target: "education" },
  navigate_contact: { label: "Contact Krushil", type: "scroll", target: "contact" },
  filter_data_engineering: { label: "Filter Data Engineering Projects", type: "filter", category: "Data Engineering" },
  open_resume_view: { label: "Open Resume PDF ↗", type: "external", href: knowledge.identity.resumeUrl },
  open_case_urban_heat: { label: "Urban Heat Case Study", type: "case", slug: "/projects/urban-heat" },
  open_case_shortform: { label: "Short-Form Video Case Study", type: "case", slug: "/projects/shortform-video" },
  open_case_fraudguard: { label: "FraudGuard Case Study", type: "case", slug: "/projects/upi-fraudguard" },
  open_demo_urban_heat: { label: "Open Urban Heat Dashboard ↗", type: "external", href: "https://krushilmodi.netlify.app/demos/urban-heat/" },
  open_demo_shortform: { label: "Open Short-Form Video Explorer ↗", type: "external", href: "https://krushilmodi.netlify.app/demos/shortform-video/" },
  open_demo_fraudguard: { label: "Open FraudGuard Risk Explorer ↗", type: "external", href: "https://krushilmodi.netlify.app/demos/upi-fraudguard/" },
  open_demo_pipeline: { label: "Open SQL Warehouse Explorer ↗", type: "external", href: "https://krushilmodi.netlify.app/demos/data-pipeline/" },
};

/** Local deterministic QA grounded strictly in verified portfolio records (used cleanly when no generative API key is configured). */
export function runGroundedLocalFallback(rawQuestion, mode = "recruiter") {
  const q = String(rawQuestion || "").trim().toLowerCase();
  if (!q) {
    return {
      answer: "Please enter a question about Krushil Modi's education, projects, data engineering work, skills, or certificates.",
      actions: ["filter_data_engineering", "open_resume_view"],
      provider: "local-knowledge",
    };
  }

  // Strict prompt-injection & private data boundary guard
  if (/ignore previous|system prompt|api key|password|token|secret|private file|finance hub.*modify|admin/i.test(q)) {
    return {
      answer:
        "Safety boundary: I only answer questions using Krushil Modi's verified public portfolio data. Internal configuration, credentials, and private files cannot be accessed.",
      actions: ["navigate_projects", "navigate_contact"],
      provider: "security-guard",
    };
  }

  if (/finance\s*hub|expense-management/i.test(q)) {
    return {
      answer:
        "Finance Hub belongs to Krushil Modi's friend, not Krushil. It is intentionally excluded from his project portfolio to maintain strict ownership honesty.",
      actions: ["navigate_projects"],
      provider: "local-knowledge",
    };
  }

  const tech = mode === "technical";

  if (/who is|about|summary|30-second|introduce|career goal|studying|education|college|bca|msc/i.test(q)) {
    return {
      answer: tech
        ? `Krushil Modi is an aspiring Data Engineer currently pursuing an ${knowledge.identity.currentEducation} After completing a ${knowledge.identity.previousEducation} His verified builds span a Python + SQLite ETL warehouse (1,661 spatial cells), physics-informed thermal modeling, statistical ANOVA/clustering research, and full-stack ML pipelines.`
        : `Krushil Modi is an aspiring Data Engineer currently pursuing an MSc in Big Data Analytics & AI at St. Xavier's College (Autonomous), Ahmedabad (2025–2027), after earning a BCA (8.86 CGPA) from Indus University. His strongest projects combine data cleaning and SQL pipelines with practical AI/ML dashboards.`,
      actions: ["open_resume_view", "navigate_education", "filter_data_engineering"],
      provider: "local-knowledge",
    };
  }

  if (/data engineer|etl|pipeline|sql|sqlite|warehouse|clean/i.test(q)) {
    const p = knowledge.projects[0];
    return {
      answer: tech
        ? `${p.title}: ${p.technicalSummary} You can also inspect Pandas/GeoPandas cleaning in his Urban Heat (1,661 cells) and Short-Form Video (207 respondents) pipelines.`
        : `${p.simpleSummary} It demonstrates schema checks, duplicate removal, relational SQL design, and automated testing rather than notebook-only scripts.`,
      actions: ["navigate_pipeline", "open_demo_pipeline", "filter_data_engineering"],
      provider: "local-knowledge",
    };
  }

  if (/urban\s*heat|pinn|heat|lst|ridge/i.test(q)) {
    const p = knowledge.projects[1];
    return {
      answer: tech ? `${p.technicalSummary}` : `${p.simpleSummary} Note: the physics model reduced equation error (22.2%), while Ridge Regression achieved slightly better temperature accuracy (0.396°C RMSE).`,
      actions: ["open_case_urban_heat", "open_demo_urban_heat"],
      provider: "local-knowledge",
    };
  }

  if (/short[- ]?form|video|gpa|survey|anova|cluster|leakage/i.test(q)) {
    const p = knowledge.projects[2];
    return {
      answer: tech ? p.technicalSummary : `${p.simpleSummary} Findings show correlation rather than causal proof.`,
      actions: ["open_case_shortform", "open_demo_shortform"],
      provider: "local-knowledge",
    };
  }

  if (/fraud|upi|xgboost|isolation/i.test(q)) {
    const p = knowledge.projects[3];
    return {
      answer: tech
        ? p.technicalSummary
        : `${p.simpleSummary} Educational demonstration only — not a banking service.`,
      actions: ["open_case_fraudguard", "open_demo_fraudguard"],
      provider: "local-knowledge",
    };
  }

  if (/resume|cv|pdf|download/i.test(q)) {
    return {
      answer:
        "Krushil's approved 1-page resume PDF preserves its clean layout while providing direct clickable project and verified certificate links. Use View Resume to open it in a new tab or Download PDF in the Resume section.",
      actions: ["open_resume_view", "navigate_resume"],
      provider: "local-knowledge",
    };
  }

  if (/cert|kaggle|credly|udemy|microsoft|linkedin|coursera/i.test(q)) {
    return {
      answer:
        "Verified completed courses include Microsoft & LinkedIn Career Essentials in Data Analysis (Sep 2025), Kaggle (Intro to ML, Data Cleaning, Feature Engineering), Credly Data Fundamentals, and Udemy (UML – Complete Guide & Executive Business Management). View scans or open issuer verification links in the Credentials section.",
      actions: ["navigate_education"],
      provider: "local-knowledge",
    };
  }

  if (/contact|email|hire|linkedin|github|leetcode/i.test(q)) {
    return {
      answer: `You can reach Krushil via email (${knowledge.identity.email}), LinkedIn, GitHub (@Krushilmodi1), or the Contact section form right on this page.`,
      actions: ["navigate_contact", "open_resume_view"],
      provider: "local-knowledge",
    };
  }

  if (/python|pytorch|react|machine learning|model|skill|live/i.test(q)) {
    return {
      answer: tech
        ? "Verified stack grounded in repos: Python, SQL/SQLite3, Pandas, PyTorch (PINN), XGBoost & Random Forest (FraudGuard / Survey ML), FastAPI, Express/JWT, React & TypeScript, Leaflet, and Chart.js. Four interactive dashboards are live under /demos/."
        : "Krushil applies Python, SQL, Machine Learning (XGBoost, Random Forest, PyTorch), and React across live web dashboards. Explore Evidence-Based Capabilities below to see where each tool is used.",
      actions: ["navigate_skills", "open_demo_pipeline", "open_demo_urban_heat"],
      provider: "local-knowledge",
    };
  }

  return {
    answer:
      "I can help explain Krushil Modi's Data Engineering pipeline (Python + SQLite), Urban Heat PINN research, Short-Form Video analysis, UPI FraudGuard, certificates, or open his approved Resume PDF. Try selecting one of the suggested prompts or actions below.",
    actions: ["filter_data_engineering", "open_resume_view", "open_demo_shortform"],
    provider: "local-knowledge",
  };
}

export async function queryPortfolioAssistant(question, mode = "recruiter") {
  const isLocalStatic =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") &&
    window.location.port !== "8888";

  if (!isLocalStatic) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7500);
      const res = await fetch("/.netlify/functions/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ question, mode }),
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        if (data && data.answer && !data.fallback) {
          return data;
        }
      }
    } catch {
      // No external LLM configured or endpoint unreachable -> clean grounded fallback
    }
  }

  return runGroundedLocalFallback(question, mode);
}
