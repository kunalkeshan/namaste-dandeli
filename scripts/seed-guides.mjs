/**
 * Seed the guide pass as DRAFTS ONLY (drafts.<id>), based on the LIVE
 * documents so nothing already published is lost or clobbered.
 *
 *   node scripts/seed-guides.mjs --dry-run
 *   node scripts/seed-guides.mjs
 *
 * Also stamps orderRank (Studio drag-and-drop) on every things-to-do
 * page and activity. Publish with studio/publish-guide-drafts.mjs.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  pages as guidePages,
  THINGS_ORDER,
  ACTIVITY_ORDER,
  MEDIA,
  g,
} from './seo-content-guides.mjs';
import { pages as routePages } from './seo-content-routes-2.mjs';

const pages = [...guidePages, ...routePages];

const DRY = process.argv.includes('--dry-run');
const PROJECT = process.env.SANITY_PROJECT_ID ?? 'krbamcti';
const DATASET = process.env.SANITY_DATASET ?? 'production';
const OUT = resolve('scripts/.seed-guides.ndjson');
const API = `https://${PROJECT}.api.sanity.io/v2026-11-05/data/query/${DATASET}`;

/** LexoRank-shaped, increasing: "0|h00010:". The plugin re-ranks on first drag. */
const rank = (i) => `0|h${((i + 1) * 100).toString(36).padStart(5, '0')}:`;

async function live(id) {
  const q = encodeURIComponent(`*[_id == "${id}"][0]`);
  const res = await fetch(`${API}?perspective=raw&query=${q}`);
  return (await res.json()).result;
}

// Several modules may touch the same document (e.g. the guide pass adds FAQs to
// a route page and the route pass fixes its numbers). Compose them in order,
// each seeing the previous result as its base, instead of letting the last win.
const specs = new Map();
for (const s of pages) {
  const prev = specs.get(s.id);
  if (!prev) {
    specs.set(s.id, s);
    continue;
  }
  const run = (spec, base) =>
    typeof spec.fields === 'function' ? spec.fields(base) : spec.fields;
  specs.set(s.id, {
    ...prev,
    fields: (base) => {
      const a = run(prev, base);
      return { ...a, ...run(s, { ...base, ...a }) };
    },
  });
}
// Ranks for pages/activities that are not otherwise touched.
for (const slug of THINGS_ORDER) {
  const id =
    slug === 'sykes-point'
      ? 'marketing-things-to-do-supa-dam-sykes-point'
      : `marketing-things-to-do-${slug}`;
  if (!specs.has(id)) specs.set(id, { id, basedOn: id, fields: {} });
}
for (const id of ACTIVITY_ORDER)
  specs.set(id, { id, type: 'activity', basedOn: id, fields: {} });

const docs = [];
for (const spec of specs.values()) {
  const base = spec.basedOn ? await live(spec.basedOn) : null;
  if (spec.basedOn && !base) throw new Error(`base ${spec.basedOn} not found`);
  const { _rev, _createdAt, _updatedAt, ...clean } = base ?? {};
  const fields = typeof spec.fields === 'function' ? spec.fields(clean) : spec.fields;
  const doc = {
    ...clean,
    ...fields,
    _id: `drafts.${spec.id}`,
    _type: spec.type ?? 'marketingPage',
  };
  const media = doc.section === 'things-to-do' ? MEDIA[doc.slug] : undefined;
  if (media) {
    if (media.hero) doc.heroImage = g(media.hero);
    if (media.card) doc.cardImage = g(media.card);
    if (media.gallery) doc.gallery = media.gallery.map(g);
  }
  // Idempotence: the seed builds on LIVE docs, which already hold earlier
  // appended sections. Keep each body block / related link once.
  if (Array.isArray(doc.body)) {
    const seen = new Set();
    doc.body = doc.body.filter((b) => {
      const sig =
        b._type === 'imageWithMeta'
          ? `img:${b.asset?._ref}`
          : `${b.style ?? ''}|${b.listItem ?? ''}|${(b.children ?? []).map((c) => c.text).join('')}`;
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }
  if (Array.isArray(doc.relatedPages)) {
    const seen = new Set();
    doc.relatedPages = doc.relatedPages.filter((r) => {
      const k = `${r.section}/${r.slug}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  if (doc._type === 'activity') {
    doc.orderRank = rank(ACTIVITY_ORDER.indexOf(spec.id));
  } else {
    const slug = doc.slug === 'hub' ? null : doc.slug;
    const i = slug ? THINGS_ORDER.indexOf(slug) : -1;
    if (doc.section === 'things-to-do' && i >= 0) doc.orderRank = rank(i);
  }
  docs.push(doc);
}
if (docs.some((d) => !d._id.startsWith('drafts.'))) throw new Error('non-draft id');

writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join('\n'));
console.log(`Wrote ${docs.length} draft(s) to ${OUT}`);
for (const d of docs)
  console.log(
    `  ${d._id}  published=${d.published ?? '(n/a)'}  rank=${d.orderRank ?? '-'}`,
  );
if (DRY) process.exit(0);

execFileSync(
  'pnpm',
  [
    'exec',
    'sanity',
    'dataset',
    'import',
    OUT,
    DATASET,
    '--replace',
    `--project=${PROJECT}`,
  ],
  { stdio: 'inherit', cwd: 'studio', env: { ...process.env } },
);
