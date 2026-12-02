/**
 * THE CONTENT ADAPTER
 *
 * Components import from here and nowhere else. This file is now a
 * single GROQ query returning the same shapes the local TypeScript
 * modules returned — and not one component changed.
 *
 * That was the whole point of the async boundary: the swap was a
 * one-file job.
 *
 * What still lives in code, deliberately:
 *   - confirmed.ts  the guard itself
 *   - copy.ts       section headings and WhatsApp message templates
 *   - site.ts       whatsappLink()/telLink(), which DERIVE from data
 * Copy moves to Sanity in a later phase; moving it now would silently
 * do nothing in three components that still hardcode their strings.
 */
import { client } from './sanity';
import { toImg, type Img } from './sanity';
import { CONTENT_QUERY } from './query';
import { regionImages, irshadPhotos } from './region';
import { narrowConfirmed, narrowDistance, narrowAssurance } from './narrow';
import { isPublished, type LegalPage, type LegalBlock } from './legal';
import {
  isMarketingPublished,
  marketingActivityUrl,
  marketingRouteUrl,
  marketingStayUrl,
  type MarketingPage,
  type MarketingSection,
} from './marketing';
import { whatsappLink, telLink, WA_DEFAULT, siteLinks } from './site';
import { carImageNote } from './images';
import { staysBeforeYouBook, staysDisclosure } from './stays';
import { soloFallback } from './assurances';
import { outstation } from './routes';
import { slabs, extras, pricingNote } from './packages';
import { nav, hero, sections, waMessages } from './copy';
import type { Confirmed } from './confirmed';
import type { Vehicle } from './vehicles';
import type { Activity } from './activities';
import type { Stay } from './stays';
import type { Route } from './routes';
import type { Assurance } from './assurances';

/**
 * The resolved content, cached as a PROMISE.
 *
 * Thirteen call sites await getContent() independently. Caching the
 * promise rather than the resolved value is what collapses them into
 * one request: Astro renders concurrently, so a cache written only
 * after the first fetch RESOLVES would let every caller miss and fire
 * its own query before the first one lands.
 */
let cache: Promise<ContentShape> | null = null;

export function getContent(): Promise<ContentShape> {
  cache ??= loadContent();
  return cache;
}

/** Drops the cache. For scripts needing a second read; never a component. */
export function __resetContentCache(): void {
  cache = null;
}

/** First non-null image, as the shape components already take. */
function firstImg(photos: unknown[] | null | undefined, alt = ''): Img | null {
  for (const p of photos ?? []) {
    const i = toImg(p as never, alt);
    if (i) return i;
  }
  return null;
}

function allImgs(photos: unknown[] | null | undefined): Img[] {
  return (photos ?? []).map((p) => toImg(p as never)).filter((i): i is Img => i !== null);
}

