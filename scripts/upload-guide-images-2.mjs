/**
 * Second image pass: Wikimedia Commons AND iNaturalist photographs, each
 * with licence, author and source READ FROM THE SOURCE.
 *
 *   cd studio && pnpm exec sanity exec ../scripts/upload-guide-images-2.mjs --with-user-token
 *
 * Rules (same as the first pass, tightened):
 *  - CC0 / CC BY / CC BY-SA / public-domain only; anything else is reported and skipped.
 *  - Unique, descriptive filenames: nnd-<key>.jpg.
 *  - NEVER replace or rename an existing asset. Sanity dedupes uploads on
 *    content hash and renames the existing asset's originalFilename (this broke
 *    the build once). So the SHA-1 is checked first and an existing asset is
 *    reused untouched.
 *  - A photo of a different place says so in its visible credit (`note`).
 *  - iNaturalist: wild (not captive) observations only.
 * Merges into scripts/guide-assets.json.
 */
import { getCliClient } from 'sanity/cli';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const UA = { 'User-Agent': 'namaste-dandeli/1.0 (kunalkeshan12@gmail.com)' };
const client = getCliClient({ apiVersion: '2026-11-05' });

/** [key, source, ref, alt, note?] */
const C = 'commons';
const N = 'inat';
const IMAGES = [
  // Kali Tiger Reserve: animals
  [
    'kali-tiger-wild',
    N,
    200274610,
    'A wild tiger walking through dry forest in Uttara Kannada, Karnataka',
    'Photographed in Uttara Kannada district (location approximate)',
  ],
  [
    'kali-gaur-grazing',
    N,
    18410481,
    'A gaur, the Indian bison, grazing in open forest in Uttara Kannada',
    'Photographed in Uttara Kannada district (location approximate)',
  ],
  [
    'ganeshgudi-giant-squirrel',
    N,
    339301766,
    'A Malabar giant squirrel high in a tree at Ganeshgudi, long dark tail hanging below',
    'Photographed at Ganeshgudi',
  ],
  [
    'black-panther-kabini',
    C,
    'The Phantom of the Forest!.jpg',
    'A black panther, the melanistic form of the leopard, standing in forest at Kabini, Karnataka',
    'Photographed at Kabini, Karnataka, not at Kali',
  ],
  // Kali Tiger Reserve / Anshi: landscape
  [
    'kali-watering-hole-tree',
    C,
    'Watering Hole Tree.jpg',
    'A large tree standing by a forest watering hole in Kali Tiger Reserve',
  ],
  [
    'kali-morning-rays',
    C,
    'Morning Rays at Kali.jpg',
    'Morning light across the Kali river valley',
  ],
  [
    'kali-evergreen-road',
    C,
    'Road through evergreen forests, Kali TR IMG20251202090900 10.jpg',
    'A forest road running through evergreen forest in Kali Tiger Reserve',
  ],
  [
    'kali-kadra-deciduous',
    C,
    'Moist Deciduous Forests, Kadra Range, Kali TR IMG20251202090900 05.jpg',
    'Moist deciduous forest in the Kadra range of Kali Tiger Reserve',
  ],
  [
    'kali-forest-stream',
    C,
    'Small stream in evergreen forests in Kali TR IMG20251202090900 01.jpg',
    'A small stream running through evergreen forest in Kali Tiger Reserve',
  ],
  [
    'kali-castlerock-evergreen',
    C,
    'Evergreen Forests in Castlerock, Kali Tiger Reserve IMG20251202090900 03.jpg',
    'Evergreen forest at Castlerock in Kali Tiger Reserve',
  ],
  [
    'anshi-forest-canopy',
    C,
    'AnshiForestCanopy.jpg',
    'Forest canopy seen across Anshi National Park',
  ],
  [
    'anshi-park-view-1',
    C,
    'Anshi National Park (8890810257).jpg',
    'A view across forested hills in Anshi National Park',
  ],
  [
    'anshi-park-view-2',
    C,
    'Anshi National Park (8890831927).jpg',
    'Dense forest and a river bend in Anshi National Park',
  ],
  // Falls
  [
    'magod-falls-in-flow',
    C,
    'Magod Falls.jpg',
    'Magod Falls pouring over the cliff into its gorge',
  ],
  [
    'sathodi-falls-sirsi-road',
    C,
    'Sathodi Falls-Yellapur Sirsi.jpg',
    'Sathodi Falls dropping over a rock ledge into the forest below',
  ],
  // Birds
  [
    'bird-racket-tailed-drongo',
    C,
    'Greater racket-tailed Drongo at Dandeli, Karnataka.jpg',
    'A greater racket-tailed drongo perched at Dandeli',
  ],
  [
    'bird-velvet-fronted-nuthatch',
    C,
    'Velvet-fronted Nuthatch at Dandeli, Karnataka.jpg',
    'A velvet-fronted nuthatch on a branch at Dandeli',
  ],
  [
    'bird-brown-boobook',
    C,
    'Brown Boobook at Dandeli, Karnataka.jpg',
    'A brown boobook owl perched at Dandeli',
  ],
  [
    'hornbill-malabar-pied-pair',
    C,
    'Malabar-pied Hornnbills in Dandeli 07.jpg',
    'Malabar pied hornbills at Dandeli',
  ],
  // Kali river scenery, one distinct image per page
  [
    'river-kali-dandeli-1',
    C,
    'Kali river dandeli, india.jpg',
    'The Kali river at Dandeli, calm water between forested banks',
  ],
  [
    'river-kali-bridge-flow',
    C,
    'Flowing kali river under the bridge dandeli, india.jpg',
    'The Kali river flowing under a bridge near Dandeli',
  ],
  [
    'river-kali-silent',
    C,
    'A silent scene of kali river dandeli, india.jpg',
    'A still stretch of the Kali river near Dandeli',
  ],
  [
    'river-kali-trees',
    C,
    'Different shape with trees kali river, dandeli, india.jpg',
    'Trees leaning over the Kali river at Dandeli',
  ],
  [
    'river-kali-evening',
    C,
    'Evening at kali river.jpg',
    'Evening light on the Kali river',
  ],
  [
    'river-kali-view',
    C,
    'The View on kali River, Dandeli.jpg',
    'A view over the Kali river at Dandeli',
  ],
  [
    'zorbing-yercaud',
    C,
    'Water Roller Zorb-2-ondikkadai-yercaud-salem-India.jpg',
    'A water zorb, a transparent inflatable ball, on a pond',
    'Water zorbing at Yercaud, Tamil Nadu, not at Dandeli',
  ],
  // Routes
  [
    'route-mopa-exterior',
    C,
    'Mopa Airport Goa Exteriors.jpg',
    'The terminal exterior at Mopa airport in North Goa',
  ],
  [
    'route-mopa-airfield',
    C,
    'Mopa Airport Goa.jpg',
    'Mopa airport, Goa, seen from the airfield side',
  ],
  [
    'route-dharwad-station',
    C,
    'Dharwad railway station.jpg',
    'The front of Dharwad railway station',
  ],
  [
    'route-dharwad-clock-tower',
    C,
    'Karnataka University Clock Tower, Dharwad, India 240531.jpg',
    'The clock tower at Karnatak University in Dharwad',
  ],
  [
    'route-hubballi-terminal',
    C,
    'Hubballi Airport new Terminal.jpg',
    'The new terminal building at Hubballi airport',
  ],
  [
    'route-belagavi-airport',
    C,
    'Belagavi Airport.jpg',
    'Belagavi airport terminal building',
  ],
  [
    'route-londa-station',
    C,
    'TrainAtLondaJunctionRailwayStation2010.jpg',
    'A train standing at Londa Junction railway station',
  ],
  [
    'route-dabolim-airport',
    C,
    'Dabolim airport in Goa (GOI).jpg',
    'The terminal at Dabolim airport in Goa',
  ],
  [
    'route-western-ghats-road',
    C,
    'Road of western ghats of karnataka.jpg',
    'A road climbing through Western Ghats forest in Karnataka',
    'Western Ghats road in Karnataka',
  ],
  [
    'route-western-ghats-forest',
    C,
    'Forests of the Western Ghats Karnataka.jpg',
    'Forested Western Ghats hills in Karnataka',
    'Western Ghats forest in Karnataka',
  ],
];

