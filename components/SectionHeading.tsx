import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  index,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
}) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <div className="flex items-center gap-4">
        <p className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        {index ? (
          <span aria-hidden="true" className="shrink-0 font-serif text-2xl italic text-faint">
            {index}
          </span>
        ) : null}
      </div>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-paper sm:text-[2.6rem] sm:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
