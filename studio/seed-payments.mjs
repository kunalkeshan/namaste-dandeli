/**
 * Publish the payments fact and a "How do I pay?" FAQ, in ONE transaction.
 *
 *   pnpm exec sanity exec seed-payments.mjs --with-user-token -- --dry-run
 *   pnpm exec sanity exec seed-payments.mjs --with-user-token
 *
 * - siteSettings.paymentMethods: Confirmed fact, "Cash or UPI", told to us by Irshad.
 * - every marketingPage (routes, stays, things-to-do) gets one FAQ, keyed
 *   `faq-payments`, appended once. Re-running is a no-op.
 * Saves the previous faqs of every touched page to $BACKUP for rollback.
 * Run inside `node ../scripts/rebuild-webhook.mjs pause|trigger|resume`.
 */
import { getCliClient } from 'sanity/cli';
import { writeFileSync } from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const BACKUP = process.env.BACKUP ?? '/tmp/payments-faq-backup.json';
const KEY = 'faq-payments';
const FAQ = {
  _key: KEY,
  _type: 'faqItem',
  question: 'How do I pay?',
  answer: 'Irshad accepts cash and UPI.',
};
const FACT = {
  confirmed: true,
  value: 'Cash or UPI',
  confirmedOn: '2026-12-03',
  source: 'Irshad Khan',
};

const client = getCliClient({ apiVersion: '2026-11-05' }).withConfig({
  perspective: 'raw',
  useCdn: false,
});

const pages = await client.fetch(
  '*[_type == "marketingPage" && !(_id in path("drafts.**"))]{_id, faqs}',
);
const todo = pages.filter((p) => !(p.faqs ?? []).some((f) => f._key === KEY));
console.log(`${pages.length} pages, ${todo.length} need the payments FAQ`);
writeFileSync(BACKUP, JSON.stringify(todo, null, 2));

if (DRY) process.exit(0);

let tx = client
  .transaction()
  .patch('siteSettings', (p) => p.set({ paymentMethods: FACT }));
for (const p of todo) {
  tx = tx.patch(p._id, (q) => q.setIfMissing({ faqs: [] }).append('faqs', [FAQ]));
}
const res = await tx.commit();
console.log('committed', res.transactionId, res.results.length, 'documents');
