/**
 * Promote the guide-pass drafts to published in ONE atomic transaction.
 *
 *   pnpm exec sanity exec publish-guide-drafts.mjs --with-user-token -- --dry-run
 *   pnpm exec sanity exec publish-guide-drafts.mjs --with-user-token
 *
 * One transaction = one webhook delivery = one Vercel build. Reads the
 * drafts as they are NOW (Studio edits are kept) and saves the current
 * live versions to $BACKUP for rollback.
 */
import { getCliClient } from 'sanity/cli';
import { readFileSync, writeFileSync } from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const BACKUP = process.env.BACKUP ?? '/tmp/guide-publish-backup.json';
const strip = (id) => id.replace(/^drafts\./, '');

const client = getCliClient({ apiVersion: '2026-11-05' }).withConfig({
  perspective: 'raw',
  useCdn: false,
});

const ids = readFileSync('../scripts/.seed-guides.ndjson', 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((l) => JSON.parse(l)._id);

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
  tx.createOrReplace({ ...rest, _id: strip(d._id) });
  tx.delete(d._id);
  console.log(
    `${live.some((l) => l._id === strip(d._id)) ? 'replace' : 'create '}  ${strip(d._id)}`,
  );
}
if (DRY) {
  console.log('\n--dry-run: nothing written.');
  process.exit(0);
}
const res = await tx.commit();
console.log(
  `\nCommitted transaction ${res.transactionId} (${res.results.length} mutations)`,
);
