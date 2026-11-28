import registry from "./projectRegistry.json";

export const RESUME_FILENAME = registry.resume.filename;
export const RESUME_VIEW_URL = registry.resume.viewUrl;
export const RESUME_DOWNLOAD_URL = registry.resume.downloadUrl;

const REG_BY_ID = Object.fromEntries(registry.projects.map((p) => [p.id, p]));

export const PROFILE = {
  name: "Krushil Modi",
  headline:
    "Data Engineering · Data Analytics · AI & Machine Learning · Software Development",
  tagline: "Finding meaning in data. Engineering what comes next.",
  bio: "MSc student in Big Data Analytics & AI at St. Xavier's College (Autonomous), Ahmedabad (2025–2027), following a BCA from Indus University. I move comfortably between physics-informed deep learning, applied ML pipelines, and full-stack software development.",
  location: "Ahmedabad, Gujarat, India",
  email: "krushilmodi1234@gmail.com",
  github: "https://github.com/Krushilmodi1",
  linkedin: "https://linkedin.com/in/krushil-modi-803037268",
  leetcode: "https://leetcode.com/u/krushilModi/",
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
      "Satellite & building density feature engineering -> Contiguous 8 km spatial block holdout splitter -> PyTorch 2D thermal PDE-regularized MLP & scikit-learn baselines -> Counterfactual sensitivity simulator -> Static client-side Leaflet + Chart.js dashboard.",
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
      "Collected and analysed a 207-student survey dataset across five behavioural dimensions, surfacing strong inverse correlations with GPA, segmenting usage cohorts via K-Means clustering validated with ANOVA (p < 0.05), and tuning Random Forest models.",
    problem:
      "Evaluate whether self-reported short-form video consumption habits, attention fragmentation, and cognitive load reliably predict student GPA variations without conflating demographic covariates.",
    objective:
      "Combine reliability-checked survey subscales, exploratory heatmaps, unsupervised clustering with ANOVA validation, and supervised regression and GPA-band classification.",
    contribution:
      "Cleaned 207 survey responses (29 features) across five Likert subscales (Cronbach α up to 0.902), executed Shapiro-Wilk, Levene, one-way/two-way ANOVA, Tukey HSD post-hoc tests, K-Means (k = 3) + LDA clustering, and GridSearch-tuned models.",
    architecture:
      "207-respondent survey CSV (anonymized offline) -> Five behavioral subscale aggregations -> Correlation & ANOVA statistical pipeline (SciPy/Statsmodels) -> K-Means + LDA segmentation -> Tuned Random Forest, Linear Regression, Logistic Regression & SVR evaluation.",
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
      "Cross-sectional observational survey evidence documents statistical correlation and predictive signal rather than causal proof. No separate Streamlit app file was committed in the source repository, so an interactive anonymized explorer is provided directly inside this portfolio case study.",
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
    live: null,
    liveLabel: null,
  },
  {
    ...REG_BY_ID["upi-fraudguard"],
    featuredLayout: "split-reverse",
    summary:
      "Built a full-stack fraud-detection platform (XGBoost, 97.04% accuracy, 0.9591 ROC-AUC over 26,393 transactions) pairing a FastAPI inference service and Node.js/Express + JWT + MongoDB Atlas backend with a multi-page React/Tailwind frontend, chatbot, and complaint workflow.",
    problem:
      "High class imbalance and subtle behavioral anomalies (amount z-score spikes, repeated failed authentication retries, odd-hour sessions) require rapid risk scoring paired with clear user guidance without false-positive friction.",
    objective:
      "Engineer behavioral deviation features, benchmark gradient-boosted and classical classifiers, and integrate ML risk probability inference into a full-stack React web platform.",
    contribution:
      "Built the feature engineering and scikit-learn/XGBoost evaluation pipeline, implemented FastAPI scoring endpoints alongside Express/JWT API routes, and shipped the React/Tailwind frontend to Netlify.",
    architecture:
      "26,393 synthetic UPI transactions -> Engineered risk features (amount_zscore, auth retries, device/PIN signals) -> FastAPI XGBoost microservice <-> Node/Express REST + JWT + MongoDB Atlas <-> React + Recharts frontend on Netlify.",
    metrics: [
      { label: "Accuracy", value: "97.04%" },
      { label: "ROC-AUC", value: "0.9591" },
      { label: "F1 Score", value: "91.02%" },
      { label: "Transactions", value: "26,393" },
    ],
    tech: REG_BY_ID["upi-fraudguard"].techStack,
    results: [
      "XGBoost reached 0.9591 ROC-AUC and 97.04% test accuracy, while Random Forest reached 0.9570 ROC-AUC and 91.29% F1.",
      "Top predictive features surfaced by XGBoost include amount_zscore, authentication_attempt_count, transaction_type, and pin_entry_method.",
      "Deployed the React application live on Netlify (upi-frauddetection.netlify.app) using synthetic demonstration data.",
    ],
    limitations:
      "Educational demonstration built on synthetic transaction data — not an authorized banking security tool. The live frontend renders cleanly on Netlify, while the paired Render API service (`upi-fraud-detection-qdxe.onrender.com`) sleeps/times out when inactive on free-tier hosting.",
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
    liveLabel: "Live Frontend",
  },
  {
    ...REG_BY_ID["real-estate-marketplace"],
    featuredLayout: "editorial-text",
    summary:
      "Typed React 18 and TypeScript property discovery platform combining componentized Radix/shadcn interfaces, interactive Google Maps location browsing, Supabase data services, and Recharts analytics.",
    problem:
      "Provide structured property filtering, interactive spatial map browsing, and componentized UI views for real estate discovery.",
    objective:
      "Deliver a maintainable typed frontend architecture with clean UI primitives and interactive analytics.",
    contribution:
      "Implemented nestory-marketplace-main (369.9 KB TypeScript source) using React 18, Vite, Tailwind CSS, shadcn/ui, Supabase, and Google Maps.",
    architecture: "React 18 + TypeScript + Vite + Tailwind CSS + Radix UI -> Supabase Client & Google Maps.",
    metrics: [
      { label: "TypeScript Core", value: "369.9 KB" },
      { label: "UI Primitives", value: "Radix / shadcn" },
      { label: "Mapping", value: "Google Maps" },
      { label: "Backend SDK", value: "Supabase" },
    ],
    tech: REG_BY_ID["real-estate-marketplace"].techStack,
    results: [
      "Complete property discovery routes, search filtering, and interactive market chart layouts.",
    ],
    limitations:
      "Source repository without a separate production hosting configuration; presented via architectural case study without synthetic UI previews.",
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
      "Self-contained Python scripting and algorithmic utilities covering core control flow, file/data handling, and modular task automation.",
    problem: "Implement clean, readable standalone Python scripts for foundational workflow tasks.",
    objective: "Practice clean modular Python scripting tracked via Git.",
    contribution: "Authored task1.py, task2.py, and task3.py in structured Python.",
    architecture: "Standalone Python CLI scripts.",
    metrics: [
      { label: "Modules", value: "3 Scripts" },
      { label: "Language", value: "Python" },
    ],
    tech: REG_BY_ID["codealpha-tasks"].techStack,
    results: ["Verified repository with clean Python automation tasks."],
    limitations: null,
    coverImage: null,
    secondaryImage: null,
    gallery: [],
    github: REG_BY_ID["codealpha-tasks"].repositoryUrl,
    live: null,
    liveLabel: null,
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
        caption:
          "Academic Impact (r = -0.72) and Cognitive Load (-0.68) show the strongest inverse relationship with GPA.",
      },
      {
        src: "/media/projects/sf-gpa-clusters.webp",
        title: "GPA Distribution by Behavioral Cohort",
        caption:
          "Boxplot comparing Low (n=41), Moderate (n=102), and High (n=64) usage clusters.",
      },
      {
        src: "/media/projects/sf-lda-clusters.webp",
        title: "K-Means & LDA Cluster Separation",
        caption: "Two discriminant axes separating the three student behavioral segments cleanly.",
      },
      {
        src: "/media/projects/sf-regression.webp",
        title: "Regression Benchmark (R² & RMSE)",
        caption:
          "Random Forest (R² = 0.7942, RMSE = 0.4348) vs. Linear Regression (0.7841) and SVR (0.7529).",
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
    objective:
      "Predict Land Surface Temperature across metropolitan Ahmedabad using NDVI, NDBI, and building density while embedding 2D heat-transfer PDE physics into neural training and testing spatial generalization.",
    dataset:
      "1,661 grid cells (1,570 km²) combining calibrated daytime Land Surface Temperature proxies (mean 32.08 °C, σ = 0.407 °C), NDVI/NDBI indices, and 4,777 sampled building footprint proxies.",
    methodology: [
      "Spatial Spearman & Pearson diagnostics across 1,000 m grid cells.",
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
        caption:
          "Out-of-sample RMSE (0.396 °C–0.407 °C) and R² across linear, tree, neural, and PINN baselines.",
      },
      {
        src: "/media/projects/uhm-pinn-residuals.webp",
        title: "PINN Residual & Spatial Error Diagnostics",
        caption:
          "Error normality, 95% confidence bounds, and spatial residual map (Moran's I = -0.006).",
      },
      {
        src: "/media/projects/uhm-hotspot-map.webp",
        title: "Multi-Criteria UHVI Hotspot Map",
        caption:
          "Priority surface balancing thermal hazard (40%), building footprint (40%), and vegetative deficit (20%).",
      },
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "ML & Deep Learning",
    context: "Applied in thermal PINNs, UPI fraud classification & behavioral clustering",
    items: [
      "PyTorch",
      "PINNs",
      "Scikit-Learn",
      "XGBoost",
      "Random Forest",
      "SVM & KNN",
      "K-Means & LDA",
      "Isolation Forest",
    ],
  },
  {
    title: "Data Engineering & Analytics",
    context: "Applied across 1,661-cell spatial grids & 207-respondent survey pipelines",
    items: [
      "Pandas",
      "NumPy",
      "Google Earth Engine",
      "ETL Workflows",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "ANOVA & Hypothesis Testing",
      "GeoPandas & Power BI",
    ],
  },
  {
    title: "Web, Backend & Databases",
    context: "Applied in FraudGuard APIs, Nestory marketplace & live portfolio",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Django",
      "REST APIs",
      "MongoDB",
      "MySQL & Supabase",
    ],
  },
  {
    title: "Languages & Development Tools",
    context: "Core programming & reproducible deployment stack",
    items: [
      "Python",
      "Java",
      "JavaScript & TypeScript",
      "SQL",
      "C++",
      "Git & GitHub",
      "Docker",
      "Streamlit & Postman",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "MSc in Big Data Analytics & AI",
    institution: "St. Xavier's College (Autonomous), Ahmedabad",
    period: "2025 – 2027",
    status: "Pursuing",
    highlight: "Postgraduate Research & Quantitative Systems",
    coursework:
      "Machine Learning, Deep Learning, Statistical Modelling, Big Data Technologies, Data Engineering",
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
    detail: "Verified on approved resume",
    link: null,
  },
  {
    title: "Prompt Engineering for AI",
    issuer: "Kaggle",
    detail: "Verified on approved resume",
    link: null,
  },
  {
    title: "AI Tools & Applications",
    issuer: "Skill Nation",
    detail: "Verified on approved resume",
    link: null,
  },
];
