/**
 * Centralised portfolio content.
 * Edit this file to update links, skills and projects — components read from here.
 *
 * Links left as `null` are hidden (or rendered as a non-link status label),
 * never as a broken link. Case-study detail lives in `data/caseStudies.ts`.
 */

export const profile = {
  name: "Anway Kharsamble",
  monogram: "AK",
  role: "Backend Developer | AI/ML Enthusiast",
  headline: "Building intelligent applications and reliable software systems.",
  /** Exact supporting copy used in the hero. */
  description:
    "I build backend systems and AI-powered applications, focusing on practical engineering, scalable APIs, and intelligent software solutions.",
  /** Exact meta description used on the homepage. */
  metaDescription:
    "Explore Anway Kharsamble's developer portfolio featuring backend engineering, Node.js, MERN stack applications, AI-powered projects, and software development.",
  location: "Mumbai, Maharashtra, India",
  graduationYear: 2026,
  email: "anwaykharsamble@gmail.com",
  phone: "+91 9763149957",
  phoneHref: "tel:+919763149957",
  github: "https://github.com/Anway001",
  linkedin: "https://www.linkedin.com/in/anway-kharsamble001",
  leetcode: "https://leetcode.com/u/anwaykharsamble/" as string | null,
  /** Hidden until a public, shareable Naukri profile URL is available. */
  naukri: null as string | null,
  /** Single resume PDF (currently the owner-supplied `resume_anway.pdf`). */
  resumePath: "/resume/anway-kharsamble-resume.pdf",
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Interests", href: "#interests" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutParagraphs = [
  "I'm Anway, a 2026 Computer Engineering graduate from St. John College of Engineering and Management.",
  "I enjoy building software products that solve practical problems. My experience includes developing full-stack applications, designing backend APIs, integrating databases, implementing authentication systems, and exploring AI-powered application development.",
  "Over time, my interests have expanded towards artificial intelligence, machine learning, and system design. I enjoy understanding not only how to build applications but also how their underlying systems work.",
  "Currently, I am strengthening my backend engineering fundamentals, exploring AI/ML technologies, and learning software architecture and system design.",
  "I am looking forward to an opportunity where I can contribute my current technical skills, learn from experienced engineers, and work on meaningful software products.",
] as const;

export type SkillGroup = {
  title: string;
  skills: readonly string[];
  note?: string;
};

export const skillGroups: SkillGroup[] = [
  { title: "Programming", skills: ["JavaScript", "Python", "C"] },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Vite", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "JWT Authentication",
      "Middleware",
      "API Integration",
      "Authentication & Authorization",
    ],
  },
  {
    title: "Database",
    skills: ["MongoDB", "Mongoose", "SQL", "Firebase"],
  },
  {
    title: "AI / ML",
    skills: [
      "Python-based AI Applications",
      "LLM Integration",
      "OCR",
      "NLP",
      "AI-powered Automation",
      "Text Processing",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Docker Fundamentals"],
    note: "Docker: fundamentals, still developing depth.",
  },
];

export type ProjectCategory = "ai" | "fullstack";

export type ProjectSlug =
  | "mockframe"
  | "educompanion"
  | "reelcart"
  | "indianmademart";

export type Project = {
  id: ProjectSlug;
  index: string;
  name: string;
  title: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  technologies: string[];
  features: string[];
  image: string;
  imageAlt: string;
  /** "contain" for portrait/mobile screenshots so the full UI stays visible. */
  imageFit?: "cover" | "contain";
  liveDemo: string | null;
  github: string | null;
  backend?: string | null;
  badges?: string[];
  /** Non-link status shown when no live demo is available (e.g. academic project). */
  statusLabel?: string;
};

