import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadMarkdownPage } from "@/lib/playbook/content";
import { findSection } from "@/lib/playbook/manifest";
import { getPageDates } from "@/lib/playbook/dates";
import { SITE_URL } from "@/lib/site-config";

const BASE = "/pharma-logistics-ai-playbook";
const SITE_TITLE = "Pharma Logistics AI Playbook";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slugParts = (await params).slug ?? [];
  const canonical = `${SITE_URL}${BASE}${slugParts.length ? `/${slugParts.join("/")}` : ""}`;
  const page = loadMarkdownPage(slugParts);
  if (page) {
    const title = slugParts.length === 0 ? page.title : `${page.title} | ${SITE_TITLE}`;
    return {
      title,
      description: page.descriptionText || undefined,
      alternates: { canonical },
      openGraph: {
        title,
        description: page.descriptionText || undefined,
        url: canonical,
        siteName: SITE_TITLE,
        type: "article",
      },
      twitter: { card: "summary", title, description: page.descriptionText || undefined },
    };
  }
  const section = slugParts.length === 1 ? findSection(slugParts[0]) : undefined;
  if (section) {
    const title = `${section.title} | ${SITE_TITLE}`;
    return {
      title,
      description: section.description,
      alternates: { canonical },
      openGraph: { title, description: section.description, url: canonical, siteName: SITE_TITLE, type: "website" },
      twitter: { card: "summary", title, description: section.description },
    };
  }
  return { title: SITE_TITLE };
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function breadcrumbJsonLd(crumbs: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${SITE_URL}${crumb.href}` } : {}),
    })),
  };
}

function Breadcrumbs({ crumbs }: { crumbs: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500">
      {crumbs.map((crumb, index) => (
        <span key={`${crumb.label}-${index}`}>
          {index > 0 && <span className="mx-2">/</span>}
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-neutral-900">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-neutral-900">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default async function PlaybookPage({ params }: Props) {
  const slugParts = (await params).slug ?? [];
  const page = loadMarkdownPage(slugParts);

  if (page) {
    const section = slugParts.length === 2 ? findSection(slugParts[0]) : undefined;
    const crumbs: { label: string; href?: string }[] = [{ label: "Home", href: BASE }];
    if (section) crumbs.push({ label: section.title, href: `${BASE}/${section.key}` });
    crumbs.push({ label: page.title });
    const canonical = `${SITE_URL}${BASE}${slugParts.length ? `/${slugParts.join("/")}` : ""}`;
    const dates = getPageDates(slugParts);

    return (
      <article>
        {slugParts.length > 0 && (
          <JsonLd data={breadcrumbJsonLd(crumbs)} />
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: page.title,
            description: page.descriptionText || undefined,
            url: canonical,
            inLanguage: "en",
            isPartOf: { "@type": "WebSite", name: SITE_TITLE, url: `${SITE_URL}${BASE}` },
            ...(dates ? { datePublished: dates.created, dateModified: dates.modified } : {}),
          }}
        />
        <Breadcrumbs crumbs={crumbs} />
        <div
          className="prose prose-neutral max-w-none"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
        {dates && (
          <p className="mt-10 border-t border-neutral-200 pt-4 text-xs text-neutral-400">
            Last updated {new Date(dates.modified).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        )}
      </article>
    );
  }

  const section = slugParts.length === 1 ? findSection(slugParts[0]) : undefined;
  if (section) {
    return (
      <article>
        <JsonLd data={breadcrumbJsonLd([{ label: "Home", href: BASE }, { label: section.title }])} />
        <Breadcrumbs crumbs={[{ label: "Home", href: BASE }, { label: section.title }]} />
        <h1 className="mb-3 text-3xl font-semibold tracking-tight">{section.title}</h1>
        <p className="mb-8 text-neutral-600">{section.description}</p>
        <ul className="space-y-3">
          {section.items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`${BASE}/${section.key}/${item.slug}`}
                className="font-medium text-blue-700 hover:underline"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </article>
    );
  }

  notFound();
}