function dedupePageQuotes(quotes: MarketingPage['quotes']) {
  const seen = new Set<string>();
  return quotes.filter((q) => {
    const key = q.text.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Writes what the build actually fetched to .astro/, so the validators
 * check the content that SHIPPED rather than re-reading a source file
 * that may no longer be what renders. .astro/ is gitignored and never
 * deployed.
 */
async function snapshot(content: unknown) {
  if (!import.meta.env.PROD) return;
  try {
    const { writeFileSync, mkdirSync } = await import('node:fs');
    mkdirSync('.astro', { recursive: true });
    writeFileSync('.astro/content-snapshot.json', JSON.stringify(content, null, 2));
  } catch {
    // Never fail a build over the snapshot; the validators will notice
    // its absence and fail loudly there instead.
  }
}

async function loadContent() {
  const [raw, images, irshad] = await Promise.all([
    client.fetch(CONTENT_QUERY),
    regionImages(),
    irshadPhotos(),
  ]);

  if (!raw?.settings) {
    throw new Error(
      'Sanity returned no siteSettings. Either the singleton is missing ' +
        '(documentId "siteSettings") or the dataset is unreachable.',
    );
  }

  /**
   * The page title, meta description and all three OG card strings
   * are read straight off this block, so an absent one is a broken
   * build — not a page that quietly renders `undefined` into a
   * <title> and the social preview.
   *
   * Typed rather than left as the query's `any`: these five strings
   * have five call sites between index.astro and og.astro, and an
   * untyped block means a misspelt key fails silently at runtime.
   */
  const SEO_FIELDS = [
    'title',
    'description',
    'ogTitle',
    'ogSubtitle',
    'ogPlace',
  ] as const;
  type Seo = Record<(typeof SEO_FIELDS)[number], string>;

  for (const k of SEO_FIELDS) {
    if (!raw.settings.seo?.[k]) {
      throw new Error(
        `siteSettings.seo.${k} is empty. It is rendered into the page ` +
          'head or the OG card, so the build cannot proceed without it.',
      );
    }
  }
  const seo = raw.settings.seo as Seo;

  const s = raw.settings;

  /**
   * Annotated, not inferred. `raw` is the query's `any`, so spreading
   * it produces an `any` object — which silently erased the typing on
   * `seo` below and let `site.seo.ogSubtitel` typecheck. Naming the
   * fields the page actually reads restores the check on them; the
   * remaining Sanity fields still pass through untyped.
   */
  const site: Record<string, any> & {
    seo: Seo;
    phone: string;
    whatsapp: Confirmed<string>;
    hours: Confirmed<string>;
    paymentMethods: Confirmed<string>;
    google: Record<string, any> & {
      rating: number;
      reviewCount: number;
      reviewCountLabel: string;
    };
  } = {
    ...s,
    seo,
    google: {
      ...s.google,
      /**
       * The review count only ever goes up, and we have no Places API
       * to read it live — so every render says "160+", not "160". The
       * stored number stays exact; the "+" is added once, here, and
       * read by every call site. A count that has grown past the
       * stored figure then understates rather than overclaims.
       */
      reviewCountLabel: `${s.google.reviewCount}+`,
    },
    whatsapp: narrowConfirmed<string>(s.whatsapp, 'site.whatsapp'),
    hours: narrowConfirmed<string>(s.hours, 'site.hours'),
    paymentMethods: narrowConfirmed<string>(s.paymentMethods, 'site.paymentMethods'),
  };

  const vehicles: (Vehicle & { photos: Img[] })[] = (raw.vehicles ?? []).map(
    (v: never) => ({
      ...(v as object),
      photos: allImgs((v as { photos?: unknown[] }).photos),
    }),
  ) as never;

  const activities: (Activity & { photos: Img[] })[] = (raw.activities ?? []).map(
    (a: never) => ({
      ...(a as object),
      photos: allImgs((a as { photos?: unknown[] }).photos),
    }),
  ) as never;

  const homeActivities: (Activity & { photos: Img[] })[] = (raw.homeActivities ?? []).map(
    (a: never) => ({
      ...(a as object),
      photos: allImgs((a as { photos?: unknown[] }).photos),
    }),
  ) as never;

  const stays: (Stay & { photos: Img[] })[] = (raw.stays ?? []).map((st: never) => ({
    ...(st as object),
    photos: allImgs((st as { photos?: unknown[] }).photos),
  })) as never;

  const routes: Route[] = (raw.routes ?? []).map((r: never, i: number) => {
    const row = r as { from: string; distance: unknown };
    return {
      ...(row as object),
      distance: narrowDistance(row.distance as never, `routes[${i}] ${row.from}`),
    };
  }) as never;

  interface Review {
    author: string;
    rating: number;
    date: string;
    dateLabel: string;
    text: string;
    role: string;
    pull?: string;
    featured?: boolean;
  }
  const reviews: Review[] = raw.reviews ?? [];
  const featuredReview = reviews.find((r) => r.featured) ?? reviews[0];

  const assurances: Confirmed<Assurance>[] = (raw.assurances ?? []).map(
    (row: never, i: number) => {
      const a = row as { title?: string; body?: string; fact: unknown };
      return narrowAssurance(
        { title: a.title, body: a.body, fact: a.fact as never },
        `assurances[${i}]`,
      );
    },
  );

  /**
   * Legal pages, filtered to the PUBLISHED ones here and only here.
   *
   * The gate belongs at the boundary, exactly as narrowConfirmed does
   * it: a component that forgets to check is a component that renders
   * a footer link to an empty page. getStaticPaths and Footer.astro
   * both read this array, neither can see an unpublished page, so they
   * cannot disagree.
   *
   * Fails CLOSED — a malformed document is dropped, never rendered.
   * That matters because MCP writes skip Studio validation, so this,
   * not the Studio, is the real gate. A reference to a deleted
   * document dereferences to `null`, hence the null guard.
   */
  const legalPages: LegalPage[] = ((raw.legalPages ?? []) as unknown[])
    .filter((p): p is LegalPage => p != null && isPublished(p as LegalPage))
    .map((p) => ({
      title: p.title,
      slug: p.slug,
      description: p.description,
      effectiveDate: p.effectiveDate ?? null,
      body: p.body as LegalBlock[],
    }));

  const marketingRows = (raw.marketingPages ?? []) as unknown[];

  const marketingPublished: MarketingPage[] = marketingRows
    .filter(
      (row): row is Record<string, unknown> =>
        row != null && isMarketingPublished(row as never),
    )
    .map((row) => ({
      section: row.section as MarketingSection,
      slug: String(row.slug),
      title: String(row.title),
      description: String(row.description),
      pageTitle: String(row.pageTitle),
      eyebrow: row.eyebrow ? String(row.eyebrow) : undefined,
      lede: String(row.lede),
      sections: ((row.sections ?? []) as { heading?: string; body: string }[]).map(
        (s) => ({
          heading: s.heading,
          body: s.body,
        }),
      ),
      quickFacts: ((row.quickFacts ?? []) as { label?: string; value?: string }[])
        .filter((f) => f?.label?.trim() && f?.value?.trim())
        .map((f) => ({ label: String(f.label), value: String(f.value) })),
      body: ((Array.isArray(row.body) ? row.body : []) as LegalBlock[])
        .map((b) =>
          b._type === 'imageWithMeta' ? { ...b, img: toImg(b as never) ?? undefined } : b,
        )
        // An inline image with no asset has nothing to render.
        .filter((b) => b._type !== 'imageWithMeta' || b.img),
      relatedPages: ((row.relatedPages ?? []) as MarketingPage['relatedPages']).filter(
        (r) => r?.section && r?.slug,
      ),
      quickFactsHeading: row.quickFactsHeading
        ? String(row.quickFactsHeading)
        : undefined,
      relatedHeading: row.relatedHeading ? String(row.relatedHeading) : undefined,
      serviceType: row.serviceType ? String(row.serviceType) : undefined,
      geo:
        typeof (row.geo as { lat?: unknown } | null)?.lat === 'number' &&
        typeof (row.geo as { lng?: unknown } | null)?.lng === 'number'
          ? (row.geo as { lat: number; lng: number })
          : undefined,
      updatedAt: row.updatedAt ? String(row.updatedAt) : undefined,
      createdAt: row.createdAt ? String(row.createdAt) : undefined,
      faqs: ((row.faqs ?? []) as { question: string; answer: string }[]).filter(
        (f) => f.question?.trim() && f.answer?.trim(),
      ),
      quotes: dedupePageQuotes(
        ((row.quotes ?? []) as MarketingPage['quotes']).filter(
          (q) => q.author?.trim() && q.text?.trim(),
        ),
      ),
      whatsappMessage: String(row.whatsappMessage ?? waMessages.default),
      enquiryTopic: String(row.enquiryTopic ?? 'Dandeli trip'),
      heroImage: toImg(row.heroImage as never),
      cardImage: toImg(row.cardImage as never) ?? toImg(row.heroImage as never),
      gallery: allImgs((row as { gallery?: unknown[] }).gallery),
      routeStops: (row.routeStops ?? []) as MarketingPage['routeStops'],
      routeRefFrom: row.routeRefFrom ? String(row.routeRefFrom) : undefined,
      activityName: row.activityName ? String(row.activityName) : undefined,
      stayKind: row.stayKind ? String(row.stayKind) : undefined,
      alongTheWay: row.alongTheWay ? String(row.alongTheWay) : undefined,
    }));

  const marketingSeeds: { section: string; slug: string; blocker: string }[] =
    marketingRows
      .filter((row): row is Record<string, unknown> => row != null)
      .filter(
        (row) =>
          row.published !== true &&
          typeof row.blocker === 'string' &&
          String(row.blocker).trim().length > 0,
      )
      .map((row) => ({
        section: String(row.section),
        slug: String(row.slug),
        blocker: String(row.blocker),
      }));

  function marketingHub(section: MarketingSection) {
    return marketingPublished.find((p) => p.section === section && p.slug === 'hub');
  }

  function marketingChildren(section: MarketingSection) {
    return marketingPublished.filter((p) => p.section === section && p.slug !== 'hub');
  }

  const marketingLinks = {
    activity: (name: string) => marketingActivityUrl(marketingPublished, name),
    route: (from: string) => marketingRouteUrl(marketingPublished, from),
    stay: (kind: string) => marketingStayUrl(marketingPublished, kind),
  };

  /** Credits for every rendered image. CC BY-SA requires attribution. */
  const imageCredits = [
    ...new Set(
      [...vehicles, ...activities, ...stays]
        .flatMap((d) => d.photos)
        .map((p) => p.credit)
        .filter((c): c is string => Boolean(c)),
    ),
  ];

  /**
   * Vehicle illustrations keyed by kind, replacing the old carImages
   * map. The first photo on each vehicle document is its illustration.
   */
  const carImages = Object.fromEntries(
    vehicles.map((v, i) => [
      (['sedan', 'ertiga', 'cruiser'] as const)[i] ?? `vehicle-${i}`,
      v.photos[0] ?? null,
    ]),
  ) as Record<'sedan' | 'ertiga' | 'cruiser', Img | null>;

  const content = {
    site,
    images,
    /** Photographs of Irshad himself. The trust asset. */
    irshad,
    carImages,
    ...siteLinks(site),
    vehicles,
    activities,
    homeActivities,
    stays,
    routes,
    reviews,
    featuredReview,
    assurances,
    imageCredits,
    legalPages,
    marketingPublished,
    marketingSeeds,
    marketingHub,
    marketingChildren,
    marketingLinks,
    carImageNote,
    staysDisclosure,
    staysBeforeYouBook,
    soloFallback,
    outstation,
    pricing: { slabs, extras, note: pricingNote },
    copy: { nav, hero, sections, waMessages },
  };
  await snapshot(content);
  return content;
}

type ContentShape = Awaited<ReturnType<typeof loadContent>>;
export type Content = ContentShape;
export { whatsappLink, telLink, WA_DEFAULT };
export type { Img };
export type { LegalPage, LegalBlock };
export type {
  MarketingPage,
  MarketingSection,
  FaqItem,
  PageQuote,
  RouteStop,
} from './marketing';
export { marketingPath, isMarketingPublished } from './marketing';

/**
 * Every fact still waiting on Irshad. Generated from the content, so
 * the launch checklist cannot go stale.
 */
export async function launchBlockers() {
  const c = await getContent();
  const out: { field: string; blocker: string }[] = [];
  const add = (field: string, f: Confirmed<unknown>) => {
    if (!f.confirmed) out.push({ field, blocker: f.blocker });
  };
  add('site.hours', c.site.hours);
  add('site.whatsapp', c.site.whatsapp);
  add('site.paymentMethods', c.site.paymentMethods);
  c.routes.forEach((r, i) => add(`routes[${i}] ${r.from}`, r.distance));
  c.assurances.forEach((a, i) => add(`assurances[${i}]`, a));
  return out;
}
