/**
 * Route pass (2026-12-03): corrected endpoints, two new route pages
 * (Mopa, Dharwad), re-measured distances, maps from the same points.
 *
 * WHY: scripts/route-points.mjs documents the wrong coordinates that were
 * in use (Dandeli bus stand ~2 km off, "Dharwad" ~48 km south of Dharwad,
 * Londa ~5 km off). Every figure below was re-measured with two OSRM
 * endpoints on the corrected points; they agree exactly. Dharwad to Dandeli
 * (~55 km) also matches web sources (~56 km via Haliyal). The numbers live
 * HERE once and feed both the route documents and the page FAQs, so the
 * two cannot disagree.
 */
import { readFileSync } from 'node:fs';
import { h1, p, ul, body, callout } from './seo-pt.mjs';
import { faq, fact, rel } from './seo-helpers.mjs';
import { g } from './seo-content-guides.mjs';
import { ORIGINS } from './route-points.mjs';

const GEOM = JSON.parse(
  readFileSync(new URL('./route-geometries.json', import.meta.url), 'utf8'),
);
const ON_ISO = '2026-12-03';
const ON_LABEL = '3 December 2026';
const SRC =
  'OSRM (router.project-osrm.org & routing.openstreetmap.de); dest: Dandeli bus stand (OSM); endpoints in scripts/route-points.mjs';

/** km rounded to the nearest km; drive = mean of the two OSRM endpoints. */
export const MEASURED = {
  'hubballi-airport': { km: 66, drive: '1 hr 10 min' },
  'hubballi-city': { km: 72, drive: '1 hr 12 min' },
  'alnavar-junction': { km: 36, drive: '35 min' },
  'londa-junction': { km: 37, drive: '38 min' },
  'belagavi-airport': { km: 99, drive: '1 hr 32 min' },
  'dabolim-goa': { km: 143, drive: '2 hr 25 min' },
  'mopa-goa': { km: 171, drive: '2 hr 30 min' },
  dharwad: { km: 55, drive: '53 min' },
};
const answer = (slug) =>
  `About ${MEASURED[slug].drive} (${MEASURED[slug].km} km) to Dandeli bus stand, measured on the road ${ON_LABEL}. Your actual pickup may add a few minutes; he quotes with traffic in mind.`;

const NOTES = {
  'mopa-goa': 'North Goa’s newer airport: a longer drive than Dabolim.',
  dharwad: 'On the road in from Hubballi, and closer to Dandeli.',
};

const orig = (slug) => ORIGINS.find((o) => o.slug === slug);
const common = (pickup) => [
  fact('Pickup', pickup),
  fact('Drop', 'Dandeli bus stand, or straight to your stay'),
  fact('Fare', 'Quoted on WhatsApp or call once he knows date, time and group size'),
];
const wa = (from) =>
  `Hi Irshad, we need a pickup from ${from} to Dandeli.\n\nDate and time: \nFlight or train number: \nGroup size: `;

/** Fields every route page gets: the map from the corrected points, geo, gallery. */
const mapFields = (slug, gallery) => ({
  routeStops: GEOM[slug],
  geo: { lat: orig(slug).lat, lng: orig(slug).lon },
  gallery: gallery.map(g),
});
const replaceMeasuredFaq = (base, slug) =>
  (base.faqs ?? []).map((f) =>
    /^About |— about \d/.test(f.answer ?? '') ? { ...f, answer: answer(slug) } : f,
  );

/** Existing route page: refresh map and numbers, add a gallery, an arrival-point image and a callout. */
const existing = (slug, gallery, extra) => ({
  id: `marketing-routes-${slug}`,
  basedOn: `marketing-routes-${slug}`,
  fields: (base) => ({
    ...mapFields(slug, gallery),
    faqs: replaceMeasuredFaq(base, slug),
    body: [...(base.body ?? []), ...body(...extra)],
  }),
});

export const routeDocs = ORIGINS.map((o) => ({
  id: `route-${o.id}`,
  type: 'route',
  basedOn: `route-${o.id}`,
  fields: (base) => ({
    distance: {
      ...base.distance,
      confirmed: true,
      km: MEASURED[o.slug].km,
      drive: MEASURED[o.slug].drive,
      confirmedOn: ON_ISO,
      source: SRC,
    },
    ...(NOTES[o.slug] ? { note: NOTES[o.slug] } : {}),
  }),
}));

const newRoute = (slug, basedOn, f) => ({
  id: `marketing-routes-${slug}`,
  basedOn,
  fields: {
    slug,
    section: 'routes',
    published: true,
    blocker: null,
    eyebrow: 'Route',
    quotes: [],
    sections: [],
    activityName: null,
    stayKind: null,
    routeRefFrom: orig(slug).from,
    ...mapFields(slug, f.gallery),
    ...f.fields,
  },
});

