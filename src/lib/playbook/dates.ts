import datesJson from "./dates.generated.json";

export interface PageDates {
  created: string;
  modified: string;
}

const DATES = datesJson as Record<string, PageDates>;

/** Real git-history dates for a page (never fabricated) — null if the page has no history yet
 * (e.g. it was added in an uncommitted change since the dates file was last regenerated). */
export function getPageDates(slugParts: string[]): PageDates | null {
  return DATES[slugParts.join("/")] ?? null;
}
