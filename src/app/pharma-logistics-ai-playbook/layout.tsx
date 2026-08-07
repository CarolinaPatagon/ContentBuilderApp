import Link from "next/link";
import { SECTIONS, STANDALONE_PAGES, findSection } from "@/lib/playbook/manifest";
import { SITE_URL } from "@/lib/site-config";

const BASE = "/pharma-logistics-ai-playbook";
const SITE_TITLE = "Pharma Logistics AI Playbook";

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_TITLE,
  url: `${SITE_URL}${BASE}`,
  description: "A knowledge base documenting how AI is used in GDP/GxP-regulated pharma cold chain logistics.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_TITLE,
  url: `${SITE_URL}${BASE}`,
};

const roles = findSection("roles");
const workflows = findSection("workflows");
const featuredWorkflows = findSection("featured-workflows");
const prompts = findSection("prompts");
const governance = findSection("governance");

const footerColumns = [
  {
    heading: "Core Sections",
    links: [
      ...(roles?.items.map((item) => ({ label: item.title, href: `${BASE}/roles/${item.slug}` })) ?? []),
      { label: "Governance", href: `${BASE}/governance` },
      { label: "AI Landscape", href: `${BASE}/ai-landscape` },
      { label: "Stress Tests", href: `${BASE}/stress-tests` },
    ],
  },
  {
    heading: "Workflows",
    links: [
      ...(workflows?.items.map((item) => ({ label: item.title, href: `${BASE}/workflows/${item.slug}` })) ?? []),
      ...(featuredWorkflows?.items.map((item) => ({
        label: item.title,
        href: `${BASE}/featured-workflows/${item.slug}`,
      })) ?? []),
    ],
  },
  {
    heading: "Prompt Libraries",
    links: [
      { label: "AI Prompt Libraries", href: `${BASE}/prompts` },
      ...(prompts?.items.map((item) => ({ label: item.title, href: `${BASE}/prompts/${item.slug}` })) ?? []),
    ],
  },
  {
    heading: "Governance Resources",
    links: [
      { label: "AI Governance Framework", href: `${BASE}/governance` },
      ...(governance?.items.map((item) => ({ label: item.title, href: `${BASE}/governance/${item.slug}` })) ?? []),
    ],
  },
];

export default function PlaybookLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href={BASE} className="text-lg font-semibold tracking-tight">
            {SITE_TITLE}
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SECTIONS.map((section) => (
              <Link
                key={section.key}
                href={`${BASE}/${section.key}`}
                className="text-neutral-600 transition-colors hover:text-neutral-900"
              >
                {section.title}
              </Link>
            ))}
            {STANDALONE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`${BASE}/${page.slug}`}
                className="text-neutral-600 transition-colors hover:text-neutral-900"
              >
                {page.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">{children}</main>
      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {column.heading}
                </h2>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-neutral-600 hover:text-neutral-900">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-neutral-200">
          <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-neutral-500">
            {SITE_TITLE} — a knowledge base for AI-assisted pharma cold chain logistics.
          </div>
        </div>
      </footer>
    </div>
  );
}
