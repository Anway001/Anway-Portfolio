import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { siteName, siteUrl } from "@/lib/site";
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
const description = profile.metaDescription;
const ogImage = {
  url: "/images/og-cover.png",
  width: 1200,
  height: 630,
  alt: "Anway Kharsamble — Backend Developer and AI/ML Enthusiast",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s",
  },
  description,
  applicationName: siteName,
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
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${siteUrl}/`,
    siteName,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d18",
};

const sameAs = [profile.github, profile.linkedin, profile.leetcode, profile.naukri].filter(
  (value): value is string => Boolean(value),
);

const personJsonLd = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/og-cover.png`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  jobTitle: profile.role,
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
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
    "Mongoose",
    "React",
    "Next.js",
    "Python",
    "Flask",
    "Artificial Intelligence",
    "Machine Learning",
    "Large Language Models",
    "System Design",
  ],
  sameAs,
};

const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: siteName,
  description,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#person` },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [personJsonLd, websiteJsonLd],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-ink-950 font-sans text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
