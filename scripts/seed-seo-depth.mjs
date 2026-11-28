/**
 * Writes SEO-depth content to Sanity as DRAFTS ONLY (drafts.<id>).
 *
 *   node scripts/seed-seo-depth.mjs --dry-run   # write ndjson, no upload
 *   node scripts/seed-seo-depth.mjs             # create/replace the drafts
 *
 * Why drafts: the site builds the `published` perspective, so a
 * drafts.* document can never reach production, never triggers the
 * rebuild webhook (drafts are OFF), and cannot overwrite a live page.
 * Review and publish in Studio. Every claim in ./seo-depth-content.mjs
 * must trace to the approved ledger in docs/dandeli-facts.md.
 *
 * Only drafts.* ids are touched, so --replace here can never clobber
 * live content.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pages as thingsPages } from './seo-depth-content.mjs';
import { pages as thingsPages2 } from './seo-content-things.mjs';
import { pages as routePages } from './seo-content-routes.mjs';
import { pages as stayPages } from './seo-content-stays.mjs';
import { pages as extraPages } from './seo-content-extra.mjs';

const pages = [
  ...thingsPages,
  ...thingsPages2,
  ...routePages,
  ...stayPages,
  ...extraPages,
];

const DRY = process.argv.includes('--dry-run');
/** Test only: flip every marketing draft to published so the preview build renders it. Re-run without it to reset. */
const PUBLISH_FOR_PREVIEW = process.argv.includes('--publish-for-preview');
const PROJECT = process.env.SANITY_PROJECT_ID ?? 'krbamcti';
const DATASET = process.env.SANITY_DATASET ?? 'production';
const OUT = resolve('scripts/.seed-seo-depth.ndjson');
const API = `https://${PROJECT}.api.sanity.io/v2026-11-05/data/query/${DATASET}`;

async function published(id) {
  const q = encodeURIComponent(`*[_id == "${id}"][0]`);
  const res = await fetch(`${API}?perspective=raw&query=${q}`);
  const { result } = await res.json();
  return result;
}

const docs = [];
for (const spec of pages) {
  const base = spec.basedOn ? await published(spec.basedOn) : null;
  if (spec.basedOn && !base) throw new Error(`base ${spec.basedOn} not found`);
  const { _rev, _createdAt, _updatedAt, ...clean } = base ?? {};
  const fields = typeof spec.fields === 'function' ? spec.fields(clean) : spec.fields;
  docs.push({
    ...clean,
    ...fields,
    _id: `drafts.${spec.id}`,
    _type: spec.type ?? 'marketingPage',
  });
}
if (PUBLISH_FOR_PREVIEW)
  for (const d of docs) if (d._type === 'marketingPage') d.published = true;
if (docs.some((d) => !d._id.startsWith('drafts.'))) throw new Error('non-draft id');

writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join('\n'));
console.log(`Wrote ${docs.length} draft(s) to ${OUT}`);
for (const d of docs) console.log(`  ${d._id}  published=${d.published}`);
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