export const projects: Project[] = [
  {
    id: "mockframe",
    index: "01",
    name: "MockFrame",
    title: "MockFrame – AI Mock Interviewer",
    description:
      "An AI mock interview platform that parses your resume, generates role-specific questions with adaptive follow-ups, evaluates each answer, and produces a rubric-based scorecard with exportable reports.",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    technologies: [
      "Python",
      "Streamlit",
      "Groq API",
      "Pydantic",
      "pypdf / python-docx",
      "SQLite",
      "ReportLab",
      "Beyond Presence",
    ],
    features: [
      "Resume upload and in-memory parsing for PDF and DOCX files",
      "Role- and JD-grounded questions with adaptive follow-ups",
      "Text interview mode with answer-by-answer evaluation",
      "Rubric scorecard: technical depth, resume alignment, structure, clarity",
      "Optional video-avatar mode (Beyond Presence) with transcript capture",
      "Accounts, interview history, and PDF / Markdown / JSON report export",
    ],
    image: "/images/projects/mockframe.jpg",
    imageAlt:
      "MockFrame landing page — free AI mock interview practice built around your resume, with text and video avatar modes",
    liveDemo: "https://anway-mockframe.streamlit.app/",
    github: "https://github.com/Anway001/mockframe-ai-interviewer",
    badges: ["Latest Project", "Live Demo"],
  },
  {
    id: "educompanion",
    index: "02",
    name: "EduCompanion",
    title: "EduCompanion – AI-Powered Multimodal Learning System",
    description:
      "An academic AI learning platform with a JWT-secured Flask API and a PDF-to-podcast pipeline (OCR, summarization, LLM scripting, multi-voice TTS), plus summaries and visual explainers.",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    technologies: [
      "Python",
      "Flask",
      "React",
      "MongoDB",
      "JWT",
      "EasyOCR",
      "PyMuPDF",
      "Transformers",
      "Ollama",
      "pyttsx3",
      "pydub",
    ],
    features: [
      "JWT authentication, bcrypt hashing and per-user saved podcasts in MongoDB",
      "PDF text extraction with OCR fallback for scanned or image-based pages",
      "DistilBART summarization into length-controlled Ollama HOST/GUEST scripts",
      "Multi-voice podcast audio with per-line TTS workers and pydub assembly",
      "Note simplification, visuals and text-to-animation explainers",
      "Flask blueprints per learning mode with a React 19 client",
    ],
    image: "/images/projects/educompanion.jpg",
    imageAlt:
      "EduCompanion interface — generate podcasts, videos and notes from study material with AI assistance",
    liveDemo: null,
    github: "https://github.com/Anway001/Educompanion",
    badges: ["Academic Project"],
    statusLabel: "Academic Project | Source Code Available",
  },
  {
    id: "reelcart",
    index: "03",
    name: "ReelCart",
    title: "ReelCart – Food Discovery and Ordering Platform",
    description:
      "A full-stack food discovery and ordering platform that pairs short-form food reels with likes, saves, comments, a partner dashboard, cart and order management.",
    category: "fullstack",
    categoryLabel: "Backend & Full-Stack Development",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "ImageKit",
      "Multer",
    ],
    features: [
      "User and food-partner auth with JWT in HttpOnly cookies",
      "Vertical food reel feed with autoplay and infinite scroll",
      "Likes, saves, comments, shares and follows",
      "Food partner dashboard for reels and order status",
      "Cart, checkout and cash-on-delivery orders",
      "Atomic inventory decrements on order creation",
    ],
    image: "/images/projects/reelcart.jpg",
    imageAlt:
      "ReelCart mobile app — a vertical food reel with like, comment, save, add to cart and share actions",
    imageFit: "contain",
    liveDemo: "https://reel-cart.vercel.app",
    github: "https://github.com/Anway001/ReelCart",
    backend: "https://zomato-1-jfo3.onrender.com",
    badges: ["Live Demo"],
  },
  {
    id: "indianmademart",
    index: "04",
    name: "IndianMadeMart",
    title: "IndianMadeMart – E-commerce Marketplace",
    description:
      "A MERN e-commerce marketplace where I built the complete backend and frontend integration: Express REST APIs, JWT auth, MongoDB models, image uploads and a React storefront with admin screens.",
    category: "fullstack",
    categoryLabel: "Backend & Full-Stack Development",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Joi",
      "Multer",
      "React",
      "Vite",
    ],
    features: [
      "Complete Express REST API and MongoDB data layer with env-based connectivity",
      "JWT sign-up/login, bcrypt hashing, Joi validation and token-verified routes",
      "React storefront and admin screens integrated through one API base URL",
      "Product catalog with category routes and Multer image uploads",
      "Cart and order models with ObjectId references and order snapshots",
      "Explicit CORS allowlist and preflight handling for Vercel + Render",
    ],
    image: "/images/projects/indianmademart.jpg",
    imageAlt:
      "IndianMadeMart storefront — celebrate Indian craftsmanship, with locally made products from artisans across India",
    liveDemo: "https://indian-made-mart-adt2.vercel.app",
    github: "https://github.com/Anway001/Indian_made_mart-",
    backend: "https://indian-made-mart.onrender.com/",
    badges: ["Live Demo"],
  },
];

