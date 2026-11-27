export const RESUME_VIEW_URL =
  "https://docs.google.com/document/d/1ngGxkqG3lVIJSdmdA-Il-TCNrzacTAon/preview";

export const RESUME_DOWNLOAD_URL =
  "https://docs.google.com/document/d/1ngGxkqG3lVIJSdmdA-Il-TCNrzacTAon/export?format=pdf";

export const PROFILE = {
  name: "Krushil Modi",
  headline: "Data Analytics · Artificial Intelligence · Machine Learning · Software Engineering",
  tagline: "Finding meaning in data. Engineering what comes next.",
  bio: "MSc Big Data Analysis student at St. Xavier's College, Ahmedabad (BCA graduate). I build spatial and tabular ML pipelines, multivariate research studies, and responsive full-stack web software.",
  location: "Ahmedabad, Gujarat, India",
  email: "krushilmodi1234@gmail.com",
  github: "https://github.com/Krushilmodi1",
  linkedin: "https://www.linkedin.com/in/krushil-modi-803037268/",
  leetcode: "https://leetcode.com/u/krushilModi/",
  availability: "Open to AI/ML, Data Analytics & SWE Internships",
};

export const PROJECTS = [
  {
    id: "urban-heat-mitigation",
    featuredLayout: "flagship",
    category: "Geospatial AI · Thermal Modeling",
    ownership: "Personal Research Project",
    title: "Ahmedabad Urban Heat Mitigation & Thermal PINN",
    summary:
      "1 km × 1 km spatial decision-support system spanning 1,661 grid cells (1,570 km²) in Ahmedabad, pairing calibrated Land Surface Temperature and building footprint proxies with a Physics-Informed Neural Network regularized by a 2D steady-state thermal PDE.",
    problem:
      "Evaluating cooling strategies (cool roofs, green roofs, street trees) across urban neighborhoods is prone to spatial autocorrelation leakage when models split correlated neighboring cells randomly.",
    contribution:
      "Built the 1 km spatial discretization pipeline, compared Ridge Regression, Random Forest, Deep MLP, and a PyTorch PINN under contiguous 8 km spatial block holdouts, and engineered an interactive Leaflet + Chart.js Decision Support Dashboard.",
    metrics: [
      { label: "Study Domain", value: "1,661 cells" },
      { label: "Baseline LST", value: "32.08 °C" },
      { label: "Best Holdout RMSE", value: "0.396 °C" },
      { label: "PDE Residual Drop", value: "-22.2%" },
    ],
    tech: [
      "Python",
      "PyTorch",
      "Scikit-Learn",
      "GeoPandas",
      "Leaflet",
      "Chart.js",
      "Spatial Holdout CV",
    ],
    results: [
      "Contiguous 8 km block split yielded residual Moran's I = -0.006 (p = 0.44), avoiding naive adjacency leakage.",
      "Adding thermal PDE regularization (λ_pde = 0.1) reduced formulated PDE residual MSE by 22.2% (0.962 to 0.748).",
      "Ridge Regression (0.396 °C RMSE, 0.056 R²) remained competitive against Deep MLP (0.399 °C) and PINN (0.405 °C) given narrow synthetic target variance (σ = 0.407 °C).",
    ],
    limitations:
      "Surface temperature, building footprints (4,777 proxies), and scenario cooling deltas (mean -0.40 °C LST, peak -0.88 °C) are calibrated daytime prototype sensitivity surfaces rather than in-situ field measurements.",
    coverImage: "/media/projects/uhm-lst-density.webp",
    coverAlt: "Ahmedabad 1000m Land Surface Temperature and Building Footprint Density spatial comparison",
    secondaryImage: "/media/projects/uhm-dashboard.webp",
    secondaryAlt: "Ahmedabad Urban Heat Mitigation interactive research dashboard overview",
    gallery: [
      {
        src: "/media/projects/uhm-lst-density.webp",
        caption: "1,000 m gridded Land Surface Temperature (LST) vs. building footprint density across Ahmedabad.",
      },
      {
        src: "/media/projects/uhm-dashboard.webp",
        caption: "Executive Research Dashboard displaying domain KPIs and city-wide sensitivity projections.",
      },
      {
        src: "/media/projects/uhm-hotspot-map.webp",
        caption: "Interactive 1 km UHVI Hazard Index Explorer rendered with Leaflet over Ahmedabad & 10 km peripheral buffer.",
      },
      {
        src: "/media/projects/uhm-pinn-comparison.webp",
        caption: "8 km Spatial Holdout Benchmark comparing Ridge, Random Forest, Deep MLP, and Urban Heat PINN.",
      },
    ],
    github: "https://github.com/Krushilmodi1/urban_heat_mitigation",
    live: null,
  },
  {
    id: "upi-fraud-detection",
    featuredLayout: "split-reverse",
    category: "Applied ML · Full-Stack System",
    ownership: "Personal Full-Stack Project · Live",
    title: "AI-Powered UPI Cyber Fraud Detection (FraudGuard)",
    summary:
      "Real-time financial risk scoring system trained on 26,393 UPI transactions combining XGBoost, Random Forest, and Isolation Forest with a FastAPI inference service, Node.js/Express REST API, React interface, and 1930 cyber-helpline recovery guidance.",
    problem:
      "High class imbalance and subtle behavioral anomalies (z-score transaction spikes, failed authentication retries, odd-hour sessions) require calibrated probability scoring without flooding legitimate users with false positives.",
    contribution:
      "Engineered behavioral deviation features (amount_zscore, amount_vs_user_mean, session & PIN metadata), benchmarked four classification models, and deployed the full React frontend and ML scoring pipeline.",
    metrics: [
      { label: "Accuracy", value: "97.04%" },
      { label: "ROC-AUC", value: "0.9591" },
      { label: "F1 Score", value: "91.02%" },
      { label: "Transactions", value: "26,393" },
    ],
    tech: [
      "XGBoost",
      "Random Forest",
      "Scikit-Learn",
      "FastAPI",
      "React.js",
      "Node.js",
      "MongoDB",
    ],
    results: [
      "XGBoost achieved 0.9591 ROC-AUC and 97.04% test accuracy, while Random Forest reached 0.9570 ROC-AUC and 91.29% F1.",
      "XGBoost feature importance identified amount_zscore, authentication_attempt_count, and transaction_type as strongest risk indicators.",
      "Deployed interactive risk-scoring dashboard live on Netlify with real-time probability feedback and guided recovery workflow.",
    ],
    limitations:
      "Evaluated on a historical transaction dataset split; live production deployment requires continuous calibration against evolving fraud patterns.",
    coverImage: "/media/projects/upi-ui.webp",
    coverAlt: "Live UPI FraudGuard web interface screenshot",
    secondaryImage: "/media/projects/upi-roc.webp",
    secondaryAlt: "ROC Curves comparing Logistic Regression, Decision Tree, Random Forest, and XGBoost",
    gallery: [
      {
        src: "/media/projects/upi-ui.webp",
        caption: "Live FraudGuard web application deployed at upi-frauddetection.netlify.app.",
      },
      {
        src: "/media/projects/upi-roc.webp",
        caption: "ROC-AUC curve benchmark: XGBoost (0.9591), Random Forest (0.9570), Logistic Regression (0.9491).",
      },
      {
        src: "/media/projects/upi-features.webp",
        caption: "Top 20 engineered transaction and authentication risk features ranked by XGBoost gain.",
      },
      {
        src: "/media/projects/upi-confusion.webp",
        caption: "Confusion matrices across all four trained classifiers on the held-out evaluation split.",
      },
    ],
    github: "https://github.com/Krushilmodi1/upi-fraud-detection",
    live: "https://upi-frauddetection.netlify.app/",
  },
  {
    id: "shortform-video-impact",
    featuredLayout: "compact-visual",
    category: "Statistical Research · Behavioral ML",
    ownership: "Academic Research Study",
    title: "Impact of Short-Form Video on Academic Performance",
    summary:
      "Quantitative empirical study across 207 college respondents (29 features) integrating Cronbach reliability checks, Pearson correlation heatmaps, K-Means & LDA behavioral segmentation, ANOVA validation, and GPA prediction models.",
    problem:
      "Understand how multi-dimensional short-form video consumption habits, cognitive load, and attention fragmentation associate with GPA variations without conflating demographic covariates.",
    contribution:
      "Designed Likert subscale aggregations, tested normality (Shapiro-Wilk) and variance equality (Levene), executed one-way and two-way ANOVA with Tukey HSD post-hoc comparisons, clustered respondents via K-Means (k = 3) + LDA, and tuned regression and GPA-band classifiers.",
    metrics: [
      { label: "Survey Sample", value: "207" },
      { label: "RF Test R²", value: "0.7942" },
      { label: "Cluster ANOVA F", value: "500.23" },
      { label: "RF Classifier", value: "69.05%" },
    ],
    tech: [
      "Python",
      "Pandas",
      "SciPy",
      "Scikit-Learn",
      "K-Means",
      "LDA",
      "ANOVA",
    ],
    results: [
      "Strong inverse correlations observed between GPA and Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67).",
      "K-Means segmented Low (41), Moderate (102), and High (64) usage cohorts with highly significant GPA variance across groups (ANOVA F = 500.23, p < 0.001).",
      "Random Forest Regressor achieved R² = 0.7942 (RMSE = 0.4348) outperforming Linear Regression (0.7841) and SVR (0.7529); 5-fold tuned RF Classifier reached 69.05% on GPA bands.",
    ],
    limitations:
      "Cross-sectional self-reported survey design (n = 207) identifies statistical associations and predictive signal rather than causal proof.",
    coverImage: "/media/projects/sf-corr-heatmap.webp",
    coverAlt: "Pearson Correlation Matrix comparing behavioral section means against GPA",
    secondaryImage: "/media/projects/sf-lda-clusters.webp",
    secondaryAlt: "Linear Discriminant Analysis cluster projection",
    gallery: [
      {
        src: "/media/projects/sf-corr-heatmap.webp",
        caption: "Correlation matrix showing inverse associations between behavioral subscales and GPA.",
      },
      {
        src: "/media/projects/sf-lda-clusters.webp",
        caption: "LDA projection separating High, Moderate, and Low usage behavioral cohorts.",
      },
      {
        src: "/media/projects/sf-gpa-clusters.webp",
        caption: "GPA distribution boxplot across K-Means cohorts (verified equal variance, Levene p = 0.1812).",
      },
      {
        src: "/media/projects/sf-regression.webp",
        caption: "Regression benchmark (n_train = 165, n_test = 42): Random Forest R² = 0.7942 vs Linear Regression 0.7841.",
      },
    ],
    github: "https://github.com/Krushilmodi1/Impact-of-shortform_video",
    live: null,
  },
  {
    id: "real-estate-marketplace",
    featuredLayout: "editorial-text",
    category: "Full-Stack Web Software",
    ownership: "Personal Software Project",
    title: "Nestory — Real Estate Marketplace",
    summary:
      "Typed React and TypeScript property discovery platform combining componentized Radix/shadcn interfaces, interactive Google Maps location browsing, Supabase data services, and market trend charts with Recharts.",
    problem:
      "Deliver clean property discovery workflows with responsive filtering, interactive geographic location views, and modular TypeScript component composition.",
    contribution:
      "Built the modular frontend inside nestory-marketplace-main (369.9 KB TypeScript source) using React 18, Vite, Tailwind CSS, shadcn/ui primitives, React Hook Form validation, and Supabase integration.",
    metrics: [
      { label: "TypeScript Core", value: "369.9 KB" },
      { label: "UI Primitives", value: "Radix / shadcn" },
      { label: "Mapping", value: "Google Maps" },
      { label: "Backend SDK", value: "Supabase" },
    ],
    tech: [
      "TypeScript",
      "React 18",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "Google Maps",
      "Recharts",
    ],
    results: [
      "Structured property browsing views, search filtering routes, interactive UI dialogs, and data-driven chart views.",
    ],
    limitations:
      "Public source repository without a hosted production URL configured; presented via architectural overview rather than synthetic screenshots.",
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: "https://github.com/Krushilmodi1/real-estate-marketplace",
    live: null,
  },
  {
    id: "codealpha-tasks",
    featuredLayout: "editorial-text",
    category: "Applied Python",
    ownership: "Internship Task Repository",
    title: "CodeAlpha Python Tasks",
    summary:
      "Collection of self-contained Python scripting and algorithmic utilities covering core control flow, file/data handling, and modular task automation.",
    problem:
      "Translate core problem-solving tasks into readable, standalone Python scripts.",
    contribution:
      "Authored task1.py, task2.py, and task3.py in clean procedural and modular Python.",
    metrics: [
      { label: "Modules", value: "3 Scripts" },
      { label: "Language", value: "Python" },
    ],
    tech: ["Python", "CLI Scripting", "Algorithms"],
    results: ["Completed foundational Python automation exercises tracked cleanly in Git."],
    limitations: null,
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: "https://github.com/Krushilmodi1/CodeAlpha_tasks",
    live: null,
  },
];