export const pages = [
  ...routeDocs,

  existing(
    'hubballi-airport',
    ['route-hubballi-terminal', 'route-western-ghats-road'],
    [
      g('route-hubballi-terminal'),
      callout(
        'Good to know: Hubballi (HBX) is the closest airport to Dandeli by road. Send Irshad your flight number and he plans the pickup around your landing time.',
      ),
    ],
  ),
  existing(
    'hubballi-city',
    ['route-western-ghats-road'],
    [
      callout(
        'Good to know: if you are coming by train, tell Irshad the train number. He meets it at the station, not at a time you guessed in advance.',
      ),
    ],
  ),
  existing(
    'alnavar-junction',
    ['route-western-ghats-forest'],
    [
      callout(
        'Good to know: Alnavar Junction is the nearest railway station to Dandeli. Tell Irshad your train number and he plans the pickup around it.',
      ),
    ],
  ),
  existing(
    'londa-junction',
    ['route-londa-station', 'route-western-ghats-road'],
    [
      g('route-londa-station'),
      callout(
        'Good to know: if your train runs late, message Irshad. He meets late trains as well as the morning ones.',
      ),
    ],
  ),
  existing(
    'belagavi-airport',
    ['route-belagavi-airport', 'route-western-ghats-road'],
    [
      g('route-belagavi-airport'),
      callout(
        'Good to know: Belagavi (IXG) is a longer drive than Hubballi but a sensible one when that is where your flight lands.',
      ),
    ],
  ),
  existing(
    'dabolim-goa',
    ['route-dabolim-airport', 'route-western-ghats-forest'],
    [
      g('route-dabolim-airport'),
      callout(
        'Good to know: Dabolim (GOI) is closer to Dandeli than Mopa (GOX), whatever the booking sites tell you. Each route page shows its own measured distance.',
      ),
    ],
  ),

  newRoute('mopa-goa', 'marketing-routes-dabolim-goa', {
    gallery: ['route-mopa-exterior', 'route-mopa-airfield', 'route-western-ghats-road'],
    fields: {
      title: 'Mopa airport Goa (GOX) to Dandeli taxi | Namaste Dandeli',
      description:
        'Manohar International Airport at Mopa in North Goa to Dandeli by cab: the road through Bicholim and Satari, how it compares with Dabolim, and how Irshad meets your flight.',
      pageTitle: 'Mopa airport (GOX) to Dandeli taxi',
      lede: 'North Goa’s newer airport. A longer drive than Dabolim, and Irshad still meets you at arrivals.',
      quickFacts: [
        ...common('Manohar International Airport, Mopa (GOX)'),
        fact('Road', 'Mopa → Bicholim → Satari → Khanapur taluk → Dandeli'),
        fact('Best for', 'Guests flying into North Goa'),
      ],
      alongTheWay:
        'From Mopa the road runs inland through Bicholim and Satari, crosses into Karnataka through Khanapur taluk, and finishes through forest in Supa taluk before Dandeli. Allow extra time in the monsoon.',
      body: body(
        h1('Mopa or Dabolim?'),
        p(
          'Goa now has two international airports. Manohar International Airport at Mopa, in Pernem taluka of North Goa, opened for domestic flights on 5 January 2023. Dabolim is the older airport in the south. For Dandeli, [Dabolim](/routes/dabolim-goa) is the shorter drive, so choose Mopa because your flight lands there, not because it looks closer on a booking site. The measured distance and drive time for each are at the top of their pages.',
        ),
        g('route-mopa-exterior'),
        h1('The road'),
        p(
          'The road leaves North Goa through Bicholim and Satari, climbs into the Western Ghats and crosses into Karnataka through Khanapur taluk. The last stretch runs through forest in Supa taluk before Dandeli. It is a drive with bends and ghat stretches, so night arrivals are better planned than improvised.',
        ),
        callout(
          'Good to know: tell Irshad your flight number and landing time. For a late arrival he plans the forest stretch around daylight and your comfort, and tells you honestly if it is better to rest in Goa first.',
        ),
        h1('Making a day of it'),
        p(
          'Once you arrive, a [coracle ride](/things-to-do/coracle-ride) is the gentle start, and [white water rafting](/things-to-do/white-water-rafting) follows on the next day. For forest stays, see [stays in the trees](/stays/in-the-trees).',
        ),
      ),
      faqs: [
        faq('How far is Mopa airport from Dandeli?', answer('mopa-goa')),
        faq(
          'Is Mopa or Dabolim better for Dandeli?',
          'Dabolim is closer to Dandeli, so it is the shorter drive. Mopa makes sense when your flight lands there. The cab is the same either way.',
        ),
        faq(
          'Is there a taxi from Mopa airport to Dandeli?',
          'Yes. Irshad meets your flight at Mopa and drives you to Dandeli. Message him your flight number and landing time.',
        ),
      ],
      relatedPages: [
        rel('routes', 'dabolim-goa'),
        rel('routes', 'londa-junction'),
        rel('things-to-do', 'jungle-safari'),
      ],
      heroImage: g('route-mopa-exterior'),
      cardImage: g('route-mopa-airfield'),
      whatsappMessage: wa('Mopa airport (GOX)'),
      enquiryTopic: 'Mopa airport',
    },
  }),

  newRoute('dharwad', 'marketing-routes-hubballi-city', {
    gallery: [
      'route-dharwad-station',
      'route-dharwad-clock-tower',
      'route-western-ghats-forest',
    ],
    fields: {
      title: 'Dharwad to Dandeli taxi | Namaste Dandeli',
      description:
        'Dharwad to Dandeli by cab: the Haliyal road, pickups from Dharwad railway station or your hotel, and why Dharwad is closer to Dandeli than Hubballi.',
      pageTitle: 'Dharwad to Dandeli taxi',
      lede: 'The university town on the Haliyal road, and a shorter drive to Dandeli than Hubballi.',
      quickFacts: [
        ...common('Dharwad railway station, or your hotel in Dharwad'),
        fact('Road', 'Dharwad → Haliyal → Alur → Dandeli'),
        fact('Best for', 'Guests already in Dharwad or arriving at Dharwad station'),
      ],
      alongTheWay:
        'The road leaves Dharwad taluk for Haliyal, then follows the forest-edge road through Alur into Dandeli. Irshad is based at Alur, on this same stretch.',
      body: body(
        h1('Why Dharwad is an easy start'),
        p(
          'Dharwad sits about twenty minutes from Hubballi, with its own railway station, Karnatak University and the sweet shops the town is known for. For Dandeli it is the better starting point: the drive is shorter than from Hubballi because Dharwad lies further along the Haliyal road. The measured distance and drive time are at the top of this page.',
        ),
        g('route-dharwad-station'),
        h1('The road'),
        p(
          'From Dharwad the road runs to Haliyal and then into the forest-edge stretch toward Dandeli. Irshad lives at Alur, on that last stretch, so it is a road he drives every week.',
        ),
        callout(
          'Good to know: if you arrive at Dharwad station, message Irshad your train number. He meets the train and you can be in Dandeli the same afternoon.',
        ),
        g('route-dharwad-clock-tower'),
        h1('Before you leave Dharwad'),
        p(
          'Dharwad is known for its peda, a milk sweet, and Irshad will stop if you ask. After you arrive, see [things to do in Dandeli](/things-to-do) and [stays](/stays).',
        ),
      ),
      faqs: [
        faq('How far is Dharwad from Dandeli?', answer('dharwad')),
        faq(
          'Is Dharwad closer to Dandeli than Hubballi?',
          'Yes. Dharwad lies further along the Haliyal road, so the drive to Dandeli is shorter than from Hubballi. Each page shows its measured distance.',
        ),
        faq(
          'Is there a taxi from Dharwad railway station to Dandeli?',
          'Yes. Irshad meets your train at Dharwad and drives you to Dandeli. Message him your train number and arrival time.',
        ),
      ],
      relatedPages: [
        rel('routes', 'hubballi-city'),
        rel('routes', 'hubballi-airport'),
        rel('things-to-do', 'white-water-rafting'),
      ],
      heroImage: g('route-dharwad-station'),
      cardImage: g('route-dharwad-clock-tower'),
      whatsappMessage: wa('Dharwad'),
      enquiryTopic: 'Dharwad',
    },
  }),

  {
    id: 'marketing-routes-hub',
    basedOn: 'marketing-routes-hub',
    fields: (base) => ({
      description:
        'Cab transfers to Dandeli from Hubballi, Dharwad, Belagavi, Goa (Dabolim and Mopa), Alnavar and Londa: which arrival point suits you, measured on the road, with Irshad meeting you.',
      body: [
        ...body(
          h1('Which arrival point suits you?'),
          ...ul([
            '[Hubballi Airport (HBX)](/routes/hubballi-airport): the nearest airport, via Dharwad and Haliyal.',
            '[Hubballi city and station](/routes/hubballi-city): for guests already in the city or arriving by train.',
            '[Dharwad](/routes/dharwad): on the Haliyal road, closer to Dandeli than Hubballi.',
            '[Belagavi Airport (IXG)](/routes/belagavi-airport): farther, but right if that is where your flight lands.',
            '[Dabolim, Goa (GOI)](/routes/dabolim-goa): closer than Mopa, over the Anmod Ghat.',
            '[Mopa, Goa (GOX)](/routes/mopa-goa): North Goa’s newer airport, a longer drive than Dabolim.',
            '[Alnavar Junction](/routes/alnavar-junction): the closest railway stop.',
            '[Londa Junction](/routes/londa-junction): the stop for Goa and Konkan coast arrivals, near the Ramnagar junction.',
          ]),
        ),
        ...(base.body ?? []).slice(7),
      ],
      faqs: (base.faqs ?? []).map((f) =>
        /— about \d/.test(f.answer ?? '')
          ? {
              ...f,
              answer: `Hubballi Airport (HBX) — about ${MEASURED['hubballi-airport'].km} km by road to Dandeli bus stand on the measured route. Belagavi (IXG) works when that is where your flight lands.`,
            }
          : f,
      ),
    }),
  },
];