export const interests = [
  {
    title: "Backend Engineering",
    description:
      "I'm interested in designing reliable backend services, building APIs, managing databases, implementing authentication, and understanding how scalable applications are engineered.",
    topics: [
      "Node.js & Express.js",
      "REST API design",
      "Authentication & authorization",
      "SQL & MongoDB",
      "System design fundamentals",
    ],
  },
  {
    title: "AI / ML Engineering",
    description:
      "I'm increasingly interested in artificial intelligence and machine learning, particularly building intelligent applications using Python, LLMs, NLP, and practical AI integrations.",
    topics: [
      "Python",
      "Large Language Models",
      "NLP & OCR",
      "Prompt engineering",
      "AI application development",
    ],
  },
  {
    title: "Full-Stack Engineering",
    description:
      "I enjoy connecting frontend experiences with backend services and databases to build complete, usable software products.",
    topics: ["React & Next.js", "TypeScript", "Node.js APIs", "PostgreSQL", "API integration"],
  },
] as const;

export const careerRoles = [
  "Backend Developer",
  "Node.js Developer",
  "Junior Software Engineer",
  "AI/ML Engineer — Entry Level",
  "AI Application Developer",
  "Full Stack Developer",
] as const;

export const learningTopics = [
  "Client-Server Architecture",
  "Monolithic vs Microservices",
  "REST API Design",
  "Database Design & Indexing",
  "Caching",
  "Load Balancing",
  "Scalability & Reliability",
  "Authentication & Authorization",
  "Asynchronous Processing",
  "Message Queues",
] as const;

export const education = {
  degree: "Bachelor of Engineering — Computer Engineering",
  institution: "St. John College of Engineering and Management, Palghar",
  graduation: "2026",
  cgpa: "8.3",
  description:
    "Graduated in 2026 (CGPA 8.3) with a focus on software development, computer science fundamentals, and building practical, real-world applications — including full-stack web platforms and AI-powered systems developed as academic projects.",
} as const;

export const certifications = [
  {
    title: "MERN Stack",
    issuer: "EDBA Academy",
    date: "March 2024",
    note: "MongoDB, Express.js, React and Node.js — full-stack application development.",
    link: "https://drive.google.com/file/d/1xDEPtnVJHKOuM-St5Pb8aZ3ITE23bR2Z/view?usp=drive_link",
  },
  {
    title: "AWS & MERN Stack",
    issuer: "Tech Ustaad",
    date: "December 2024",
    note: "MERN stack development alongside cloud fundamentals on AWS.",
    link: "https://drive.google.com/file/d/1uW_I4hZWD4EJ7-NhHpi4s7-PY6gr6DHL/view?usp=drive_link",
  },
  {
    title: "AI Certification",
    issuer: "TCS iON",
    date: null as string | null,
    note: "Artificial intelligence certification from TCS iON.",
    /** Drive link returned 401 (not public) — add the public share link when available. */
    link: null as string | null,
  },
] as const;
