/**
 * Double-measure driving routes (two OSRM endpoints) for launch blockers.
 * Endpoints: Dandeli bus stand. Run: node scripts/measure-routes.mjs
 */
import { DEST, ORIGINS } from './route-points.mjs';

const SERVERS = [
  { name: 'project-osrm', path: 'https://router.project-osrm.org/route/v1/driving' },
  {
    name: 'openstreetmap-de',
    path: 'https://routing.openstreetmap.de/routed-car/route/v1/driving',
  },
];

async function measure(path, from, to) {
  const url = `${path}/${from.lon},${from.lat};${to.lon},${to.lat}` + '?overview=false';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${path} HTTP ${res.status}`);
  const data = await res.json();
  if (data.code !== 'Ok' || !data.routes?.[0]) throw new Error(`${path}: ${data.code}`);
  const r = data.routes[0];
  return { km: Math.round(r.distance / 100) / 10, minutes: Math.round(r.duration / 60) };
}

function formatDrive(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

function agree(a, b) {
  const kmDiff = Math.abs(a.km - b.km);
  const kmOk = kmDiff <= Math.max(2, 0.03 * Math.max(a.km, b.km));
  const minOk = Math.abs(a.minutes - b.minutes) <= 10;
  return {
    kmOk,
    minOk,
    ok: kmOk && minOk,
    kmDiff,
    minDiff: Math.abs(a.minutes - b.minutes),
  };
}

const results = [];
for (const o of ORIGINS) {
  const pair = await Promise.all(SERVERS.map((s) => measure(s.path, o, DEST)));
  const cmp = agree(pair[0], pair[1]);
  const avgKm = Math.round(((pair[0].km + pair[1].km) / 2) * 10) / 10;
  const avgMin = Math.round((pair[0].minutes + pair[1].minutes) / 2);
  results.push({
    id: o.id,
    from: o.name,
    osrm1: pair[0],
    osrm2: pair[1],
    agree: cmp,
    publish: cmp.ok ? { km: avgKm, drive: formatDrive(avgMin) } : null,
  });
  console.log(`\n${o.name} → Dandeli`);
  for (const [i, s] of SERVERS.entries()) {
    console.log(`  ${s.name}: ${pair[i].km} km, ${pair[i].minutes} min`);
  }
  console.log(
    cmp.ok
      ? `  ✓ publish ${avgKm} km · ${formatDrive(avgMin)}`
      : `  ✗ skip (km Δ ${cmp.kmDiff.toFixed(1)}, min Δ ${cmp.minDiff})`,
  );
}

console.log('\n--- publish payload ---');
console.log(JSON.stringify(results, null, 2));
