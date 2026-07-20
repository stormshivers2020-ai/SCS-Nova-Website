/**
 * Canonical site strings + URL resolution for metadata, OG tags, and structured data.
 */

export const SITE_TITLE = "SCS Nova";

export const SITE_DESCRIPTION =
  "Maryland studio building websites, brand systems, and operational tools — including Cauris, B-Cauris, RangeOS™, and DashboardOS. Guided demos available; contact the team directly.";

/** Public site origin for absolute URLs (set NEXT_PUBLIC_SITE_URL in production). */
export function siteMetadataBase(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return new URL(`${fromEnv}/`);
  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}/`);
  return new URL("http://localhost:3000/");
}
