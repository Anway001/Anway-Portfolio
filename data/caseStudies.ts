import type { ProjectSlug } from "./portfolio";

export type ArchitectureLayer = { title: string; detail: string };
export type EngineeringDecision = { title: string; detail: string };
export type Challenge = { challenge: string; fix: string };
export type TechnologyGroup = { label: string; items: string[] };

export type CaseStudy = {
  metaTitle: string;
  metaDescription: string;
  /** Short descriptive role, e.g. "AI Mock Interviewer". */
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: ArchitectureLayer[];
  decisions: EngineeringDecision[];
  challenges: Challenge[];
  contribution: string[];
  technologyGroups: TechnologyGroup[];
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  mockframe: {
    metaTitle: "MockFrame — AI Mock Interviewer Case Study | Anway Kharsamble",
    metaDescription:
      "How I built MockFrame: a resume-based AI mock interview platform with adaptive questions, answer evaluation, rubric scorecards and optional video-avatar interviews.",
    tagline: "AI Mock Interviewer",
    summary:
      "An AI mock interview platform that turns a resume and a target role into a realistic practice loop: adaptive questions, answer-by-answer evaluation, and a structured scorecard with an exportable report.",
    problem:
      "Generic interview question lists ignore a candidate's actual resume, the role they are targeting, and the way a real interview unfolds. Candidates preparing alone need a way to practise resume-grounded questions and follow-ups, then receive structured feedback they can act on.",
    solution:
      "MockFrame is a Python and Streamlit application that parses an uploaded resume (PDF or DOCX) in memory, generates role- and job-description-grounded questions with a Groq-hosted LLM, and runs an interactive text interview where every answer is evaluated. At the end, a rubric-based scorecard highlights strengths, gaps and next actions. Optional video-avatar interviews add a more realistic simulation, and results can be saved and exported.",
    architecture: [
      {
        title: "Streamlit interface",
        detail:
          "A single-process Streamlit UI handles resume upload, role and job-description setup, the live interview chat, scorecards, account access and report export.",
      },
      {
        title: "Input processing",
        detail:
          "pypdf and python-docx extract resume text in memory (capped at 5 MB), while Pydantic models define and validate the structured payloads used throughout the pipeline.",
      },
      {
        title: "LLM orchestration",
        detail:
          "Groq chat completions generate resume-grounded questions, adaptive follow-ups, per-answer evaluations and the final scorecard. Requests include retry handling and a fallback model for resilience.",
      },
      {
        title: "Persistence and export",
        detail:
          "SQLite stores accounts (salted scrypt password hashes) plus interview history and transcripts. Reports are exported as PDF (ReportLab), Markdown or JSON.",
      },
      {
        title: "Optional avatar mode",
        detail:
          "A Beyond Presence video avatar can be embedded for a face-to-face simulation. Transcript capture uses the polling API first, with a webhook fallback and browser speech recognition as a final fallback.",
      },
      {
        title: "Guardrails",
        detail:
          "A demo sandbox applies usage caps and privacy-friendly defaults keep sessions local unless the user chooses to create an account.",
      },
    ],
    decisions: [
      {
        title: "Retries plus a fallback model on the critical path",
        detail:
          "LLM calls drive every stage of the experience. Wrapping Groq requests with retry handling and a secondary model means a rate limit or provider hiccup does not end the interview.",
      },
      {
        title: "Structured outputs instead of free text",
        detail:
          "Pydantic schemas define the shape of question sets, evaluations and scorecards. Prompt instructions and parsing keep model output machine-usable for the UI and report generator.",
      },
      {
        title: "A rubric tied to the candidate's own resume",
        detail:
          "Scores cover technical depth, resume alignment, structure and clarity, so feedback points back to the candidate's real experience and target role rather than generic interview tips.",
      },
      {
        title: "Local-first persistence",
        detail:
          "SQLite with salted scrypt hashes keeps accounts and transcripts in one portable file, so the app can run as a single Streamlit service without extra database infrastructure.",
      },
      {
        title: "Text mode first, avatar mode optional",
        detail:
          "The core practice loop stays fully usable with text and browser speech; the video-avatar integration is additive and can degrade gracefully when its realtime channel is unavailable.",
      },
    ],
    challenges: [
      {
        challenge:
          "Rate limits or model downtime interrupted question generation and scoring mid-session.",
        fix: "Added retry handling and a secondary model fallback around Groq calls, so a failed request can recover without restarting the interview.",
      },
      {
        challenge:
          "Resumes arrive as PDF or DOCX files, and large uploads waste extraction time and tokens.",
        fix: "Parsed PDFs with pypdf and DOCX files with python-docx entirely in memory, with a 5 MB upload cap before any LLM call is made.",
      },
      {
        challenge:
          "Avatar interviews need a transcript even when the realtime channel drops.",
        fix: "Implemented a capture chain: poll the Beyond Presence API, fall back to webhook callbacks, and finally to browser speech recognition.",
      },
      {
        challenge:
          "LLM responses that drift from the expected format break scorecards and reports.",
        fix: "Defined Pydantic schemas for structured payloads and validate responses before rendering rubric results or generating exports.",
      },
      {
        challenge:
          "A public demo can be abused and burn through API quota.",
        fix: "Added a capped demo sandbox and kept accounts optional, so visitors can try the flow without exposing unlimited usage.",
      },
    ],
    contribution: [
      "Designed and built the application end to end: Streamlit interface, resume parsing, Groq prompt and evaluation pipeline, SQLite accounts and history, and report export.",
      "Implemented the adaptive interview flow and the rubric-based scorecard.",
      "Integrated the optional Beyond Presence video-avatar mode, including the transcript capture fallback chain.",
      "Deployed the project on Streamlit Community Cloud.",
    ],
    technologyGroups: [
      {
        label: "Application",
        items: ["Python", "Streamlit", "Pydantic"],
      },
      {
        label: "AI",
        items: ["Groq API (LLM)", "Beyond Presence (optional video avatar)"],
      },
      {
        label: "Documents & data",
        items: ["pypdf", "python-docx", "SQLite", "ReportLab"],
      },
    ],
  },

  educompanion: {
    metaTitle: "EduCompanion — AI Learning Platform Case Study | Anway Kharsamble",
    metaDescription:
      "Inside EduCompanion, an academic AI learning platform that turns PDFs, notes and YouTube content into simplified summaries, podcasts and educational visuals.",
    tagline: "AI-Powered Multimodal Learning System",
    summary:
      "An academic full-stack project that turns study material — PDFs, notes, scanned pages and YouTube videos — into simplified notes, podcast-style audio and visual learning aids.",
    problem:
      "Study material is often locked in dense PDFs, scanned notes or long videos. It is slow to revise and rarely available in the format a student needs at that moment, whether that is a short summary, listenable audio or a visual explanation. Students need one place that converts the same content into several accessible formats.",
    solution:
      "EduCompanion pairs a Flask REST backend with a React frontend. Users sign in, upload documents or share a YouTube link, and choose a learning mode: simplified summaries, podcast audio, educational visuals, chat assistance or text-to-animation explainers. The backend runs OCR, NLP summarization, a local Ollama LLM, text-to-speech and visual generation, then returns generated artifacts to the UI and stores saved results in MongoDB.",
    architecture: [
      {
        title: "React client",
        detail:
          "A single-page React 19 client with authentication, document and YouTube input, and feature views for podcasts, summaries, visuals, chat and text-to-animation.",
      },
      {
        title: "Flask API",
        detail:
          "An application factory registers separate blueprints for auth, user, podcast, visuals, chat, summarizer and text-to-animation under the /api/* prefix.",
      },
      {
        title: "Authentication and data",
        detail:
          "Flask-JWT-Extended issues access tokens, bcrypt hashes passwords, and PyMongo stores users plus saved podcasts and videos in MongoDB.",
      },
      {
        title: "Content extraction",
        detail:
          "PDFs are read with PyMuPDF/PyPDF2, scanned or handwritten pages go through EasyOCR (with pytesseract also used), and YouTube transcripts are pulled for video content.",
      },
      {
        title: "AI generation",
        detail:
          "A DistilBART summarization pipeline condenses long text, a local Ollama model simplifies notes and powers chat, and pyttsx3 with pydub assembles narration and podcast audio.",
      },
      {
        title: "Visual pipeline",
        detail:
          "The text-to-animation module analyses concepts, generates diagrams and animations, and renders MP4 educational visuals that are served from the generated output directory.",
      },
    ],
    decisions: [
      {
        title: "A Flask blueprint per learning mode",
        detail:
          "Each capability lives behind its own blueprint and prefix, keeping routes, controllers and models isolated as the feature set expanded.",
      },
      {
        title: "Local models loaded once and reused",
        detail:
          "Ollama, the summarization pipeline and the OCR reader are initialised once per process and reused across requests, avoiding external inference costs for the core features.",
      },
      {
        title: "Hybrid text extraction",
        detail:
          "Digital PDFs use direct text extraction, while image-only or handwritten material falls back to OCR, so the same pipeline handles different kinds of course material.",
      },
      {
        title: "Token-based auth for a decoupled SPA",
        detail:
          "Flask-JWT-Extended keeps the React client stateless against the API, and bcrypt keeps stored passwords one-way hashed.",
      },
      {
        title: "Persist generated media metadata",
        detail:
          "Saved podcasts and videos are stored as MongoDB documents, giving users a history of generated learning artifacts instead of one-off downloads.",
      },
    ],
    challenges: [
      {
        challenge:
          "Course material arrives as digital PDFs, scans and handwritten notes that a single extractor handles poorly.",
        fix: "Combined direct PDF text extraction with an OCR path (EasyOCR and pytesseract) before summarization or podcast generation.",
      },
      {
        challenge:
          "Loading transformer and OCR models is slow and memory-heavy.",
        fix: "Initialised the OCR reader and summarization pipeline once at process start and shared them across requests, trading cold-start time for predictable per-request latency.",
      },
      {
        challenge:
          "Long study documents are too large and slow to feed directly into LLM and speech stages.",
        fix: "Ran the DistilBART summarization pipeline over the extracted text to compress long material before the local LLM and text-to-speech steps.",
      },
      {
        challenge:
          "Text, MP3, MP4 and image outputs each need different handling without tangling the API.",
        fix: "Separated podcasts, summaries, visuals, chat and text-to-animation into dedicated blueprints, with generated files written to a dedicated output directory.",
      },
    ],
    contribution: [
      "Built the Flask REST API with JWT authentication and MongoDB persistence, and the React interface for the learning modules.",
      "Implemented the podcast pipeline: document extraction, OCR, summarization, Ollama-based scripting, text-to-speech and audio assembly.",
      "Worked on the text-to-animation and educational visual pipeline that produces MP4 and image learning artifacts.",
      "Developed the project as part of my academic work and published the source code.",
    ],
    technologyGroups: [
      {
        label: "Application",
        items: ["Python", "Flask", "React", "MongoDB", "JWT", "bcrypt"],
      },
      {
        label: "Extraction & NLP",
        items: ["PyMuPDF", "PyPDF2", "EasyOCR", "pytesseract", "Transformers (DistilBART)"],
      },
      {
        label: "Generation",
        items: ["Ollama (local LLM)", "pyttsx3", "pydub", "Text-to-animation pipeline"],
      },
    ],
  },

  reelcart: {
    metaTitle: "ReelCart — Food Discovery & Ordering Case Study | Anway Kharsamble",
    metaDescription:
      "How I built ReelCart: a full-stack food discovery and ordering platform with reels, partner dashboard, JWT cookie auth and atomic inventory updates.",
    tagline: "Food Discovery and Ordering Platform",
    summary:
      "A full-stack food discovery and ordering platform that pairs short-form, vertical food reels with likes, saves, comments, a partner dashboard, cart and orders.",
    problem:
      "Food discovery is usually menu-first. Short-form video makes discovery engaging, but turning that engagement into orders needs a backend that can serve feeds with live social state, let partners publish reels, and manage cart, orders and stock consistently.",
    solution:
      "ReelCart pairs a React 19 and Vite frontend with a Node.js and Express 5 REST API on MongoDB. Users scroll an endless feed of vertical food reels, react with likes, saves, comments, shares and follows, and place cash-on-delivery orders. Food partners get a dashboard for uploading reels through ImageKit and managing order status.",
    architecture: [
      {
        title: "React 19 + Vite client",
        detail:
          "React Router 7 routes cover the reel feed, partner dashboard, cart and orders. Axios calls the API with credentials enabled so cookies travel with each request.",
      },
      {
        title: "Express 5 API",
        detail:
          "REST routes live under /api/auth, /api/food, /api/foodpartner, /api/follow and /api/orders, with CORS allowing the Vercel frontend and local development origin.",
      },
      {
        title: "Cookie-based authentication",
        detail:
          "Passwords are hashed with bcrypt and JWTs are issued into HttpOnly, Secure, SameSite=None cookies parsed by cookie-parser, with separate middleware for users and food partners.",
      },
      {
        title: "Data layer",
        detail:
          "Mongoose models cover users, food partners, food reels, follows and orders. Feed endpoints enrich reels with counts, viewer state (isLiked, isSaved) and related foods.",
      },
      {
        title: "Media uploads",
        detail:
          "Multer keeps uploads in memory and streams partner reel media to ImageKit, so only asset URLs are stored in MongoDB.",
      },
      {
        title: "Orders and inventory",
        detail:
          "The create-order endpoint validates each item against live stock, computes totals server-side, snapshots item prices, creates the order and decrements inventory with atomic $inc updates. Partners move orders through a defined status workflow.",
      },
    ],
    decisions: [
      {
        title: "HttpOnly cookies instead of localStorage tokens",
        detail:
          "JWTs live in HttpOnly, Secure, SameSite=None cookies so client-side JavaScript cannot read them. Axios sends credentials, and the API allows credentialed CORS only for known origins.",
      },
      {
        title: "Batch enrichment of the reel feed",
        detail:
          "Instead of querying likes, saves and comments per reel, the feed uses aggregation and bulk queries, then resolves counts and isLiked/isSaved flags with Promise.all and Map/Set lookups in memory.",
      },
      {
        title: "Server-side pricing and stock checks",
        detail:
          "Orders recompute totals from database prices and verify availableQuantity before creating the order, so client-supplied prices are never trusted.",
      },
      {
        title: "Atomic inventory decrement",
        detail:
          "Stock is reduced with MongoDB $inc after validation rather than a read-modify-write cycle, avoiding lost updates when orders arrive close together.",
      },
      {
        title: "Partner-scoped order access",
        detail:
          "Partner endpoints confirm that an order contains items belonging to the authenticated partner before returning it or changing its status.",
      },
      {
        title: "Offload heavy media to ImageKit",
        detail:
          "Reel videos and images are the heaviest payloads. Streaming uploads to ImageKit keeps the API stateless and MongoDB free of binary blobs.",
      },
    ],
    challenges: [
      {
        challenge:
          "The feed needed like, save and comment counts plus per-viewer flags for every reel, which risks an N+1 query pattern.",
        fix: "Switched to aggregation and bulk queries, then used Promise.all with Map and Set lookups to merge counts and viewer state in memory.",
      },
      {
        challenge:
          "Orders could oversell stock when several users checked out at the same time.",
        fix: "Validated availability against the live product before order creation and used atomic $inc decrements on availableQuantity.",
      },
      {
        challenge:
          "Cookie auth across the Vercel frontend and Render backend requires precise cross-origin setup.",
        fix: "Configured CORS with an explicit origin allowlist and credentials, and sent Axios requests with credentials so HttpOnly cookies are included.",
      },
      {
        challenge:
          "Food partners should not see or modify other partners' orders.",
        fix: "Scoped partner order queries by populated food ownership and added an ownership check to the order-status update endpoint.",
      },
    ],
    contribution: [
      "Built the full-stack application: React 19 and Vite client plus the Express 5 and MongoDB REST API.",
      "Implemented cookie-based JWT auth for users and partners, the reel feed with social interactions, the partner dashboard and the order flow.",
      "Reworked the feed and order paths with batching, server-side validation and atomic stock updates.",
      "Deployed the frontend on Vercel and the backend on Render.",
    ],
    technologyGroups: [
      {
        label: "Frontend",
        items: ["React 19", "Vite", "React Router 7", "Axios"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express 5", "JWT", "bcrypt", "cookie-parser", "Multer", "CORS"],
      },
      {
        label: "Data & media",
        items: ["MongoDB", "Mongoose", "ImageKit"],
      },
    ],
  },

  indianmademart: {
    metaTitle: "IndianMadeMart — MERN E-commerce Case Study | Anway Kharsamble",
    metaDescription:
      "A MERN e-commerce marketplace for Indian artisans: product catalog, admin dashboard, cart and order flows, role-based access, REST APIs and image uploads.",
    tagline: "E-commerce Marketplace",
    summary:
      "A MERN e-commerce marketplace that helps local artisans and small businesses showcase and sell products online, with a shopper storefront and an admin dashboard.",
    problem:
      "Small artisans and local businesses often sell through social feeds and direct messages, without a structured catalog, product images or a shared order flow. They need an approachable storefront that is simple for shoppers and manageable for administrators.",
    solution:
      "IndianMadeMart is a MERN application: a React and Vite storefront plus admin dashboard talking to an Express and MongoDB REST API. Shoppers create accounts, browse products by category, add items to a cart and place orders, while administrators manage products and customers from a dedicated dashboard. The API handles JWT auth with bcrypt hashing, Joi request validation, Multer image uploads and CORS rules for the deployed frontend.",
    architecture: [
      {
        title: "React + Vite client",
        detail:
          "Shopper pages cover the home page, products, category collections, sign-up/login, profile and cart, alongside admin screens for products and customers.",
      },
      {
        title: "Express REST API",
        detail:
          "Routers are mounted for /auth, /product, /fashion, /user, /profile and /cart, returning JSON consumed by the client with Axios.",
      },
      {
        title: "Auth and roles",
        detail:
          "Passwords are hashed with bcrypt, JWTs are signed with a 24-hour expiry, and bearer tokens are verified by middleware on protected account routes. Admin tools are separated from the shopper flows in the client.",
      },
      {
        title: "Data models",
        detail:
          "Mongoose schemas cover users, products, cart entries linked by ObjectId references, and orders with snapshot fields for historical accuracy.",
      },
      {
        title: "Product media",
        detail:
          "Multer disk storage writes product images to ImagesBackend and stores relative paths on the product document, while Express serves the folder as static files.",
      },
      {
        title: "Validation and CORS",
        detail:
          "Joi schemas validate sign-up and login payloads, and CORS allowlists the Vercel frontend and local development origin with credentials and explicit methods.",
      },
    ],
    decisions: [
      {
        title: "Stateless JWT sessions",
        detail:
          "Token-based auth suits the split deployment (Vercel frontend, Render backend) without server-side session storage, and tokens expire after 24 hours.",
      },
      {
        title: "Validate early and hash passwords",
        detail:
          "Joi middleware rejects malformed sign-up and login requests before controllers run, and bcrypt hashes passwords before they reach MongoDB. Profile reads exclude the password field.",
      },
      {
        title: "Keep image handling simple for the MVP",
        detail:
          "Multer disk storage with static serving avoided third-party storage accounts early on. The trade-off is that production uploads need persistent disk storage, which is a clear next step.",
      },
      {
        title: "Reference product data from the cart",
        detail:
          "Cart entries store user and product ObjectIds so product details stay normalised in the catalog rather than duplicated per cart row.",
      },
      {
        title: "Explicit CORS allowlist",
        detail:
          "The API accepts requests only from the deployed frontend and local development origin, with credentials enabled and preflight methods declared.",
      },
      {
        title: "Category-scoped routes",
        detail:
          "Products carry a prod_category field, and category routes such as /fashion query by category so category collections stay server-driven.",
      },
    ],
    challenges: [
      {
        challenge:
          "Frontend and API are deployed on different origins (Vercel and Render).",
        fix: "Added a CORS allowlist for the production frontend and localhost, declared GET/POST/PUT/DELETE/OPTIONS, enabled credentials and handled preflight OPTIONS requests.",
      },
      {
        challenge:
          "Product images uploaded from the admin dashboard need to be reachable by the React client.",
        fix: "Multer saves files under ImagesBackend, the product document stores a relative /ImagesBackend/... path, and Express exposes the folder as static files.",
      },
      {
        challenge:
          "Account endpoints must reject weak or malformed input and never expose password hashes.",
        fix: "Added Joi validation rules for name, email and password, bcrypt hashing, token verification on protected routes and password exclusion on profile queries.",
      },
      {
        challenge:
          "Cart and order records must stay consistent with a changing product catalog.",
        fix: "Modeled cart entries with ObjectId references to users and products, and stored order snapshots (name, price, quantity, image, category, shipping) so historical orders do not change when a product is edited.",
      },
    ],
    contribution: [
      "Built the MERN application: React and Vite storefront, admin dashboard screens and the Express and MongoDB REST API.",
      "Implemented sign-up and login with bcrypt and JWT, Joi validation, protected profile routes, product CRUD with Multer image uploads, category routes and cart/order models.",
      "Configured CORS for the split Vercel and Render deployment and published the project source.",
    ],
    technologyGroups: [
      {
        label: "Frontend",
        items: ["React", "Vite", "Axios"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express.js", "JWT", "bcrypt", "Joi", "Multer", "CORS"],
      },
      {
        label: "Data & media",
        items: ["MongoDB", "Mongoose", "Local image storage (ImagesBackend)"],
      },
    ],
  },
};
