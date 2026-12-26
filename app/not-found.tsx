import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="hero-backdrop flex min-h-[70vh] items-center pt-16">
        <div className="mx-auto w-full max-w-shell px-5 py-20 sm:px-10 lg:px-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            404
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
            This page went off the grid.
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            The page you are looking for does not exist or may have moved. Head
            back to the portfolio to browse projects, read the case studies, or
            find my contact details.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-accent-strong px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:text-accent-soft"
            >
              View projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
