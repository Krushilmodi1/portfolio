import registry from "./projectRegistry.json";

export const RESUME_FILENAME = registry.resume.filename;
export const RESUME_VIEW_URL = registry.resume.viewUrl;
export const RESUME_DOWNLOAD_URL = registry.resume.downloadUrl;

const REG_BY_ID = Object.fromEntries(registry.projects.map((p) => [p.id, p]));

export const PROFILE = {
  name: "Krushil Modi",
  headline: "Aspiring Data Engineer · M.Sc. Student",
  subHeadline:
    "MSc in Big Data Analytics & AI · St. Xavier's College (Autonomous), Ahmedabad",
  tagline: "Finding meaning in data. Engineering what comes next.",
  heroIntro:
    "I work with data, build machine learning models, and develop applications that make complex information easier to understand.",
  bio: "Pursuing an MSc in Big Data Analytics & AI at St. Xavier's College (Autonomous), Ahmedabad, following a BCA (8.86 CGPA) from Indus University. My projects connect Python and SQL data engineering pipelines, spatial and behavioral research, and full-stack software delivery.",
  location: "Ahmedabad, Gujarat, India",
  email: registry.profile.email,
  github: registry.profile.githubUrl,
  linkedin: registry.profile.linkedinUrl,
  leetcode: registry.profile.leetcodeUrl,
  availability: "Open to Data Engineering, AI/ML & Software Development Roles",
};

export const PROJECT_CATEGORIES = [
  "All",
  "Data Engineering",
  "Data Analytics",
  "AI & ML",
  "Software Development",
  "Research",
];

export const PIPELINE_STAGES = [
  {
    id: "ingest",
    step: "01",
    label: "Data Source",
    title: "Structured Spatial & Behavioral Ingestion",
    tools: "Python · pathlib · json · pandas",
    summary:
      "Reads gridded urban spatial JSON (1,661 cells) and survey CSV exports while dropping personally identifying columns (such as student Name and Timestamp) at ingestion.",
    snippet: `raw_cells = json.loads(SOURCE_JSON.read_text())["grid_cells"]`,
    check: "Verified 1,661 spatial records + 207 survey rows",
  },
  {
    id: "validate",
    step: "02",
    label: "Validation",
    title: "Schema Contracts & Bound Assertions",
    tools: "Type Checks · Deduplication · Coordinate Bounds",
    summary:
      "Enforces unique cell identifiers, finite floating-point casting, geographic bounds checks ([22, 24] lat, [71.5, 73.5] lon), and spectral NDVI clamping [-1.0, 1.0].",
    snippet: `if cid in seen_ids: duplicate_count += 1\nndvi = max(-1.0, min(1.0, float(row["ndvi"])))`,
    check: "0 duplicate keys · 0 null primary keys",
  },
  {
    id: "clean",
    step: "03",
    label: "Cleaning",
    title: "Normalization & Reverse-Coding",
    tools: "Pandas · Likert Reversal · Subscale Means",
    summary:
      "Standardizes categorical labels, ensures non-negative building density, and reverse-codes positively worded survey items before computing composite dimensions.",
    snippet: `for col in ["Q10", "Q18", "Q19"]: df[col + "_rev"] = 6 - df[col]`,
    check: "Verified Cronbach alpha across 5 psychometric subscales",
  },
  {
    id: "storage",
    step: "04",
    label: "SQL Storage",
    title: "Normalized SQLite Relational Warehouse",
    tools: "SQLite3 · Foreign Keys · CHECK Constraints · Indexes",
    summary:
      "Splits flat source files into dim_grid_cells, fact_thermal_observations, and fact_cooling_scenarios tables with foreign keys enabled and indexed query paths.",
    snippet: `CREATE TABLE fact_thermal_observations (\n  cell_id TEXT PRIMARY KEY REFERENCES dim_grid_cells(cell_id),\n  lst_c REAL NOT NULL, ndvi REAL CHECK (ndvi BETWEEN -1.0 AND 1.0)\n);`,
    check: "3 normalized tables + PRAGMA foreign_keys = ON",
  },
  {
    id: "analyze",
    step: "05",
    label: "Analysis & Tests",
    title: "Analytical SQL Views & Automated Unittest",
    tools: "SQL Views · GROUP BY · python -m unittest",
    summary:
      "Computes priority-tier and density-bucket aggregations via SQL views (vw_priority_tier_summary) and asserts 100% row preservation in isolated unittest fixtures.",
    snippet: `SELECT priority_tier, COUNT(*) AS cells, ROUND(AVG(lst_c), 3)\nFROM vw_priority_tier_summary;`,
    check: "5 / 5 quality assertions pass in 0.22s",
  },
  {
    id: "visualize",
    step: "06",
    label: "Visualization",
    title: "Interactive Research Dashboards",
    tools: "Leaflet · Chart.js · React",
    summary:
      "Publishes pre-aggregated SQL & ML summaries to dedicated dashboards (/demos/data-pipeline/, /demos/urban-heat/, /demos/shortform-video/) without exposing raw files.",
    snippet: `export_js_path.write_text("window.DATA_PIPELINE_REPORT = " + json.dumps(report))`,
    check: "4 live interactive browser views connected",
  },
];

