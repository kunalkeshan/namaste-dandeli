/**
 * Build the site locally WITH drafts, using the Sanity CLI session.
 *
 *   pnpm preview:drafts        (from the repo root)
 *
 * Run through `sanity exec`, which supplies the logged-in CLI client.
 * Its token is handed to the child build process through the
 * environment only: never printed, never written to disk.
 */
import { getCliClient } from 'sanity/cli';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const token = getCliClient({ apiVersion: '2026-11-05' }).config().token;
if (!token) {
  console.error('No Sanity CLI session found. Run `sanity login` first.');
  process.exit(1);
}
const root = resolve(process.cwd(), '..');
const res = spawnSync('pnpm', ['exec', 'astro', 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, SANITY_PREVIEW_DRAFTS: '1', SANITY_API_READ_TOKEN: token },
});
process.exit(res.status ?? 1);
