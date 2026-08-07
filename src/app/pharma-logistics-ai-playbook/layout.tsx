import Link from "next/link";
import { SECTIONS, STANDALONE_PAGES } from "@/lib/playbook/manifest";

const BASE = "/pharma-logistics-ai-playbook";

export default function PlaybookLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href={BASE} className="text-lg font-semibold tracking-tight">
            Pharma Logistics AI Playbook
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
        <div className="mx-auto max-w-5xl px-6 py-6 text-xs text-neutral-500">
          Pharma Logistics AI Playbook — a knowledge base for AI-assisted pharma cold chain logistics.
        </div>
      </footer>
    </div>
  );
}
