# Krushil Modi — Personal Portfolio

**Live Website:** [https://krushilmodi.netlify.app/](https://krushilmodi.netlify.app/)  
**Repository:** [https://github.com/Krushilmodi1/portfolio](https://github.com/Krushilmodi1/portfolio)

Personal portfolio showcasing my work across **Data Engineering, Data Analytics, Data Science, Artificial Intelligence, and Machine Learning**.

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

- **Hero, Recruiter Quick Overview & Dedicated Resume Section (`/resume/Krushil_Modi_Resume.pdf`)**: Identity, availability, structured recruiter brief, and direct **View Resume** / **Download PDF** controls backed by a hyperlinked 1-page PDF.
- **Selected Projects, Architecture Flows & Interactive Dashboards**:
  - **QuickPulse AI — Intelligent Quick-Commerce Operations**: Case study (`/projects/quickpulse-ai`) + five-module operational decision console (`/demos/quickpulse-ai/`).
  - **Mitigating Urban Heat & Enhancing Cooling Strategies through Deep Learning**: Case study (`/projects/urban-heat`), staged live Leaflet & Chart.js dashboard (`/demos/urban-heat/`), and its 6-stage SQLite ETL Warehouse Console (`/demos/data-pipeline/`).
  - **Impact of Short-Form Video Usage on Academic Performance**: Case study (`/projects/shortform-video`) + anonymized academic Research Explorer (`/demos/shortform-video/`).
  - **UPI FraudGuard — AI-Powered Fraud Detection Platform**: Case study (`/projects/upi-fraudguard`), live 1-click demo Netlify + Render FastAPI app (`https://upi-frauddetection.netlify.app/login` with TreeSHAP + TF-IDF triage), and public Fintech Risk Explorer (`/demos/upi-fraudguard/`).
  - **Nestory — Real Estate Marketplace** & **CodeAlpha Python Tasks** (`/projects/:id`).
- **Evidence-Based Capabilities & Verified Credentials**: Skills mapped directly to implemented repos and coursework, grouped credentials with verified Kaggle, Credly, Microsoft & LinkedIn, and Udemy links + inline certificate previews.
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

## Performance, Accessibility & AI Configuration

- **Milo AI Companion (`netlify/functions/assistant.js`, `src/components/MiloWidget.jsx`, `src/utils/miloService.js`)**: Fluid Glass puppy guide supporting generative Q&A via Google Gemini when `GEMINI_API_KEY` is configured as a Netlify server-side environment variable (never exposed in client code), live Open-Meteo weather/time lookups, and clearly labeled Verified Portfolio Fallback mode.
- **Adding Projects or Updating Resume Links**: Add entries in `src/data/projectRegistry.json`, run `python scripts/update_resume_links.py` to refresh PDF annotations while checking `0` text/pixel diff, and run `python pipelines/etl_warehouse_demo.py` + `python -m unittest discover -s pipelines` to verify the SQLite ETL demo.
- **Optimization**: Only the active theme's responsive background WebP (`≤ 33 KB` desktop, `≤ 15 KB` mobile) loads initially; Search and AI Assistant dialogs are dynamically code-split (`React.lazy`).
- **Privacy & Integrity**: Excludes personal phone numbers from public DOM and JSON-LD metadata and never exposes raw respondent records.
