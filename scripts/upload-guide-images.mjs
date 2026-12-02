/**
 * Upload Wikimedia Commons photographs for the guide pages, with their
 * licence and credit read FROM COMMONS (never typed by hand).
 *
 *   pnpm exec sanity exec ../scripts/upload-guide-images.mjs --with-user-token   (from studio/)
 *
 * Only CC0, CC BY and CC BY-SA files are accepted; anything else aborts.
 * Idempotent on originalFilename `guide-<key>.jpg`. Writes
 * scripts/guide-assets.json: key -> { id, alt, credit, licence, source }.
 * Alt text is ours and describes only what the picture shows; if the
 * photographer's location is unknown the alt does not claim one.
 */
import { getCliClient } from 'sanity/cli';
import { readFileSync, writeFileSync } from 'node:fs';

const UA = { 'User-Agent': 'namaste-dandeli/1.0 (kunalkeshan12@gmail.com)' };
const client = getCliClient({ apiVersion: '2026-11-05' });

// NOT uploaded here: raft1 (commons-rafting.jpg) and syk1 (commons-sykesPoint.jpg)
// already exist as the site's region images. Sanity dedupes on content hash and
// re-uploading renames the existing asset's originalFilename, which breaks
// regionImages() and the build. They are referenced from guide-assets.json as-is.
const IMAGES = [
  [
    'magod1',
    'Magod Falls Yellapur.JPG',
    'Magod Falls dropping in two leaps into a forested ravine near Yellapur',
  ],
  [
    'magod2',
    'Magod Falls Karnataka.JPG',
    'The Bedti river in spate, plunging down Magod Falls with mist rising from the gorge',
  ],
  [
    'sath1',
    'Sathodi Falls Yellapur.JPG',
    'Sathodi Falls spreading across a wide rock ledge, framed by moss-covered cliffs and forest',
  ],
  [
    'sath2',
    'Sathodi Falls - Yellapur.jpg',
    'Sathodi Falls seen from the rocks, with the green pool below the falls in the foreground',
  ],
  [
    'sath3',
    'Sathodi Falls in Monsoon.jpg',
    'A brown monsoon pool among wet rocks and ferns, with Sathodi Falls in the distance',
  ],
  [
    'kav1',
    'Kavala karnataka.jpg',
    'Dry-season forest ridges and valleys in the Kavala area of the Western Ghats',
  ],
  [
    'kali1',
    'Kali river.jpg',
    'The Kali river winding through dense forest, seen from above',
  ],
  [
    'kali2',
    'Anshi National Park drive.jpg',
    'A quiet tarred road running through tall forest in Anshi National Park',
  ],
  [
    'kali3',
    'What Lies Inside - Kali Tiger Reserve.jpg',
    'Layers of misty Western Ghats hills seen from Kali Tiger Reserve',
  ],
  [
    'kali5',
    'Riparian forest, evergreen, Kali Tiger Reserve IMG20251202090900 08.jpg',
    'A shaded forest stream with evergreen trees on its banks in Kali Tiger Reserve',
  ],
  [
    'horn3',
    'Malabar pied hornbill (Anthracoceros coronatus),Dandeli, India.jpeg',
    'A Malabar pied hornbill perched on a bare branch against a pale sky at Dandeli',
  ],
  [
    'horn4',
    'Malabar Grey Hornbill 01.jpg',
    'A Malabar grey hornbill half-hidden in broad forest leaves',
  ],
  [
    'horn5',
    'Indian Grey Hornbill by Tisha Mukherjee 02.jpg',
    'An Indian grey hornbill perched on a bare tree against a grey sky',
  ],
  [
    'horn6',
    'Great Hornbill (Buceros bicornis) Valparai Spondias pinnata DSCN3999, Western Ghats, Tamil Nadu, India 01.jpg',
    'A great pied hornbill with its yellow casque and bill, photographed in the Western Ghats at Valparai',
  ],
  [
    'gan1',
    'Malabar Trogon at Ganeshgudi, Karnataka. 03.jpg',
    'A Malabar trogon clinging to a tree trunk at Ganeshgudi, blue-grey back and red belly showing',
  ],
  [
    'gan2',
    'Scarlet Minivet at Ganeshgudi, Karnataka.jpg',
    'A scarlet minivet in flight against a blue sky at Ganeshgudi',
  ],
  [
    'raft2',
    'Dandeli River Rafting - panoramio.jpg',
    'An orange raft riding a wave of white water on the Kali river at Dandeli',
  ],
  [
    'supa1',
    'Bridge at Supa Dam near Ganeshgudi.jpg',
    'The concrete bridge at Supa Dam near Ganeshgudi, with forested hills behind',
  ],
  [
    'supa2',
    'KAD012-Supa Dam-Kali River-near Dandeli.jpg',
    'The Kali river below Supa Dam under a cloudy sky, with forest on both banks',
  ],
  [
    'kr1',
    'A view of kali river from bridge dandeli, india.jpg',
    'The Kali river near Dandeli seen from a bridge, with forested hills beyond',
  ],
  [
    'kr2',
    'Dam on kali river dandeli, india.jpg',
    'A reservoir on the Kali river near Dandeli with the dam wall far off between forested hills',
  ],
  [
    'syn1',
    'Water Channel at Syntheri Rocks.jpg',
    'A water channel running between smooth rock ledges beneath the cliff at Syntheri Rocks',
  ],
];

const LIC = {
  'CC BY-SA 4.0': 'cc-by-sa-4.0',
  'CC BY-SA 3.0': 'cc-by-sa-3.0',
  'CC BY 4.0': 'cc-by-4.0',
  CC0: 'cc0',
};
const strip = (h) =>
  String(h ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const existing = new Map(
  (
    await client.fetch(
      `*[_type=="sanity.imageAsset" && originalFilename match "guide-*"]{originalFilename,_id}`,
    )
  ).map((a) => [a.originalFilename, a._id]),
);
const out = JSON.parse(readFileSync('../scripts/guide-assets.json', 'utf8'));
for (const [key, file, alt] of IMAGES) {
  const title = `File:${file}`;
  const meta = await (
    await fetch(
      `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=extmetadata|url&format=json`,
      { headers: UA },
    )
  ).json();
  const ii = Object.values(meta.query.pages)[0].imageinfo?.[0];
  if (!ii) throw new Error(`No imageinfo for ${file}`);
  const m = ii.extmetadata;
  const licName = strip(m.LicenseShortName?.value);
  const licence = LIC[licName];
  if (!licence) throw new Error(`${file}: unsupported licence "${licName}"`);
  const author = strip(m.Artist?.value) || 'Unknown author';
  const credit =
    licence === 'cc0'
      ? null
      : `${file.replace(/\.[^.]+$/, '')} — ${author}, ${licName}, via Wikimedia Commons`;
  const source = `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
  const filename = `guide-${key}.jpg`;
  let id = existing.get(filename);
  if (!id) {
    const res = await fetch(
      `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=2400`,
      { headers: UA, redirect: 'follow' },
    );
    if (!res.ok) throw new Error(`${file}: download ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const asset = await client.assets.upload('image', buf, {
      filename,
      contentType: 'image/jpeg',
      title: file,
      creditLine: credit ?? 'CC0, via Wikimedia Commons',
      source: { id: title, name: 'Wikimedia Commons', url: source },
    });
    id = asset._id;
  }
  out[key] = { id, alt, credit, licence, source };
  console.log(`${id ? 'ok ' : '?? '} ${key.padEnd(7)} ${licName.padEnd(13)} ${author}`);
}
writeFileSync('../scripts/guide-assets.json', JSON.stringify(out, null, 2) + '\n');
