"""Generate Anway Kharsamble's one-page resume PDFs (black headings).

Variants:
  web  -> public/resume/anway-kharsamble-web-dev-resume.pdf
          (3 projects only: EduCompanion, ReelCart, IndianMadeMart — no MockFrame)
  ai   -> public/resume/anway-kharsamble-resume.pdf  (website default)
          (AI-focused: MockFrame + EduCompanion + ReelCart, no IndianMadeMart)

Run with any Python that has reportlab installed, e.g.:
    D:\\Projects\\AI_INterviwer\\.venv\\Scripts\\python.exe scripts\\generate_resume.py
"""
from pathlib import Path

from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

RESUME_DIR = Path(__file__).resolve().parent.parent / "public" / "resume"
BLACK = "#111111"
DARK = "#111111"
GREY = "#333333"

def style(name, **kw):
    base = dict(fontName="Helvetica", fontSize=9.5, leading=12.5, textColor=DARK, spaceAfter=0)
    base.update(kw)
    return ParagraphStyle(name, **base)

s_name = style("name", fontName="Helvetica-Bold", fontSize=18, leading=20, alignment=TA_CENTER, textColor=BLACK)
s_title = style("title", fontName="Helvetica-Bold", fontSize=10, leading=12, alignment=TA_CENTER, textColor=GREY)
s_contact = style("contact", fontSize=8.4, leading=10.5, alignment=TA_CENTER, textColor=GREY)
s_section = style("section", fontName="Helvetica-Bold", fontSize=10.5, leading=12, textColor=BLACK, spaceBefore=3.5, spaceAfter=1)
s_body = style("body", fontSize=8.8, leading=10.4)
s_bullet = style("bullet", fontSize=8.8, leading=10.4, leftIndent=11, bulletIndent=2, spaceAfter=1)
s_proj_title = style("projtitle", fontName="Helvetica-Bold", fontSize=9.3, leading=11.5)
s_proj_meta = style("projmeta", fontName="Helvetica-Oblique", fontSize=8.4, leading=11.5, textColor=GREY)
s_skill_key = style("skillkey", fontName="Helvetica-Bold", fontSize=8.8, leading=10.4)
s_skill_val = style("skillval", fontSize=8.8, leading=10.4)

def section(title):
    return [Paragraph(title, s_section), HRFlowable(width="100%", thickness=0.7, color=BLACK, spaceAfter=3, spaceBefore=0)]

def bullet(text):
    return Paragraph(text, s_bullet, bulletText="\u2022")

