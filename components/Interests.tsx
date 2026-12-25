import { Bot, Layers, Server } from "lucide-react";
import { careerRoles, interests } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = [Server, Bot, Layers];

export default function Interests() {
  return (
    <section id="interests" className="border-t border-line bg-ink-900/60">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading
          eyebrow="Engineering Interests"
          index="04"
          title="Where I'm Heading"
          description="The directions I am actively building towards — areas I enjoy, learn about through projects, and want to grow into professionally. These are interests and career directions, not claims of expert-level proficiency."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {interests.map((interest, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={interest.title} delay={i * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-xl border border-line bg-ink-850 p-6 transition-colors hover:border-ink-600">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-paper">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {interest.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {interest.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded border border-line bg-ink-800 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-xl border border-line bg-ink-850 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-paper">My Career Direction</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
              I&rsquo;m actively looking for opportunities where I can apply my
              current development skills, contribute to real-world software
              products, and grow as an engineer — open to learning, collaborating
              with engineering teams, solving practical problems, and taking
              ownership of meaningful development work. I&rsquo;m particularly
              interested in:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {careerRoles.map((role) => (
                <li
                  key={role}
                  className="rounded-full border border-ink-600 bg-ink-800 px-3.5 py-1.5 text-sm text-paper/90"
                >
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
