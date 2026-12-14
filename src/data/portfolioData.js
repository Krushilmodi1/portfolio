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

export const PROJECTS = [
  {
    id: "quickpulse-ai",
    slug: "quickpulse-ai",
    featured: true,
    category: "Data Engineering · AI & Machine Learning · Business Intelligence",
    categories: ["Data Engineering", "Data Analytics", "Data Science", "AI & Machine Learning", "Research & Visualization"],
    ownership: "Personal End-to-End Platform",
    deploymentStatus: "Interactive Decision Application",
    title: "QuickPulse AI — Intelligent Quick-Commerce Operations",
    caseStudyTitle:
      "QuickPulse AI — Real-Time Operational Intelligence & Decision Optimization for Quick Commerce",
    summary:
      "Built an end-to-end intelligence platform for quick-commerce operations that helps identify delivery delays, manage inventory, predict operational risks and recommend better business decisions. The platform combines real-time data processing, machine learning, interactive analytics and an AI-powered business assistant in one application.",
    whatProblem:
      "Quick-commerce dark stores face sudden rain surges, empty shelves, and rider shortages, yet most analytics dashboards stop at reporting past delays instead of testing whether intervening actually protects delivery reliability and contribution margin.",
    whatBuilt:
      "A five-module decision application backed by an Apache Kafka and PySpark/Delta Lake streaming pipeline, a dbt-tested PostgreSQL warehouse under Prefect orchestration, calibrated delivery-risk and ETA models tracked in MLflow with SHAP explanations, the QuickPulse Guardrail decision engine, a FastAPI + Gemini SQL assistant, and an 8-view Power BI semantic model.",
    howWorks:
      "Validates and streams order, inventory, and rider updates through Apache Kafka into PySpark Delta Lake and a PostgreSQL star schema rebuilt via dbt Core under Prefect workflows. Orders are scored causally at placement using only information available at that moment, and the decision engine weighs pacing intake vs. shifting nearby riders vs. taking no action before the Gemini assistant explains store insights in plain business terms.",
    whatFound:
      "In a controlled evaluation of 1,114 unseen orders, the decision engine reduced late deliveries from 23.7% to 16.9% while improving estimated net contribution by 2.04%.",
    whatLearned:
      "Keeping training and live scoring on identical causal features, calibrating predicted probabilities honestly, and testing conservative fleet-capacity assumptions avoids brittle rules that over-intervene when extra riders are already available.",
    problem:
      "Ten-to-fifteen-minute neighborhood delivery teams operate on razor-thin margins where rain congestion, picking queues, and missing everyday staples quickly compound into missed delivery promises.",
    objective:
      "Connect streaming data engineering, causal machine learning, constraint-aware decision simulation, business intelligence, and grounded natural-language Q&A into one coherent platform—including knowing when taking no action is the best business choice.",
    contribution:
      "Engineered the end-to-end architecture: configurable YAML data adapters, Aiven Kafka streaming + PySpark Delta MERGE processing, PostgreSQL + dbt Core star schema (49 automated tests), Prefect orchestration, calibrated CatBoost & Ridge regression models (MLflow + SHAP), deterministic Guardrail policy evaluation, FastAPI + SQLGlot + Gemini assistant, Power BI PBIP model, and this five-module web application.",
    architecture:
      "Configurable Adapters / Aiven Kafka → PySpark & Delta Lake → PostgreSQL + dbt Core (Prefect) → Calibrated ML & Live Scorer → QuickPulse Guardrail → FastAPI / Gemini / Power BI / Interactive App",
    architectureSteps: [
      {
        stage: "1. Ingestion & Streaming",
        detail: "Validates order, inventory, and rider events via Pandera contracts and streams them across Aiven Apache Kafka topics with deduplication and late-event quarantine.",
      },
      {
        stage: "2. Processing & Lakehouse",
        detail: "Uses PySpark Structured Streaming with Delta Lake MERGE upserts and watermarks in cloud execution to maintain idempotent Bronze and Silver tables across restarts.",
      },
      {
        stage: "3. Warehouse & dbt Core",
        detail: "Loads verified batches into a PostgreSQL star schema transformed by dbt Core models and checked with 49 automated schema, freshness, and financial consistency tests.",
      },
      {
        stage: "4. Prefect Orchestration",
        detail: "Coordinates batch pipelines, warehouse rebuilds, ML retraining, and PostgreSQL lifecycle leases automatically without wasting local host memory.",
      },
      {
        stage: "5. ML & Calibration",
        detail: "Combines a Platt-calibrated CatBoost classifier (0.8291 ROC-AUC, 0.6991 PR-AUC, 0.0754 ECE) and Ridge ETA model (1.4698 min MAE) tracked via MLflow and explained via SHAP.",
      },
      {
        stage: "6. Decision Optimization",
        detail: "QuickPulse Guardrail compares pacing orders, moving nearby riders (locked if rider feeds are outdated), and staying normal using cost, neighbor spillover, and uncertainty margins.",
      },
      {
        stage: "7. Gemini AI Assistant",
        detail: "FastAPI backend uses SQLGlot AST allowlists, read-only PostgreSQL permissions, and multi-step Gemini tool calls to ground answers in warehouse numbers and surface clear explanations.",
      },
      {
        stage: "8. Power BI & Verification",
        detail: "Delivers an 8-view Power BI PBIP/TMDL semantic model, 5 interactive web modules, and an 81-test regression suite (32 Python + 49 dbt tests pass).",
      },
    ],
    results: [
      "Controlled evaluation on 1,114 unseen completed orders: late deliveries (>15m) fell from 23.70% to 16.88% (28.8% relative reduction) while estimated net contribution rose +2.04% (+₹513.54, zero partial goodwill); under conservative higher-capacity assumptions, the engine stayed passive on 99.91% of orders to avoid unnecessary intervention cost.",
      "Predictive benchmarks on unseen orders: Platt-calibrated CatBoost achieved 0.8291 ROC-AUC, 0.6991 PR-AUC, and improved ECE from 0.1364 raw to 0.0754; Ridge Regression reached 1.4698 min MAE on ETA.",
      "Live streaming test across 600 simulated orders processed 2,828 unique Kafka events (20 duplicates skipped) with steady-state p50 latency of 6.52 ms (14.57 s max EOF flush) and causal all-order queue state.",
      "End-to-end reliability backed by 81 automated tests (32 Python integration tests + 49 dbt schema & data tests) and 19/19 assistant security and grounding checks (11/11 live Gemini tool calls).",
    ],
    limitations:
      "Evaluated using modeled operational data informed by public weather and retail reference datasets.",
    caseStudyLimitations:
      "Evaluated using modeled operational data informed by Open-Meteo historical Ahmedabad weather (CC BY 4.0) and public retail grocery price references (CC0) across three separated datasets: 6,600 operational orders and 2,200 stock checks (Jun 10 – Jul 4), 600 simulated streaming orders (Jul 5 – Jul 7), and 1,114 unseen delivered holdout orders (Jul 8 – Jul 14). Represents a controlled Windows + free-tier cloud engineering platform rather than commercial production operations or realized P&L profit. The public web preview runs on verified static outputs without exposing live database credentials.",
    metrics: [
      { label: "Orders Analyzed", value: "6,600" },
      { label: "Relative Reduction in Late Deliveries", value: "28.8%" },
      { label: "Streaming Orders Evaluated", value: "600" },
      { label: "Automated Tests Passed", value: "81" },
    ],
    tech: [
      "Apache Kafka",
      "PySpark",
      "Delta Lake",
      "PostgreSQL",
      "dbt",
      "Prefect",
      "Python",
      "CatBoost",
      "Scikit-learn",
      "MLflow",
      "SHAP",
      "FastAPI",
      "Gemini",
      "Power BI",
    ],
    github: "https://github.com/Krushilmodi1",
    live: "/demos/quickpulse-ai/",
    liveLabel: "Explore QuickPulse AI",
    heroImage: "/media/projects/qp-overview.webp",
    heroAlt: "QuickPulse AI Executive Overview showing orders placed, on-time delivery rate, and estimated net contribution across Ahmedabad stores",
    gallery: [
      {
        src: "/media/projects/qp-overview.webp",
        label: "Executive Overview",
        caption: "Executive Overview displaying total order volume, delivery time distribution, on-time performance, and estimated net contribution.",
      },
      {
        src: "/media/projects/qp-operations.webp",
        label: "Operations Analytics",
        caption: "Operations Analytics showing packing, dispatch wait, and travel stage breakdowns across dark stores and busy delivery hours.",
      },
      {
        src: "/media/projects/qp-inventory.webp",
        label: "Inventory Intelligence",
        caption: "Inventory Intelligence tracking stockout rates, replacement delays, category value at risk, and store restock priorities.",
      },
      {
        src: "/media/projects/qp-decision-studio.webp",
        label: "Decision Studio",
        caption: "Decision Studio comparing order pacing, rider transfers, and doing nothing across expected delivery time and contribution margin.",
      },
      {
        src: "/media/projects/qp-ai-assistant.webp",
        label: "QuickPulse AI Assistant",
        caption: "QuickPulse AI Assistant providing data-backed diagnostics, visual store charts, and practical recommendations in plain language.",
      },
    ],
  },
  {
    id: "urban-heat",
    slug: "urban-heat",
    featured: true,
    category: "AI & Machine Learning · Data Engineering & Climate Analytics",
    categories: ["AI & Machine Learning", "Data Science", "Data Analytics", "Data Engineering", "Research & Visualization"],
    ownership: "Personal Research & Data Engineering Prototype",
    deploymentStatus: "Interactive Research & Pipeline Dashboards",
    title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning",
    summary:
      "A spatial ML study and 6-stage automated Python & SQLite data pipeline across 1,661 Ahmedabad locations—validating zero duplicates across 3 SQLite tables and 2 SQL views (5/5 quality tests) while benchmarking cooling strategies and PINNs.",
    whatProblem:
      "Rapid urban construction traps heat across city neighborhoods, while raw spatial datasets can harbor duplicate keys or out-of-range coordinates that corrupt downstream models.",
    whatBuilt:
      "A 6-stage automated Python & SQLite ETL workflow (1,661 validated records, 3 linked tables, 2 SQL views, 5 automated quality tests, 0 duplicates), physics-guided neural network vs. Ridge/RF benchmarks, an interactive Leaflet map, and a 6-stage Pipeline Explorer.",
    howWorks:
      "Runs automated validation and cleaning checks (coordinate bounds lat [22, 24], lon [71.5, 73.5], NDVI [-1, 1], zero duplicate keys or nulls) before storing 1,661 1 km grid cells into 3 foreign-key SQLite tables and 2 summary views, verified by 5/5 automated quality tests, then evaluates 8 km spatial ML splits and cooling scenarios.",
    whatFound:
      "All 1,661 grid records passed schema and range validation with 0 duplicates; dense hotspots reach ~32.2 °C average modeled temperature, combined green/cool interventions show up to -0.74 °C local cooling, and Ridge Regression slightly outperformed deep networks on unseen 8 km spatial holdouts.",
    whatLearned:
      "Automated schema validation before relational storage prevents silent data drift, and honest 8 km spatial blocking keeps statistical baselines fairly compared against neural models.",
    problem:
      "Dense concrete development creates localized heat islands across Ahmedabad. Studying them reliably requires automated ETL validation, clean relational storage, and honest spatial cross-validation.",
    objective:
      "Build a reproducible 6-stage Python & SQLite pipeline alongside classical ML and Physics-Informed Neural Network (PINN) benchmarks across 1,661 city grid cells.",
    contribution:
      "Built the 6-stage automated Python & SQLite workflow (1,661 clean rows, 0 duplicates, 3 linked tables + 2 SQL summary views, 5/5 quality tests), trained Ridge, Random Forest, MLP, and PINN models under spatial block holdouts, verified Moran's I residuals, and built both interactive map and pipeline dashboards.",
    architecture:
      "Raw Grid Inputs (1,661 cells) → 6-Stage Python Validation & Cleaning (0 dupes) → 3 SQLite Tables & 2 SQL Views (5/5 Tests) → Ridge/RF/PINN Benchmarks → Heat Map & Pipeline Dashboards",
    architectureSteps: [
      { stage: "1. Validate & Clean (6-Stage ETL)", detail: "Checks 1,661 records for duplicate IDs (0 found), nulls, lat [22, 24] / lon [71.5, 73.5] / NDVI [-1, 1] bounds, and standardized tier labels." },
      { stage: "2. Store & Test (3 Tables + 2 Views)", detail: "Stores cleaned data across 3 foreign-key/CHECK SQLite tables and 2 analytical SQL views verified by 5 automated unittest quality tests." },
      { stage: "3. Spatial ML Benchmark", detail: "Compares Mean Baseline, Ridge Regression, Random Forest, MLP, and PDE-guided PINN on non-overlapping 8 km spatial blocks." },
      { stage: "4. Dual Interactive Dashboards", detail: "Publishes both the Urban Heat Map Explorer (/demos/urban-heat/) and the 6-Stage Pipeline Dashboard (/demos/data-pipeline/)." },
    ],
    results: [
      "6-stage automated Python & SQLite ETL workflow processed 1,661 / 1,661 records cleanly with 0 duplicate keys, strict cleaning/validation bounds, 3 linked database tables, 2 SQL views, and 5 / 5 automated quality tests passing.",
      "Peak modeled cooling: -0.74 °C surface temperature (-0.29 °C estimated air) under combined cool/green roof & tree scenarios.",
      "Honest finding: Ridge Regression (RMSE 0.396 °C) slightly beat PINN (RMSE 0.405 °C) and Random Forest (0.401 °C) on unseen 8 km blocks.",
      "PINN physics regularizer reduced heat-equation residual error vs. an unguided neural network (0.748 vs. 0.962) with near-zero spatial error clustering (Moran's I = -0.006) across 167 Critical grid zones.",
    ],
    limitations:
      "Research prototype using modeled environmental data for baseline scenario comparisons alongside an offline batch SQLite ETL workflow, rather than live city IoT streams.",
    metrics: [
      { label: "Clean ETL Records", value: "1,661 (0 dupes)" },
      { label: "SQLite Warehouse", value: "3 Tables · 2 Views" },
      { label: "Quality / Ridge RMSE", value: "5/5 Tests · 0.396°C" },
      { label: "Peak Modeled Cooling", value: "-0.74 °C" },
    ],
    tech: ["Python", "SQLite", "SQL", "PyTorch", "Scikit-learn", "GeoPandas", "Leaflet", "Chart.js"],
    github: "https://github.com/Krushilmodi1/urban_heat_mitigation",
    live: "/demos/urban-heat/",
    liveLabel: "Open Urban Heat Map",
    companionDemo: "/demos/data-pipeline/",
    companionLabel: "Open 6-Stage Pipeline Dashboard",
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
    project: "QuickPulse AI",
    focus: "Data Engineering, ML & BI Operations",
    dataScale: "6,600 operational + 1,114 evaluation + 600 stream orders",
    keyMethod: "Kafka, PySpark, PostgreSQL/dbt, Prefect, CatBoost, Gemini & Power BI",
    verifiedOutcome: "28.8% relative late-delivery cut; +2.04% net contribution; 81 tests",
    demoUrl: "/demos/quickpulse-ai/",
    caseSlug: "quickpulse-ai",
  },
  {
    project: "Urban Heat Mitigation",
    focus: "AI, 6-Stage ETL & Climate Analytics",
    dataScale: "1,661 city grid locations (0 dupes)",
    keyMethod: "6-Stage SQLite ETL (3+2 Views), Ridge, RF & PINN",
    verifiedOutcome: "5/5 tests pass; Ridge RMSE 0.396 °C; -0.74 °C cooling",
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
];

export const SKILL_CATEGORIES = [
  {
    domain: "Data Analytics & Business Intelligence",
    summary: "Turning raw tables and survey records into clear, accurate visual stories and business insights.",
    items: [
      { name: "Data Cleaning & Preparation", status: "Applied + Certified", projectIds: ["quickpulse-ai", "shortform-video"], proof: "Handled missing values, quarantine rules, bounds checks, and survey scaling across verified datasets." },
      { name: "Exploratory Data Analysis (EDA)", status: "Applied", projectIds: ["shortform-video", "urban-heat", "upi-fraudguard"], proof: "Distribution analysis, correlation matrices, and cohort comparisons across primary studies." },
      { name: "Power BI & Tableau", status: "Academic + Workshop", projectIds: ["quickpulse-ai", "shortform-video"], proof: "Interactive BI semantic modeling & KPI visual storytelling fundamentals." },
      { name: "Data Visualization (Chart.js / Matplotlib / Leaflet)", status: "Applied", projectIds: ["quickpulse-ai", "urban-heat", "shortform-video"], proof: "Built custom interactive dashboards, maps, and publication plots." },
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
      { name: "SQL & Relational Modeling", status: "Applied + Academic", projectIds: ["quickpulse-ai", "urban-heat"], proof: "Star Schema warehouse in PostgreSQL/dbt for QuickPulse AI alongside Urban Heat's 3-table + 2-view SQLite database and M.Sc. SQL vs. NoSQL study." },
      { name: "Python ETL & Schema Checks", status: "Applied", projectIds: ["quickpulse-ai", "urban-heat"], proof: "Pandera quarantine workflows and Urban Heat's 6-stage Python ETL across 1,661 clean records (0 duplicates, 5 / 5 automated quality tests)." },
      { name: "Spatial Data (GeoPandas / Google Earth Engine)", status: "Applied", projectIds: ["urban-heat"], proof: "Processed Ahmedabad spatial grids, building density, and vegetation layers." },
      { name: "NoSQL & PostgreSQL / MongoDB", status: "Applied + Academic", projectIds: ["quickpulse-ai", "upi-fraudguard", "real-estate-marketplace"], proof: "PostgreSQL warehouse for QuickPulse AI, MongoDB for FraudGuard, and Supabase practice." },
    ],
  },
  {
    domain: "Programming & Supporting Dev Tools",
    summary: "Software engineering fundamentals that help turn models and analyses into usable interactive products.",
    items: [
      { name: "Python (Pandas, NumPy)", status: "Core Language", projectIds: ["quickpulse-ai", "urban-heat", "shortform-video", "upi-fraudguard"], proof: "Primary language used across every data, research, and ML project." },
      { name: "Git, Docker, pytest & GitHub Actions", status: "Applied", projectIds: ["quickpulse-ai", "upi-fraudguard", "urban-heat"], proof: "QuickPulse 81-test regression suite, Urban Heat 5 / 5 ETL unittest checks, and FraudGuard Docker Compose + CI workflows." },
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
