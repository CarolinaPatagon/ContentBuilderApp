import type { MetadataRoute } from "next";
import { SECTIONS, STANDALONE_PAGES } from "@/lib/playbook/manifest";
import { getPageDates } from "@/lib/playbook/dates";
import { SITE_URL } from "@/lib/site-config";

const BASE = "/pharma-logistics-ai-playbook";

function lastModifiedFor(slugParts: string[]): Date | undefined {
  const dates = getPageDates(slugParts);
  return dates ? new Date(dates.modified) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}${BASE}`, lastModified: lastModifiedFor([]), changeFrequency: "weekly", priority: 1 },
  ];

  for (const page of STANDALONE_PAGES) {
    entries.push({
      url: `${SITE_URL}${BASE}/${page.slug}`,
      lastModified: lastModifiedFor([page.slug]),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const section of SECTIONS) {
    entries.push({
      url: `${SITE_URL}${BASE}/${section.key}`,
      lastModified: lastModifiedFor([section.key]),
      changeFrequency: "monthly",
      priority: 0.7,
    });
    for (const item of section.items) {
      entries.push({
        url: `${SITE_URL}${BASE}/${section.key}/${item.slug}`,
        lastModified: lastModifiedFor([section.key, item.slug]),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
