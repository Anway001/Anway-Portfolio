/**
 * Centralised portfolio content.
 * Edit this file to update links, skills and projects — components read from here.
 *
 * Links left as `null` render as a disabled "Coming Soon" label, never a broken link.
 * Add `public/resume/anway-kharsamble-resume.pdf` and the Resume buttons will work.
 */

export const profile = {
  name: "Anway Kharsamble",
  monogram: "AK",
  role: "Backend Developer | AI/ML Enthusiast | Full Stack Developer",
  headline: "Building intelligent applications and reliable software systems.",
  location: "Virar, Maharashtra, India",
  graduationYear: 2026,
  email: "anwaykharsamble@gmail.com",
  phone: "+91 9763149957",
  phoneHref: "tel:+919763149957",
  github: "https://github.com/Anway001",
  linkedin: "https://www.linkedin.com/in/anway-kharsamble001",
  // TODO: replace with real profile URLs, or leave null to hide / show as coming soon.
  naukri: "https://www.naukri.com/mnjuser/profile?id=&altresid" as string | null,
  leetcode: "https://leetcode.com/u/anwaykharsamble/" as string | null,
  /** Default resume download (AI-focused version). */
  resumePath: "/resume/anway-kharsamble-resume.pdf",
  /** Alternative web-dev resume, offered in the Contact section. */
  resumeWebPath: "/resume/anway-kharsamble-web-dev-resume.pdf",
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

export type Project = {
  id: string;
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
};

export const projects: Project[] = [
  {
    id: "mockframe",
    index: "01",
    name: "MockFrame",
    title: "MockFrame – AI Mock Interviewer",
    description:
      "An AI-powered interview preparation platform designed to help candidates practice interviews through resume-based analysis, role-specific questions, interview simulations, and intelligent feedback.",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    technologies: [
      "Python",
      "Streamlit",
      "Groq LLM API",
      "Beyond Presence",
      "Pydantic",
      "pypdf / python-docx",
      "SQLite",
      "ReportLab",
    ],
    features: [
      "Resume upload and parsing (PDF/DOCX) with in-memory extraction",
      "Role-specific, adaptive AI-generated interview questions and follow-ups",
      "Text interview mode with answer-by-answer evaluation",
      "Optional video avatar interview mode (Beyond Presence) with transcript capture",
      "AI scorecard with rubric scores, strengths, gaps and next actions",
      "Accounts, interview history, and downloadable report export",
    ],
    image: "/images/projects/mockframe.jpg",
    imageAlt: "MockFrame landing page — free AI mock interview practice built around your resume, with text and video avatar modes",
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
      "An AI-powered multimodal learning platform designed to simplify educational material and transform learning content into accessible audio and visual learning experiences.",
    category: "ai",
    categoryLabel: "AI & Machine Learning",
    technologies: [
      "Python",
      "Flask",
      "React",
      "OCR (pytesseract)",
      "NLP (spaCy / NLTK)",
      "gTTS",
      "YouTube Transcript API",
    ],
    features: [
      "Document text extraction and OCR-based content processing",
      "AI-powered note simplification",
      "Text-to-speech and podcast-style audio generation",
      "Educational visual generation from learning content",
      "AI-powered learning assistance",
      "YouTube content summarization",
    ],
    image: "/images/projects/educompanion.jpg",
    imageAlt: "EduCompanion interface — generate podcasts, videos and notes from study material with AI assistance",
    liveDemo: null,
    github: "https://github.com/Anway001/Educompanion",
    badges: ["AI Project"],
  },
  {
    id: "reelcart",
    index: "03",
    name: "ReelCart",
    title: "ReelCart – Food Discovery and Ordering Platform",
    description:
      "A full-stack food discovery and ordering application inspired by modern food delivery platforms, combining short-form food discovery experiences with ordering functionality.",
    category: "fullstack",
    categoryLabel: "Backend & Full-Stack Development",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "ImageKit",
    ],
    features: [
      "User and food partner authentication with JWT (HttpOnly cookies)",
      "Food reels with autoplay and infinite scrolling",
      "Likes, saves, comments, and sharing",
      "Food partner dashboard",
      "Order management",
      "Inventory management",
    ],
    image: "/images/projects/reelcart.jpg",
    imageAlt: "ReelCart mobile app — a vertical food reel with like, comment, save, add to cart and share actions",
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
      "A MERN-based e-commerce marketplace designed to help local artisans and small businesses showcase and sell their products online.",
    category: "fullstack",
    categoryLabel: "Backend & Full-Stack Development",
    technologies: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "JWT", "Multer"],
    features: [
      "User and administrator authentication",
      "Role-based authorization",
      "Product categories and product management",
      "Shopping cart",
      "Order management",
      "Image uploads",
    ],
    image: "/images/projects/indianmademart.jpg",
    imageAlt: "IndianMadeMart storefront — celebrate Indian craftsmanship, with locally made products from artisans across India",
    liveDemo: "https://indian-made-mart-adt2.vercel.app",
    github: "https://github.com/Anway001/Indian_made_mart-",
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
    link: "https://drive.google.com/file/d/1QATgKJMgeyZqHQvRQZZjGa_KNT3ZbhMU/view?usp=drive_link",
  },
] as const;
