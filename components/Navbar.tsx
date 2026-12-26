"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";

/**
 * `linkPrefix` lets the same navbar work on the homepage (hash links)
 * and on sub-pages such as project case studies ("/#about").
 */
export default function Navbar({ linkPrefix = "" }: { linkPrefix?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkFor = (hash: string) => `${linkPrefix}${hash}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-ink-950/90 backdrop-blur-md"
          : "border-transparent bg-ink-950/40 backdrop-blur-sm"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-shell items-center justify-between px-5 sm:px-10 lg:px-14"
      >
        <a
          href={linkFor("#home")}
          className="flex items-center gap-3"
          aria-label="Anway Kharsamble — back to top"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 font-mono text-xs font-bold tracking-wide text-paper"
          >
            {profile.monogram}
          </span>
          <span className="hidden text-sm font-medium text-paper sm:block">
            Anway Kharsamble
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={linkFor(item.href)}
              className="text-sm text-muted transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="anway-kharsamble-resume.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-4 py-2 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
          >
            <Download size={15} aria-hidden="true" />
            Resume
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border border-ink-600 bg-ink-800 text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ink-900 px-5 pb-6 pt-2 lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={linkFor(item.href)}
              onClick={() => setOpen(false)}
              className="block border-b border-line/60 py-3 text-[15px] text-paper last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download="anway-kharsamble-resume.pdf"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent-strong px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Download size={15} aria-hidden="true" />
            Download Resume
          </a>
        </div>
      ) : null}
    </header>
  );
}
