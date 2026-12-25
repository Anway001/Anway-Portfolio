import Image from "next/image";
import { Check, ExternalLink, Github, Server } from "lucide-react";
import type { Project } from "@/data/portfolio";

function ComingSoon() {
  return (
    <span
      className="inline-flex cursor-not-allowed items-center gap-2 text-sm text-faint"
      aria-disabled="true"
      title="Link will be added once the project is published"
    >
      Coming Soon
    </span>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const featured = project.id === "mockframe";
  const visibleFeatures = featured ? project.features : project.features.slice(0, 4);
  const hiddenCount = project.features.length - visibleFeatures.length;
  return (
    <article
      className={`group flex h-full overflow-hidden rounded-xl border border-line bg-ink-850 transition-colors hover:border-ink-600 ${
        featured ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div
        className={
          featured
            ? "relative aspect-[16/9] shrink-0 overflow-hidden border-b border-line bg-ink-800 md:aspect-auto md:min-h-[280px] md:w-[46%] md:border-b-0 md:border-r"
            : "relative aspect-[16/9] overflow-hidden border-b border-line bg-ink-800"
        }
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            project.imageFit === "contain" ? "object-contain" : "object-cover"
          }`}
        />
        {project.badges?.length ? (
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-ink-950/85 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-soft backdrop-blur-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
          {project.index} · {project.categoryLabel}
        </p>
        <h3 className="mt-1.5 text-[17px] font-semibold leading-snug text-paper">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul
          className={
            featured
              ? "mt-3.5 grid gap-x-5 gap-y-1.5 sm:grid-cols-2"
              : "mt-3.5 space-y-1.5"
          }
        >
          {visibleFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-[12.5px] leading-snug text-muted"
            >
              <Check
                size={14}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-accent"
              />
              {feature}
            </li>
          ))}
        </ul>
        {hiddenCount > 0 ? (
          <p className="mt-2 font-mono text-[11px] text-faint">
            + {hiddenCount} more features on GitHub
          </p>
        ) : null}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded border border-line bg-ink-800 px-2 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-paper"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <ComingSoon />
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-paper"
            >
              <Github size={15} aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <ComingSoon />
          )}
          {project.backend ? (
            <a
              href={project.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-paper"
            >
              <Server size={15} aria-hidden="true" />
              Backend
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