def project(title, meta, bullets):
    t = Table([[Paragraph(title, s_proj_title), Paragraph(meta, s_proj_meta)]], colWidths=[128 * mm, 52 * mm])
    t.setStyle(TableStyle([("ALIGN", (1, 0), (1, 0), "RIGHT"), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                            ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                            ("TOPPADDING", (0, 0), (-1, -1), 1), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return KeepTogether([t] + [bullet(b) for b in bullets] + [Spacer(1, 1.2)])

def skill_row(key, val):
    t = Table([[Paragraph(key, s_skill_key), Paragraph(val, s_skill_val)]], colWidths=[32 * mm, 148 * mm])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                            ("TOPPADDING", (0, 0), (-1, -1), 0.6), ("BOTTOMPADDING", (0, 0), (-1, -1), 0.6),
                            ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    return t

MOCKFRAME = (
    "MockFrame \u2014 AI Mock Interviewer <font color=\"#555555\">(Latest Project)</font>",
    "Python, Streamlit, Groq LLM",
    [
        "Built an AI interview-preparation platform that analyses an uploaded resume (PDF/DOCX) and generates role-specific interview questions with adaptive follow-ups.",
        "Implemented text interview mode with answer-by-answer evaluation and an optional video-avatar mode (Beyond Presence) with automatic transcript capture.",
        "Delivered an AI scorecard (technical depth, resume alignment, structure, clarity), downloadable reports, accounts and interview-history storage (SQLite).",
        "<link href=\"https://anway-mockframe.streamlit.app/\">Live demo</link> &nbsp;\u2022&nbsp; <link href=\"https://github.com/Anway001/mockframe-ai-interviewer\">github.com/Anway001/mockframe-ai-interviewer</link>",
    ],
)
EDUCOMPANION = (
    "EduCompanion \u2014 AI-Powered Multimodal Learning System (Final Year Project)",
    "React, Python, Flask, MongoDB \u00b7 Aug 2025",
    [
        "Built a full-stack AI education platform that converts PDFs, handwritten/printed notes and scanned documents into interactive study formats (simplified notes, podcasts, videos).",
        "Developed Flask REST APIs, MongoDB database design, JWT authentication and backend integration for multiple learning modules.",
        "Implemented a podcast-generation pipeline using PDF text extraction, OCR, NLP summarization, a local pretrained LLM (Ollama), text-to-speech and YouTube content summarization.",
    ],
)
REELCART = (
    "ReelCart \u2014 Food Discovery and Ordering Platform",
    "React, Vite, Node.js, Express.js, MongoDB \u00b7 Oct 2025",
    [
        "Built a full-stack platform combining short-form food reels (autoplay, infinite scroll) with cart, checkout, order tracking and food-partner management.",
        "Developed backend REST APIs for user and partner authentication (JWT, HttpOnly cookies), food listings, likes/saves/comments, orders, inventory and ImageKit media uploads.",
        "Optimized the feed API with bulk queries, MongoDB aggregation, Promise.all and Map/Set lookups to eliminate N+1 queries.",
    ],
)
INDIANMADEMART = (
    "IndianMadeMart \u2014 E-commerce Marketplace",
    "React, Node.js, Express.js, MongoDB \u00b7 Sep 2024",
    [
        "Built a MERN e-commerce marketplace helping local artisans and small businesses showcase and sell products online, with seller/admin dashboards and order lifecycle management.",
        "Developed REST APIs (CRUD) for users, products and cart using Node.js, Express.js, MongoDB and Mongoose.",
        "Implemented JWT authentication, role-based authorization, Joi validation, bcrypt hashing, protected routes and Multer image uploads.",
    ],
)

def build(variant: str, out: Path) -> None:
    ai = variant == "ai"
    story = []
    story.append(Paragraph("Anway Kharsamble", s_name))
    story.append(Spacer(1, 1))
    title = ("AI/ML Enthusiast &nbsp;|&nbsp; Backend Developer &nbsp;|&nbsp; Full Stack Developer" if ai
             else "Backend Developer &nbsp;|&nbsp; AI/ML Enthusiast &nbsp;|&nbsp; Full Stack Developer")
    story.append(Paragraph(title, s_title))
    story.append(Spacer(1, 1.5))
    story.append(Paragraph(
        'Virar, Maharashtra &nbsp;\u2022&nbsp; <link href="mailto:anwaykharsamble@gmail.com">anwaykharsamble@gmail.com</link>'
        ' &nbsp;\u2022&nbsp; +91 9763149957<br/>'
        '<link href="https://www.linkedin.com/in/anway-kharsamble001">linkedin.com/in/anway-kharsamble001</link>'
        ' &nbsp;\u2022&nbsp; <link href="https://github.com/Anway001">github.com/Anway001</link>'
        ' &nbsp;\u2022&nbsp; <link href="https://leetcode.com/u/anwaykharsamble">leetcode.com/u/anwaykharsamble</link>',
        s_contact))

    story += section("PROFESSIONAL SUMMARY")
    if ai:
        summary = (
            "2026 B.E. Computer Engineering graduate (CGPA 8.3) focused on AI-powered applications, backend "
            "engineering and full-stack development. Built and deployed AI-integrated products \u2014 an LLM-based "
            "mock interviewer (Groq, resume analysis, adaptive questions, scoring) and a multimodal AI learning "
            "platform (OCR, NLP summarization, local LLM via Ollama, text-to-speech) \u2014 alongside REST APIs, JWT "
            "authentication and database-driven web apps. Solid foundation in Python, Node.js, DSA, OOP and SQL, "
            "with 200+ LeetCode problems solved. Seeking an entry-level AI Application Developer / Backend "
            "Developer / Full Stack Developer role."
        )
    else:
        summary = (
            "2026 B.E. Computer Engineering graduate (CGPA 8.3) focused on backend engineering, AI-powered "
            "applications and full-stack development. Hands-on experience building and deploying REST APIs, JWT "
            "authentication and authorization, database-driven web apps and AI-integrated features (LLM, OCR and "
            "NLP-based summarization) across three end-to-end projects. Solid foundation in Data Structures and "
            "Algorithms, OOP and SQL, with 200+ LeetCode problems solved. Seeking an entry-level Backend Developer / "
            "Full Stack Developer / AI Application Developer role."
        )
    story.append(Paragraph(summary, s_body))

    story += section("TECHNICAL SKILLS")
    story.append(skill_row("Languages:", "JavaScript (ES6+), Python, SQL, C"))
    if ai:
        story.append(skill_row("AI / ML:", "LLM Integration (Groq API, Ollama local LLM), OCR, NLP, Text Processing, Prompt Engineering, Streamlit"))
        story.append(skill_row("Backend:", "Node.js, Express.js, Flask, REST API Development, JWT Authentication, Authorization, Middleware, API Integration, MVC Architecture, Joi Validation, bcrypt"))
    else:
        story.append(skill_row("Backend:", "Node.js, Express.js, Flask, Streamlit, REST API Development, JWT Authentication, Authorization, Middleware, API Integration, MVC Architecture, Joi Validation, bcrypt"))
        story.append(skill_row("AI / ML:", "LLM Integration (Groq API, Ollama local LLM), OCR, NLP, Text Processing, Prompt Engineering"))
    story.append(skill_row("Databases:", "MongoDB, MongoDB Atlas, Mongoose, MySQL, Firebase"))
    story.append(skill_row("Frontend:", "React.js, Next.js, Vite, HTML5, CSS3, Bootstrap"))
    story.append(skill_row("CS Fundamentals:", "Data Structures and Algorithms (DSA), Object-Oriented Programming (OOP), DBMS, System Design fundamentals, Problem Solving, Debugging"))
    story.append(skill_row("Tools & Deploy:", "Git, GitHub, Postman, Vercel, Render, VS Code, Docker (fundamentals), API Testing"))

    story += section("PROJECTS")
    if ai:
        # AI resume: MockFrame first, IndianMadeMart removed.
        story.append(project(*MOCKFRAME))
    # Web-dev resume keeps its original 3 projects (no MockFrame):
    # EduCompanion, ReelCart, IndianMadeMart.
    story.append(project(*EDUCOMPANION))
    story.append(project(*REELCART))
    if not ai:
        story.append(project(*INDIANMADEMART))
    else:
        story += section("CURRENTLY EXPLORING")
        story.append(bullet("System design and software architecture \u2014 scalability, caching, load balancing, database design and indexing, message queues and asynchronous processing."))
        story.append(bullet("Machine learning fundamentals and deeper LLM application patterns (evaluation, structured outputs, retrieval)."))

    story += section("EDUCATION")
    story.append(Paragraph("<b>B.E. Computer Engineering</b> \u2014 St. John College of Engineering and Management, Palghar (University of Mumbai) &nbsp;|&nbsp; CGPA: 8.3 &nbsp;&nbsp;<b>2022 \u2013 2026</b>", s_body))
    story.append(Paragraph("HSC \u2014 Expert International High School, 2022 &nbsp;&nbsp;|&nbsp;&nbsp; SSC \u2014 National English High School, 2020", s_body))

    story += section("CERTIFICATIONS")
    story.append(bullet("AWS and MERN Stack Certification \u2014 Tech Ustaad (December 2024)"))
    story.append(bullet("MERN Stack Certification \u2014 EDBA Academy (March 2024)"))
    story.append(bullet("AI Certification \u2014 TCS iON"))

    story += section("ACHIEVEMENTS &amp; ACTIVITIES")
    story.append(bullet("Solved 200+ DSA problems on LeetCode (Arrays, Strings, Hashing, Recursion)."))
    story.append(bullet("College coding club member; competed in 3+ hackathons and inter-college coding contests."))
    story.append(bullet("Represented college in inter-college cricket tournaments."))

    doc = SimpleDocTemplate(str(out), pagesize=A4, leftMargin=13 * mm, rightMargin=13 * mm, topMargin=9 * mm, bottomMargin=9 * mm,
                            title=f"Anway Kharsamble \u2014 Resume ({'AI' if ai else 'Web Dev'})", author="Anway Kharsamble")
    doc.build(story)
    print(f"Wrote {out} ({out.stat().st_size} bytes) [{variant}]")

if __name__ == "__main__":
    build("web", RESUME_DIR / "anway-kharsamble-web-dev-resume.pdf")
    build("ai", RESUME_DIR / "anway-kharsamble-resume.pdf")  # default download on the website
