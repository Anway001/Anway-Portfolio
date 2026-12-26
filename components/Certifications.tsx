import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-line">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading
          eyebrow="Certifications"
          index="07"
          title="Certifications"
          description="Formal training I have completed alongside project work — open a certificate to view it."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-line bg-ink-850 p-6 transition-colors hover:border-ink-600">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-ink-800 text-accent">
                  <Award size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-paper">{cert.title}</h3>
                <p className="mt-1 text-sm text-accent-soft">{cert.issuer}</p>
                {cert.date ? (
                  <p className="mt-1 font-mono text-xs text-faint">{cert.date}</p>
                ) : (
                  <p className="mt-1 font-mono text-xs text-faint">
                    Certificate
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {cert.note}
                </p>
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 self-start py-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-paper"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    View Certificate
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
