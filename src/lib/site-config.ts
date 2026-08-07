const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;

/**
 * Base URL for canonical links, JSON-LD, sitemap.xml, and llms.txt.
 * Set NEXT_PUBLIC_SITE_URL to the real production domain before deploying —
 * without it, canonical/OG/sitemap URLs fall back to the Vercel preview URL
 * (if present) or a placeholder, neither of which is correct for production.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "https://example.com").replace(/\/$/, "");
