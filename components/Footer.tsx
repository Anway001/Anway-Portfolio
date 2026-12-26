import { Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-shell px-5 py-10 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-medium text-paper">{profile.name}</p>
            <p className="mt-1 font-mono text-xs text-faint">{profile.role}</p>
          </div>

          {/* Absolute hash links keep the footer navigation working on project pages too. */}
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={`/${item.href}`}
                className="inline-block py-1 text-sm text-muted transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md py-1 text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent"
            >
              <Mail size={15} aria-hidden="true" />
              {profile.email}
            </a>
            <div className="flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anway Kharsamble on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink-800 hover:text-paper"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anway Kharsamble on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink-800 hover:text-paper"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none mt-10 select-none overflow-hidden">
          <p className="whitespace-nowrap text-center font-serif text-[11.5vw] italic leading-[0.85] text-white/[0.055]">
            Anway Kharsamble
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
