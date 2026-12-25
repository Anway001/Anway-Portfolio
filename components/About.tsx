import { GraduationCap, MapPin } from "lucide-react";
import { aboutParagraphs, profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading eyebrow="About" title="A Little About Me" index="01" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              <div className="rounded-xl border border-line bg-ink-850 p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                    <GraduationCap size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-paper">
                      B.E. Computer Engineering
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      St. John College of Engineering and Management, Palghar
                    </p>
                    <p className="mt-1 font-mono text-xs text-faint">
                      Class of {profile.graduationYear}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-ink-850 p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-paper">Based in India</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-ink-850 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
                  Currently focused on
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li>Backend engineering fundamentals</li>
                  <li>AI/ML application development</li>
                  <li>Software architecture &amp; system design</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
