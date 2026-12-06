import registry from "./projectRegistry.json";
import {
  buildVersionedResumeUrl,
  RESUME_FILENAME as CORE_RESUME_FILENAME,
  RESUME_VERSION,
} from "./coreProfile";

export const RESUME_FILENAME = registry.resume.filename || CORE_RESUME_FILENAME;
export const RESUME_VIEW_URL = buildVersionedResumeUrl(
  registry.resume.viewUrl,
  RESUME_VERSION || registry.resume.version
);
export const RESUME_DOWNLOAD_URL = buildVersionedResumeUrl(
  registry.resume.downloadUrl,
  RESUME_VERSION || registry.resume.version
);

export const PROFILE = {
  name: "Krushil Modi",
  availability: "Open to Data & AI Opportunities",
  identityLine: "Data Engineering · Data Analytics · Data Science · AI & Machine Learning",
  personalStatement: "Turning curiosity into knowledge, and knowledge into meaningful solutions.",
  heroIntro:
    "I'm a postgraduate student pursuing an M.Sc. in Big Data Analytics at St. Xavier's College (Autonomous), Ahmedabad. I enjoy exploring data, solving problems, and building useful data, analytics, and machine learning projects.",
  location: "Ahmedabad, Gujarat, India",
  email: registry.profile.email,
  github: registry.profile.githubUrl,
  linkedin: registry.profile.linkedinUrl,
  leetcode: registry.profile.leetcodeUrl,
  careerAreas: [
    "Data Analyst",
    "Data Scientist",
    "AI & Machine Learning",
    "Data Engineer",
    "Business Intelligence Analyst",
    "Analytics & Research",
  ],
};

