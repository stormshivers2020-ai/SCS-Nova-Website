/**
 * Canonical site strings + URL resolution for metadata, OG tags, and structured data.
 */

export const SITE_TITLE = "RAVEN: Continuity Remains — SCSNova";

export const SITE_DESCRIPTION =
  "Memory has a price. So does power. RAVEN: Continuity Remains, Book One by Storm Caurice Shivers. An SCSNova original novel.";

/** Public site origin for absolute URLs (set NEXT_PUBLIC_SITE_URL in production). */
export function siteMetadataBase(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return new URL(`${fromEnv}/`);
  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}/`);
  return new URL("http://localhost:3000/");
}