export const PROJECTS = [
  {
    ...REG_BY_ID["urban-heat"],
    featuredLayout: "flagship",
    summary:
      "Built a Physics-Informed Neural Network (PINN — neural network combining data and 2D heat-transfer physics) across 1,661 Ahmedabad 1 km cells, evaluated with 8 km spatial holdouts and paired with an interactive cooling scenario dashboard.",
    problem:
      "Testing urban cooling ideas on nearby grid cells can leak spatial similarity into evaluation results. Contiguous 8 km spatial block holdouts test whether models generalize to unseen neighborhoods.",
    objective:
      "Model Land Surface Temperature using NDVI (vegetation), NDBI (built-up area), and building density proxies while quantifying physics regularization trade-offs against linear and tree baselines.",
    contribution:
      "Built the 1,000 m grid ETL workflow, benchmarked Ridge, Random Forest, Deep MLP, and PyTorch PINN (λ_pde = 0.1), ran sensitivity curves, and published the standalone Leaflet + Chart.js dashboard.",
    architecture:
      "Gridded surface proxies -> 8 km contiguous spatial block split -> PyTorch PINN & scikit-learn benchmarks -> Scenario sensitivity surfaces -> Leaflet + Chart.js explorer.",
    architectureSteps: [
      { stage: "01 Spatial Grid", detail: "1,661 cells (1 km) · NDVI / NDBI / Building density" },
      { stage: "02 Block Split", detail: "8 km contiguous spatial holdout (28 train / 10 test blocks)" },
      { stage: "03 PyTorch PINN", detail: "Data MSE + 2D thermal PDE loss (λ_pde = 0.1)" },
      { stage: "04 Decision UI", detail: "Interactive Leaflet map & cooling simulator" },
    ],
    metrics: [
      { label: "Study Domain", value: "1,661 cells" },
      { label: "Baseline LST", value: "32.08 °C" },
      { label: "Best Holdout RMSE", value: "0.396 °C" },
      { label: "PDE Error Drop", value: "-22.2%" },
    ],
    tech: REG_BY_ID["urban-heat"].techStack,
    results: [
      "Contiguous 8 km spatial block holdouts eliminated adjacency leakage (residual Moran's I = -0.006, p = 0.44).",
      "The physics-informed model reduced physics-equation residual MSE by 22.2% (0.962 to 0.748), while the simpler Ridge Regression model achieved slightly better temperature prediction accuracy (0.396 °C RMSE, R² = 0.056 vs. PINN 0.405 °C, R² = 0.014).",
      "Tree ensembles overfit spatial patterns on training blocks (Random Forest Train R² 0.416 vs. Test 0.034), confirming the value of spatial holdout validation.",
    ],
    limitations:
      "This research prototype uses calibrated simulated environmental measurements to evaluate the modeling approach rather than physical sensor measurements; intervention cooling estimates represent modeled scenario sensitivity.",
    coverImage: "/media/projects/uhm-lst-density.webp",
    coverAlt: "Ahmedabad 1000m Land Surface Temperature and Building Footprint Density map",
    secondaryImage: "/media/projects/uhm-dashboard.webp",
    secondaryAlt: "Urban Heat Modeling research dashboard overview",
    gallery: [
      { src: "/media/projects/uhm-lst-density.webp", caption: "1,000 m Land Surface Temperature vs. building density prototype grid." },
      { src: "/media/projects/uhm-dashboard.webp", caption: "Decision dashboard showing KPIs, benchmarks, and modeled cooling curves." },
      { src: "/media/projects/uhm-hotspot-map.webp", caption: "Leaflet 1 km UHVI Priority Explorer across city core and 10 km buffer." },
      { src: "/media/projects/uhm-pinn-comparison.webp", caption: "8 km Spatial Holdout comparison: Ridge (0.396 °C) vs. MLP, RF, and PINN." },
    ],
    github: REG_BY_ID["urban-heat"].repositoryUrl,
    live: REG_BY_ID["urban-heat"].livePath,
    liveLabel: "Open Dashboard",
  },
  {
    ...REG_BY_ID["shortform-video"],
    featuredLayout: "split",
    summary:
      "Studies how short-form video consumption correlates with student GPA, attention fragmentation, and cognitive load across 207 respondents using ANOVA, K-Means clustering, and a leakage-audited 7-section Research Explorer.",
    problem:
      "Separating genuine habit-GPA relationships from demographic noise and avoiding target leakage when predicting student performance from survey subscales.",
    objective:
      "Clean and reverse-code 207 survey responses, test psychometric reliability, segment usage groups with K-Means + ANOVA, and audit ML regression with and without pre-computed cluster leakage.",
    contribution:
      "Built the end-to-end Pandas/SciPy/Scikit-Learn pipeline, verified Cronbach alphas, separated leakage-free R² (0.7192) from full notebook R² (0.7942), and created the anonymized 7-tab Research Explorer.",
    architecture:
      "207 survey CSV (PII stripped) -> 5 Likert subscales -> Correlation & ANOVA tests -> K-Means (k=3) + LDA -> Leakage-audited ML evaluation -> Anonymized 7-section Chart.js Explorer.",
    architectureSteps: [
      { stage: "01 Survey Prep", detail: "207 respondents · PII dropped · 3 items reverse-coded" },
      { stage: "02 Statistics", detail: "Pearson heatmaps · Levene + One-Way ANOVA (F = 500.23)" },
      { stage: "03 Leakage Audit", detail: "RF R² = 0.7942 full vs. 0.7192 leakage-free holdout" },
      { stage: "04 Research Explorer", detail: "Privacy-safe 7-tab interactive research application" },
    ],
    metrics: [
      { label: "Survey Sample", value: "207" },
      { label: "RF Holdout R²", value: "0.7942" },
      { label: "Leakage-Free R²", value: "0.7192" },
      { label: "RF Classifier", value: "69.05%" },
    ],
    tech: REG_BY_ID["shortform-video"].techStack,
    results: [
      "Strong inverse GPA correlations surfaced with Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67).",
      "Daily viewing duration groups (n >= 30 each) showed ANOVA GPA variance F = 11.75 (p < 0.001, Levene p = 0.436), while Gender, Age, and Field showed no significant gap at α = 0.05.",
      "Target-leakage audit revealed removing pre-split global K-Means labels shifts RF R² from 0.7942 to a verified leakage-free 0.7192.",
    ],
    limitations:
      "Cross-sectional observational survey correlations cannot establish causation. Sleep & Self-Regulation showed low Cronbach consistency (α = -0.003). Zero individual respondent scoring or PII is exposed.",
    coverImage: "/media/projects/sf-corr-heatmap.webp",
    coverAlt: "Pearson Correlation Matrix comparing survey subscales with GPA",
    secondaryImage: "/media/projects/sf-lda-clusters.webp",
    secondaryAlt: "Linear Discriminant Analysis student cohort projection",
    gallery: [
      { src: "/media/projects/sf-corr-heatmap.webp", caption: "Subscale correlation matrix highlighting Academic Impact (r = -0.72)." },
      { src: "/media/projects/sf-lda-clusters.webp", caption: "LDA projection visualizing Low (41), Moderate (102), and High (64) cohorts." },
      { src: "/media/projects/sf-gpa-clusters.webp", caption: "Cluster GPA distributions (One-Way ANOVA F = 500.23, Levene p = 0.1812)." },
      { src: "/media/projects/sf-regression.webp", caption: "Regression model comparison across held-out test split (n_test = 42)." },
    ],
    github: REG_BY_ID["shortform-video"].repositoryUrl,
    live: REG_BY_ID["shortform-video"].livePath,
    liveLabel: "Open Dashboard",
  },
  {
    ...REG_BY_ID["upi-fraudguard"],
    featuredLayout: "split-reverse",
    summary:
      "Full-stack educational ML platform analyzing 26,393 synthetic UPI transactions (XGBoost 97.04% accuracy, 0.9591 ROC-AUC, 91.02% F1), pairing a live login-gated React + Express app with a public unauthenticated Risk Explorer.",
    problem:
      "Identifying abnormal transfer bursts and authentication retry patterns across imbalanced digital payment records while communicating clear non-guarantee guidance.",
    objective:
      "Engineer 18 behavioral risk features, benchmark tree and linear classifiers alongside Isolation Forest, and build full-stack web APIs plus an open synthetic demo.",
    contribution:
      "Engineered transaction deviation signals, evaluated 4 supervised models and Isolation Forest, built FastAPI and Express/JWT inference routes, and published both Netlify UI and public Risk Explorer.",
    architecture:
      "26,393 synthetic records -> 18 engineered risk signals -> XGBoost (FastAPI) <-> Express / JWT / MongoDB Atlas <-> React UI (Netlify) + open Risk Explorer.",
    architectureSteps: [
      { stage: "01 Feature ETL", detail: "26,393 rows · amount_zscore & auth retry signals" },
      { stage: "02 Evaluation", detail: "XGBoost 0.9591 AUC · Random Forest 0.9570 AUC" },
      { stage: "03 Full-Stack API", detail: "FastAPI inference + Express / JWT / MongoDB" },
      { stage: "04 Dual Access", detail: "Live Netlify app + open synthetic Risk Explorer" },
    ],
    metrics: [
      { label: "XGBoost Acc.", value: "97.04%" },
      { label: "ROC-AUC", value: "0.9591" },
      { label: "F1 Score", value: "91.02%" },
      { label: "Dataset Rows", value: "26,393" },
    ],
    tech: REG_BY_ID["upi-fraudguard"].techStack,
    results: [
      "XGBoost reached 97.04% accuracy and 0.9591 ROC-AUC (F1 91.02%), closely aligned with Random Forest (97.12% accuracy, 91.29% F1, 0.9570 AUC).",
      "Unsupervised Isolation Forest detected 653 test anomalies (590 true fraud overlap, 0.8173 ROC-AUC).",
      "Top engineered signals led by amount_zscore (44.75%) and authentication_attempt_count (18.90%).",
    ],
    limitations:
      "Educational machine learning demonstration — not a banking service or guaranteed fraud determination. The full-stack app at upi-frauddetection.netlify.app gates scoring behind login and a sleeping free-tier Render API; use the Risk Explorer link for unauthenticated inspection.",
    coverImage: "/media/projects/upi-ui.webp",
    coverAlt: "UPI FraudGuard React web application interface",
    secondaryImage: "/media/projects/upi-roc.webp",
    secondaryAlt: "ROC-AUC evaluation comparing classifiers",
    gallery: [
      { src: "/media/projects/upi-ui.webp", caption: "Live frontend hosted at upi-frauddetection.netlify.app." },
      { src: "/media/projects/upi-roc.webp", caption: "ROC curves: XGBoost (0.9591) vs. Random Forest (0.9570) and Logistic Reg. (0.9491)." },
      { src: "/media/projects/upi-features.webp", caption: "Top engineered fraud signals ranked by XGBoost gain importance." },
      { src: "/media/projects/upi-confusion.webp", caption: "Confusion matrices across evaluated classifiers." },
    ],
    github: REG_BY_ID["upi-fraudguard"].repositoryUrl,
    live: REG_BY_ID["upi-fraudguard"].liveUrl,
    liveLabel: "Open Live App",
    companionDemo: REG_BY_ID["upi-fraudguard"].companionDemoPath,
    companionLabel: "Open Risk Explorer",
  },
  {
    ...REG_BY_ID["data-pipeline"],
    featuredLayout: "editorial-text",
    summary:
      "Reproducible Python + SQLite ETL pipeline ingesting 1,661 spatial urban grid cells, enforcing schema and range contracts, normalizing across 3 relational tables with foreign keys, and verifying outputs via unittest.",
    problem:
      "Demonstrating clean, tested data engineering fundamentals — ingestion, schema checks, relational normalization, and SQL views — rather than ad-hoc notebook scripts.",
    objective:
      "Transform flat JSON spatial records into a 3-table normalized SQLite warehouse with automated unit tests and a live quality dashboard.",
    contribution:
      "Wrote etl_warehouse_demo.py and test_etl_pipeline.py, designed CHECK/FK table schemas and analytical views (vw_priority_tier_summary), and built the SQL Warehouse Explorer.",
    architecture: "Raw JSON -> Schema & Bound Validation -> Normalized SQLite Warehouse -> Unittest Verification -> Quality Dashboard.",
    architectureSteps: [
      { stage: "01 Ingest", detail: "1,661 spatial cell records loaded" },
      { stage: "02 Validate", detail: "0 nulls, 0 duplicates, spectral bounds checked" },
      { stage: "03 SQL Schema", detail: "dim_grid_cells + 2 fact tables with FK constraints" },
      { stage: "04 Tests & UI", detail: "unittest suite passes (0.22s) + Web Explorer" },
    ],
    metrics: [
      { label: "Loaded Rows", value: "1,661" },
      { label: "SQL Tables", value: "3 + 2 Views" },
      { label: "Quality Checks", value: "5 / 5 PASS" },
    ],
    tech: REG_BY_ID["data-pipeline"].techStack,
    results: [
      "Automated unittest suite validates row preservation, foreign-key integrity, and SQL view totals in isolation.",
    ],
    limitations:
      "Uses local SQLite3 cleanly over public prototype spatial records rather than unnecessary heavy distributed clusters.",
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: REG_BY_ID["data-pipeline"].repositoryUrl,
    live: REG_BY_ID["data-pipeline"].livePath,
    liveLabel: "Open Warehouse Explorer",
  },
  {
    ...REG_BY_ID["real-estate-marketplace"],
    featuredLayout: "editorial-text",
    summary:
      "Typed React 18 & TypeScript real estate marketplace (nestory-marketplace-main) combining shadcn/ui primitives, Supabase Postgres integration, Google Maps browsing, and Recharts analytics.",
    problem:
      "Organizing property discovery filters, saved listings, and map-based search cleanly in strongly typed React.",
    objective: "Deliver a clean full-stack TypeScript frontend with Supabase service fallback.",
    contribution:
      "Implemented multi-page React/TypeScript routing and components (superseding the empty mern-estate placeholder repo).",
    architecture: "React 18 + TypeScript + Vite -> shadcn/ui -> Supabase Client & Google Maps.",
    metrics: [
      { label: "Frontend", value: "React + TS" },
      { label: "Database SDK", value: "Supabase" },
    ],
    tech: REG_BY_ID["real-estate-marketplace"].techStack,
    results: ["Verified repository with structured TypeScript UI and service fallback."],
    limitations: "Requires runtime Supabase and Google Maps API keys; presented via case study without fake listings.",
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: REG_BY_ID["real-estate-marketplace"].repositoryUrl,
    live: null,
    liveLabel: null,
  },
  {
    ...REG_BY_ID["codealpha-tasks"],
    featuredLayout: "editorial-text",
    summary:
      "Introductory Python scripts practicing Iris KNN classification, Indian unemployment trend plotting, and used-car price Linear Regression.",
    problem: "Practicing structured tabular preprocessing and baseline scikit-learn models.",
    objective: "Document readable standalone exercise scripts in Git.",
    contribution: "Authored task1.py, task2.py, and task3.py in Python.",
    architecture: "Standalone Pandas, Matplotlib, and Scikit-Learn scripts.",
    metrics: [
      { label: "Scripts", value: "3 Modules" },
      { label: "Classification", value: "Exercise Repo" },
    ],
    tech: REG_BY_ID["codealpha-tasks"].techStack,
    results: ["Verified public Python practice repository."],
    limitations: "Coursework/internship practice exercises rather than production systems.",
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: REG_BY_ID["codealpha-tasks"].repositoryUrl,
    live: null,
    liveLabel: null,
  },
];

