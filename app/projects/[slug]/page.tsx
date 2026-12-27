import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  ExternalLink,
  Github,
  Lightbulb,
  Server,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { caseStudies } from "@/data/caseStudies";
import { profile, projects, type Project } from "@/data/portfolio";
import { siteName, siteUrl } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.id === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const study = caseStudies[project.id];
  const path = `/projects/${project.id}`;
  const ogImage = {
    url: "/images/og-cover.png",
    width: 1200,
    height: 630,
    alt: "Anway Kharsamble — Backend Developer and AI/ML Enthusiast",
  };

  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: `${siteUrl}${path}`,
      siteName,
      title: study.metaTitle,
      description: study.metaDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: study.metaTitle,
      description: study.metaDescription,
      images: [ogImage.url],
    },
  };
}

function CaseSection({
  id,
  eyebrow,
  index,
  title,
  tinted = false,
  children,
}: {
  id: string;
  eyebrow: string;
  index: string;
  title: string;
  tinted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-line ${tinted ? "bg-ink-900/50" : ""}`}
    >
      <div className="mx-auto max-w-shell px-5 py-12 sm:px-10 sm:py-14 lg:px-14">
        <div className="flex items-center gap-4">
          <p className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span
            aria-hidden="true"
            className="shrink-0 font-serif text-2xl italic text-faint"
          >
            {index}
          </span>
        </div>
        <h2
          id={`${id}-heading`}
          className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-paper sm:text-[2.4rem] sm:leading-[1.1]"
        >
          {title}
        </h2>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const study = caseStudies[project.id];
  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const nextStudy = caseStudies[nextProject.id];
  const links = [
    project.liveDemo ? { label: "Live Demo", href: project.liveDemo } : null,
    project.github ? { label: "Source Code", href: project.github } : null,
    project.backend ? { label: "Backend API", href: project.backend } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteUrl}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${siteUrl}/projects/${project.id}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        headline: `${project.name} — ${study.tagline}`,
        description: study.metaDescription,
        url: `${siteUrl}/projects/${project.id}`,
        image: `${siteUrl}${project.image}`,
        author: { "@type": "Person", name: profile.name, url: `${siteUrl}/` },
        keywords: project.technologies.join(", "),
        sameAs: links.map((link) => link.href),
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ],
  };

  return (
    <>
      <Navbar linkPrefix="/" />
      <main id="main" className="pt-16 [overflow-wrap:anywhere]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Case-study header */}
        <section className="hero-backdrop relative overflow-hidden border-b border-line">
          <div className="mx-auto max-w-shell px-5 pb-14 pt-10 sm:px-10 sm:pb-16 sm:pt-12 lg:px-14 lg:pt-16">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-faint">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center py-1 transition-colors hover:text-accent-soft"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/#projects"
                    className="inline-flex items-center py-1 transition-colors hover:text-accent-soft"
                  >
                    Projects
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-muted">
                  {project.name}
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  {project.index} · {project.categoryLabel}
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-paper sm:text-5xl lg:text-[3.6rem] lg:leading-[1.02]">
                  {project.name}
                </h1>
                <p className="mt-2 font-serif text-2xl italic leading-tight text-accent-soft sm:text-3xl">
                  {study.tagline}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/85 sm:text-lg">
                  {study.summary}
                </p>

                {project.statusLabel ? (
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-ink-850 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-soft">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {project.statusLabel}
                  </p>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-accent-strong px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      View Live Demo
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
                    >
                      <Github size={16} aria-hidden="true" />
                      Source Code
                    </a>
                  ) : null}
                  {project.backend ? (
                    <a
                      href={project.backend}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-accent-soft"
                    >
                      <Server size={16} aria-hidden="true" />
                      Backend API
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-ink-850 p-2 shadow-2xl shadow-black/40">
                <div
                  className={`relative w-full overflow-hidden rounded-lg bg-ink-900 ${
                    project.imageFit === "contain" ? "aspect-[4/5]" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority
                    unoptimized
                    className={
                      project.imageFit === "contain" ? "object-contain" : "object-cover"
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <CaseSection id="problem" eyebrow="Problem" index="01" title="The Problem">
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {study.problem}
          </p>
        </CaseSection>

        <CaseSection
          id="solution"
          eyebrow="Solution"
          index="02"
          title="The Solution"
          tinted
        >
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {study.solution}
          </p>
        </CaseSection>

        <CaseSection
          id="architecture"
          eyebrow="Architecture"
          index="03"
          title="How It Is Built"
        >
          <ol className="grid gap-4 md:grid-cols-2">
            {study.architecture.map((layer, i) => (
              <li
                key={layer.title}
                className="rounded-xl border border-line bg-ink-850 p-5 transition-colors hover:border-ink-600"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl italic leading-none text-accent-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-semibold text-paper">
                    {layer.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {layer.detail}
                </p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          id="technologies"
          eyebrow="Technologies"
          index="04"
          title="Stack and Tools"
          tinted
        >
          <div className="grid gap-4 md:grid-cols-3">
            {study.technologyGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-line bg-ink-850 p-5"
              >
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">
                  {group.label}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-line bg-ink-800 px-2.5 py-1 font-mono text-[11.5px] text-paper/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="decisions"
          eyebrow="Engineering Decisions"
          index="05"
          title="Key Backend Engineering Decisions"
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {study.decisions.map((decision) => (
              <li
                key={decision.title}
                className="rounded-xl border border-line bg-ink-850 p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                    <Lightbulb size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-snug text-paper">
                      {decision.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {decision.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection
          id="challenges"
          eyebrow="Challenges & Fixes"
          index="06"
          title="Technical Challenges and How I Solved Them"
          tinted
        >
          <ol className="space-y-4">
            {study.challenges.map((item) => (
              <li
                key={item.challenge}
                className="overflow-hidden rounded-xl border border-line bg-ink-850"
              >
                <div className="grid gap-px bg-line md:grid-cols-2">
                  <div className="bg-ink-850 p-5">
                    <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-200/80">
                      <TriangleAlert size={14} aria-hidden="true" />
                      Challenge
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.challenge}
                    </p>
                  </div>
                  <div className="bg-ink-900/60 p-5">
                    <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                      <Wrench size={14} aria-hidden="true" />
                      Fix
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-paper/90">
                      {item.fix}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          id="contribution"
          eyebrow="Contribution"
          index="07"
          title="My Contribution"
        >
          <ul className="max-w-3xl space-y-3.5">
            {study.contribution.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CircleCheck
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent"
                />
                <span className="leading-relaxed text-muted">{point}</span>
              </li>
            ))}
          </ul>
        </CaseSection>

        {/* Links + next project */}
        <section
          aria-labelledby="project-links-heading"
          className="border-t border-line bg-ink-900/50"
        >
          <div className="mx-auto max-w-shell px-5 py-12 sm:px-10 sm:py-14 lg:px-14">
            <div className="flex flex-col gap-6 rounded-xl border border-line bg-ink-850 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Project Links
                </p>
                <h2
                  id="project-links-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-paper"
                >
                  Explore {project.name}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  Read the code, try the deployed app, or get in touch if you
                  would like to discuss the engineering behind it.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
                  >
                    {link.label === "Source Code" ? (
                      <Github size={15} aria-hidden="true" />
                    ) : link.label === "Backend API" ? (
                      <Server size={15} aria-hidden="true" />
                    ) : (
                      <ExternalLink size={15} aria-hidden="true" />
                    )}
                    {link.label}
                  </a>
                ))}
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `${project.name} — question about your project`,
                  )}`}
                  className="inline-flex items-center gap-2 rounded-md bg-accent-strong px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
                >
                  Discuss this project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <nav
              aria-label="Project navigation"
              className="mt-8 flex flex-wrap items-center justify-between gap-4"
            >
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 py-1.5 text-sm font-medium text-muted transition-colors hover:text-paper"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                All projects
              </Link>
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 py-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-paper"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                  Next project
                </span>
                {nextProject.name}
                <span className="text-faint">· {nextStudy.tagline}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
