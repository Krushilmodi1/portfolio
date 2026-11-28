# Krushil Modi — Personal Portfolio

**Live Website:** [https://krushilmodi.netlify.app/](https://krushilmodi.netlify.app/)  
**Repository:** [https://github.com/Krushilmodi1/portfolio](https://github.com/Krushilmodi1/portfolio)

Personal portfolio showcasing my work in **Data Analytics, Artificial Intelligence, Machine Learning, and Software Engineering**.

---

## Preview

| Obsidian Dark | Pearl Light |
| :---: | :---: |
| ![Krushil Modi Portfolio — Obsidian Dark](./docs/screenshots/desktop-dark.png) | ![Krushil Modi Portfolio — Pearl Light](./docs/screenshots/desktop-light.png) |

---

## Design Philosophy & Visual System

- **Dual Atmospheric Appearance**: Independent **Obsidian Dark** (`#080C12` slate peaks & nocturnal fog) and **Pearl Light** (`#F5F7FA` daylight alpine snow) themes with persistent `localStorage` preference, `prefers-color-scheme` synchronization, and an inline pre-paint theme script to avoid flicker on page load.
- **Restrained Translucent Surfaces**: Selective Liquid Glass styling applied to navigation, hero framing, action controls, and dialogs (`backdrop-filter` with clean solid surface fallbacks for lower-power devices).
- **Authentic Work Presentation**: Every project showcase and research case study displays actual charts, confusion matrices, ROC curves, spatial maps, and application screenshots sourced directly from original repositories.

---

## Sections & Key Features

- **Hero & Dedicated Resume Section (`/resume/Krushil_Modi_Resume.pdf`)**: Identity, availability, direct **View Resume** and **Download PDF** controls backed by a hyperlinked 1-page PDF maintained via `scripts/update_resume_links.py` and `src/data/projectRegistry.json`.
- **Selected Projects & Dedicated Case Study Routes (`/projects/:id`)**: Alternating editorial layouts for **Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning** (with a staged live interactive static dashboard at `/demos/urban-heat/`), **UPI FraudGuard — AI-Powered Fraud Detection Platform** (paired with live app `https://upi-frauddetection.netlify.app/`), **Impact of Short-Form Video Usage on Academic Performance** (with interactive cohort explorer on `/projects/shortform-video`), **Nestory — Real Estate Marketplace**, and **CodeAlpha Python Tasks**, each linking to a full deep-linkable `/projects/:id` case-study page.
- **Research & Data Analytics**: Interactive switcher comparing the 207-respondent Short-Form Video behavioral study (Pearson heatmap, K-Means & LDA projections, ANOVA results, Random Forest/Linear/SVR evaluation) and the 1,661-cell Ahmedabad urban thermal study (8 km spatial block validation & PINN diagnostics) with full-figure lightbox preview.
- **Technical Expertise, Education & Certifications**: Practice-grounded capability mapping, academic timeline (`St. Xavier's College (Autonomous), Ahmedabad` — M.Sc. in Big Data Analytics & AI & `Indus University`), Power BI workshop highlight, and verified credential links.
- **GitHub Activity & Contact Form**: Asynchronous public GitHub profile integration with static offline fallback alongside an accessible Web3Forms contact form (`react-hot-toast` feedback, honeypot check, and validation).

---

## Technology Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS 3, Lucide React, React Hot Toast
- **Asset Optimization**: Responsive WebP imagery (`obsidian-*.webp`, `pearl-*.webp`, `profile-*.webp`, lazy-loaded `/media/projects/*.webp`), inline SVG monogram favicon, custom 1200×630 Open Graph preview
- **Hosting & Headers**: Netlify static build (`dist/`) with CSP and transport security headers (`public/_headers`)

---

## Local Development & Build

```bash
# Install dependencies cleanly
npm ci

# Start local development server
npm run dev

# Run ESLint checks
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build locally
npx vite preview --port 4173
```

---

## Performance, Accessibility & Privacy Notes

- Only the active theme's responsive mountain background WebP (`≤ 33 KB` desktop, `≤ 15 KB` mobile) is loaded during initial render; project and research graphics load lazily below the fold.
- Targets semantic HTML landmarks, keyboard navigation (`Escape` dismissal for modals and lightboxes), `prefers-reduced-motion` compliance, skip-to-content navigation, and visible focus outlines.
- Excludes personal phone numbers from public DOM and structured JSON-LD metadata.
