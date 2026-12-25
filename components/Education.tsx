import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="border-t border-line bg-ink-900/60">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading eyebrow="Education" title="Education" index="06" />

        <Reveal>
          <article className="max-w-3xl rounded-xl border border-line bg-ink-850 p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-paper">
                  {education.degree}
                </h3>
                <p className="mt-1.5 text-accent-soft">{education.institution}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-faint">
                  Graduated · {education.graduation} · CGPA {education.cgpa}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {education.description}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
