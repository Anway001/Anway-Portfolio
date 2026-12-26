"use client";

import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Filter = "all" | ProjectCategory;

const filters: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All Projects" },
  { value: "ai", label: "AI & ML" },
  { value: "fullstack", label: "Backend & Full Stack" },
];

export default function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="border-t border-line">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading
          eyebrow="Featured Projects"
          index="03"
          title="Things I've Built"
          description="Two AI applications and two full-stack platforms — built end to end, from APIs and databases to the interface. Each card links to a full case study covering the problem, architecture, key decisions and challenges."
        />

        <Reveal>
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const isActive = active === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(filter.value)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-accent bg-accent-strong text-white"
                      : "border-line bg-ink-850 text-muted hover:border-ink-600 hover:text-paper"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal
              key={project.id}
              delay={(i % 3) * 0.07}
              className={
                project.id === "mockframe"
                  ? "h-full sm:col-span-2 xl:col-span-3"
                  : "h-full"
              }
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <p className="sr-only" role="status">
          Showing {visible.length} of {projects.length} projects.
        </p>
      </div>
    </section>
  );
}
