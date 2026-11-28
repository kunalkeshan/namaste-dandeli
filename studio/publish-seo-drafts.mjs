/**
 * Promote the SEO-depth drafts to published in ONE atomic transaction.
 *
 *   pnpm exec sanity exec publish-seo-drafts.mjs --with-user-token -- --dry-run
 *   pnpm exec sanity exec publish-seo-drafts.mjs --with-user-token
 *
 * One transaction means one webhook delivery, so one Vercel build. Run it
 * inside the rebuild pause/trigger/resume helper for belt and braces.
 *
 * Reads the drafts AS THEY ARE NOW (so edits made in Studio are kept),
 * saves the current live versions to $BACKUP for rollback, and holds back
 * the new attraction pages that still await Irshad.
 */
import { getCliClient } from 'sanity/cli';
import { readFileSync, writeFileSync } from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const BACKUP = process.env.BACKUP ?? '/tmp/seo-publish-backup.json';
const HOLD = new Set([
  'drafts.marketing-things-to-do-ganeshgudi',
  'drafts.marketing-things-to-do-kali-tiger-reserve',
]);
const strip = (id) => id.replace(/^drafts\./, '');

const client = getCliClient({ apiVersion: '2026-11-05' }).withConfig({
  perspective: 'raw',
  useCdn: false,
});

const seeded = readFileSync('../scripts/.seed-seo-depth.ndjson', 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((l) => JSON.parse(l)._id);
const ids = seeded.filter((id) => !HOLD.has(id));

const drafts = await client.fetch('*[_id in $ids]', { ids });
const missing = ids.filter((id) => !drafts.some((d) => d._id === id));
if (missing.length) {
  console.error('Drafts missing (already published?):', missing);
  process.exit(1);
}

const live = await client.fetch('*[_id in $pids]', { pids: ids.map(strip) });
writeFileSync(BACKUP, JSON.stringify(live, null, 2));
console.log(`Backed up ${live.length} live document(s) to ${BACKUP}`);

const tx = client.transaction();
for (const d of drafts) {
  const { _rev, _createdAt, _updatedAt, ...rest } = d;
  const pub = { ...rest, _id: strip(d._id) };
  if (pub._id === 'marketing-things-to-do-supa-dam') {
    pub.published = true;
    delete pub.blocker;
  }
  tx.createOrReplace(pub);
  tx.delete(d._id);
  console.log(
    `${live.some((l) => l._id === pub._id) ? 'replace' : 'create '}  ${pub._id}  published=${pub.published ?? '(n/a)'}`,
  );
}
console.log(`\nHeld back as drafts: ${[...HOLD].join(', ')}`);
if (DRY) {
  console.log('\n--dry-run: nothing written.');
  process.exit(0);
}
const res = await tx.commit();
console.log(
  `\nCommitted transaction ${res.transactionId} (${res.results.length} mutations)`,
);
