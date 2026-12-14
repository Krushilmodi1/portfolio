export const RESUME_FILENAME = "Krushil_Modi_Resume.pdf";
export const RESUME_BASE_URL = "/resume/Krushil_Modi_Resume.pdf";
export const RESUME_VERSION = import.meta.env.VITE_RESUME_VERSION || "";

/** Append the current PDF content-hash query param so browsers bypass stale PDF caches after updates. */
export function buildVersionedResumeUrl(baseUrl = RESUME_BASE_URL, version = RESUME_VERSION) {
  if (!baseUrl || !version) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}v=${encodeURIComponent(version)}`;
}

export const RESUME_VIEW_URL = buildVersionedResumeUrl(RESUME_BASE_URL);
export const RESUME_DOWNLOAD_URL = buildVersionedResumeUrl(RESUME_BASE_URL);

export const PROFILE = {
  name: "Krushil Modi",
  availability: "Open to Data & AI Opportunities",
  identityLine: "Data Engineering · Data Analytics · Data Science · AI & Machine Learning",
  personalStatement: "Turning curiosity into knowledge, and knowledge into meaningful solutions.",
  heroIntro:
    "I'm a postgraduate student pursuing an M.Sc. in Big Data Analytics at St. Xavier's College (Autonomous), Ahmedabad. I enjoy exploring data, solving problems, and building useful data, analytics, and machine learning projects.",
  location: "Ahmedabad, Gujarat, India",
  email: "krushilmodi1234@gmail.com",
  github: "https://github.com/Krushilmodi1",
  linkedin: "https://www.linkedin.com/in/krushil-modi-803037268",
  leetcode: "https://leetcode.com/u/krushilModi/",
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

export const PROJECT_SLUG_ROUTES = [
  { slug: "quickpulse-ai", title: "QuickPulse AI — Operational Intelligence & Decision Optimization for Quick Commerce" },
  { slug: "urban-heat", title: "Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning" },
  { slug: "shortform-video", title: "Impact of Short-Form Video Usage on Academic Performance" },
  { slug: "upi-fraudguard", title: "UPI FraudGuard: Hybrid Real-Time Fraud Detection Platform" },
  { slug: "real-estate-marketplace", title: "Real Estate Marketplace" },
  { slug: "codealpha-tasks", title: "CodeAlpha Data Analytics Tasks" },
];