export const RECRUITER_QUICK_VIEW = [
  {
    label: "Postgraduate Study",
    value: "M.Sc. in Big Data Analytics",
    note: "St. Xavier's College (Autonomous), Ahmedabad",
  },
  {
    label: "Undergraduate Record",
    value: "BCA · 8.86 / 10 CGPA",
    note: "Indus University, Ahmedabad",
  },
  {
    label: "Career Focus",
    value: "Data, Analytics & AI",
    note: "Data Analytics, Data Science, AI/ML, Data Engineering & BI",
  },
  {
    label: "Core Toolkit",
    value: "Python, SQL, ML & BI",
    note: "Pandas, Scikit-learn, PyTorch, XGBoost, Power BI & Tableau",
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Data Analytics",
  "Data Science",
  "AI & Machine Learning",
  "Data Engineering",
  "Research & Visualization",
];

export const PIPELINE_STAGES = [
  {
    id: "collect",
    step: "01",
    shortLabel: "Collect Data",
    title: "Collect Data",
    plainHeading: "Collecting and Preparing Data",
    summary:
      "Gather raw inputs from separate verified sources without mixing unrelated datasets.",
    visualMetric: "1,661 spatial grid records",
    visualDetail: "Location coordinates, surface temperature, vegetation, and built density",
    outputArtifact: "Verified raw input files",
    nextConnection: "Sent to automated validation rules",
    pythonSnippet:
      'required = ("id", "lat", "lon", "zone", "lst", "ndvi", "ndbi", "dens", "uhvi", "tier")\nraw_cells = payload.get("grid_cells", [])  # 1,661 records',
  },
  {
    id: "check",
    step: "02",
    shortLabel: "Check Data",
    title: "Check Data",
    plainHeading: "Checking Data Quality",
    summary:
      "Check every record for missing IDs, duplicate rows, valid city coordinates, and realistic ranges.",
    visualMetric: "0 duplicate IDs · 0 null keys",
    visualDetail: "Latitude [22, 24], Longitude [71.5, 73.5], NDVI [-1, 1]",
    outputArtifact: "Validated records list",
    nextConnection: "Passed to cleaning and formatting",
    pythonSnippet:
      'if not cid or cid in seen_ids: continue\nif not (-1.0 <= ndvi <= 1.0) or not (10.0 <= lst <= 60.0):\n    out_of_range += 1',
  },
  {
    id: "clean",
    step: "03",
    shortLabel: "Clean Data",
    title: "Clean Data",
    plainHeading: "Cleaning and Organizing Data",
    summary:
      "Standardize numeric precision, ensure non-negative building density, and label every city priority tier.",
    visualMetric: "1,661 / 1,661 clean records",
    visualDetail: "Consistent decimal rounding & normalized priority labels",
    outputArtifact: "Clean typed Python dictionaries",
    nextConnection: "Loaded into relational database tables",
    pythonSnippet:
      'dens = max(0.0, float(row.get("dens", 0.0)))\ntier = str(row.get("tier") or "Moderate")\nlat = round(float(row["lat"]), 6)',
  },
  {
    id: "store",
    step: "04",
    shortLabel: "Store Data",
    title: "Store Data",
    plainHeading: "Storing Data Safely",
    summary:
      "Organize records into three linked database tables so geography, temperature measurements, and cooling scenarios stay consistent.",
    visualMetric: "3 linked SQLite tables",
    visualDetail: "dim_grid_cells · fact_thermal_observations · fact_cooling_scenarios",
    outputArtifact: "Relational SQLite warehouse",
    nextConnection: "Queried by summary views and tests",
    pythonSnippet:
      "CREATE TABLE fact_thermal_observations (\n  cell_id TEXT PRIMARY KEY REFERENCES dim_grid_cells(cell_id),\n  lst_c REAL NOT NULL, ndvi REAL CHECK (ndvi BETWEEN -1.0 AND 1.0)\n);",
  },
  {
    id: "analyze",
    step: "05",
    shortLabel: "Analyze Data",
    title: "Analyze Data",
    plainHeading: "Summarizing and Testing",
    summary:
      "Run saved database queries to group heat zones by severity and execute 5 automated tests to verify the results.",
    visualMetric: "5 / 5 quality tests pass",
    visualDetail: "167 Critical · 249 High · 415 Moderate · 830 Monitoring cells",
    outputArtifact: "2 analytical SQL summary views",
    nextConnection: "Exported as safe summary JSON",
    pythonSnippet:
      "SELECT priority_tier, COUNT(*) AS cell_count, ROUND(AVG(lst_c), 3) AS mean_lst_c\nFROM vw_priority_tier_summary;",
  },
  {
    id: "visualize",
    step: "06",
    shortLabel: "Visualize Results",
    title: "Visualize Results",
    plainHeading: "Sharing Visual Insights",
    summary:
      "Turn the verified summaries into easy-to-read charts, tables, and interactive explorers without exposing raw internal paths.",
    visualMetric: "2 interactive web dashboards",
    visualDetail: "Interactive Pipeline Explorer + Urban Heat Map",
    outputArtifact: "Recruiter-ready analytics views",
    nextConnection: "Explore full dashboard",
    pythonSnippet:
      'export_summary_json("public/demos/data-pipeline/data.js")  # Offline precomputed output',
  },
];

export const PROJECTS = [
  {
    id: "urban-heat",
    slug: "urban-heat",
    featured: true,
    category: "AI & Machine Learning · Climate Analytics",
    categories: ["AI & Machine Learning", "Data Science", "Data Analytics", "Data Engineering", "Research & Visualization"],
    ownership: "Personal Research Prototype",
    deploymentStatus: "Interactive Research Dashboard",
    title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning",
    summary:
      "A spatial data and machine learning study of 1,661 locations across Ahmedabad to pinpoint extreme heat pockets and compare cool roofs, green roofs, and urban tree planting.",
    whatProblem:
      "Rapid urban construction traps heat across city neighborhoods. City planners need an easy way to see which zones overheat first and how different cooling steps compare.",
    whatBuilt:
      "A data preparation pipeline, machine learning and physics-guided neural network benchmark, and an interactive Leaflet map dashboard with neighborhood building overlays.",
    howWorks:
      "Combines surface temperature, vegetation, and built-density signals across 1,661 1 km grid cells (1,570.08 km²), tests spatial generalization over 8 km city blocks, and lets visitors simulate cooling scenarios.",
    whatFound:
      "Dense hotspots reach roughly 32.2 °C average modeled surface temperature, combined green/cool interventions show up to -0.74 °C local cooling, and linear Ridge Regression slightly outperformed deep neural networks on small-sample spatial holdouts.",
    whatLearned:
      "Simple statistical baselines often beat deep learning on modest tabular spatial samples, making honest spatial cross-validation essential before trusting predictions.",
    problem:
      "Dense concrete development creates localized heat islands across Ahmedabad. Understanding where heat concentrates and testing practical cooling scenarios requires combining spatial analytics with reliable machine learning evaluation.",
    objective:
      "Compare classical machine learning and a Physics-Informed Neural Network (PINN) across 1,661 city grid cells, while prioritizing honest spatial validation and easy-to-read visual maps.",
    contribution:
      "Built the end-to-end Python data workflow, trained Ridge, Random Forest, MLP, and PINN models under spatial block holdouts, verified residual patterns using Moran's I, and created an interactive 6-tab visual explorer.",
    architecture:
      "Spatial Grid Data (1,661 cells) → Python Preprocessing → Model Benchmarks (Ridge / RF / PINN) → Interactive Map & Cooling Simulator",
    architectureSteps: [
      { stage: "1. Collect & Clean", detail: "Assembles temperature, vegetation, built-up index, and building density for 1,661 city grid cells." },
      { stage: "2. Feature Prep", detail: "Normalizes spatial features and prepares 8 km holdout blocks so nearby cells do not leak across splits." },
      { stage: "3. Model Comparison", detail: "Compares Mean Baseline, Ridge Regression, Random Forest, MLP, and PDE-guided PINN fairly." },
      { stage: "4. Visual Explorer", detail: "Publishes priority maps, building footprints, cooling scenario sliders, and CSV data exports." },
    ],
    results: [
      "Peak modeled cooling: -0.74 °C surface temperature (-0.29 °C estimated air) under combined cool/green roof & tree scenarios.",
      "Honest finding: Ridge Regression (RMSE 0.396 °C) slightly beat PINN (RMSE 0.405 °C) and Random Forest (0.401 °C) on unseen 8 km blocks.",
      "PINN physics regularizer reduced heat-equation residual error vs. an unguided neural network (0.748 vs. 0.962) with near-zero spatial error clustering (Moran's I = -0.006).",
      "Classified 167 Tier-1 Critical grid zones alongside an interactive top-50 hotspot explorer and building map.",
    ],
    limitations:
      "Research prototype using modeled environmental data for Ahmedabad baseline comparisons rather than real-time city sensor streams.",
    metrics: [
      { label: "Grid Locations", value: "1,661" },
      { label: "Peak Modeled Cooling", value: "-0.74 °C" },
      { label: "Ridge Test RMSE", value: "0.396 °C" },
      { label: "PINN Test RMSE", value: "0.405 °C" },
    ],
    tech: ["Python", "PyTorch", "Scikit-learn", "GeoPandas", "Google Earth Engine", "Leaflet", "Chart.js"],
    github: "https://github.com/Krushilmodi1/urban_heat_mitigation",
    live: "/demos/urban-heat/",
    liveLabel: "Open Urban Heat Map",
    heroImage: "/media/projects/uhm-lst-density.webp",
    heroAlt: "Surface temperature and building density heatmap across Ahmedabad grid cells",
    gallery: [
      { src: "/media/projects/uhm-lst-density.webp", caption: "Surface temperature compared with building density across 1,661 locations." },
      { src: "/media/projects/uhm-pinn-comparison.webp", caption: "Model accuracy comparison on unseen 8 km spatial holdouts (Ridge vs. Random Forest vs. PINN)." },
      { src: "/media/projects/uhm-pinn-residuals.webp", caption: "Prediction error diagnostics showing low spatial bias across city areas." },
      { src: "/media/projects/uhm-hotspot-map.webp", caption: "Priority cooling map ranking heat-vulnerable urban zones." },
    ],
  },
  {
    id: "shortform-video",
    slug: "shortform-video",
    featured: true,
    category: "Data Analytics · Behavioral Research",
    categories: ["Data Analytics", "Data Science", "AI & Machine Learning", "Research & Visualization"],
    ownership: "Academic Research Study",
    deploymentStatus: "Interactive Research Dashboard",
    title: "Impact of Short-Form Video Usage on Academic Performance",
    summary:
      "Statistical and machine learning analysis of 207 college students exploring how daily short-video viewing habits relate to attention span, mental fatigue, and GPA.",
    whatProblem:
      "Short-video platforms are everywhere, yet claims about how viewing habits relate to student focus and grades often lack clear, transparent statistical testing.",
    whatBuilt:
      "A 7-section interactive research dashboard covering student habits, correlation heatmaps, unsupervised cluster groups, ANOVA tests, and an honest ML leakage audit.",
    howWorks:
      "Aggregates 29 anonymous survey variables into 5 behavioral scales, groups students into Low/Moderate/High usage clusters using K-Means, tests group differences with ANOVA, and benchmarks Random Forest regression without leakage.",
    whatFound:
      "Self-reported academic disruption (r = -0.72), cognitive fatigue (r = -0.68), and attention fragmentation (r = -0.67) strongly correlate with lower GPA; removing data leakage shifts Random Forest holdout R² from 0.7942 to a realistic 0.7192.",
    whatLearned:
      "Correlation never proves cause-and-effect, and auditing preprocessing splits prevents misleadingly inflated machine learning accuracy scores.",
    problem:
      "Heavy short-form video consumption may coincide with distracted study time and fatigue, requiring rigorous statistical testing rather than assumptions.",
    objective:
      "Measure statistical links across survey habits, compare distinct student groups cleanly, and test how accurately holdout behavioral models explain GPA variation without data leakage.",
    contribution:
      "Designed and analyzed the survey structure, ran Cronbach's alpha reliability checks, One-Way ANOVA, K-Means & LDA grouping, audited out-of-sample leakage, and built the 7-tab interactive explorer.",
    architecture:
      "Anonymous Survey (n = 207) → Scale Reliability & Cleaning → Correlation & ANOVA → K-Means Student Groups → Leakage-Free ML Evaluation",
    architectureSteps: [
      { stage: "1. Survey Structure", detail: "Organizes 207 anonymous student responses across 5 behavioral dimensions and GPA." },
      { stage: "2. Group Patterns", detail: "Compares GPA across daily viewing durations and checks reliability with Cronbach's alpha." },
      { stage: "3. Statistical Tests", detail: "Runs One-Way ANOVA and Levene checks to confirm group differences beyond chance." },
      { stage: "4. Honest ML Audit", detail: "Isolates target leakage to compare inflated R² (0.7942) against clean behavioral R² (0.7192)." },
    ],
    results: [
      "Observed inverse GPA relationships: Academic Impact r = -0.72, Cognitive Load r = -0.68, Attention Fragmentation r = -0.67.",
      "One-Way ANOVA across daily viewing groups confirmed F = 11.75 (p < 0.001, η² = 14.8%); demographics showed no significant gap (p > 0.05).",
      "K-Means grouped participants into Low (41), Moderate (102), and High (64) usage cohorts cleanly shown at group level only.",
      "Holdout regression (n_test = 42): clean 4 behavioral subscales reached R² = 0.7192 (RMSE 0.5015), separating genuine signal from cluster leakage (0.7942).",
    ],
    limitations:
      "Cross-sectional survey results show associations rather than direct cause and effect. Individual responses are never published.",
    metrics: [
      { label: "Students Surveyed", value: "207" },
      { label: "Clean Holdout R²", value: "0.719" },
      { label: "Strongest Link (r)", value: "-0.72" },
      { label: "Usage Groups", value: "3 Tiers" },
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "K-Means", "LDA", "ANOVA", "Random Forest", "Chart.js"],
    github: "https://github.com/Krushilmodi1/Impact-of-shortform_video",
    live: "/demos/shortform-video/",
    liveLabel: "Open Short-Form Video Explorer",
    heroImage: "/media/projects/sf-corr-heatmap.webp",
    heroAlt: "Correlation heatmap showing short-video behavioral scales against student GPA",
    gallery: [
      { src: "/media/projects/sf-corr-heatmap.webp", caption: "Correlation heatmap linking attention fragmentation and fatigue with lower GPA." },
      { src: "/media/projects/sf-gpa-clusters.webp", caption: "GPA distributions across Low (41), Moderate (102), and High (64) usage groups." },
      { src: "/media/projects/sf-lda-clusters.webp", caption: "Discriminant projection showing how usage cohorts separate across survey dimensions." },
      { src: "/media/projects/sf-regression.webp", caption: "Holdout regression comparison on unseen test respondents." },
    ],
  },
  {
    id: "upi-fraudguard",
    slug: "upi-fraudguard",
    featured: true,
    category: "AI & Machine Learning · Applied Analytics",
    categories: ["AI & Machine Learning", "Data Science", "Data Analytics"],
    ownership: "Personal Machine Learning Project",
    deploymentStatus: "Live Full-Stack App + Risk Explorer",
    title: "UPI FraudGuard — AI-Powered Fraud Detection Platform",
    summary:
      "Explainable UPI fraud detection pipeline on 26,393 transactions (4,818 users) using a leak-free user-grouped split, XGBoost + TreeSHAP risk drivers, Isolation Forest anomaly scoring, and TF-IDF NLP complaint triage.",
    whatProblem:
      "Suspicious digital payments need fast risk screening with clear human-readable reasons, without blocking everyday legitimate transfers or leaking user-level history across train/test splits.",
    whatBuilt:
      "A reproducible leak-free Python ML pipeline (13 transaction-time features), FastAPI inference service with native TreeSHAP explanations and TF-IDF complaint triage, Node/Express + MongoDB backend, React UI with 1-click demo login, Docker Compose, and pytest + CI.",
    howWorks:
      "Computes transaction-time signals (spend ratio vs. baseline, authentication attempts, transaction velocity, collect-request and pasted-PIN flags, night timing) and combines XGBoost probability thresholding (0.78 OOF-tuned) with TreeSHAP log-odds drivers and Isolation Forest anomaly scoring.",
    whatFound:
      "On unseen test users (n = 5,374), XGBoost reached 0.9738 ROC-AUC, 0.9526 PR-AUC, 92.97% F1, 99.06% Precision, and 87.59% Recall at 0.18% FPR (5-fold group CV ROC-AUC: 0.9670 ± 0.0023), while TF-IDF complaint triage hit 83.33% holdout accuracy.",
    whatLearned:
      "Preventing pre-split scaling and user-ID leakage, optimizing decision thresholds for PR-AUC / low FPR rather than raw accuracy, and pairing predictions with TreeSHAP reason codes makes ML trustworthy in production.",
    problem:
      "Imbalanced payment datasets require catching subtle anomalies like unusual spend spikes, collect-request traps, or repeated verification attempts while keeping false positives under 1%.",
    objective:
      "Eliminate train/test leakage via user-grouped splitting, benchmark supervised and unsupervised models on PR-AUC and recall at low FPR, and serve real-time explainable decisions via FastAPI.",
    contribution:
      "Built the leak-free ML & NLP training scripts (train.py, train_complaint_triage.py), FastAPI service with TreeSHAP, React/Node/MongoDB platform with 1-click demo login, Dockerfiles, and pytest + GitHub Actions CI.",
    architecture:
      "26,393 Transactions (4,818 Users) → GroupShuffleSplit + 13 Clean Features → XGBoost + TreeSHAP + Isolation Forest (FastAPI) → Node/MongoDB + React UI",
    architectureSteps: [
      { stage: "1. Leak-Free Features", detail: "Splits strictly by user_id (GroupShuffleSplit) and computes 13 transaction-time features using train-only quantiles/z-scores." },
      { stage: "2. Model & Thresholding", detail: "5-fold StratifiedGroupKFold CV selects 0.78 optimal F1 threshold across XGBoost, Random Forest, Logistic Regression, and Isolation Forest." },
      { stage: "3. Explainability & NLP", detail: "FastAPI returns ALLOW/FLAG_REVIEW/BLOCK, top-4 TreeSHAP drivers, anomaly score, latency (ms), and TF-IDF complaint intent triage." },
      { stage: "4. Production & CI", detail: "Deployed live on Netlify + Render with 1-click Demo Login, Docker Compose stack, 11 pytest checks, and GitHub Actions CI." },
    ],
    results: [
      "Evaluated 26,393 records (21,019 train / 5,374 unseen-user test; 17.22% fraud): XGBoost achieved 0.9738 ROC-AUC, 0.9526 PR-AUC, 92.97% F1, 99.06% Precision, and 87.59% Recall at 0.18% FPR (89.36% recall at <=1% FPR).",
      "5-fold StratifiedGroupKFold CV confirmed stability at 0.9670 ± 0.0023 ROC-AUC and 0.9456 ± 0.0039 PR-AUC; Random Forest reached 0.9729 ROC-AUC (92.55% F1).",
      "Unsupervised Isolation Forest achieved 0.9428 ROC-AUC (0.8957 PR-AUC), and TF-IDF + Logistic Regression complaint triage reached 83.33% holdout accuracy across 5 UPI intents.",
      "Live full-stack deployment on Netlify + Render (Node backend + Python ML API) with 1-click Demo Recruiter login, Docker Compose, and passing pytest CI.",
    ],
    limitations:
      "Educational ML demo trained on synthetic UPI transaction patterns — not a banking service. Hosted on Netlify + Render free tier (cold starts take ~30–50s); never enter real UPI PINs or personal banking details.",
    metrics: [
      { label: "XGBoost ROC-AUC", value: "0.9738" },
      { label: "XGBoost PR-AUC", value: "0.9526" },
      { label: "F1 / Precision", value: "92.97% / 99.1%" },
      { label: "FPR (Unseen Users)", value: "0.18%" },
    ],
    tech: ["Python", "XGBoost", "TreeSHAP", "Scikit-learn", "FastAPI", "Docker", "React", "Node.js", "MongoDB"],
    github: "https://github.com/Krushilmodi1/upi-fraud-detection",
    live: "/demos/upi-fraudguard/",
    liveLabel: "Open Risk & Model Explorer",
    companionDemo: "https://upi-frauddetection.netlify.app/login",
    companionLabel: "Live App (1-Click Demo)",
    heroImage: "/media/projects/upi-ui.webp",
    heroAlt: "UPI FraudGuard analytics and model evaluation interface",
    gallery: [
      { src: "/media/projects/upi-ui.webp", caption: "Application overview illustrating transaction screening, risk scoring, and analytics." },
      { src: "/media/projects/upi-roc.webp", caption: "ROC and Precision-Recall curves on unseen test users (XGBoost 0.9738 ROC-AUC, 0.9526 PR-AUC)." },
      { src: "/media/projects/upi-features.webp", caption: "Leak-free 13-feature importance ranking led by authentication attempts, velocity, and collect requests." },
      { src: "/media/projects/upi-confusion.webp", caption: "XGBoost confusion matrix on unseen-user test split (n = 5,374; threshold = 0.78; 0.18% FPR)." },
    ],
  },
  {
    id: "data-pipeline",
    slug: "data-pipeline",
    featured: true,
    category: "Data Engineering Demonstration",
    categories: ["Data Engineering", "Data Analytics", "Research & Visualization"],
    ownership: "Original Pipeline Demonstration",
    deploymentStatus: "Interactive Pipeline Dashboard",
    title: "Data Processing & Analysis Pipeline",
    summary:
      "A clear end-to-end data pipeline built with Python and SQLite that checks 1,661 urban grid records for quality, stores them across three linked database tables, and passes 5 automated tests.",
    whatProblem:
      "Raw research datasets often contain messy fields, missing IDs, or inconsistent numbers that silently break downstream charts and ML models.",
    whatBuilt:
      "A standalone Extract, Transform, and Load (ETL) Python workflow, a 3-table relational SQLite database with 2 summary views, an automated test suite, and a 7-tab Pipeline Explorer dashboard.",
    howWorks:
      "Reads verified spatial grid files, runs schema and numeric-range checks, loads clean records into foreign-key SQLite tables, executes saved SQL summaries, and verifies exact counts automatically.",
    whatFound:
      "All 1,661 records passed coordinate, vegetation, and density validations with zero duplicate keys, grouping heat priority cleanly from 167 Critical zones (mean 32.19 °C) to 830 Monitoring zones (32.03 °C).",
    whatLearned:
      "Writing small, automated quality assertions catches silent data drift before analysis ever begins.",
    problem:
      "Analytical dashboards only stay trustworthy when every table row passes schema contracts, uniqueness rules, and realistic value limits first.",
    objective:
      "Demonstrate transparent Extract, Transform, and Load (ETL) engineering using standard Python, relational SQL modeling, and automated regression tests.",
    contribution:
      "Authored the reproducible ETL script, designed the normalized SQLite tables and summary views, wrote automated unittest assertions, and built the plain-English Pipeline Explorer.",
    architecture:
      "Raw JSON Data → Schema & Range Validation → 3 Linked SQLite Tables → SQL Summary Views → Automated Tests & Explorer",
    architectureSteps: [
      { stage: "1. Collect & Check", detail: "Reads 1,661 grid records and checks for missing IDs, duplicates, and coordinate limits." },
      { stage: "2. Clean & Store", detail: "Normalizes values into 3 linked SQLite tables with CHECK and FOREIGN KEY rules." },
      { stage: "3. Summarize & Test", detail: "Queries saved SQL views and verifies all 5 automated unittest assertions in ~0.23s." },
      { stage: "4. Explore Visually", detail: "Presents clean tables, quality checks, and Tier charts without needing live server queries." },
    ],
    results: [
      "1,661 / 1,661 records loaded cleanly with 0 duplicate keys and 0 null identifiers.",
      "Enforces SQLite FOREIGN KEY and CHECK bounds on Ahmedabad latitude [22, 24], longitude [71.5, 73.5], and NDVI [-1, 1].",
      "Computes verified tier summaries via saved SQL views (Tier 1 Critical: 167 cells averaging 32.192 °C vs. Tier 4: 830 cells at 32.025 °C).",
      "Offline reproducible batch workflow generating precomputed verified summaries rather than real-time streaming.",
    ],
    limitations:
      "Runs offline in Python to generate verified static warehouse summaries; public dashboard explorer provides safe read-only views rather than unrestricted SQL input.",
    metrics: [
      { label: "Records Processed", value: "1,661" },
      { label: "SQLite Tables", value: "3 + 2 Views" },
      { label: "Quality Tests", value: "5 / 5 PASS" },
      { label: "Duplicates", value: "0" },
    ],
    tech: ["Python", "SQLite", "SQL", "Data Cleaning", "Schema Validation", "Chart.js"],
    github: "https://github.com/Krushilmodi1/portfolio/tree/main/pipelines",
    live: "/demos/data-pipeline/",
    liveLabel: "Open Pipeline Dashboard",
    heroImage: null,
    gallery: [],
  },
  {
    id: "real-estate-marketplace",
    slug: "real-estate-marketplace",
    featured: false,
    category: "Supporting Web Development Build",
    categories: ["Research & Visualization"],
    ownership: "Personal Full-Stack Practice Project",
    deploymentStatus: "Source Code Repository",
    title: "Nestory — Real Estate Marketplace",
    summary:
      "Supporting TypeScript and React property discovery application featuring map filtering, visual charts, and structured listing views.",
    whatProblem:
      "Shows supporting application engineering ability to turn structured data into clean, responsive user interfaces alongside my core Data and AI focus.",
    whatBuilt:
      "A modular TypeScript and React frontend with Supabase integration, interactive filtering, map layouts, and chart summaries.",
    howWorks:
      "Organizes property records through typed components and responsive layouts for browsing and filtering.",
    whatFound:
      "Strengthened UI component design skills that now carry directly into my analytics dashboards.",
    whatLearned:
      "Clean frontend architecture makes complex analytics tools much easier for nontechnical readers to explore.",
    problem:
      "Modern analytics tools rely on intuitive web interfaces so stakeholders can inspect records, maps, and charts effortlessly.",
    objective:
      "Build a responsive multi-view property explorer using React, TypeScript, and component styling.",
    contribution:
      "Built the frontend modules, structured component composition, and integrated data visualization views.",
    architecture: "React 18 + TypeScript + Tailwind CSS + Supabase + Recharts",
    results: [
      "Demonstrates supporting frontend and TypeScript development alongside primary Data & AI work.",
      "Presented accurately as source-code repository without an active public deployment.",
    ],
    metrics: [],
    tech: ["TypeScript", "React", "Tailwind CSS", "Supabase", "Recharts", "Google Maps"],
    github: "https://github.com/Krushilmodi1/real-estate-marketplace",
    live: null,
    heroImage: null,
    gallery: [],
  },
  {
    id: "codealpha-tasks",
    slug: "codealpha-tasks",
    featured: false,
    category: "Foundational Python Exercises",
    categories: ["Data Analytics"],
    ownership: "Practice Repository",
    deploymentStatus: "Source Code Repository",
    title: "CodeAlpha Python Tasks",
    summary:
      "Early applied Python practice exercises exploring tabular datasets, regression baselines, and basic charts.",
    whatProblem: "Built core familiarity with Python workflows before moving to postgraduate research projects.",
    whatBuilt: "Focused standalone Python scripts (task1.py–task3.py).",
    howWorks: "Loads sample datasets in Pandas and trains baseline Scikit-learn models.",
    whatFound: "Established repeatable habits for exploratory data checks and visualization.",
    whatLearned: "Clean exploratory notebooks set up stronger research methodology.",
    problem: "Building hands-on fluency in Python analytics syntax and model evaluation.",
    objective: "Complete structured Python data exercises cleanly and reproducibly.",
    contribution: "Wrote Python scripts for preprocessing and baseline modeling.",
    architecture: "Python → Pandas → Scikit-learn / Matplotlib",
    results: ["Foundational coursework/practice archive complementing major research work."],
    metrics: [],
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    github: "https://github.com/Krushilmodi1/CodeAlpha_tasks",
    live: null,
    heroImage: null,
    gallery: [],
  },
];

export const PROJECT_COMPARISON = [
  {
    project: "Urban Heat Mitigation",
    focus: "AI & Climate Analytics",
    dataScale: "1,661 city grid locations",
    keyMethod: "Ridge Regression, Random Forest & Physics-Guided NN",
    verifiedOutcome: "Ridge RMSE 0.396 °C; Modeled peak cooling -0.74 °C",
    demoUrl: "/demos/urban-heat/",
    caseSlug: "urban-heat",
  },
  {
    project: "Short-Form Video Study",
    focus: "Behavioral Data Analytics",
    dataScale: "207 student survey responses",
    keyMethod: "Correlation, ANOVA, K-Means & Leakage Audit",
    verifiedOutcome: "r = -0.72 GPA link; Clean holdout R² = 0.7192",
    demoUrl: "/demos/shortform-video/",
    caseSlug: "shortform-video",
  },
  {
    project: "UPI FraudGuard",
    focus: "Explainable ML & FastAPI",
    dataScale: "26,393 tx · 4,818 users",
    keyMethod: "GroupSplit XGBoost, TreeSHAP & TF-IDF",
    verifiedOutcome: "0.9738 ROC-AUC · 0.9526 PR-AUC · 92.97% F1",
    demoUrl: "/demos/upi-fraudguard/",
    caseSlug: "upi-fraudguard",
  },
  {
    project: "Data Processing Pipeline",
    focus: "Data Engineering & SQL",
    dataScale: "1,661 spatial records in SQLite",
    keyMethod: "Schema checks, 3 FK tables, 2 SQL views, unittest",
    verifiedOutcome: "5 / 5 quality assertions passed; 0 duplicates",
    demoUrl: "/demos/data-pipeline/",
    caseSlug: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    domain: "Data Analytics & Business Intelligence",
    summary: "Turning raw tables and survey records into clear, accurate visual stories and business insights.",
    items: [
      { name: "Data Cleaning & Preparation", status: "Applied + Certified", projectIds: ["data-pipeline", "shortform-video"], proof: "Handled missing values, bounds checks, and survey scaling across 1,661 grid & 207 survey rows." },
      { name: "Exploratory Data Analysis (EDA)", status: "Applied", projectIds: ["shortform-video", "urban-heat", "upi-fraudguard"], proof: "Distribution analysis, correlation matrices, and cohort comparisons across all three flagship studies." },
      { name: "Power BI & Tableau", status: "Academic + Workshop", projectIds: ["shortform-video"], proof: "Interactive BI visual storytelling & KPI reporting fundamentals." },
      { name: "Data Visualization (Chart.js / Matplotlib / Leaflet)", status: "Applied", projectIds: ["urban-heat", "shortform-video", "data-pipeline"], proof: "Built four custom interactive dashboards and publication plots." },
    ],
  },
  {
    domain: "AI & Machine Learning",
    summary: "Building, evaluating, and honestly auditing predictive and unsupervised models.",
    items: [
      { name: "Scikit-learn (Regression, RF, K-Means, LDA)", status: "Applied + Certified", projectIds: ["urban-heat", "shortform-video", "upi-fraudguard"], proof: "Holdout validation, K-Means student clustering, and fraud benchmarks." },
      { name: "XGBoost, TreeSHAP & Anomaly Detection", status: "Applied", projectIds: ["upi-fraudguard"], proof: "0.9738 ROC-AUC / 0.9526 PR-AUC XGBoost with native TreeSHAP & Isolation Forest (0.9428 AUC)." },
      { name: "PyTorch & Physics-Informed Neural Nets", status: "Applied", projectIds: ["urban-heat"], proof: "Implemented advection-diffusion PDE regularizer alongside baseline MLP models." },
      { name: "Model Evaluation & Leakage Auditing", status: "Applied", projectIds: ["shortform-video", "urban-heat", "upi-fraudguard"], proof: "User-grouped splits, spatial 8 km holdout blocking, and target-leakage ablations (0.794 -> 0.719 R²)." },
    ],
  },
  {
    domain: "Data Science & Statistics",
    summary: "Using statistical tests, reliability metrics, and clear caveats so findings stay trustworthy.",
    items: [
      { name: "Hypothesis Testing (ANOVA & Levene)", status: "Applied", projectIds: ["shortform-video"], proof: "Verified significant GPA differences across viewing duration bands (F = 11.75, p < 0.001)." },
      { name: "Correlation & Scale Reliability", status: "Applied", projectIds: ["shortform-video", "urban-heat"], proof: "Pearson correlations, Cronbach's alpha checks, and Moran's I spatial residual tests." },
      { name: "Feature Engineering", status: "Applied + Certified", projectIds: ["upi-fraudguard", "urban-heat"], proof: "Created spend-ratio z-scores, spatial indices (NDVI/NDBI), and risk ratios." },
    ],
  },
  {
    domain: "Data Engineering & Databases",
    summary: "Structuring datasets with reliable schemas, clean transformations, and fast relational queries.",
    items: [
      { name: "SQL & Relational Modeling", status: "Applied + Academic", projectIds: ["data-pipeline"], proof: "3 foreign-key SQLite tables, indexed queries, and M.Sc. SQL vs. NoSQL comparative study." },
      { name: "Python ETL & Schema Checks", status: "Applied", projectIds: ["data-pipeline", "urban-heat"], proof: "Automated ingestion, coordinate/range assertions, and unit tests (5 / 5 pass)." },
      { name: "Spatial Data (GeoPandas / Google Earth Engine)", status: "Applied", projectIds: ["urban-heat"], proof: "Processed Ahmedabad spatial grids, building density, and vegetation layers." },
      { name: "NoSQL & PostgreSQL / MongoDB", status: "Applied + Academic", projectIds: ["upi-fraudguard", "real-estate-marketplace"], proof: "MongoDB document store for FraudGuard prototype and Supabase/Postgres practice." },
    ],
  },
  {
    domain: "Programming & Supporting Dev Tools",
    summary: "Software engineering fundamentals that help turn models and analyses into usable interactive products.",
    items: [
      { name: "Python (Pandas, NumPy)", status: "Core Language", projectIds: ["urban-heat", "shortform-video", "upi-fraudguard", "data-pipeline"], proof: "Primary language used across every data, research, and ML project." },
      { name: "Git, Docker, pytest & GitHub Actions", status: "Applied", projectIds: ["upi-fraudguard", "data-pipeline", "urban-heat"], proof: "Docker Compose 4-service stack, automated pytest/unittest suites, and CI workflows." },
      { name: "React, JavaScript & TypeScript (Supporting)", status: "Applied", projectIds: ["upi-fraudguard", "real-estate-marketplace"], proof: "Supporting capability for building interactive portfolio dashboards and web apps." },
    ],
  },
];

export const EVIDENCE_SKILLS = SKILL_CATEGORIES;

export const RESEARCH_STUDIES = [
  {
    id: "research-shortform",
    tabLabel: "Short-Form Video & GPA",
    badge: "Behavioral Analytics · n = 207",
    title: "Impact of Short-Form Video Usage on Academic Performance",
    objective:
      "Examine how daily short-video habits relate to student focus, mental fatigue, and academic GPA using statistical testing and leakage-free machine learning.",
    dataset:
      "207 anonymous student survey responses grouped into 5 behavioral dimensions plus GPA, shared strictly as group summaries.",
    methodology: [
      "Measured scale consistency (Cronbach's alpha = 0.734 to 0.902 across four key scales).",
      "Tested group GPA differences with One-Way ANOVA and variance checks (Levene).",
      "Clustered students into Low, Moderate, and High usage tiers using K-Means (k = 3).",
      "Removed pre-split cluster leakage to verify clean holdout model generalization.",
    ],
    findings: [
      "Perceived academic disruption (r = -0.72), cognitive fatigue (r = -0.68), and attention fragmentation (r = -0.67) show clear negative links with GPA.",
      "Students watching less than 30 min/day averaged 7.27 GPA compared to 6.11 for those above 2 hours/day (ANOVA p < 0.001).",
      "Removing data leakage shifts Random Forest holdout R² from 0.7942 to a clean 0.7192 on unseen respondents.",
    ],
    limitation:
      "Observational survey data reveals statistical relationships rather than proving cause and effect; stress or heavy coursework could also influence viewing time.",
    liveUrl: "/demos/shortform-video/",
    repoUrl: "https://github.com/Krushilmodi1/Impact-of-shortform_video",
    visuals: [
      {
        src: "/media/projects/sf-corr-heatmap.webp",
        title: "Correlation Matrix — Habits vs. GPA",
        caption: "What this shows: Stronger negative values indicate habits that tend to go together with lower GPA scores.",
      },
      {
        src: "/media/projects/sf-gpa-clusters.webp",
        title: "GPA Comparison Across Student Groups",
        caption: "What this shows: Boxplots comparing Low (41), Moderate (102), and High (64) short-video usage cohorts.",
      },
      {
        src: "/media/projects/sf-lda-clusters.webp",
        title: "LDA Projection of Student Cohorts",
        caption: "What this shows: Visual two-axis view illustrating separation between the three survey groups.",
      },
      {
        src: "/media/projects/sf-regression.webp",
        title: "Holdout Regression Model Comparison",
        caption: "What this shows: Random Forest, Linear Regression, and SVR tested on 42 unseen students.",
      },
    ],
  },
  {
    id: "research-urban-heat",
    tabLabel: "Ahmedabad Urban Heat AI",
    badge: "Geospatial Deep Learning · 1,661 Cells",
    title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning",
    objective:
      "Identify urban heat hotspots across Ahmedabad and test whether adding physics guidance improves neural network generalization over classical models.",
    dataset:
      "Research prototype combining modeled temperature, vegetation (NDVI), built index (NDBI), and building footprint density across 1,661 1 km grid cells (1,570.08 km², Ahmedabad + 10 km buffer).",
    methodology: [
      "Constructed a composite Urban Heat Vulnerability Index (UHVI) across 4 priority tiers.",
      "Used 8 km spatial holdouts instead of random rows so nearby grid cells do not leak test answers.",
      "Trained Mean Baseline, Ridge Regression, Random Forest, MLP, and PDE-guided PINN models.",
      "Simulated cool roofs, green roofs, and urban tree canopy interventions across priority cells.",
    ],
    findings: [
      "Combined cool/green roofs and tree canopies achieved up to -0.74 °C modeled surface cooling.",
      "Ridge Regression (0.396 °C RMSE) slightly outperformed PINN (0.405 °C) and Random Forest (0.401 °C) under strict spatial splits.",
      "Physics regularization lowered heat PDE residual error vs. an unguided MLP (0.748 vs. 0.962) with near-zero spatial clustering (Moran's I = -0.006).",
    ],
    limitation:
      "Research prototype using modeled environmental data for scenario comparison rather than live IoT weather sensors.",
    liveUrl: "/demos/urban-heat/",
    repoUrl: "https://github.com/Krushilmodi1/urban_heat_mitigation",
    visuals: [
      {
        src: "/media/projects/uhm-lst-density.webp",
        title: "Surface Temperature & Building Density",
        caption: "What this shows: Side-by-side spatial distribution of surface temperature and dense urban structures across 1,661 locations.",
      },
      {
        src: "/media/projects/uhm-pinn-comparison.webp",
        title: "Model Error on Unseen 8 km Blocks",
        caption: "What this shows: Fair holdout comparison showing Ridge Regression slightly ahead of PINN on small-sample spatial splits.",
      },
      {
        src: "/media/projects/uhm-pinn-residuals.webp",
        title: "Residual Error & Spatial Independence",
        caption: "What this shows: Diagnostics confirming low spatial error leakage across adjacent neighborhoods.",
      },
      {
        src: "/media/projects/uhm-hotspot-map.webp",
        title: "Urban Heat Priority Tiers Map",
        caption: "What this shows: Composite vulnerability mapping ranking critical neighborhoods for cooling interventions.",
      },
    ],
  },
  {
    id: "research-sql-nosql",
    tabLabel: "SQL vs. NoSQL Big Data Study",
    badge: "M.Sc. Academic Research · Semester 1",
    title: "Comparative Study of SQL vs. NoSQL Databases for Big Data Applications",
    objective:
      "Compare relational ACID databases and distributed NoSQL stores across schema structure, scaling tradeoffs, query optimization, and analytical workloads.",
    dataset:
      "Academic comparative analysis completed in Semester 1 of M.Sc. Big Data Analytics at St. Xavier's College (Autonomous), Ahmedabad.",
    methodology: [
      "Evaluated relational consistency, normalization, and join execution against document, key-value, columnar, and graph architectures.",
      "Documented workload selection rules separating transactional financial consistency from high-throughput unstructured analytics.",
      "Applied the relational normalization insights directly inside the Python & SQLite Data Processing Pipeline.",
    ],
    findings: [
      "Structured analytics requiring strict schema contracts, foreign-key integrity, and repeatable aggregations benefit from relational SQL stores.",
      "Polyglot architectures pair relational warehouses for structured reporting with flexible document/object stores where schemas evolve rapidly.",
    ],
    limitation:
      "Conceptual and architectural semester coursework research rather than an external live benchmark cluster.",
    liveUrl: "/demos/data-pipeline/",
    repoUrl: "https://github.com/Krushilmodi1/portfolio/tree/main/pipelines",
    visuals: [],
  },
];

export const EDUCATION = [
  {
    degree: "M.Sc. in Big Data Analytics",
    institution: "St. Xavier's College (Autonomous), Ahmedabad",
    period: "2025 – 2027",
    status: "Currently Pursuing",
    coursework:
      "Foundations of Data Science, Big Data Engineering, Applied Machine Learning, Statistical Inference, Database Systems, and Data Visualization.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Indus University, Ahmedabad",
    period: "2022 – 2025",
    status: "CGPA: 8.86 / 10",
    coursework:
      "Database Management Systems, Data Structures, Python & Object-Oriented Programming, Software Engineering, and Web Technologies.",
  },
];

export const CERTIFICATIONS = registry.certificates;
