/**
 * Per-URL <lastmod> for the sitemap, from Sanity's own edit dates.
 *
 * WHY THIS RUNS IN astro.config.mjs AND NOT IN A PAGE
 * @astrojs/sitemap's `serialize` is a config-time hook with no access to
 * getContent(). So this asks Sanity's public HTTP query API directly,
 * once, with top-level await. Same dataset and apiVersion the build
 * already uses, published perspective, no token: the dataset is public.
 * On Vercel nothing is cached or stored locally; each build re-asks.
 *
 * WHY _updatedAt
 * A static site's honest "last modified" is when its content changed,
 * not when it was last built. A build-time stamp marks every URL
 * modified on every deploy, which Google learns to ignore.
 *
 * FAILS CLOSED
 * If the request fails, the map is empty and URLs get no <lastmod>.
 * Inventing a date is the same sin as an unmeasured number.
 *
 * WHAT COUNTS AS A PAGE'S DATE
 * The newest of the page's own document and the document it joins to
 * (activity / route / stay), because both render on the page. Hubs take
 * the newest of themselves and their children; the homepage takes the
 * newest of everything.
 */
const PROJECT = process.env.SANITY_PROJECT_ID ?? 'krbamcti';
const DATASET = process.env.SANITY_DATASET ?? 'production';
const API_VERSION = '2026-11-05';

const QUERY = `{
  "pages": *[_type == "marketingPage" && published == true]{
    section, slug, activityName, routeRefFrom, stayKind, "u": _updatedAt
  },
  "activities": *[_type == "activity"]{ name, "u": _updatedAt },
  "routes": *[_type == "route"]{ "key": from, "u": _updatedAt },
  "stays": *[_type == "stay"]{ "key": kind, "u": _updatedAt },
  "legal": *[_type == "legalPage"]{ "slug": slug.current, "u": _updatedAt },
  "all": *[!(_type match "system.*") && !(_type == "legalPage")]{ "u": _updatedAt }
}`;

const newest = (...dates) => {
  const valid = dates.filter(Boolean);
  // No initial value: seeding with undefined makes every comparison false.
  return valid.length
    ? valid.reduce((a, b) => (new Date(b) > new Date(a) ? b : a))
    : undefined;
};

/** @returns {Promise<Map<string, string>>} pathname (no trailing slash) → ISO date */
export async function loadLastmod() {
  const map = new Map();
  try {
    const url =
      `https://${PROJECT}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}` +
      `?perspective=published&query=${encodeURIComponent(QUERY)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { result } = await res.json();

    const act = new Map(result.activities.map((a) => [a.name, a.u]));
    const rte = new Map(result.routes.map((r) => [r.key, r.u]));
    const sty = new Map(result.stays.map((s) => [s.key, s.u]));

    /** @type {Map<string, string[]>} */
    const bySection = new Map();
    for (const p of result.pages) {
      const joined =
        act.get(p.activityName) ?? rte.get(p.routeRefFrom) ?? sty.get(p.stayKind);
      const u = newest(p.u, joined);
      const path = p.slug === 'hub' ? `/${p.section}` : `/${p.section}/${p.slug}`;
      if (u) map.set(path, u);
      if (u) bySection.set(p.section, [...(bySection.get(p.section) ?? []), u]);
    }
    // A hub changes when any child does (its cards list them).
    for (const [section, dates] of bySection) {
      const hub = map.get(`/${section}`);
      const u = newest(hub, ...dates);
      if (u) map.set(`/${section}`, u);
    }
    for (const l of result.legal) if (l.u) map.set(`/legal/${l.slug}`, l.u);
    const home = newest(...result.all.map((d) => d.u));
    if (home) map.set('/', home);
  } catch (err) {
    console.warn(`[sitemap] lastmod unavailable, omitting it: ${err.message}`);
  }
  return map;
}
