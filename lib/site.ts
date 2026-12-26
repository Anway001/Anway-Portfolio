/**
 * Canonical production URL (no trailing slash).
 * Override with NEXT_PUBLIC_SITE_URL in Vercel / local env if the domain changes.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://anway-portfolio.vercel.app"
).replace(/\/+$/, "");

export const siteName = "Anway Kharsamble — Portfolio";
