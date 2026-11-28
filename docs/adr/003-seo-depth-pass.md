# ADR 003 — The SEO depth pass

**Status:** accepted · **Date:** 2026-11-28

## Context

The marketing pages were thin: one paragraph per section, no links or lists,
no dam facts. A competitor with ~400 words ranked for "Supa Dam Dandeli" on
concrete facts alone. The site also had no `<lastmod>`, no visible
breadcrumbs, and a favicon Google would not refresh.

Irshad edits content from his phone. So the rule for everything below:
**content lives in Sanity; code only renders it.**

## Decisions

**1. A Portable Text `body` on `marketingPage`** (plus `quickFacts` and
`relatedPages`), reusing `blockContent` and the legal-page renderer.
Rejected: typed-only fields (too rigid for guides); more plain `sections`
(no links, lists, or internal linking). The body is projected whole, as for
legal pages: a sub-projection that forgot `markDefs` would silently drop
every link. Headings shift down one level, so the page title stays the only
`<h1>`. `blockContent` links now allow relative URLs.

**2. Supa Dam and Sykes Point are separate pages and separate homepage
cards.** Different queries, different access rules, different facts. The old
URL redirects (`vercel.json`, permanent) to `/things-to-do/sykes-point`.
Publish the renamed page **before** deploying the redirect, or the old URL
redirects to a 404.

**3. Homepage links come from data.** The name→slug tables in
`marketing.ts` are gone. A page links from the homepage when its
`activityName` / `routeRefFrom` / `stayKind` matches. Only a topic's main
page should set it (first by slug wins).

**4. Sitemap `lastmod` is Sanity `_updatedAt`.** `@astrojs/sitemap`'s
`serialize` is a config-time hook with no `getContent()`, so
`src/config/sitemap-lastmod.mjs` asks Sanity's public HTTP API with
top-level await. It fails closed (no date rather than an invented one). On
Vercel nothing is cached; every build re-asks. A page's date is the newest
of itself and the activity/route/stay it joins to; hubs take their newest
child; the homepage takes everything.

**5. Structured data:** `Article` (with Sanity dates) on every non-hub page,
`TouristAttraction` on things-to-do, `Service` on routes. Place names come
from `siteSettings`, `geo` only when an editor fills verified coordinates.
Never `aggregateRating`. Per-page `og:image` is the page's own hero.

**6. Facts go through a ledger.** Every Supa Dam figure needs 2+ independent
sources and approval; see `docs/dandeli-facts.md`. Web-sourced route and
stay copy is qualitative, carries no distance, time, fare, highway number
or resort name, and is listed in `docs/seo-route-verification.md` for
Irshad.

**7. Drafts only.** `scripts/seed-seo-depth.mjs` writes `drafts.*`
documents. The build reads the published perspective, so a draft cannot
reach production and triggers no rebuild. Existing live pages are never
overwritten. `pnpm preview:drafts` builds locally with drafts using the
Sanity CLI session; it refuses to run on Vercel production.

**8. Favicon.** `favicon.svg` was invalid XML (a `--` inside a comment), so
Google's crawler skipped it and kept Astro's starter icon. `verify-content`
now fails on a malformed SVG; a 48×48 PNG is linked because Google wants
multiples of 48px.

## Consequences

- Publishing is an editor action in Studio, never a deploy.
- Each new page needs genuine, unique content or it is a doorway page.
- Images re-hosted from Commons carry `credit` and a licence; the schema
  now accepts CC BY-SA 3.0 as well as 4.0.
