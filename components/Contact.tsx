import {
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    Icon: Phone,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/anway-kharsamble001",
    href: profile.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Anway001",
    href: profile.github,
    Icon: Github,
    external: true,
  },
  ...(profile.leetcode
    ? [
        {
          label: "LeetCode",
          value: "leetcode.com/u/anwaykharsamble",
          href: profile.leetcode,
          Icon: Code2,
          external: true,
        },
      ]
    : []),
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-ink-900/60">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Let&rsquo;s Build Something Meaningful.
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">
              I&rsquo;m actively looking for opportunities in software
              development, backend engineering, and AI-related application
              development.
            </p>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">
              Have an opportunity, or an interesting problem to solve? If you
              are a recruiter, engineering professional, or someone working on
              an interesting product, I&rsquo;d love to connect.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Opportunity%20for%20Anway%20Kharsamble`}
                className="inline-flex items-center gap-2 rounded-md bg-accent-strong px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                <Mail size={16} aria-hidden="true" />
                Send an Email
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
              >
                <Linkedin size={16} aria-hidden="true" />
                Connect on LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
              >
                <Github size={16} aria-hidden="true" />
                View GitHub
              </a>
            </div>

            {/* Two resume variants, grouped so the primary download stays obvious. */}
            <div className="mt-6 rounded-xl border border-line bg-ink-850/70 p-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-faint">
                Resumes
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href={profile.resumePath}
                  download="anway-kharsamble-resume.pdf"
                  className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
                >
                  <Download size={15} aria-hidden="true" />
                  Download Resume
                  <span className="font-mono text-[11px] font-normal text-faint">
                    AI &amp; Backend · PDF
                  </span>
                </a>
                <a
                  href={profile.resumeWebPath}
                  download="anway-kharsamble-web-dev-resume.pdf"
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent"
                >
                  <Download size={15} aria-hidden="true" />
                  Web Dev Resume
                  <span className="font-mono text-[11px] font-normal text-faint">PDF</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-xl border border-line bg-ink-850">
              <h3 className="border-b border-line px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-faint">
                Reach me directly
              </h3>
              <ul className="divide-y divide-line">
                {channels.map(({ label, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-ink-800"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent transition-colors group-hover:border-accent/50">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-wide text-faint">
                          {label}
                        </span>
                        <span
                          className={`block break-all text-sm font-medium text-paper transition-colors group-hover:text-accent-soft ${
                            label === "Email"
                              ? "underline decoration-line underline-offset-4 group-hover:decoration-accent"
                              : ""
                          }`}
                        >
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line px-6 py-4 text-xs leading-relaxed text-faint">
                Based in {profile.location}. Prefer email for a response with
                context — I usually reply within a day.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
