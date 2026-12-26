# Anway Kharsamble — Portfolio

Production portfolio for **Anway Kharsamble** (Backend Developer | AI/ML
Enthusiast), built with Next.js (App Router), TypeScript, Tailwind CSS,
Lucide icons and restrained Framer Motion reveals.

Live site: https://anway-portfolio.vercel.app/

## What is in here

- **Homepage** — hero, about, skills, projects, interests, system design
  learning notes, education, certifications and contact.
- **Project case studies** — one statically generated page per project at
  `/projects/[slug]` (MockFrame, EduCompanion, ReelCart, IndianMadeMart),
  each covering problem, solution, architecture, technologies, key
  engineering decisions, challenges and fixes, contribution and links.
- **Technical SEO** — canonical URLs, exact title/description, 1200×630 PNG
  Open Graph / Twitter image, `sitemap.xml`, `robots.txt`, `favicon.ico`,
  `icon.svg`, `apple-icon.png`, and JSON-LD (`Person`, `WebSite`,
  `BreadcrumbList`, `CreativeWork`).
- **Working contact links** — every displayed email is a `mailto:` link;
  resumes, GitHub, LinkedIn and project links are verified and use safe
  external-link attributes. Links that cannot work publicly (the truncated
  Naukri profile and the not-public TCS iON credential) are hidden rather than
  shown broken.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Quality checks

```bash
npm run lint       # ESLint (next/core-web-vitals)
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # serve the production build
```

## Project structure

```
app/
  layout.tsx              metadata, fonts, Person + WebSite JSON-LD
  page.tsx                homepage
  projects/[slug]/page.tsx  static case-study pages + per-page metadata/JSON-LD
  not-found.tsx           branded 404
  globals.css             deep-navy theme + subtle radial atmosphere
  sitemap.ts              / + all project case studies
  robots.ts               crawl rules + sitemap URL
  favicon.ico, icon.svg, apple-icon.png
components/               Navbar (hash links or /# links), Hero, About, Skills,
                          Projects, ProjectCard, Interests, SystemDesign,
                          Education, Certifications, Contact, Footer, etc.
data/portfolio.ts         profile, skills, project cards, education, certifications
data/caseStudies.ts       full case-study content for each project
lib/site.ts               canonical site URL (NEXT_PUBLIC_SITE_URL)
public/images/            og-cover.png + project screenshots
public/resume/            generated one-page resume PDFs
scripts/
  generate_resume.py      regenerates both resume PDF variants (needs reportlab)
  generate_brand_assets.py  regenerates og-cover.png, favicon.ico, apple-icon.png (needs Pillow)
```

## Editing content

- **Profile, skills, cards, contact details:** `data/portfolio.ts`.
- **Case studies:** `data/caseStudies.ts` (keyed by project slug).
- **Project links/labels:** the `projects` array in `data/portfolio.ts`.
  Projects without a live demo use `liveDemo: null` and a `statusLabel`
  (EduCompanion shows “Academic Project | Source Code Available”).
- **Resumes:** edit `scripts/generate_resume.py`, then run it with a Python
  that has ReportLab (for example
  `D:\Projects\AI_INterviwer\.venv\Scripts\python.exe scripts\generate_resume.py`).
  Outputs: `public/resume/anway-kharsamble-resume.pdf` (default AI/backend
  variant) and `public/resume/anway-kharsamble-web-dev-resume.pdf`.
- **OG image / favicons:** edit `scripts/generate_brand_assets.py`, then run
  it with a Python that has Pillow.

## Deploy to Vercel

1. Import the repository in [Vercel](https://vercel.com/new) (framework
   preset: Next.js — no custom settings needed).
2. Set `NEXT_PUBLIC_SITE_URL=https://anway-portfolio.vercel.app` (no trailing
   slash) for Production and Preview as appropriate, then deploy. The
   canonical URL, Open Graph URLs, sitemap and robots all read from it.
3. Optional: set `NEXT_PUBLIC_GOOGLE_VERIFICATION` to the Search Console
   HTML-tag token if you verify that way.
4. After deploying, submit `https://anway-portfolio.vercel.app/sitemap.xml`
   in Google Search Console. No specific ranking is guaranteed.

## Notes / follow-ups

- **Vercel env var:** make sure the Vercel project uses
  `https://anway-portfolio.vercel.app` (the previous value pointed at a
  different, 404 domain), or simply leave it unset to use the code default.
- **Naukri:** hidden until a public share profile URL is available (the old
  `…/profile?id=&altresid` link was truncated and redirected to login).
- **EduCompanion screenshot:** the screenshot currently greets a different
  name — retake it while signed in as Anway and replace
  `public/images/projects/educompanion.jpg`.
- **CGPA:** portfolio and resumes use **8.3** (from the newer resume); the
  older resume said 8.01 — confirm which is correct.
- **TCS iON certification:** the month/year is missing and the Drive credential
  link returned HTTP 401 (not publicly shared), so the link is hidden until it
  is shared publicly — then set `date` and `link` in `data/portfolio.ts`.
- **IndianMadeMart:** case-study wording follows the project brief
  (admin dashboard, cart/order models, role-separated areas). Double-check
  the deployed backend/repo before interviews.
- **ReelCart backend:** `zomato-1-jfo3.onrender.com` responds but may take a
  moment to wake on Render's free tier.
- **Deployment caching:** if static assets ever fail with TLS or
  `ChunkLoadError`, redeploy/clear the Vercel build cache first — those
  errors usually come from stale deployment references or transient host
  issues, not from the app bundle.
- **Project screenshots** are served directly from `public/images/projects/`
  (`unoptimized` on `next/image`). They are already small, pre-sized local
  JPEGs; bypassing `/_next/image` avoids optimizer cold starts and any
  optimizer stall leaving a card image blank.

## Verified project facts

- **MockFrame** — Python, Streamlit, Groq LLM API, Pydantic, pypdf /
  python-docx in-memory resume parsing, SQLite accounts/history, ReportLab
  export, optional Beyond Presence video avatar.
  Live: https://anway-mockframe.streamlit.app/
- **EduCompanion** — Flask backend with blueprints, React 19 UI, MongoDB,
  Flask-JWT-Extended, bcrypt, EasyOCR/pytesseract, PyMuPDF/PyPDF2,
  Transformers (DistilBART), Ollama, pyttsx3/pydub, text-to-animation
  pipeline. Source only (no live demo).
- **ReelCart** — React 19 + Vite, Express 5, MongoDB/Mongoose, JWT in
  HttpOnly cookies, ImageKit uploads, batched feed enrichment, atomic
  inventory decrements.
  Live: https://reel-cart.vercel.app/ · API: https://zomato-1-jfo3.onrender.com
- **IndianMadeMart** — React + Vite, Express, MongoDB/Mongoose, JWT + bcrypt,
  Joi validation, Multer uploads served from `ImagesBackend`, product,
  category, cart and order models.
  Live: https://indian-made-mart-adt2.vercel.app/ ·
  API: https://indian-made-mart.onrender.com/
