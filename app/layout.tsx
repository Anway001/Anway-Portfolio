import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Anway Kharsamble | Backend Developer & AI/ML Enthusiast";
const description =
  "Explore the portfolio of Anway Kharsamble, a 2026 Computer Engineering graduate building backend systems, full-stack applications, and AI-powered projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Anway Kharsamble",
    "Anway Kharsamble Portfolio",
    "Anway Kharsamble Backend Developer",
    "Anway Kharsamble AI ML",
    "Anway Kharsamble Software Engineer",
    "Backend Developer",
    "AI/ML Enthusiast",
    "Node.js Developer",
    "Python Developer",
    "Full Stack Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Anway Kharsamble", url: siteUrl }],
  creator: "Anway Kharsamble",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Anway Kharsamble — Portfolio",
    title,
    description,
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Anway Kharsamble — Backend Developer and AI/ML Enthusiast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-cover.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e13",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anway Kharsamble",
  url: siteUrl,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  jobTitle: "Backend Developer | AI/ML Enthusiast | Full Stack Developer",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Virar",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "St. John College of Engineering and Management, Palghar",
  },
  knowsAbout: [
    "Backend Engineering",
    "Node.js",
    "Express.js",
    "REST APIs",
    "MongoDB",
    "React",
    "Next.js",
    "Python",
    "Artificial Intelligence",
    "Machine Learning",
    "Large Language Models",
    "System Design",
  ],
  sameAs: [profile.github, profile.linkedin, profile.leetcode, profile.naukri].filter(
    Boolean,
  ),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="blueprint bg-ink-950 font-sans text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
