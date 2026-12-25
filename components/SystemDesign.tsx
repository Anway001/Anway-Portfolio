import { learningTopics } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Static SVG architecture sketch: client -> API -> services/cache/DB -> queues. */
function ArchitectureDiagram() {
  const box = "fill-[#10161f] stroke-[#28364a]";
  const label = "fill-[#e8eef4] font-sans";
  const sub = "fill-[#93a4b8] font-sans";
  const line = "stroke-[#28364a]";

  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label="Architecture diagram showing a client connecting through a load balancer to backend services, a cache, a database, and an asynchronous message queue."
      className="h-auto w-full"
    >
      {/* connectors */}
      <g strokeWidth="1.5" fill="none">
        <path d="M118 72 H196" className={line} />
        <path d="M118 150 H196" className={line} />
        <path d="M118 228 H196" className={line} />
        <path d="M314 66 V96" className={line} />
        <path d="M314 204 V234" className={line} />
        <path d="M314 150 H382" className={line} />
        <path d="M500 120 V150" className={line} />
        <path d="M500 180 V210" className={line} />
      </g>

      {/* clients */}
      <g>
        <rect x="18" y="52" width="100" height="40" rx="8" className={box} />
        <text x="68" y="77" textAnchor="middle" fontSize="13" className={label}>Web Client</text>
        <rect x="18" y="130" width="100" height="40" rx="8" className={box} />
        <text x="68" y="155" textAnchor="middle" fontSize="13" className={label}>Mobile App</text>
        <rect x="18" y="208" width="100" height="40" rx="8" className={box} />
        <text x="68" y="233" textAnchor="middle" fontSize="13" className={label}>API Consumer</text>
      </g>

      {/* load balancer */}
      <g>
        <rect x="196" y="118" width="118" height="64" rx="8" className={box} />
        <text x="255" y="145" textAnchor="middle" fontSize="13" className={label}>Load Balancer</text>
        <text x="255" y="164" textAnchor="middle" fontSize="10" className={sub}>distributes requests</text>
      </g>

      {/* services */}
      <g>
        <rect x="382" y="40" width="118" height="52" rx="8" className={box} />
        <text x="441" y="62" textAnchor="middle" fontSize="13" className={label}>API Services</text>
        <text x="441" y="79" textAnchor="middle" fontSize="10" className={sub}>auth · business logic</text>
        <rect x="382" y="208" width="118" height="52" rx="8" className={box} />
        <text x="441" y="230" textAnchor="middle" fontSize="13" className={label}>Workers</text>
        <text x="441" y="247" textAnchor="middle" fontSize="10" className={sub}>background jobs</text>
      </g>

      {/* cache / db / queue */}
      <g>
        <rect x="502" y="100" width="120" height="40" rx="8" className={box} />
        <circle cx="520" cy="120" r="4" fill="#6ea8fe" className="node-pulse" />
        <text x="566" y="125" textAnchor="middle" fontSize="13" className={label}>Cache</text>
        <rect x="502" y="150" width="120" height="40" rx="8" className={box} />
        <circle cx="520" cy="170" r="4" fill="#6ea8fe" className="node-pulse-delay" />
        <text x="566" y="175" textAnchor="middle" fontSize="13" className={label}>Database</text>
        <rect x="502" y="200" width="120" height="40" rx="8" className={box} />
        <text x="566" y="225" textAnchor="middle" fontSize="13" className={label}>Message Queue</text>
      </g>
    </svg>
  );
}

export default function SystemDesign() {
  return (
    <section id="learning" className="border-t border-line">
      <div className="mx-auto max-w-shell px-5 py-20 sm:px-10 lg:px-14 sm:py-24">
        <SectionHeading
          eyebrow="System Design & Learning"
          index="05"
          title="Understanding Systems Beyond Code"
          description="Alongside application development, I am actively learning system design and software architecture to understand how reliable, maintainable, and scalable applications are built."
        />

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="blueprint rounded-xl border border-line bg-ink-850 p-5 sm:p-7">
              <ArchitectureDiagram />
              <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                Client → Load Balancer → Services → Cache / Database / Queue
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <p className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
                Currently Learning
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                I&rsquo;m building my understanding of how applications are
                structured, how backend services communicate, and how reliable
                systems can be built — without claiming to have implemented
                large-scale distributed systems.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {learningTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-ink-850 px-3.5 py-3 text-sm text-paper/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
