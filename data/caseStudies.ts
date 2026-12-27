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
      "Inside EduCompanion: a JWT-secured Flask and MongoDB API and a podcast pipeline that turns PDFs into summaries, LLM scripts and multi-voice audio with OCR fallback.",
    tagline: "AI-Powered Multimodal Learning System",
    summary:
      "An academic full-stack project built around a JWT-secured Flask API and a podcast pipeline that turns PDFs, image-based notes and YouTube content into summaries, conversational audio and visual learning aids.",
    problem:
      "Study material is often locked in dense PDFs, scanned pages or long videos, and some PDFs contain no text layer at all. Students need one place that authenticates them, keeps their generated material private, and converts the same content into formats they can revise from — summaries, listenable audio or visual explanations.",
    solution:
      "EduCompanion pairs a React 19 client with a Flask REST API backed by MongoDB. Flask-JWT-Extended protects the account and generation routes, bcrypt hashes passwords, and saved podcasts are stored per user. The podcast pipeline extracts text from an uploaded PDF (falling back to OCR when a PDF has no text layer), condenses it with DistilBART, asks a local Ollama model for a HOST/GUEST script, then synthesises each line with two distinct voices and assembles an MP3. Separate blueprints add summaries, visuals, chat and text-to-animation.",
    architecture: [
      {
        title: "React client",
        detail:
          "A single-page React 19 client with sign-up/login, JWT-authenticated requests, document and YouTube input, and views for podcasts, summaries, visuals, chat and text-to-animation.",
      },
      {
        title: "Flask API",
        detail:
          "An application factory registers separate blueprints for auth, user, podcast, visuals, chat, summarizer and text-to-animation under the /api/* prefix.",
      },
      {
        title: "Authentication and data",
        detail:
          "Flask-JWT-Extended issues access tokens whose identity is the user's id, and @jwt_required() guards the podcast and account routes. bcrypt hashes passwords, and PyMongo stores users plus saved podcasts and videos in MongoDB, scoped by user id.",
      },
      {
        title: "Extraction with OCR fallback",
        detail:
          "PDFs are read first with PyPDF2. If no text comes back (scanned or image-only pages), PyMuPDF renders each page at 150 DPI and EasyOCR reads it. TXT notes and YouTube transcripts take their own paths; pytesseract is also used in the summarizer and visuals modules.",
      },
      {
        title: "Podcast pipeline",
        detail:
          "Extracted text is summarised with DistilBART (skipped below 60 words), turned into a HOST:/GUEST: dialogue by a local Ollama model, parsed line by line, synthesised with pyttsx3 using two distinct voices, and joined with pydub into a 192 kbps MP3.",
      },
      {
        title: "Summaries, visuals and animation",
        detail:
          "A DistilBART summarisation handler, a visuals generator and the text-to-animation module analyse concepts and render images and MP4 explainers that are served back to the client.",
      },
    ],
    decisions: [
      {
        title: "JWT-protected routes bound to the user's identity",
        detail:
          "Login signs an access token with the MongoDB user id as its identity. @jwt_required() guards podcast generation, saving and listing, and get_jwt_identity() is used to store and query saved podcasts, so one user cannot list another user's material.",
      },
      {
        title: "Try direct extraction first, fall back to OCR",
        detail:
          "Digital PDFs keep the fast PyPDF2 path. Only when that returns nothing does the pipeline render pages to images and run EasyOCR, which fixed empty results on scanned or image-based uploads. Rendering at 150 DPI keeps CPU OCR practical.",
      },
      {
        title: "Summarise before scripting",
        detail:
          "Long notes are compressed with DistilBART (input truncated to 3,000 characters, 50–200 token summary) before the LLM sees them, keeping prompts small and the podcast grounded in the main points. Very short notes skip straight to scripting.",
      },
      {
        title: "Model fallback chain for script generation",
        detail:
          "The script step tries llama3, then qwen2:1.5b, then tinyllama through Ollama, pulling a model automatically if it is missing and moving to the next one if generation fails. The prompt asks strictly for HOST:/GUEST: lines and scales target length (short, medium, long) to roughly 400, 900 or 2,000 words.",
      },
      {
        title: "Isolate every TTS line in its own process",
        detail:
          "Each dialogue line is synthesised by a pyttsx3 worker in a separate multiprocessing.Process with a 60-second timeout, so one stalled line cannot block the whole request. Segments are loaded with pydub, separated by 800 ms pauses and exported as one MP3.",
      },
      {
        title: "Initialise heavy models once",
        detail:
          "The EasyOCR reader, DistilBART pipeline and the host/guest voice selection are set up once at process start and reused across requests, avoiding repeated model loading on every upload.",
      },
    ],
    challenges: [
      {
        challenge:
          "Uploading a scanned or image-based PDF returned no text, so summarisation, scripting and audio generation failed downstream.",
        fix: "The extractor now checks whether direct PDF text extraction produced anything and, if not, renders each page with PyMuPDF and reads it with EasyOCR before continuing the pipeline.",
      },
      {
        challenge:
          "Raw study material is long and unstructured; passing it whole to the LLM risked oversized prompts and unfocused scripts.",
        fix: "Condensed the extracted text with DistilBART first, truncating the input to fit the model's token limit and skipping summarisation for short notes, then generated a script sized to the requested short, medium or long length.",
      },
      {
        challenge:
          "A single Ollama model may not be installed or may fail mid-run, and generated text does not always follow the dialogue format.",
        fix: "Tried an ordered list of Ollama models with automatic pull on a 404 and fallthrough to the next model, instructed the model to emit only HOST:/GUEST: lines, and parsed the output with a regex that ignores formatting noise and drops empty turns.",
      },
      {
        challenge:
          "Two-voice audio had to sound like a conversation while staying reliable on CPU, where speech synthesis can hang.",
        fix: "Selected two distinct English voices at startup, ran each line in its own worker process with a hard timeout, cleaned up temporary WAV files, and concatenated the segments with pauses into a single 192 kbps MP3.",
      },
      {
        challenge:
          "Generated podcasts are personal to an account and must survive after the request ends when the user saves them.",
        fix: "Protected generation, save and list endpoints with JWT, moved saved files to a permanent saved_podcasts folder named with the user id and timestamp, stored metadata in MongoDB, and filtered listings by the JWT identity.",
      },
    ],
    contribution: [
      "Built the Flask REST API and MongoDB data layer: sign-up and login, bcrypt password hashing, Flask-JWT-Extended access tokens, @jwt_required() protection and per-user saved podcasts.",
      "Owned the complete podcast pipeline: PDF/TXT extraction, OCR fallback for image-based PDFs (PyMuPDF + EasyOCR), DistilBART summarisation, Ollama HOST/GUEST script generation with model fallback, script parsing, and multi-voice TTS assembled into an MP3 with pyttsx3 and pydub.",
      "Implemented the remaining learning modules — summaries, visuals, chat and text-to-animation — and the React client views that call them.",
      "Developed the project as part of my academic work and published the source code.",
    ],
    technologyGroups: [
      {
        label: "Application & auth",
        items: ["Python", "Flask", "Flask-JWT-Extended", "React", "MongoDB", "JWT", "bcrypt"],
      },
      {
        label: "Extraction & NLP",
        items: ["PyMuPDF", "PyPDF2", "EasyOCR", "pytesseract", "Transformers (DistilBART)"],
      },
      {
        label: "Generation",
        items: ["Ollama (llama3 / qwen2 / tinyllama)", "pyttsx3", "pydub", "Text-to-animation pipeline"],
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
      "How I built the complete backend and frontend integration for IndianMadeMart: Express REST APIs, JWT auth, bcrypt, Joi validation, MongoDB connectivity, image uploads and CORS for Vercel and Render.",
    tagline: "E-commerce Marketplace",
    summary:
      "A MERN e-commerce marketplace that helps local artisans and small businesses showcase and sell products online, with a shopper storefront and an admin dashboard — I built the complete backend and wired it into the React client.",
    problem:
      "Small artisans and local businesses often sell through social feeds and direct messages, without a structured catalog, product images or a dependable account system. The storefront and dashboard also run as a separate Vercel deployment from the API, so authentication, data access and media had to work reliably across origins.",
    solution:
      "IndianMadeMart is a MERN application: a React and Vite storefront plus admin dashboard talking to an Express and MongoDB REST API. I built the complete backend and its integration with the frontend: JWT-based sign-up and login with bcrypt hashing, Joi request validation, token-verified protected routes, product and category endpoints, Multer image uploads, cart and order models, and an explicit CORS allowlist. The React client reaches the API through a single configurable base URL.",
    architecture: [
      {
        title: "React + Vite client",
        detail:
          "Shopper pages cover the home page, products, category collections, sign-up/login, profile and cart, alongside admin screens for products and customers. Axios and fetch calls are built from one VITE_API_BASE_URL, and product image URLs are resolved against the same API base.",
      },
      {
        title: "Express REST API",
        detail:
          "Routers are mounted for /auth, /product, /fashion, /user, /profile and /cart, with JSON body parsing and a single CORS configuration applied before the routes.",
      },
      {
        title: "Authentication and authorization",
        detail:
          "Joi middleware validates sign-up and login payloads, bcrypt hashes passwords, and a successful login returns a JWT signed with the user id and email. VerifyToken strips the Bearer prefix, verifies the token, loads the user without the password field and attaches the identity to req.user for protected routes such as profile reads and updates.",
      },
      {
        title: "MongoDB data layer",
        detail:
          "Mongoose models cover users, products, cart entries linked by ObjectId references, and orders with snapshot fields. A shared connection module reads MONGODB_URI from the environment and logs connect, error and disconnect events.",
      },
      {
        title: "Product media",
        detail:
          "Multer disk storage writes product images to ImagesBackend, the product document stores a relative /ImagesBackend/... path, and Express serves that folder as static files.",
      },
      {
        title: "Frontend integration",
        detail:
          "Sign-up and login forms call /auth/signup and /auth/login and store the returned token and user for session state. Admin product creation posts multipart form data with the image, product and category pages read from their API routes, and the login form and product lists use the same API base URL.",
      },
    ],
    decisions: [
      {
        title: "Stateless JWT sessions with a 24-hour expiry",
        detail:
          "Token-based auth suits the split deployment (Vercel frontend, Render backend) without server-side session storage. The token carries the user id and email, and protected routes resolve the current user from it instead of trusting client-supplied ids.",
      },
      {
        title: "Validate early, hash passwords, never return them",
        detail:
          "Joi middleware rejects malformed sign-up and login requests before controllers run. Passwords are hashed with bcrypt (10 salt rounds) and never stored or returned in plain text; the token middleware and profile queries exclude the password field.",
      },
      {
        title: "One environment-driven API base URL for the whole client",
        detail:
          "Every Axios and fetch call reads VITE_API_BASE_URL, so switching between a local backend and the Render deployment is a single environment change. Image paths stored by the API are prefixed with the same base in the client.",
      },
      {
        title: "Explicit CORS allowlist with credentials",
        detail:
          "The API accepts browser requests only from the deployed Vercel frontend and the local Vite origin, with credentials enabled and GET/POST/PUT/DELETE/OPTIONS declared, plus global OPTIONS preflight handling.",
      },
      {
        title: "Centralised database connection via environment",
        detail:
          "Mongoose connects once from MONGODB_URI rather than hard-coding a local database, which is what allows the same backend code to run locally and on Render against MongoDB Atlas.",
      },
      {
        title: "Keep image handling simple for the MVP",
        detail:
          "Multer disk storage with static serving avoided third-party storage accounts early on. The trade-off is that production uploads need persistent disk storage, which is a clear next step.",
      },
      {
        title: "Reference products from cart, snapshot them on order",
        detail:
          "Cart entries store user and product ObjectIds so catalog data stays normalised. Orders keep snapshot fields (name, price, quantity, image, category, shipping) so historical orders do not change when a product is edited.",
      },
    ],
    challenges: [
      {
        challenge:
          "The frontend and API are deployed on different origins (Vercel and Render), so browser requests and preflight checks can be blocked.",
        fix: "Configured a CORS allowlist for the production frontend and localhost with credentials and all needed methods, handled OPTIONS preflights, and pointed the client at the API through VITE_API_BASE_URL.",
      },
      {
        challenge:
          "Account endpoints must reject weak or malformed input, resist duplicate accounts and never leak password hashes.",
        fix: "Added Joi schemas for sign-up and login, checked for an existing email before creating a user, hashed passwords with bcrypt, returned a generic error on failed login, and excluded the password field from token lookups and profile responses.",
      },
      {
        challenge:
          "Protected requests need the server to establish who the user is rather than trusting a user id sent by the client.",
        fix: "Built VerifyToken to require an Authorization: Bearer token, verify its signature, load the matching user from MongoDB and attach it to req.user, so protected handlers read identity from the verified request.",
      },
      {
        challenge:
          "Product images uploaded from the admin dashboard need to be reachable by the React client on another origin.",
        fix: "Multer saves files under ImagesBackend, the product document stores a relative /ImagesBackend/... path, Express exposes the folder as static files, and the client prefixes it with the API base URL when rendering.",
      },
      {
        challenge:
          "Cart and order records must stay consistent with a changing product catalog.",
        fix: "Modeled cart entries with ObjectId references to users and products, and stored order snapshots so historical orders keep the price and product details from the time of purchase.",
      },
    ],
    contribution: [
      "Built the complete backend and integrated it with the React frontend.",
      "Developed the Express REST API and MongoDB data layer: user, product, cart and order models, the environment-based database connection, and routers for auth, products, category listings, users, profile and cart.",
      "Implemented authentication and authorization: Joi request validation, bcrypt password hashing, 24-hour JWT issuance, bearer-token verification middleware that loads the current user, and password-free profile responses.",
      "Connected the React storefront and admin screens to the API through VITE_API_BASE_URL — sign-up/login and session token handling, product and category listings, product creation with image upload, and image URLs.",
      "Configured CORS and preflight handling for the Vercel frontend and Render backend, added Multer uploads with static serving, and published the project source.",
    ],
    technologyGroups: [
      {
        label: "Frontend",
        items: ["React", "Vite", "Axios", "React Router"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express.js", "JWT (jsonwebtoken)", "bcrypt", "Joi", "Multer", "CORS"],
      },
      {
        label: "Data & media",
        items: ["MongoDB", "Mongoose", "Local image storage (ImagesBackend)"],
      },
    ],
  },
};