export const RESEARCH_STUDIES = [
  {
    id: "shortform-study",
    tabLabel: "Behavioral Study · Short-Form Video (n = 207)",
    badge: "Research Case Study · Correlational & Multivariate ML",
    title: "Impact of Short-Form Video Usage on Students' Academic Performance",
    repoUrl: "https://github.com/Krushilmodi1/Impact-of-shortform_video",
    objective:
      "Evaluate how daily short-form video exposure, attention fragmentation, cognitive load, and self-regulation habits correlate with undergraduate and postgraduate GPA — testing both group variance and predictive modeling performance.",
    dataset:
      "207 student survey responses across 29 features grouped into 5 validated Likert-scale dimensions (Usage Behaviour α = 0.902, Cognitive Load α = 0.872, Academic Impact α = 0.816, Attention Fragmentation α = 0.734, Sleep & Self-Regulation) plus cumulative GPA.",
    methodology: [
      "Pearson correlation heatmap across behavioral subscale averages vs. GPA.",
      "Standardized K-Means clustering (k = 3) projected via 2-component Linear Discriminant Analysis (LDA).",
      "Normality (Shapiro-Wilk p > 0.35) & homoscedasticity (Levene p = 0.1812) verified prior to One-Way ANOVA (F = 500.23, p < 0.001) & Tukey HSD pairwise comparisons.",
      "Train/test split (165 / 42) comparing Linear Regression, SVR, and GridSearch-tuned Random Forest Regressor & GPA-band Classifiers.",
    ],
    findings: [
      "Academic Impact (r = -0.72), Cognitive Load (-0.68), and Attention Fragmentation (-0.67) strongly inversely correlate with GPA.",
      "ANOVA confirms significant GPA differences by short-video duration (F = 11.75, p < 0.001) and cluster assignment (F = 500.23, p < 0.001), whereas Gender (p = 0.075), Age (p = 0.062), and Field of Study (p = 0.922) showed no significant effect at α = 0.05.",
      "Random Forest Regressor led continuous prediction (R² = 0.7942, RMSE = 0.4348); 5-fold GridSearch Random Forest Classifier reached 69.05% on GPA bands.",
    ],
    limitation:
      "Observational survey data cannot isolate causal direction; findings document strong predictive and associative patterns within the 207-student sample.",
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
        caption: "Two discriminant axes separating the three student behavioral segments cleanly.",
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
    tabLabel: "Geospatial AI · Ahmedabad Urban Heat (n = 1,661)",
    badge: "Geospatial Modeling · Thermal PINN & Spatial Block Validation",
    title: "Physics-Informed Urban Thermal Modeling & Spatial Holdout Generalization",
    repoUrl: "https://github.com/Krushilmodi1/urban_heat_mitigation",
    objective:
      "Quantify fine-grained surface thermal patterns across a 1,000 m Ahmedabad grid and assess how physics-informed PDE regularization behaves against tree ensembles under strict geographic holdout splits.",
    dataset:
      "1,661 grid cells (1,570 km²) combining calibrated daytime Land Surface Temperature proxies (mean 32.08 °C, σ = 0.407 °C), NDVI/NDBI indices, and 4,777 building footprint proxies.",
    methodology: [
      "Spatial Spearman & Pearson diagnostics on 1 km urbanized grid cells.",
      "Contiguous 8 km spatial block train/test split (n_test = 780) evaluated via inverse-distance Moran's I.",
      "Benchmarking Mean Baseline, Ridge Regression, Random Forest, Deep MLP, and PyTorch PINN (2D steady-state thermal PDE loss, λ_pde = 0.1).",
    ],
    findings: [
      "Spatial block holdouts eliminated adjacency leakage (residual Moran's I = -0.006, p = 0.44), exposing severe Random Forest overfitting (Train R² 0.416 dropping to Test 0.034).",
      "PINN physics loss reduced formulated thermal PDE residual MSE by 22.2% (0.962 to 0.748) with 0.32 °C MAE.",
      "Simple L2-regularized Ridge Regression achieved lowest out-of-sample RMSE (0.396 °C, R² = 0.056) under low building coverage (mean 0.08%) and prototype noise.",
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

export const SKILL_CATEGORIES = [
  {
    title: "Data Analytics & Statistical Research",
    context: "Applied in 207-respondent survey research & 1,661-cell spatial pipelines",
    items: [
      "Python",
      "Pandas",
      "NumPy",
      "SciPy",
      "Exploratory Data Analysis",
      "Hypothesis Testing & ANOVA",
      "GeoPandas",
      "Matplotlib & Seaborn",
    ],
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    context: "Applied across fraud classification, regression & thermal PINN modeling",
    items: [
      "Scikit-Learn",
      "PyTorch",
      "XGBoost",
      "Random Forest & Ensembles",
      "Isolation Forest",
      "K-Means & LDA",
      "Feature Engineering",
      "ROC-AUC / F1 / Spatial CV",
    ],
  },
  {
    title: "Business Intelligence & Academic Study",
    context: "Verified curriculum study & Power BI reporting workshop (Apr 2025)",
    items: [
      "Power BI",
      "SQL (MySQL & Relational Modeling)",
      "Econometrics & Time Series (Coursework)",
      "CNN, RNN, LSTM & GRU (Coursework)",
      "Attention & Transformers (Coursework)",
      "Reinforcement Learning (Coursework)",
    ],
  },
  {
    title: "Software & Full-Stack Web Engineering",
    context: "Used in deployed FraudGuard API/UI, Nestory marketplace & this portfolio",
    items: [
      "React 18",
      "TypeScript & JavaScript (ES6+)",
      "FastAPI & Node.js / Express",
      "Tailwind CSS & shadcn/ui",
      "Leaflet & Recharts",
      "MongoDB & Supabase",
      "Git / GitHub & Netlify",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "MSc in Big Data Analysis",
    institution: "St. Xavier's College (Autonomous), Ahmedabad",
    period: "2025 – 2027",
    status: "Pursuing",
    highlight: "Postgraduate Research & Quantitative Systems",
    coursework:
      "Machine Learning, Statistical Modelling, Big Data Technologies, Data Engineering, Business Intelligence, Research Methodology",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Indus University, Ahmedabad",
    period: "2022 – 2025",
    status: "CGPA: 8.86 / 10",
    highlight: "Undergraduate Computer Science Foundation",
    coursework:
      "Data Structures & Algorithms, DBMS, OOP (Java / C++), Web Technologies, Software Engineering",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Intro to Machine Learning",
    issuer: "Kaggle",
    detail: "Verified credential · krushilmodi19",
    link: "https://www.kaggle.com/learn/certification/krushilmodi19/intro-to-machine-learning",
  },
  {
    title: "Feature Engineering",
    issuer: "Kaggle",
    detail: "Verified credential · krushilmodi19",
    link: "https://www.kaggle.com/learn/certification/krushilmodi19/feature-engineering",
  },
  {
    title: "Data Cleaning",
    issuer: "Kaggle",
    detail: "Verified credential · krushilmodi19",
    link: "https://www.kaggle.com/learn/certification/krushilmodi19/data-cleaning",
  },
  {
    title: "Data Fundamentals",
    issuer: "Credly",
    detail: "Verified public digital badge",
    link: "https://www.credly.com/badges/3d8cc920-458c-4077-9ea9-cd39209c548b/public_url",
  },
  {
    title: "UML – Complete Guide",
    issuer: "Udemy",
    detail: "Verified certificate · UC-f787606c",
    link: "https://www.udemy.com/certificate/UC-f787606c-c5aa-4cb3-8b82-b598557c5fc6/",
  },
  {
    title: "C and C++ Programming",
    issuer: "Udemy",
    detail: "Verified certificate · UC-31321bd5",
    link: "https://www.udemy.com/certificate/UC-31321bd5-c7ba-4e8b-9ac7-d94a4c3d2401/",
  },
  {
    title: "Python for Everybody",
    issuer: "Coursera · Univ. of Michigan",
    detail: "Resume verified coursework",
    link: null,
  },
  {
    title: "Prompt Engineering for AI",
    issuer: "Kaggle",
    detail: "Resume verified certificate",
    link: null,
  },
  {
    title: "AI Tools & Applications",
    issuer: "Skill Nation",
    detail: "Resume verified certificate",
    link: null,
  },
];
