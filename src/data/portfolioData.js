import registry from "./projectRegistry.json";

export const RESUME_FILENAME = registry.resume.filename;
export const RESUME_VIEW_URL = registry.resume.viewUrl;
export const RESUME_DOWNLOAD_URL = registry.resume.downloadUrl;

const REG_BY_ID = Object.fromEntries(registry.projects.map((p) => [p.id, p]));

export const PROFILE = {
  name: "Krushil Modi",
  headline: "Data, Intelligence & Engineering",
  tagline: "Finding meaning in data. Engineering what comes next.",
  bio: "MSc student in Big Data Analytics & AI at St. Xavier's College (Autonomous), Ahmedabad (2025–2027), following a BCA (8.86 CGPA) from Indus University. I work across geospatial deep learning, statistical research, and full-stack software development.",
  location: "Ahmedabad, Gujarat, India",
  email: registry.profile.email,
  github: registry.profile.githubUrl,
  linkedin: registry.profile.linkedinUrl,
  leetcode: registry.profile.leetcodeUrl,
  availability: "Open to Data Engineering, AI/ML & Software Development Roles",
};

export const PROJECTS = [
  {
    ...REG_BY_ID["urban-heat"],
    featuredLayout: "flagship",
    summary:
      "Built a Physics-Informed Neural Network to predict Land Surface Temperature across Ahmedabad (1,661 grid cells, 1,570 km²), embedding 2D heat-transfer PDE physics into the training loss alongside NDVI, NDBI, and built-up density proxies, plus gradient-based cooling strategy analysis and an interactive decision dashboard.",
    problem:
      "Evaluating urban cooling interventions (cool roofs, green roofs, street trees) using spatial satellite indicators often leaks spatial autocorrelation across randomly split grid cells, masking true generalization on unseen neighborhoods.",
    objective:
      "Model fine-grained urban Land Surface Temperature across metropolitan Ahmedabad while enforcing physical smoothness via PDE regularization and validating predictions on contiguous 8 km spatial holdout blocks.",
    contribution:
      "Designed the 1,000 m spatial grid pipeline (1,661 cells), trained and compared Ridge Regression, Random Forest, Deep MLP, and a PyTorch PINN (λ_pde = 0.1), ran gradient-based sensitivity analysis for cooling recommendations, and built the standalone interactive Leaflet + Chart.js Decision Support Dashboard.",
    architecture:
      "Satellite & building density proxies -> Contiguous 8 km spatial block holdout -> PyTorch 2D thermal PDE-regularized PINN & scikit-learn baselines -> Gradient counterfactual simulator -> Leaflet + Chart.js dashboard.",
    architectureSteps: [
      { stage: "01 Spatial Grid", detail: "1,661 cells (1 km) · NDVI / NDBI / Building density" },
      { stage: "02 Block Split", detail: "8 km contiguous spatial holdout (28 train / 10 test blocks)" },
      { stage: "03 PyTorch PINN", detail: "Data MSE + 2D thermal PDE residual loss (λ_pde = 0.1)" },
      { stage: "04 Decision UI", detail: "Static Leaflet hotspot explorer & cooling simulator" },
    ],
    metrics: [
      { label: "Study Domain", value: "1,661 cells" },
      { label: "Baseline LST", value: "32.08 °C" },
      { label: "Best Holdout RMSE", value: "0.396 °C" },
      { label: "PDE Residual Drop", value: "-22.2%" },
    ],
    tech: REG_BY_ID["urban-heat"].techStack,
    results: [
      "Contiguous 8 km block holdout eliminated naive adjacency leakage (residual Moran's I = -0.006, p = 0.44).",
      "Embedding the simplified 2D steady-state thermal PDE regularizer (λ_pde = 0.1) cut PDE residual MSE by 22.2% (0.962 to 0.748).",
      "L2-regularized Ridge Regression achieved 0.396 °C test RMSE (0.056 R²) vs. Deep MLP (0.399 °C) and PINN (0.405 °C) given narrow target variance (σ = 0.407 °C).",
    ],
    limitations:
      "Surface temperatures, 4,777 sampled building footprint proxies, and intervention cooling deltas (domain mean ΔLST -0.40 °C, peak -0.88 °C) are calibrated daytime prototype sensitivity surfaces rather than physical in-situ temperature measurements.",
    coverImage: "/media/projects/uhm-lst-density.webp",
    coverAlt:
      "Ahmedabad 1000m Land Surface Temperature and Building Footprint Density spatial comparison",
    secondaryImage: "/media/projects/uhm-dashboard.webp",
    secondaryAlt:
      "Ahmedabad Urban Heat Mitigation interactive decision dashboard overview",
    gallery: [
      {
        src: "/media/projects/uhm-lst-density.webp",
        caption:
          "1,000 m gridded Land Surface Temperature (LST) vs. building footprint density across Ahmedabad.",
      },
      {
        src: "/media/projects/uhm-dashboard.webp",
        caption:
          "Interactive Research Decision Dashboard displaying domain KPIs and intervention comparisons.",
      },
      {
        src: "/media/projects/uhm-hotspot-map.webp",
        caption:
          "Interactive 1 km UHVI Hazard Index Explorer rendered with Leaflet over Ahmedabad & 10 km peripheral buffer.",
      },
      {
        src: "/media/projects/uhm-pinn-comparison.webp",
        caption:
          "8 km Spatial Holdout Benchmark comparing Ridge, Random Forest, Deep MLP, and Urban Heat PINN.",
      },
    ],
    github: REG_BY_ID["urban-heat"].repositoryUrl,
    live: REG_BY_ID["urban-heat"].livePath,
    liveLabel: "Interactive Dashboard",
  },
  {
    ...REG_BY_ID["shortform-video"],
    featuredLayout: "split",
    summary:
      "Collected and analysed a 207-student survey dataset across five behavioural dimensions, surfacing strong inverse correlations with GPA, segmenting usage cohorts via K-Means clustering validated with ANOVA (p < 0.001), tuning Random Forest models, and launching an interactive 6-page Research Explorer.",
    problem:
      "Evaluate whether self-reported short-form video consumption habits, attention fragmentation, and cognitive load reliably predict student GPA variations without conflating demographic covariates.",
    objective:
      "Combine reliability-checked survey subscales, exploratory heatmaps, unsupervised clustering with ANOVA validation, and supervised regression and GPA-band classification.",
    contribution:
      "Cleaned 207 survey responses (29 features) across five Likert subscales (Cronbach α up to 0.902), executed Levene & One-Way ANOVA tests, K-Means (k = 3) + LDA projection, GridSearch-tuned models, and published the anonymized 6-page Digital Habits & Academic Performance Research Explorer.",
    architecture:
      "207-respondent survey CSV -> 5 reverse-coded subscale aggregations -> Correlation & ANOVA testing -> K-Means (k=3) + LDA projection -> Random Forest / Linear / SVR benchmarks -> Anonymized 6-page Chart.js Research Explorer.",
    architectureSteps: [
      { stage: "01 Survey ETL", detail: "207 respondents · 5 Likert subscales (α up to 0.902)" },
      { stage: "02 Statistics", detail: "Pearson correlations · Levene + One-Way ANOVA (F = 500.23)" },
      { stage: "03 Clustering & ML", detail: "K-Means (k=3) + LDA · Random Forest (R² = 0.7942)" },
      { stage: "04 Research App", detail: "Privacy-safe 6-tab interactive Research Explorer" },
    ],
    metrics: [
      { label: "Survey Sample", value: "207" },
      { label: "RF Test R²", value: "0.7942" },
      { label: "Cluster ANOVA F", value: "500.23" },
      { label: "RF Classifier", value: "69.05%" },
    ],
    tech: REG_BY_ID["shortform-video"].techStack,
    results: [
      "Strong inverse associations observed between GPA and Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67).",
      "K-Means segmented Low (41), Moderate (102), and High (64) usage cohorts with highly significant GPA variance (One-Way ANOVA F = 500.23, p < 0.001; short-video duration F = 11.75, p < 0.001).",
      "Random Forest Regressor achieved R² = 0.7942 (RMSE = 0.4348) vs. Linear Regression (0.7841) and SVR (0.7529); 5-fold tuned Random Forest Classifier reached 69.05%.",
    ],
    limitations:
      "Cross-sectional observational survey evidence documents statistical correlation and predictive signal rather than causal proof. Only aggregated statistics (minimum subgroup n ≥ 30) and anonymized LDA projections are exposed in the interactive explorer.",
    coverImage: "/media/projects/sf-corr-heatmap.webp",
    coverAlt: "Pearson Correlation Matrix comparing behavioral subscales against GPA",
    secondaryImage: "/media/projects/sf-lda-clusters.webp",
    secondaryAlt: "Linear Discriminant Analysis behavioral cohort separation",
    gallery: [
      {
        src: "/media/projects/sf-corr-heatmap.webp",
        caption:
          "Pearson correlation matrix showing strong inverse relationships between behavioral subscales and GPA.",
      },
      {
        src: "/media/projects/sf-lda-clusters.webp",
        caption:
          "K-Means & LDA projection separating Low, Moderate, and High usage cohorts.",
      },
      {
        src: "/media/projects/sf-gpa-clusters.webp",
        caption:
          "GPA distribution boxplot across clusters (Levene homogeneity p = 0.1812).",
      },
      {
        src: "/media/projects/sf-regression.webp",
        caption:
          "Regression evaluation (n_train = 165, n_test = 42): Random Forest R² = 0.7942 vs. Linear 0.7841.",
      },
    ],
    github: REG_BY_ID["shortform-video"].repositoryUrl,
    live: REG_BY_ID["shortform-video"].livePath,
    liveLabel: "Research Explorer",
  },
  {
    ...REG_BY_ID["upi-fraudguard"],
    featuredLayout: "split-reverse",
    summary:
      "Built a full-stack fraud-detection platform (XGBoost, 97.04% accuracy, 0.9591 ROC-AUC over 26,393 transactions) pairing a FastAPI inference service and Node.js/Express + JWT + MongoDB Atlas backend with a React/Tailwind frontend, plus a public unauthenticated Synthetic Risk Explorer.",
    problem:
      "High class imbalance and subtle behavioral anomalies (amount z-score spikes, repeated failed authentication retries, odd-hour sessions) require rapid risk scoring paired with clear user guidance without false-positive friction.",
    objective:
      "Engineer behavioral deviation features, benchmark gradient-boosted and classical classifiers, integrate ML inference into a full-stack React platform, and provide a friction-free public simulator.",
    contribution:
      "Built the 18-feature engineering pipeline and XGBoost/Random Forest/Isolation Forest evaluation notebooks, implemented FastAPI scoring and Express/JWT API routes, shipped the React frontend to Netlify, and added a companion public Synthetic Risk Explorer.",
    architecture:
      "26,393 synthetic transactions -> 18 engineered features (amount_zscore, auth retries, session signals) -> FastAPI XGBoost model <-> Express + JWT + MongoDB Atlas <-> React frontend (Netlify) + public client-side Risk Explorer.",
    architectureSteps: [
      { stage: "01 Feature Pipeline", detail: "26,393 transactions · 18 risk features (z-score, auth, PIN)" },
      { stage: "02 Model Benchmarks", detail: "XGBoost (0.9591 AUC) · Random Forest · Isolation Forest" },
      { stage: "03 Full-Stack API", detail: "FastAPI inference + Express / JWT / MongoDB Atlas" },
      { stage: "04 Public & Gated UI", detail: "Netlify app (/login) + open Synthetic Risk Explorer" },
    ],
    metrics: [
      { label: "XGBoost Acc.", value: "97.04%" },
      { label: "ROC-AUC", value: "0.9591" },
      { label: "F1 Score", value: "91.02%" },
      { label: "Transactions", value: "26,393" },
    ],
    tech: REG_BY_ID["upi-fraudguard"].techStack,
    results: [
      "XGBoost reached 0.9591 ROC-AUC and 97.04% test accuracy (F1 91.02%), while Random Forest achieved 97.12% accuracy (91.29% F1, 0.9570 AUC).",
      "Unsupervised Isolation Forest detected 653 test anomalies (590 true fraud overlap, 0.8173 ROC-AUC).",
      "Published React frontend on Netlify (`upi-frauddetection.netlify.app`) alongside an unauthenticated Synthetic Risk & Benchmark Explorer (`/demos/upi-fraudguard/`).",
    ],
    limitations:
      "Educational demonstration built on synthetic transaction data — not an authorized banking security tool. The deployed Netlify app gates transaction analysis behind `/login` and a free-tier Render API (`upi-fraud-detection-qdxe.onrender.com`) that sleeps when idle; use the public Synthetic Risk Explorer for immediate unauthenticated inspection.",
    coverImage: "/media/projects/upi-ui.webp",
    coverAlt: "Live UPI FraudGuard React frontend interface",
    secondaryImage: "/media/projects/upi-roc.webp",
    secondaryAlt: "ROC Curves comparing FraudGuard classification models",
    gallery: [
      {
        src: "/media/projects/upi-ui.webp",
        caption: "Live FraudGuard web application deployed at upi-frauddetection.netlify.app.",
      },
      {
        src: "/media/projects/upi-roc.webp",
        caption:
          "ROC-AUC benchmark: XGBoost (0.9591), Random Forest (0.9570), Logistic Regression (0.9491).",
      },
      {
        src: "/media/projects/upi-features.webp",
        caption: "Top 20 engineered behavioral fraud signals ranked by XGBoost importance.",
      },
      {
        src: "/media/projects/upi-confusion.webp",
        caption: "Confusion matrices across all four evaluated models.",
      },
    ],
    github: REG_BY_ID["upi-fraudguard"].repositoryUrl,
    live: REG_BY_ID["upi-fraudguard"].liveUrl,
    liveLabel: "Full-Stack App",
    companionDemo: REG_BY_ID["upi-fraudguard"].companionDemoPath,
    companionLabel: "Synthetic Risk Explorer",
  },
  {
    ...REG_BY_ID["real-estate-marketplace"],
    featuredLayout: "editorial-text",
    summary:
      "Typed React 18 and TypeScript property discovery platform (nestory-marketplace-main) combining Radix/shadcn UI interfaces, interactive Google Maps location browsing, Supabase data services, and Recharts analytics.",
    problem:
      "Provide structured property filtering, interactive spatial map browsing, and componentized UI views for real estate discovery.",
    objective:
      "Deliver a maintainable typed frontend architecture with clean UI primitives and interactive analytics.",
    contribution:
      "Implemented nestory-marketplace-main (TypeScript source) using React 18, Vite, Tailwind CSS, shadcn/ui, Supabase, and Google Maps (superseding the earlier empty mern-estate repository).",
    architecture: "React 18 + TypeScript + Vite + Tailwind CSS + Radix UI -> Supabase Client + Mock Fallback -> Google Maps & Recharts.",
    architectureSteps: [
      { stage: "01 Typed Frontend", detail: "React 18 + TypeScript + Vite + shadcn/ui" },
      { stage: "02 Property State", detail: "Supabase Postgres queries with mock catalog fallback" },
      { stage: "03 Discovery UI", detail: "Search filters, Recharts analytics & Google Maps" },
    ],
    metrics: [
      { label: "Architecture", value: "React + TS" },
      { label: "UI Primitives", value: "Radix / shadcn" },
      { label: "Mapping", value: "Google Maps" },
      { label: "Backend SDK", value: "Supabase" },
    ],
    tech: REG_BY_ID["real-estate-marketplace"].techStack,
    results: [
      "Structured multi-page property browsing, search filtering, authentication views, and analytics components.",
    ],
    limitations:
      "Source repository requires Supabase and Google Maps runtime environment keys; presented honestly via architectural case study without fabricated live real-estate listings.",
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
      "Three introductory Python analytical and ML scripts completed during structured practice: Iris KNN classification, Indian unemployment EDA with Matplotlib, and used-car price Linear Regression.",
    problem: "Implement clean standalone Python scripts practicing classification, time-series EDA plots, and regression.",
    objective: "Document reproducible tabular ML and exploratory plotting fundamentals.",
    contribution: "Authored task1.py (KNN), task2.py (Unemployment EDA), and task3.py (Linear Regression).",
    architecture: "Standalone Python scripts using Pandas, Scikit-Learn, and Matplotlib.",
    architectureSteps: [
      { stage: "01 task1.py", detail: "Iris species K-Nearest Neighbors classifier" },
      { stage: "02 task2.py", detail: "Unemployment rate trend analysis & visualization" },
      { stage: "03 task3.py", detail: "Car resale price Linear Regression model" },
    ],
    metrics: [
      { label: "Scripts", value: "3 Modules" },
      { label: "Scope", value: "Practice Tasks" },
    ],
    tech: REG_BY_ID["codealpha-tasks"].techStack,
    results: ["Verified public Python practice repository."],
    limitations: "Introductory practice scripts rather than deployed production systems.",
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
    domain: "Machine Learning & Deep Learning",
    summary: "Physics-informed neural architectures, ensemble risk models, and classical statistical learning validated on held-out splits.",
    items: [
      { name: "PyTorch & PINNs", proof: "2D thermal PDE loss modeling across 1,661 cells", link: "/projects/urban-heat" },
      { name: "XGBoost & Isolation Forest", proof: "0.9591 ROC-AUC fraud classifier on 26,393 transactions", link: "/demos/upi-fraudguard/" },
      { name: "Random Forest, SVR & Logistic Reg.", proof: "R² = 0.7942 GPA model & 69.05% band classifier", link: "/demos/shortform-video/" },
      { name: "K-Means & LDA Projection", proof: "3-cohort behavioral clustering validated via ANOVA", link: "/demos/shortform-video/" },
    ],
  },
  {
    domain: "Data Engineering, Analytics & BI",
    summary: "Cleaning noisy tabular/spatial datasets, computing psychometric reliability, and designing decision interfaces.",
    items: [
      { name: "Pandas, NumPy & SciPy", proof: "29-feature survey pipeline, Cronbach α & ANOVA", link: "/projects/shortform-video" },
      { name: "GeoPandas & Google Earth Engine", proof: "1 km gridded urban heat & vegetation indices", link: "/demos/urban-heat/" },
      { name: "SQL & Relational Schema Design", proof: "BCA / MSc DBMS coursework & PostgreSQL / MySQL queries", link: "#education" },
      { name: "Power BI & Chart.js / Leaflet", proof: "Interactive spatial dashboards & 2-day BI coursework", link: "/demos/urban-heat/" },
    ],
  },
  {
    domain: "Full-Stack Web & Backend Systems",
    summary: "Shipping modular interfaces, inference APIs, and responsive accessibility-tested web deployments.",
    items: [
      { name: "React, TypeScript & Tailwind CSS", proof: "Portfolio site & Nestory real estate marketplace", link: "/projects/real-estate-marketplace" },
      { name: "FastAPI", proof: "Python ML scoring service for FraudGuard", link: "/projects/upi-fraudguard" },
      { name: "Node.js, Express & JWT", proof: "Authenticated transaction & complaint REST backend", link: "/projects/upi-fraudguard" },
      { name: "MongoDB Atlas & Supabase", proof: "NoSQL transaction storage & typed Postgres integration", link: "/projects/real-estate-marketplace" },
    ],
  },
  {
    domain: "Core Languages & Engineering Tooling",
    summary: "Everyday programming languages, reproducibility, version control, and deployment workflows.",
    items: [
      { name: "Python & SQL", proof: "Primary modeling, ETL, and scripting stack", link: "#projects" },
      { name: "Java, JavaScript & C++", proof: "Academic OOP foundations & interactive web frontends", link: "#education" },
      { name: "Git, GitHub, Netlify & Postman", proof: "Versioned CI deployments & REST API testing", link: "https://github.com/Krushilmodi1" },
      { name: "Docker & Streamlit (Coursework/Tools)", proof: "Containerized tooling & approved resume stack", link: RESUME_VIEW_URL },
    ],
  },
];

