/**
 * SEO / marketing pages — publish gate (same pattern as legal.ts).
 *
 * A page exists only when published is true AND the fields that make
 * it non-doorway are present. MCP writes skip Studio validation, so
 * the adapter is the real gate.
 */
import type { Img } from './sanity';
import type { LegalBlock } from './legal';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSection {
  heading?: string;
  body: string;
}

export interface PageQuote {
  author: string;
  text: string;
  pull?: string;
  dateLabel?: string;
}

export interface RouteStop {
  name: string;
  note?: string;
  lat?: number;
  lng?: number;
  promoteSlug?: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface RelatedPage {
  section: 'things-to-do' | 'routes' | 'stays';
  slug: string;
  label?: string;
}

export interface MarketingPage {
  section: 'things-to-do' | 'routes' | 'stays';
  slug: string;
  title: string;
  description: string;
  pageTitle: string;
  eyebrow?: string;
  lede: string;
  sections: PageSection[];
  quickFacts: QuickFact[];
  /** Long-form guide, Portable Text. Headings render shifted down one level. */
  body: LegalBlock[];
  relatedPages: RelatedPage[];
  /** Optional editor-set labels; the component keeps a plain default. */
  quickFactsHeading?: string;
  relatedHeading?: string;
  /** schema.org serviceType for route pages, e.g. "Airport transfer". Omitted when blank. */
  serviceType?: string;
  /** Verified WGS84 coordinates; emitted as schema.org geo only when both exist. */
  geo?: { lat: number; lng: number };
  /** Sanity _updatedAt / _createdAt, ISO 8601 — feeds sitemap lastmod and Article dates. */
  updatedAt?: string;
  createdAt?: string;
  faqs: FaqItem[];
  quotes: PageQuote[];
  whatsappMessage: string;
  enquiryTopic: string;
  heroImage: Img | null;
  cardImage: Img | null;
  /** Carousel photographs for this page, in order. */
  gallery: Img[];
  routeStops: RouteStop[];
  /** Matches route.from on a route document for distance lookup. */
  routeRefFrom?: string;
  activityName?: string;
  stayKind?: string;
  alongTheWay?: string;
  blocker?: string;
}

export function marketingChildUrl(
  published: MarketingPage[],
  section: MarketingSection,
  slug: string,
): string | null {
  const hit = published.find((p) => p.section === section && p.slug === slug);
  return hit ? marketingPath(hit) : null;
}

/**
 * Homepage cards link to a page by its Sanity join key, never by a
 * name→slug table in code. An editor who publishes a new page and sets
 * `activityName` / `routeRefFrom` / `stayKind` gets the link with no
 * deploy. If two published pages share a key, the first by slug wins,
 * so only a topic's main page should set it.
 */
const childLink = (
  published: MarketingPage[],
  section: MarketingSection,
  match: (p: MarketingPage) => boolean,
): string | null => {
  const hit = published.find(
    (p) => p.section === section && p.slug !== 'hub' && match(p),
  );
  return hit ? marketingPath(hit) : null;
};

export function marketingActivityUrl(
  published: MarketingPage[],
  activityName: string,
): string | null {
  return childLink(published, 'things-to-do', (p) => p.activityName === activityName);
}

export function marketingRouteUrl(
  published: MarketingPage[],
  from: string,
): string | null {
  return childLink(published, 'routes', (p) => p.routeRefFrom === from);
}

export function marketingStayUrl(
  published: MarketingPage[],
  kind: string,
): string | null {
  return childLink(published, 'stays', (p) => p.stayKind === kind);
}

export type MarketingSection = MarketingPage['section'];

export function isMarketingPublished(p: {
  published?: boolean;
  slug?: string | null;
  section?: string | null;
  title?: string | null;
  description?: string | null;
  pageTitle?: string | null;
  lede?: string | null;
}): boolean {
  if (p?.published !== true) return false;
  if (!p.section || !p.slug) return false;
  if (!p.title?.trim() || !p.description?.trim() || !p.pageTitle?.trim()) return false;
  if (!p.lede?.trim()) return false;
  return true;
}

export function marketingPath(page: Pick<MarketingPage, 'section' | 'slug'>): string {
  if (page.slug === 'hub') return `/${page.section}`;
  return `/${page.section}/${page.slug}`;
}
