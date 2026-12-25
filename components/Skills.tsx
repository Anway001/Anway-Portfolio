import { skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-ink-900/60">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading
          eyebrow="Technical Skills"
          index="02"
          title="What I Work With"
          description="Technologies I have used in coursework and personal projects — grouped by area, without inflated proficiency claims."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.06}>
              <article className="h-full rounded-xl border border-line bg-ink-850 p-6 transition-colors hover:border-ink-600">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line bg-ink-800 px-2.5 py-1.5 text-[13px] text-paper/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                {group.note ? (
                  <p className="mt-4 text-xs leading-relaxed text-faint">
                    {group.note}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
