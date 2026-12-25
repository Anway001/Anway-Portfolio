# Anway Kharsamble — Portfolio

Production portfolio for **Anway Kharsamble** (Backend Developer | AI/ML
Enthusiast | Full Stack Developer), built with Next.js (App Router),
TypeScript, Tailwind CSS, Lucide icons, and restrained Framer Motion reveals.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Quality checks

```bash
npm run lint       # ESLint (next/core-web-vitals)
npm run typecheck  # tsc --noEmit
npm run build      # production build (verified passing)
npm start          # serve the production build
```

## Project structure

```
app/            layout.tsx (metadata, JSON-LD), page.tsx, globals.css,
                sitemap.ts, robots.ts, icon.svg
components/     Navbar, Hero, About, Skills, Projects, ProjectCard,
                Interests, SystemDesign, Education, Certifications,
                Contact, Footer, Reveal, SectionHeading
data/portfolio.ts   All content: profile, skills, projects, interests,
                    education, certifications (edit here, not in components)
lib/site.ts     Site URL (NEXT_PUBLIC_SITE_URL)
public/images/projects/   Real project screenshots (mockframe/educompanion/
                            reelcart/indianmademart .jpg) + og-cover.svg
public/resume/  anway-kharsamble-resume.pdf (added — download buttons work)
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repository
   (framework preset: Next.js — no custom settings needed).
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://<your-domain>`
   (no trailing slash), then deploy.
4. After the first deploy, update `NEXT_PUBLIC_SITE_URL` to the real
   production/custom domain and redeploy — canonical, Open Graph,
   sitemap and robots all read from it.

## Google Search Console

1. Add the production domain as a URL-prefix property (or Domain property).
2. Verify by DNS TXT record (recommended), or set
   `NEXT_PUBLIC_GOOGLE_VERIFICATION=<token>` in Vercel and redeploy
   (emits the `google-site-verification` meta tag).
3. In Search Console → Sitemaps, submit `sitemap.xml`.
4. Request indexing for `/` to speed up discovery.

Target searches are covered by the title/metadata: *Anway Kharsamble*,
*Anway Kharsamble Portfolio*, *Anway Kharsamble Backend Developer*,
*Anway Kharsamble AI ML*, *Anway Kharsamble Software Engineer*.

## Checklist

Done:
- [x] **Resume PDF** — `public/resume/anway-kharsamble-resume.pdf` added;
  all download buttons work.
- [x] **Real project screenshots** — in `public/images/projects/`
  (ReelCart's vertical mobile screenshot is shown full-frame with
  `object-contain` so its like/save/cart UI stays visible).
- [x] **EduCompanion GitHub** — https://github.com/Anway001/Educompanion
  (live demo still “Coming Soon” — add `liveDemo` in `data/portfolio.ts`
  if one exists).
- [x] **LeetCode** — https://leetcode.com/u/anwaykharsamble/
- [x] **Naukri** — added as provided (see warning below).
- [x] **CGPA 8.3** (from the newer resume) in the Education card and resume.
  ⚠️ The older resume said 8.01 — confirm which is correct.
- [x] **LinkedIn fixed** — `linkedin.com/in/anway-kharsamble001` (with hyphen)
  everywhere, per Anway (the non-hyphen URL didn't work).
- [x] **Certificate links added** to the portfolio Certifications section
  (EDBA + Tech Ustaad + TCS iON AI, via Google Drive). The resume PDF lists
  the certificates by name/date only — LinkedIn carries the full list.
- [x] **Resume restructured** — `scripts/generate_resume.py` regenerates
  `public/resume/anway-kharsamble-resume.pdf` (one page, Backend/AI/ML
  positioning, MockFrame added as latest project, correct LinkedIn).
  Previous PDF kept as `resume-backup-v1.pdf` in the project root.

Still needed / please double-check:
- [ ] **EduCompanion screenshot name:** the screenshot greets
  “vishal kharsamble”, not Anway. Retake it while logged in as Anway and
  replace `public/images/projects/educompanion.jpg` — recruiters will notice.
- [ ] **Naukri URL looks truncated:** `…/profile?id=&altresid` has an empty
  `id`. It returns HTTP 200 but may redirect to a login page for visitors.
  Paste the full “share profile” link from Naukri into `profile.naukri`
  in `data/portfolio.ts` to be safe.
- [ ] **IndianMadeMart backend URL:** not verified from project config, so
  no backend button is shown. Add `backend: "…"` in `data/portfolio.ts`
  if a deployed backend exists.
- [ ] **ReelCart backend:** `zomato-1-jfo3.onrender.com` timed out during
  verification (likely a free-tier cold start) — confirm it wakes/spins up.
- [ ] **CGPA conflict:** older resume says 8.01, newer says 8.3 — portfolio
  and new resume use **8.3**. Tell me if 8.01 was the right one.
- [ ] **TCS iON date:** add the month/year to its certification card in
  `data/portfolio.ts` when handy.
- [ ] **Production domain:** set `NEXT_PUBLIC_SITE_URL` in Vercel.

## Verified project facts

- **MockFrame** (inspected from the GitHub repo + local source):
  Python, Streamlit, Groq LLM API, optional Beyond Presence video avatar,
  Pydantic, pypdf/python-docx resume parsing, SQLite, ReportLab exports.
  Live: https://anway-mockframe.streamlit.app/ (HTTP 200).
- **EduCompanion** (inspected from local source): Python/Flask backend
  (OCR via pytesseract, spaCy/NLTK, gTTS, YouTube transcript tooling),
  React UI.
- **ReelCart** (inspected: `Zomato_clone` → remote `Anway001/ReelCart`):
  React + Vite, Express, MongoDB/Mongoose, JWT, ImageKit.
  Live: https://reel-cart.vercel.app (HTTP 200).
- **IndianMadeMart** (inspected: local remote `Anway001/Indian_made_mart-`):
  React + Vite, Express, MongoDB/Mongoose, JWT, Multer.
  Live: https://indian-made-mart-adt2.vercel.app (HTTP 200).
