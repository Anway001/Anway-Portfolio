"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github, ariaLabel: "Anway Kharsamble on GitHub" },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin, ariaLabel: "Anway Kharsamble on LinkedIn" },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, ariaLabel: "Email Anway Kharsamble" },
];

const meta = [
  { value: "2026", label: "B.E. Computer Engineering" },
  { value: "04", label: "Projects built end to end" },
  { value: "200+", label: "LeetCode problems solved" },
  { value: "Virar, Maharashtra, India", label: "Based in" },
];

const codeLines: Array<{ text: string; tone: string }> = [
  { text: "const app = express();", tone: "text-paper" },
  { text: "app.use('/api/auth', authRoutes);", tone: "text-muted" },
  { text: "app.use('/api/projects', projectRoutes);", tone: "text-muted" },
  { text: "", tone: "" },
  { text: "// AI service — resume-based questions", tone: "text-faint" },
  { text: "const analysis = await llm.analyze(resume);", tone: "text-accent-soft" },
  { text: "const questions = await llm.generate(analysis, role);", tone: "text-accent-soft" },
  { text: "", tone: "" },
  { text: "app.listen(3000, () =>", tone: "text-paper" },
  { text: "  console.log('Server running'));", tone: "text-paper" },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link next to it still works */
    }
  };
  return (
    <section id="home" className="hero-backdrop relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-shell items-center gap-14 px-5 pb-14 pt-14 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-14 lg:pb-20 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-850/90 px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Software Engineering Opportunities
          </p>

          <h1 className="mt-6 font-semibold leading-[0.98] tracking-tight text-paper">
            <span className="block text-5xl sm:text-7xl lg:text-[5.2rem]">
              Hi, I&rsquo;m Anway
            </span>
            <span className="block font-serif text-[3.4rem] font-normal italic leading-[1.02] text-accent-soft sm:text-8xl lg:text-[6.2rem]">
              Kharsamble.
            </span>
          </h1>
          <p className="mt-4 font-mono text-sm font-medium tracking-wide text-accent sm:text-base">
            {profile.role}
          </p>
          <p className="mt-5 text-xl leading-snug text-paper/90">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            {profile.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent-strong px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              Explore Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.resumePath}
              download="anway-kharsamble-resume.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-paper"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
            {socials.map(({ label, href, Icon, ariaLabel }) => (
              <a
                key={label}
                href={href}
                aria-label={ariaLabel}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-ink-850 text-muted transition-colors hover:border-accent hover:text-accent-soft"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
            <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-line sm:block" />
            <div className="flex min-w-0 items-center gap-1.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center break-all py-1 text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email address copied" : `Copy email address ${profile.email}`}
                title="Copy email address"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-faint transition-colors hover:bg-ink-800 hover:text-accent-soft"
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" className="text-emerald-400" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span aria-live="polite" className="sr-only">
                  {copied ? "Copied" : ""}
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Minimal terminal-style visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="hidden lg:block"
          aria-hidden="true"
        >
          <div className="overflow-hidden rounded-xl border border-line bg-ink-850 shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
              <span className="ml-3 font-mono text-xs text-faint">
                server.js — backend + AI
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
              {codeLines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-8 shrink-0 select-none pr-4 text-right text-faint/60">
                    {i + 1}
                  </span>
                  <code className={line.tone}>{line.text || " "}</code>
                </div>
              ))}
            </pre>
            <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4">
              {["Node.js", "Express", "MongoDB", "Python", "LLM APIs"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-line bg-ink-800 px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial meta strip */}
      <div className="border-y border-line bg-ink-900/50">
        <dl className="mx-auto grid max-w-shell grid-cols-2 gap-x-6 gap-y-4 px-5 py-5 sm:px-10 lg:grid-cols-4 lg:px-14">
          {meta.map(({ value, label }) => (
            <div key={label} className="flex min-w-0 items-baseline gap-3">
              <dt className="sr-only">{label}</dt>
              <dd
                className={`font-serif italic leading-tight text-accent-soft ${
                  value.length > 14
                    ? "break-words text-base sm:text-xl"
                    : "text-2xl"
                }`}
              >
                {value}
              </dd>
              <dd className="font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-faint">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
