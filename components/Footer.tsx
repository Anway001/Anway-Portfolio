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

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anway Kharsamble on GitHub"
              className="text-muted transition-colors hover:text-paper"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anway Kharsamble on LinkedIn"
              className="text-muted transition-colors hover:text-paper"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Anway Kharsamble"
              className="text-muted transition-colors hover:text-paper"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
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