export const RESEARCH_STUDIES = [
  {
    id: "shortform-study",
    tabLabel: "Behavioral Study · Short-Form Video (n = 207)",
    badge: "Research Case Study · Correlational & Multivariate ML",
    title: "Impact of Short-Form Video Usage on Academic Performance",
    repoUrl: REG_BY_ID["shortform-video"].repositoryUrl,
    caseStudySlug: REG_BY_ID["shortform-video"].slug,
    liveUrl: REG_BY_ID["shortform-video"].livePath,
    objective:
      "Evaluate how daily short-form video exposure, attention fragmentation, cognitive load, and self-regulation habits correlate with undergraduate and postgraduate GPA — testing both group variance and predictive modeling performance.",
    dataset:
      "207 student survey responses across 29 features grouped into 5 Likert dimensions (Usage Behaviour α = 0.902, Cognitive Load α = 0.872, Academic Impact α = 0.816, Attention Fragmentation α = 0.734, plus Sleep & Self-Regulation) and cumulative GPA.",
    methodology: [
      "Pearson correlation heatmap across behavioral subscale averages vs. GPA.",
      "Standardized K-Means clustering (k = 3) projected via 2-component Linear Discriminant Analysis (LDA).",
      "Levene homoscedasticity (p = 0.1812) verified prior to One-Way ANOVA (F = 500.23, p < 0.001) across clusters and video duration (F = 11.75, p < 0.001).",
      "Train/test split (165 / 42) comparing Linear Regression, SVR, and GridSearch-tuned Random Forest Regressor & GPA-band Classifiers.",
    ],
    findings: [
      "Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67) strongly inversely correlate with GPA.",
      "Cluster cohorts separated cleanly: Low Usage (n=41, mean GPA 8.18), Moderate (n=102, 7.17), High (n=64, 5.74).",
      "Random Forest Regressor led continuous prediction (R² = 0.7942, RMSE = 0.4348); 5-fold GridSearch Random Forest Classifier reached 69.05%.",
    ],
    limitation:
      "Observational survey data cannot isolate causal direction; findings document associative and predictive patterns within the 207-student sample.",
    visuals: [
      {
        src: "/media/projects/sf-corr-heatmap.webp",
        title: "Correlation Matrix — Subscales vs. GPA",
        caption: "Academic Impact (r = -0.72) and Cognitive Load (-0.68) show the strongest inverse relationship with GPA.",
      },
      {
        src: "/media/projects/sf-gpa-clusters.webp",
        title: "GPA Distribution by Behavioral Cohort",
        caption: "Boxplot comparing Low (n=41), Moderate (n=102), and High (n=64) usage clusters.",
      },
      {
        src: "/media/projects/sf-lda-clusters.webp",
        title: "K-Means & LDA Cluster Separation",
        caption: "Two discriminant axes separating the three student behavioral segments.",
      },
      {
        src: "/media/projects/sf-regression.webp",
        title: "Regression Benchmark (R² & RMSE)",
        caption: "Random Forest (R² = 0.7942, RMSE = 0.4348) vs. Linear Regression (0.7841) and SVR (0.7529).",
      },
    ],
  },
  {
    id: "urban-heat-study",
    tabLabel: "Geospatial AI · Urban Heat PINN (n = 1,661)",
    badge: "Geospatial Deep Learning · Thermal PINN & Spatial Holdout",
    title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning",
    repoUrl: REG_BY_ID["urban-heat"].repositoryUrl,
    caseStudySlug: REG_BY_ID["urban-heat"].slug,
    liveUrl: REG_BY_ID["urban-heat"].livePath,
    objective:
      "Predict Land Surface Temperature across metropolitan Ahmedabad using NDVI, NDBI, and building density while embedding 2D heat-transfer PDE physics into neural training and testing spatial generalization.",
    dataset:
      "1,661 grid cells (1,570.08 km²) combining calibrated daytime Land Surface Temperature proxies (mean 32.08 °C, σ = 0.407 °C), NDVI/NDBI indices, and 4,777 sampled building footprint proxies.",
    methodology: [
      "Spatial diagnostics across 1,000 m grid cells covering the Ahmedabad urban domain.",
      "Contiguous 8 km spatial block train/test split (28 train / 10 test blocks) evaluated via inverse-distance Moran's I.",
      "Benchmarking Mean Baseline, Ridge Regression, Random Forest, Deep MLP, and PyTorch PINN (2D thermal PDE loss, λ_pde = 0.1).",
    ],
    findings: [
      "Spatial block holdouts eliminated adjacency leakage (residual Moran's I = -0.006, p = 0.44), exposing severe Random Forest overfitting (Train R² 0.4156 dropping to Test 0.0336).",
      "PINN physics loss reduced formulated thermal PDE residual MSE by 22.2% (0.962 to 0.748) with 0.323 °C MAE.",
      "Ridge Regression achieved lowest out-of-sample RMSE (0.396 °C, R² = 0.056) under low building coverage (mean 0.08%) and prototype noise.",
    ],
    limitation:
      "Daytime temperatures and building densities represent calibrated prototype surfaces; mitigation deltas (-0.40 °C domain mean LST) reflect modeled sensitivity curves rather than physical sensor trials.",
    visuals: [
      {
        src: "/media/projects/uhm-lst-density.webp",
        title: "1,000 m LST & Building Density",
        caption: "Spatial heatmap alignment across 1,661 grid cells in the Ahmedabad domain.",
      },
      {
        src: "/media/projects/uhm-pinn-comparison.webp",
        title: "8 km Spatial Holdout Benchmark",
        caption: "Out-of-sample RMSE (0.396 °C–0.407 °C) and R² across linear, tree, neural, and PINN baselines.",
      },
      {
        src: "/media/projects/uhm-pinn-residuals.webp",
        title: "PINN Residual & Spatial Error Diagnostics",
        caption: "Error normality, 95% confidence bounds, and spatial residual map (Moran's I = -0.006).",
      },
      {
        src: "/media/projects/uhm-hotspot-map.webp",
        title: "Multi-Criteria UHVI Hotspot Map",
        caption: "Priority surface balancing thermal hazard (40%), building footprint (40%), and vegetative deficit (20%).",
      },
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
