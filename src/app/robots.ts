import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

// Named explicitly (rather than relying on the default-allow rule alone) so intent to be
// crawled by AI answer engines and citation tools is unambiguous.
const AI_CRAWLER_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/dashboard", "/api"] },
      ...AI_CRAWLER_USER_AGENTS.map((userAgent) => ({
        userAgent,
        allow: "/pharma-logistics-ai-playbook",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