export const EVIDENCE_SKILLS = [
  {
    domain: "Data Engineering & SQL Systems",
    summary: "Cleaning raw inputs, enforcing schema rules, normalizing SQL tables, and automating quality tests.",
    items: [
      { name: "Python ETL & unittest", proof: "1,661-cell Spatial ETL & SQL Quality Warehouse (5/5 pass)", link: "/demos/data-pipeline/", status: "Applied", external: true },
      { name: "SQL (SQLite3, MySQL, Postgres)", proof: "Normalized star schemas, CHECK constraints & analytical SQL views", link: "/demos/data-pipeline/", status: "Applied", external: true },
      { name: "Pandas, NumPy & GeoPandas", proof: "Survey cleaning, reverse-coding & 1 km geospatial joins", link: "/projects/shortform-video", status: "Applied", external: false },
      { name: "Google Earth Engine & Power BI", proof: "Satellite thermal indices + 2-day Power BI workshop", link: "/projects/urban-heat", status: "Applied / Workshop", external: false },
    ],
  },
  {
    domain: "AI, Machine Learning & Statistical Analysis",
    summary: "Building, validating, and auditing predictive models honestly against baseline assumptions.",
    items: [
      { name: "XGBoost & Isolation Forest", proof: "26,393-row UPI FraudGuard (0.9591 AUC, 91.02% F1)", link: "/demos/upi-fraudguard/", status: "Applied", external: true },
      { name: "PyTorch & PINNs", proof: "2D thermal PDE loss cutting PDE error by 22.2%", link: "/demos/urban-heat/", status: "Applied", external: true },
      { name: "Scikit-Learn, K-Means & LDA", proof: "3-cohort segmentation, ANOVA (F=500.23) & leakage audit", link: "/demos/shortform-video/", status: "Applied", external: true },
      { name: "Deep Learning, Big Data & Econometrics", proof: "Postgraduate coursework at St. Xavier's College", link: "#education", status: "Studied Academically", external: false },
    ],
  },
  {
    domain: "Backend, APIs & Full-Stack Software",
    summary: "Connecting data models to responsive interfaces, REST services, and cloud deployments.",
    items: [
      { name: "FastAPI & Node.js / Express", proof: "FraudGuard inference endpoint + JWT transaction API", link: "/projects/upi-fraudguard", status: "Applied", external: false },
      { name: "React, TypeScript & Tailwind CSS", proof: "Portfolio site, dashboards & Nestory real estate app", link: "/projects/real-estate-marketplace", status: "Applied", external: false },
      { name: "MongoDB Atlas & Supabase", proof: "NoSQL transaction persistence & Supabase client state", link: "/projects/upi-fraudguard", status: "Applied", external: false },
      { name: "Leaflet, Chart.js & Responsive Web", proof: "Mobile-first data dashboards hosted cleanly on Netlify", link: "/demos/urban-heat/", status: "Applied", external: true },
    ],
  },
  {
    domain: "Languages & Engineering Workflow",
    summary: "Foundational languages and reproducible versioning habits.",
    items: [
      { name: "Python & SQL", proof: "Primary language stack across ETL, analytics, and ML", link: "/demos/data-pipeline/", status: "Applied", external: true },
      { name: "Java, JavaScript & C++", proof: "BCA / MSc foundations & client-side web development", link: "#education", status: "Applied / Studied", external: false },
      { name: "Git, GitHub & Netlify", proof: "Clean branch checkpoints, automated builds & static CSP", link: "https://github.com/Krushilmodi1", status: "Applied", external: true },
      { name: "Docker & Streamlit (Tooling)", proof: "Container workflow basics listed on approved resume", link: RESUME_VIEW_URL, status: "Currently Expanding", external: true },
    ],
  },
];