const COMMONS_LIC = {
  'CC BY-SA 4.0': ['cc-by-sa-4.0', 'CC BY-SA 4.0'],
  'CC BY-SA 3.0': ['cc-by-sa-3.0', 'CC BY-SA 3.0'],
  'CC BY-SA 2.0': ['cc-by-sa-2.0', 'CC BY-SA 2.0'],
  'CC BY 4.0': ['cc-by-4.0', 'CC BY 4.0'],
  'CC BY 3.0': ['cc-by-3.0', 'CC BY 3.0'],
  'CC BY 2.0': ['cc-by-2.0', 'CC BY 2.0'],
  CC0: ['cc0', 'CC0'],
};
const INAT_LIC = {
  cc0: ['cc0', 'CC0'],
  'cc-by': ['cc-by-4.0', 'CC BY'],
  'cc-by-sa': ['cc-by-sa-4.0', 'CC BY-SA'],
};
const strip = (h) =>
  String(h ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const out = JSON.parse(readFileSync('../scripts/guide-assets.json', 'utf8'));
const failed = [];

async function resolve([key, source, ref, alt, note]) {
  if (source === 'commons') {
    const title = `File:${ref}`;
    const meta = await (
      await fetch(
        `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=extmetadata&format=json`,
        { headers: UA },
      )
    ).json();
    const ii = Object.values(meta.query.pages)[0].imageinfo?.[0];
    if (!ii) throw new Error('not found on Commons');
    const lic = COMMONS_LIC[strip(ii.extmetadata.LicenseShortName?.value)];
    if (!lic)
      throw new Error(
        `unsupported licence "${strip(ii.extmetadata.LicenseShortName?.value)}"`,
      );
    const author = strip(ii.extmetadata.Artist?.value) || 'Unknown author';
    const base = ref.replace(/\.[^.]+$/, '');
    const credit =
      (note ? `${note}. ` : '') +
      (lic[0] === 'cc0'
        ? `${base}, CC0, via Wikimedia Commons`
        : `${base} — ${author}, ${lic[1]}, via Wikimedia Commons`);
    return {
      url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(ref)}?width=2400`,
      licence: lic[0],
      credit,
      source: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
      sourceName: 'Wikimedia Commons',
      sourceId: title,
    };
  }
  const j = await (
    await fetch(`https://api.inaturalist.org/v1/observations/${ref}`, { headers: UA })
  ).json();
  const o = j.results[0];
  if (o.captive) throw new Error('captive observation');
  const p = o.photos[0];
  const lic = INAT_LIC[p.license_code];
  if (!lic) throw new Error(`unsupported licence "${p.license_code}"`);
  const who = o.user.name || o.user.login;
  return {
    url: p.url.replace('square', 'original'),
    licence: lic[0],
    credit: `${note ? `${note}. ` : ''}Photo: ${who}, ${lic[1]}, via iNaturalist (observation ${ref})`,
    source: o.uri,
    sourceName: 'iNaturalist',
    sourceId: String(ref),
  };
}

for (const item of IMAGES) {
  const [key, , , alt] = item;
  if (out[key]) continue;
  try {
    const r = await resolve(item);
    const res = await fetch(r.url, { headers: UA, redirect: 'follow' });
    if (!res.ok) throw new Error(`download ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const sha1 = createHash('sha1').update(buf).digest('hex');
    const existing = await client.fetch(
      `*[_type=="sanity.imageAsset" && sha1hash==$h][0]{_id,originalFilename}`,
      { h: sha1 },
    );
    let id;
    if (existing) {
      id = existing._id; // reuse untouched: never rename or replace
      console.log(`reuse   ${key} -> ${existing.originalFilename}`);
    } else {
      const a = await client.assets.upload('image', buf, {
        filename: `nnd-${key}.jpg`,
        contentType: 'image/jpeg',
        title: `${key} (${r.sourceName})`,
        creditLine: r.credit,
        source: { id: r.sourceId, name: r.sourceName, url: r.source },
      });
      id = a._id;
      console.log(`upload  ${key}  ${r.licence}`);
    }
    out[key] = {
      id,
      alt,
      credit:
        r.licence === 'cc0' && !r.credit.includes('Photo') && !item[4] ? null : r.credit,
      licence: r.licence,
      source: r.source,
    };
  } catch (e) {
    failed.push(`${key}: ${e.message}`);
    console.log(`SKIP    ${key}: ${e.message}`);
  }
}
writeFileSync('../scripts/guide-assets.json', JSON.stringify(out, null, 2) + '\n');
console.log(
  `\n${Object.keys(out).length} images in guide-assets.json; ${failed.length} skipped`,
);
