/**
 * Fetch OSRM driving polylines for marketing route maps.
 * Writes scripts/route-geometries.json for seed-marketing-pages.mjs.
 *
 *   node scripts/fetch-route-geometries.mjs
 */
import { writeFileSync } from 'node:fs';

import { DEST, ORIGINS } from './route-points.mjs';

const ROUTES = ORIGINS.map((o) => ({ slug: o.slug, origin: o }));

const OSRM = 'https://router.project-osrm.org/route/v1/driving';

function simplify(coords, target = 36) {
  if (coords.length <= target) return coords;
  const step = (coords.length - 1) / (target - 1);
  const out = [];
  for (let i = 0; i < target; i++) {
    const idx = Math.min(coords.length - 1, Math.round(i * step));
    out.push(coords[idx]);
  }
  return out;
}

async function geometry(from) {
  const url =
    `${OSRM}/${from.lon},${from.lat};${DEST.lon},${DEST.lat}` +
    '?overview=full&geometries=geojson';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OSRM ${res.status}`);
  const data = await res.json();
  const line = data.routes?.[0]?.geometry?.coordinates;
  if (!line?.length) throw new Error('No geometry');
  const simplified = simplify(line);
  const stops = simplified.map(([lng, lat], i) => ({
    _type: 'routeStop',
    _key: `pt${i}`,
    name: i === 0 ? from.name : i === simplified.length - 1 ? DEST.name : `_${i}`,
    lat,
    lng,
    ...(i === simplified.length - 1
      ? {
          note: 'Schematic endpoint — not turn-by-turn navigation.',
        }
      : {}),
  }));
  return stops;
}

const out = {};
for (const r of ROUTES) {
  console.log(r.slug);
  out[r.slug] = await geometry(r.origin);
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

writeFileSync('scripts/route-geometries.json', JSON.stringify(out, null, 2));
console.log('Wrote scripts/route-geometries.json');