export const RESEARCH_STUDIES = [
  {
    id: "shortform-study",
    tabLabel: "Behavioral Study · Short-Form Video (n = 207)",
    badge: "Statistical Research · Correlation, ANOVA & Leakage Audit",
    title: "Impact of Short-Form Video Usage on Academic Performance",
    repoUrl: REG_BY_ID["shortform-video"].repositoryUrl,
    caseStudySlug: REG_BY_ID["shortform-video"].slug,
    liveUrl: REG_BY_ID["shortform-video"].livePath,
    objective:
      "Study how daily short-video viewing habits, attention fragmentation, and mental fatigue relate to student GPA, separating correlation from causation and auditing feature leakage.",
    dataset:
      "207 student survey responses (29 features) aggregated into 5 Likert dimensions (Core subscale Cronbach alpha 0.734–0.902; Sleep/Regulation -0.003) with PII columns removed.",
    methodology: [
      "Pearson correlation heatmap across behavioral dimensions vs. GPA.",
      "Standardized K-Means clustering (k = 3) projected via 2-axis LDA.",
      "Levene variance equality verified prior to One-Way ANOVA (F = 500.23 across clusters; F = 11.75 across daily durations).",
      "Regression leakage audit (165 train / 42 test): Full RF R² = 0.7942 vs. Leakage-Free 4-subscale RF R² = 0.7192.",
    ],
    findings: [
      "Strongest inverse GPA associations appeared with Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67).",
      "Daily duration groups stepped smoothly from 7.27 mean GPA (<30m) down to 6.11 (>2h).",
      "Random Forest Classification reached 69.05% across Low/Mid/High GPA bands.",
    ],
    limitation:
      "Cross-sectional survey responses reflect correlation rather than proof of cause. Individual prediction tools are intentionally omitted.",
    visuals: [
      { src: "/media/projects/sf-corr-heatmap.webp", title: "Correlation Matrix — Subscales vs. GPA", caption: "Academic Impact (r = -0.72) and Cognitive Load (-0.68) show the strongest inverse association with GPA." },
      { src: "/media/projects/sf-gpa-clusters.webp", title: "GPA Distribution Across Cohorts", caption: "Low (41), Moderate (102), and High (64) clusters validated via One-Way ANOVA." },
      { src: "/media/projects/sf-lda-clusters.webp", title: "LDA Projection of K-Means Clusters", caption: "Two discriminant axes illustrating separation across survey behavioral clusters." },
      { src: "/media/projects/sf-regression.webp", title: "Holdout Regression Comparison", caption: "Random Forest, Linear Regression, and SVR benchmarks (n_test = 42)." },
    ],
  },
  {
    id: "urban-heat-study",
    tabLabel: "Geospatial AI · Urban Heat Modeling (n = 1,661)",
    badge: "Research Prototype · Thermal PINN & 8 km Spatial Holdout",
    title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning",
    repoUrl: REG_BY_ID["urban-heat"].repositoryUrl,
    caseStudySlug: REG_BY_ID["urban-heat"].slug,
    liveUrl: REG_BY_ID["urban-heat"].livePath,
    objective:
      "Evaluate whether adding 2D steady-state thermal PDE physics constraints into neural networks improves surface temperature modeling across an Ahmedabad 1 km grid.",
    dataset:
      "1,661 spatial cells (1,570.08 km²) combining research prototype daytime surface temperature estimates (mean 32.08 °C, std 0.407 °C), NDVI/NDBI indices, and 4,777 sampled building proxies.",
    methodology: [
      "1,000 m gridded environmental feature preparation across core municipality and 10 km peripheral buffer.",
      "Contiguous 8 km spatial block train/test split (28 train / 10 test blocks) tested with residual Moran's I.",
      "Comparison of Ridge Regression, Random Forest, Deep MLP, and PyTorch PINN (λ_pde = 0.1).",
    ],
    findings: [
      "The physics-informed model reduced physics-equation error (PDE residual MSE) by 22.2% (0.962 to 0.748).",
      "Simpler Ridge Regression achieved slightly better temperature prediction accuracy (0.396 °C RMSE, R² = 0.056) than PINN (0.405 °C RMSE, R² = 0.014).",
      "Spatial block holdout removed neighbor leakage (residual Moran's I = -0.006, p = 0.44).",
    ],
    limitation:
      "Uses simulated prototype surface measurements rather than in-situ field sensors; cooling projections reflect scenario sensitivity analysis.",
    visuals: [
      { src: "/media/projects/uhm-lst-density.webp", title: "1,000 m LST & Building Density", caption: "Spatial alignment across 1,661 cells in the Ahmedabad prototype grid." },
      { src: "/media/projects/uhm-pinn-comparison.webp", title: "8 km Spatial Holdout Comparison", caption: "Ridge (0.396 °C RMSE) slightly led PINN (0.405 °C) in temperature prediction accuracy." },
      { src: "/media/projects/uhm-pinn-residuals.webp", title: "PINN Residual & Error Diagnostics", caption: "Error distribution and Moran's I = -0.006 test verifying low spatial leakage." },
      { src: "/media/projects/uhm-hotspot-map.webp", title: "Multi-Criteria UHVI Priority Map", caption: "Composite thermal hazard, building footprint, and vegetation priority zones." },
    ],
  },
];

export const EDUCATION = [
  {
    degree: "MSc in Big Data Analytics & AI",
    institution: "St. Xavier's College (Autonomous), Ahmedabad",
    period: "2025 – 2027",
    status: "Pursuing",
    coursework:
      "Machine Learning, Deep Learning, Statistical Modelling, Big Data Technologies, Data Engineering",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Indus University, Ahmedabad",
    period: "2022 – 2025",
    status: "CGPA: 8.86 / 10",
    coursework:
      "Data Structures & Algorithms, DBMS, OOP (Java / C++), Web Technologies, Software Engineering",
  },
];

export const CERTIFICATIONS = registry.certificates;
