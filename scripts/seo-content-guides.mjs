/**
 * Guide pass: the nine place/activity stubs, Kali Tiger Reserve, hornbills,
 * and additions to the live pages, driven by Search Console queries.
 *
 * SOURCING (see docs/dandeli-facts.md, "Guide pass 2026-12"):
 *   Karnataka Tourism (karnatakatourism.org) pages for Magod Falls,
 *   Sathodi Falls, Kali Tiger Reserve and Water thrills at Dandeli;
 *   Wikipedia for Supa Dam, Magod Falls, Sathodi Falls, Ulavi, Kali Tiger
 *   Reserve. A fact is used only where two sources agree or one official
 *   page states it. Nothing here carries a price, a timing, an entry fee,
 *   a drive time or a distance: those either render from the Confirmed<T>
 *   route data or are left for the phone call with Irshad.
 *
 * VOICE: the site's own. Plain, warm, honest about limits ("nobody can
 * honestly promise"), Irshad in the third person. No partner resort or
 * operator is named, and no activity is presented as something Irshad runs.
 *
 * Images: scripts/guide-assets.json, uploaded by upload-guide-images.mjs
 * with licence and credit read from Wikimedia Commons.
 */
import { readFileSync } from 'node:fs';
import { h1, h2, p, ul, body, callout } from './seo-pt.mjs';
import { faq, fact, rel, addFaqs, image } from './seo-helpers.mjs';

const A = JSON.parse(
  readFileSync(new URL('./guide-assets.json', import.meta.url), 'utf8'),
);
/** A guide image as a Sanity imageWithMeta value (hero, card or inline body block). */
export const g = (key) => {
  const a = A[key];
  if (!a) throw new Error(`unknown guide image ${key}`);
  return image(a.id, a.alt, a.credit, a.licence, 'region', a.hotspot);
};

/** Homepage + hub order (top to bottom). Drag-and-drop in Studio replaces it later. */
export const THINGS_ORDER = [
  'supa-dam',
  'syntheri-rocks',
  'jungle-safari',
  'kali-tiger-reserve',
  'white-water-rafting',
  'sykes-point',
  'coracle-ride',
  'birdwatching',
  'hornbills',
  'magod-falls',
  'sathodi-falls',
  'kavala-caves',
  'ulavi',
  'anshi-sightseeing',
  'kayaking',
  'zorbing',
  'zipline',
  'river-crossing',
];
export const ACTIVITY_ORDER = [
  'activity-6', // Supa Dam
  'activity-4', // Syntheri Rocks
  'activity-1', // Jungle safari
  'activity-0', // White water rafting
  'activity-5', // Sykes Point
  'activity-2', // Coracle ride
  'activity-3', // Birdwatching
];

/**
 * Per-page media: hero, card (the /things-to-do hub tile) and carousel gallery.
 * Cards are all different on purpose. Keys are in scripts/guide-assets.json.
 */
export const MEDIA = {
  'kali-tiger-reserve': {
    card: 'kali-tiger-wild',
    gallery: [
      'kali-tiger-wild',
      'black-panther-kabini',
      'kali-gaur-grazing',
      'ganeshgudi-giant-squirrel',
      'kali1',
      'kali-watering-hole-tree',
      'kali-morning-rays',
    ],
  },
  'jungle-safari': {
    gallery: [
      'kali-evergreen-road',
      'kali-kadra-deciduous',
      'kali-forest-stream',
      'kali-watering-hole-tree',
    ],
  },
  'anshi-sightseeing': {
    hero: 'anshi-park-view-2',
    card: 'anshi-park-view-1',
    gallery: ['anshi-park-view-1', 'anshi-park-view-2', 'kali-castlerock-evergreen'],
  },
  ulavi: {
    hero: 'kali-kadra-deciduous',
    card: 'kali-forest-stream',
    gallery: ['kali-forest-stream', 'kali-kadra-deciduous', 'kali-morning-rays'],
  },
  'kavala-caves': {
    hero: 'kav1',
    card: 'kali-castlerock-evergreen',
    gallery: ['kav1', 'kali-castlerock-evergreen', 'kali-watering-hole-tree'],
  },
  'magod-falls': { gallery: ['magod1', 'magod2', 'magod-falls-in-flow'] },
  'sathodi-falls': { gallery: ['sath1', 'sath2', 'sath3', 'sathodi-falls-sirsi-road'] },
  hornbills: {
    gallery: ['horn3', 'horn4', 'horn5', 'horn6', 'hornbill-malabar-pied-pair'],
  },
  birdwatching: {
    gallery: [
      'gan1',
      'gan2',
      'bird-racket-tailed-drongo',
      'bird-velvet-fronted-nuthatch',
      'bird-brown-boobook',
    ],
  },
  kayaking: {
    hero: 'river-kali-dandeli-1',
    card: 'river-kali-trees',
    gallery: ['river-kali-dandeli-1', 'river-kali-trees', 'river-kali-silent'],
  },
  zorbing: {
    hero: 'river-kali-bridge-flow',
    card: 'river-kali-view',
    gallery: ['river-kali-bridge-flow', 'river-kali-view'],
  },
  zipline: {
    hero: 'kali-morning-rays',
    card: 'kali-evergreen-road',
    gallery: ['kali-morning-rays', 'kali-evergreen-road'],
  },
  'river-crossing': {
    hero: 'kr2',
    card: 'river-kali-silent',
    gallery: ['kr2', 'river-kali-silent', 'river-kali-dandeli-1'],
  },
  'supa-dam': { gallery: ['supa1', 'supa2', 'kr1'] },
  'white-water-rafting': { gallery: ['raft1', 'raft2', 'river-kali-evening'] },
};

const wa = (what) =>
  `Hi Irshad, we would like to ${what}.\n\nDates: \nGroup size: \nPickup from: `;

/** New things-to-do page: base is the stub (or a live page) so section/slug/ids carry over. */
const newPage = (slug, basedOn, f) => ({
  id: `marketing-things-to-do-${slug}`,
  basedOn,
  fields: {
    slug,
    section: 'things-to-do',
    activityName: null,
    quotes: [],
    published: true,
    blocker: null,
    eyebrow: 'Things to do',
    sections: [],
    ...f,
  },
});

/** Existing live page: keep everything, add to it. */
const extend = (id, f) => ({
  id,
  basedOn: id,
  fields: (base) => f(base),
});
const more = (base, ...parts) => [...(base.body ?? []), ...body(...parts)];
const ig = (k) => g(k); // inline body image block (same shape)

export const pages = [
  /* ---------------------------------------------------------------- new */
  newPage('kali-tiger-reserve', 'marketing-things-to-do-jungle-safari', {
    title: 'Kali Tiger Reserve, Dandeli: safari, wildlife and the name | Namaste Dandeli',
    description:
      'Kali Tiger Reserve is the current name of the Dandeli–Anshi reserve: black panthers, four hornbills, two jungle-safari slots a day, and how to plan it.',
    pageTitle: 'Kali Tiger Reserve, Dandeli',
    lede: 'The forest around Dandeli, officially Kali Tiger Reserve since December 2015, and one of India’s best-known black panther territories.',
    quickFacts: [
      fact('Official name', 'Kali Tiger Reserve'),
      fact('Previous name', 'Dandeli–Anshi (renamed December 2015)'),
      fact('Made of', 'Dandeli Wildlife Sanctuary and Anshi National Park'),
      fact('Size', 'Over 1,300 sq km'),
      fact('Hornbills', 'All four of its resident species'),
      fact('Safari slots', '6–8 AM and 4–6 PM, about 2 hours'),
    ],
    body: body(
      h1('The name, and why you still see two'),
      p(
        'The reserve was renamed from Dandeli–Anshi to Kali Tiger Reserve by gazette notification in December 2015. Older websites, and some official pages, still use the former name, which is why a search often shows both.',
      ),
      ig('kali1'),
      h1('What it is made of'),
      p(
        'The reserve joins two contiguous protected areas: Dandeli Wildlife Sanctuary and Anshi National Park, with the Kali river running through the middle. The reserve as a whole is quoted at over 1,300 sq km, a figure that varies between sources and between its core and its whole, so we use the round number rather than a precise one that might be wrong. The land is deep valleys, dense forest and narrow hill slopes.',
      ),
      h1('What lives here'),
      p(
        'Karnataka Tourism lists tiger, leopard, elephant, bison, wild dog, sambar, spotted deer, sloth bear and wild boar among the residents, with hanuman langur and bonnet macaque in the trees. It also records all four of the resident hornbill species, which is why [birdwatchers](/things-to-do/birdwatching) and [hornbill](/things-to-do/hornbills) fans come.',
      ),
      ig('kali-tiger-wild'),
      p(
        'The tiger above was photographed in the wild in Uttara Kannada. Tigers are here but rarely seen, and no one can honestly promise you one. What you can count on is the forest.',
      ),
      h2('The black panther'),
      p(
        'Kali is one of India’s best-known black panther territories. A black panther is not a separate species: it is a leopard with a dark colour variant, called melanistic. Sightings are rare and no one can honestly promise one.',
      ),
      ig('black-panther-kabini'),
      callout(
        'A note on the photograph: it shows a black panther at Kabini, another Karnataka reserve, because we do not have a free-licensed photograph from Kali itself. It is here to show what the animal looks like, not to suggest you will see one on a safari.',
      ),
      h2('Gaur, squirrels and the rest'),
      p(
        'Bison, called gaur in India, graze in open forest clearings, and the Malabar giant squirrel, with its long dark tail, moves through the canopy around Ganeshgudi. Both are far more likely to be seen than a big cat.',
      ),
      ig('kali-gaur-grazing'),
      ig('ganeshgudi-giant-squirrel'),
      ig('kali5'),
      h1('How people see it'),
      p(
        'The usual way is a two-hour open-jeep [jungle safari](/things-to-do/jungle-safari) with a forest department guide, in the 6–8 AM or 4–6 PM slot. Karnataka Tourism asks you to report at least fifteen minutes before departure. The gate and fee are set by the Forest Department and change, so Irshad confirms them before you commit rather than quoting a figure that may be out of date. The safari is usually closed in the monsoon.',
      ),
      ig('kali2'),
      h1('Around the reserve'),
      ...ul([
        '[Syntheri Rocks](/things-to-do/syntheri-rocks), the 300 ft granite monolith inside the sanctuary.',
        '[Kavala Caves](/things-to-do/kavala-caves), limestone caves reached on foot through the forest.',
        '[Ulavi](/things-to-do/ulavi) and [Anshi](/things-to-do/anshi-sightseeing), on the western side.',
        'The Kali itself: [rafting](/things-to-do/white-water-rafting) and [coracle rides](/things-to-do/coracle-ride).',
      ]),
    ),
    faqs: [
      faq(
        'What is Kali Tiger Reserve called today?',
        'Kali Tiger Reserve is the current official name, since December 2015. It was previously called the Dandeli–Anshi reserve, and some older pages still use that name.',
      ),
      faq(
        'Is Kali Tiger Reserve the same as Dandeli Wildlife Sanctuary?',
        'Dandeli Wildlife Sanctuary is one part of it. The reserve also includes Anshi National Park, and the two sit side by side along the Kali river.',
      ),
      faq(
        'Can you see a black panther or a tiger at Kali Tiger Reserve?',
        'Both live here, and Kali is one of India’s best-known black panther territories, but sightings are rare and no one can honestly promise one. Go for the forest, the birds and the river; treat a big cat as a gift.',
      ),
      faq(
        'What time is the Kali Tiger Reserve jungle safari?',
        'The jeep safari runs twice a day, 6–8 AM and 4–6 PM, and lasts about two hours. It is usually closed in the monsoon. Irshad confirms the gate and the day’s arrangements when you message him.',
      ),
      faq(
        'How big is Kali Tiger Reserve?',
        'The reserve as a whole is quoted at over 1,300 sq km. It is made of Dandeli Wildlife Sanctuary and Anshi National Park, and sources give different figures for the core and the whole, so we avoid a precise number.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'jungle-safari'),
      rel('things-to-do', 'hornbills'),
      rel('things-to-do', 'birdwatching'),
      rel('things-to-do', 'syntheri-rocks'),
    ],
    heroImage: g('kali1'),
    cardImage: g('kali3'),
    whatsappMessage: wa('see Kali Tiger Reserve'),
    enquiryTopic: 'Kali Tiger Reserve',
  }),

  newPage('hornbills', 'marketing-things-to-do-birdwatching', {
    title: 'Hornbills in Dandeli: the four species and where to look | Namaste Dandeli',
    description:
      'Four hornbill species live around Dandeli: Great Pied, Malabar Pied, Malabar Grey and Indian Grey. How to tell them apart and why early mornings matter.',
    pageTitle: 'Hornbills in Dandeli',
    lede: 'Four of India’s nine hornbill species live in the forest around Dandeli. Here is how to tell them apart and how to give yourself a fair chance of seeing one.',
    quickFacts: [
      fact('Species here', 'Four of India’s nine'),
      fact('Which four', 'Great Pied, Malabar Pied, Malabar Grey, Indian Grey'),
      fact('Best time of day', 'Early morning'),
      fact('Base for birders', 'Ganeshgudi'),
    ],
    body: body(
      h1('The four, and how to tell them apart'),
      p(
        'Karnataka Tourism records all four species as residents of Kali Tiger Reserve. They are different sizes, and once you know what to look for they are not hard to tell apart.',
      ),
      ...ul([
        '**Great Pied Hornbill:** the giant. A big yellow casque on top of a yellow bill, and a black-and-white body.',
        '**Malabar Pied Hornbill:** a smaller black-and-white hornbill with a pale bill and a casque. It is the one photographers have recorded around Dandeli.',
        '**Malabar Grey Hornbill:** a grey hornbill of the Western Ghats forest, usually keeping to leafy cover.',
        '**Indian Grey Hornbill:** also grey, and often seen sitting on a bare branch or a dead tree.',
      ]),
      ig('horn3'),
      h1('Why the hornbills are here'),
      p(
        'Hornbills depend on big old forest: tall fruiting trees to feed in and tree holes to nest in. That is what the Western Ghats forest of Kali Tiger Reserve still has, which is why serious birders choose this corner of Karnataka.',
      ),
      ig('horn4'),
      h1('Giving yourself a fair chance'),
      ...ul([
        'Go early. Birds are most active in the first hours of the morning, so a birding outing starts at first light and runs three to four hours.',
        'Be quiet and patient near fruiting trees. Hornbills visit the same trees again and again.',
        'Bring binoculars if you have them. A hornbill high in a canopy is a small shape without them.',
        'Expect to see some days and not others. No guide can promise a particular species on a particular day, and we will not.',
      ]),
      ig('horn5'),
      h1('Plan it with the rest of the trip'),
      p(
        'Hornbill mornings pair well with a [coracle ride](/things-to-do/coracle-ride) on the Kali, a [jungle safari](/things-to-do/jungle-safari) in the afternoon slot, and a [stay in the trees](/stays/in-the-trees). For the full bird picture, read [birdwatching in Dandeli](/things-to-do/birdwatching).',
      ),
    ),
    faqs: [
      faq(
        'Which hornbills can you see near Dandeli?',
        'Four of India’s nine hornbill species live here: the Great Pied, Malabar Pied, Malabar Grey and Indian Grey.',
      ),
      faq(
        'Where is the best place to see hornbills in Dandeli?',
        'Forest edge and fruiting trees inside and around Kali Tiger Reserve. Ganeshgudi is where serious birders base themselves.',
      ),
      faq(
        'What is the best time of day to see hornbills?',
        'Early morning, in the first hours after first light, when birds are most active.',
      ),
      faq(
        'Is the Great Pied Hornbill the same as the great hornbill?',
        'Yes. The Great Pied Hornbill is the species also called the great hornbill, the largest of the four found here.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'birdwatching'),
      rel('things-to-do', 'kali-tiger-reserve'),
      rel('things-to-do', 'jungle-safari'),
      rel('stays', 'in-the-trees'),
    ],
    heroImage: g('horn3'),
    cardImage: g('horn6'),
    whatsappMessage: wa('go looking for hornbills'),
    enquiryTopic: 'Hornbills',
  }),

  newPage('magod-falls', 'marketing-things-to-do-magod-falls', {
    title: 'Magod Falls near Dandeli: height, season and viewpoint | Namaste Dandeli',
    description:
      'Magod Falls, where the Bedti river drops about 650 ft in two leaps near Yellapur: when it flows best, what the viewpoint is like, and how to fit it in from Dandeli.',
    pageTitle: 'Magod Falls',
    lede: 'The Bedti river drops about 650 feet in two leaps into a forested ravine near Yellapur. It is a long day out from Dandeli, and worth planning for the right season.',
    quickFacts: [
      fact('River', 'Bedti (also written Bedthi)'),
      fact('Drop', 'About 650 ft (nearly 200 m), in two leaps'),
      fact('Where', 'Yellapur taluk, Uttara Kannada'),
      fact('Best season', 'July to December; thin in summer'),
      fact('Viewpoint', 'A railed walkway from the parking area'),
    ],
    geo: { lat: 14.8481683, lng: 74.7502736 },
    body: body(
      h1('What Magod Falls is'),
      p(
        'Magod Falls is on the Bedti river in Yellapur taluk, about 17 km from Yellapur town. The river takes two distinct leaps, about 650 ft in all, into a rocky ravine. It is not on the Kali, and it is not part of the Dandeli rafting circuit: it sits on the Yellapur side of the district.',
      ),
      ig('magod1'),
      h1('When to go'),
      p(
        'Karnataka Tourism gives July to December as the best season. In summer the river runs thin and the falls shrink to a trickle, so a trip in the dry months can disappoint. If the monsoon is heavy, the road and the viewpoint can be wet and misty, which is part of the show but worth knowing.',
      ),
      h1('At the falls'),
      p(
        'A well-built walkway with handrails runs from the parking area to the viewpoint, so you do not need to scramble. The gorge is deep and steep, and the viewpoint is for looking, not for climbing down.',
      ),
      ig('magod2'),
      h1('Fitting it into a Dandeli trip'),
      p(
        'This is a day out in its own right rather than an add-on to a morning of rafting. Irshad can plan the drive from your stay and tell you what the road is like that week. Pair it with [Sathodi Falls](/things-to-do/sathodi-falls) on the same side of the district, and keep Dandeli’s own [rafting](/things-to-do/white-water-rafting) and [Supa Dam](/things-to-do/supa-dam) for another day.',
      ),
    ),
    faqs: [
      faq(
        'How high is Magod Falls?',
        'About 650 ft (nearly 200 m). The Bedti river drops in two distinct leaps into a rocky ravine.',
      ),
      faq(
        'Which river is Magod Falls on, and where is it?',
        'The Bedti river, in Yellapur taluk of Uttara Kannada district, about 17 km from Yellapur.',
      ),
      faq(
        'When is the best time to visit Magod Falls?',
        'July to December. In summer the water is thin and the falls are far less impressive.',
      ),
      faq(
        'Is Magod Falls close to Dandeli?',
        'It is on the Yellapur side of Uttara Kannada, so it is a full day trip rather than a short detour. Ask Irshad for the drive from where you are staying.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'sathodi-falls'),
      rel('things-to-do', 'kavala-caves'),
      rel('things-to-do', 'supa-dam'),
    ],
    heroImage: g('magod2'),
    cardImage: g('magod1'),
    whatsappMessage: wa('visit Magod Falls'),
    enquiryTopic: 'Magod Falls',
  }),

  newPage('sathodi-falls', 'marketing-things-to-do-sathodi-falls', {
    title: 'Sathodi Falls near Dandeli: access, swimming and season | Namaste Dandeli',
    description:
      'Sathodi Falls drops about 15 m into a green pool in the Western Ghats near Yellapur. What the access is like, what to know before a swim, and when to go.',
    pageTitle: 'Sathodi Falls',
    lede: 'A wide fall of about 15 metres into a green pool, in the forest near Yellapur. Pretty, rocky and not for flip-flops.',
    quickFacts: [
      fact('Height', 'About 15 m'),
      fact('Drains to', 'The Kodasalli reservoir on the Kali'),
      fact('Nearest town', 'Yellapur'),
      fact('Season', 'Flows for most of the year; fullest after the monsoon'),
      fact('Swimming', 'Shallow below the falls; take care with children'),
    ],
    body: body(
      h1('What Sathodi Falls is'),
      p(
        'Sathodi Falls plunges from about 15 metres in the thick Western Ghats forest near Yellapur. The stream drains into the backwaters of the Kodasalli reservoir, which feeds the Kali, so it is part of the same river story as Dandeli even though it is a drive away.',
      ),
      ig('sath1'),
      h1('Getting down to it'),
      p(
        'Buses run only as far as Yellapur, and the last stretch is small paths through bushes and rocky ground. Wear shoes with grip and expect to use your hands in places. It is an easy walk for most people and a poor one in wet sandals.',
      ),
      h1('Swimming, honestly'),
      p(
        'Karnataka Tourism says the water below the falls is not too deep and is good for a dip or a short swim, with care, especially with children. Rock is slippery and a monsoon pool can change depth and colour overnight. If the water is brown and fast, stay out.',
      ),
      ig('sath2'),
      h1('When to go'),
      p(
        'Because it sits in dense forest, Sathodi flows for most of the year. It is fullest after the monsoon, when the pool below is deepest and the rocks are slick. In the dry months it is calmer and the walk is easier.',
      ),
      ig('sath3'),
      h1('With the rest of the day'),
      p(
        'Pair it with [Magod Falls](/things-to-do/magod-falls), which is on the same side of the district. Irshad plans the drive from your stay and tells you honestly if a road or a path is a poor idea that week. Or keep Dandeli for the river: [rafting](/things-to-do/white-water-rafting) and a [coracle ride](/things-to-do/coracle-ride).',
      ),
    ),
    faqs: [
      faq(
        'How high is Sathodi Falls?',
        'About 15 metres, according to Karnataka Tourism and Wikipedia.',
      ),
      faq(
        'Can you swim at Sathodi Falls?',
        'The water below the falls is not too deep and is suitable for a dip or short swim, but take care, especially with children. Rocks are slippery and the pool changes with rain.',
      ),
      faq(
        'How do you reach Sathodi Falls?',
        'Buses run to Yellapur and a taxi covers the rest. The last stretch is on foot along small paths through bushes and rocky ground.',
      ),
      faq(
        'Which river does Sathodi Falls drain into?',
        'The stream flows into the backwaters of the Kodasalli reservoir, which is on the Kali.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'magod-falls'),
      rel('things-to-do', 'kavala-caves'),
      rel('things-to-do', 'coracle-ride'),
    ],
    heroImage: g('sath1'),
    cardImage: g('sath2'),
    whatsappMessage: wa('visit Sathodi Falls'),
    enquiryTopic: 'Sathodi Falls',
  }),

  newPage('kavala-caves', 'marketing-things-to-do-kavala-caves', {
    title: 'Kavala Caves near Dandeli: limestone caves in the forest | Namaste Dandeli',
    description:
      'Kavala Caves are natural limestone caves with a Shivalinga formation, reached on foot through the forest near Dandeli. What to expect and how access works.',
    pageTitle: 'Kavala Caves',
    lede: 'Natural limestone caves in the forest, with a Shivalinga formation inside. A trek with a payoff, and a pilgrimage for many.',
    quickFacts: [
      fact('What', 'Natural limestone caves with a Shivalinga formation'),
      fact('Where', 'In the forest near Dandeli, within the Kali Tiger Reserve area'),
      fact('How', 'On foot through the forest, down steps'),
      fact('Access', 'Controlled by the Forest Department'),
      fact('Season', 'Cooler months are the comfortable ones'),
    ],
    body: body(
      h1('What Kavala Caves are'),
      p(
        'Kavala Caves are natural limestone caves in the forest near Dandeli. Inside there are stalagmite formations and a Shivalinga, which is why the caves are a pilgrimage site as well as an adventure. They are small, tight and dim, not a big cavern.',
      ),
      ig('kav1'),
      h1('The walk in'),
      p(
        'You reach the caves on foot through the forest, down a flight of steps. Going down is the easy half; the climb back is the one to plan for. Shoes with grip, water and a torch are the sensible kit.',
      ),
      h1('Access and permission'),
      p(
        'The caves sit inside forest department land, so access is controlled and can change, for example after heavy rain or for festivals. Irshad checks whether access is open and what arrangements apply before he drives you, and tells you honestly if the answer is no.',
      ),
      ig('kali5'),
      h1('When to go'),
      p(
        'Dry, cool months are the comfortable ones. In the monsoon, forest paths turn muddy and steps get slippery. Pair it with a [jungle safari](/things-to-do/jungle-safari) in the same stretch of forest, or read about [Kali Tiger Reserve](/things-to-do/kali-tiger-reserve).',
      ),
    ),
    faqs: [
      faq(
        'What are Kavala Caves?',
        'Natural limestone caves in the forest near Dandeli, with stalagmite formations and a Shivalinga. They are a place of pilgrimage as well as a trek.',
      ),
      faq(
        'How do you reach Kavala Caves?',
        'On foot through the forest, down a flight of steps. The climb back up is the hard part.',
      ),
      faq(
        'Do you need permission to visit Kavala Caves?',
        'Access is controlled by the Forest Department and can change. Irshad confirms whether the caves are open and what applies before he takes you.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'kali-tiger-reserve'),
      rel('things-to-do', 'jungle-safari'),
      rel('things-to-do', 'ulavi'),
    ],
    heroImage: g('kav1'),
    cardImage: g('kav1'),
    whatsappMessage: wa('visit Kavala Caves'),
    enquiryTopic: 'Kavala Caves',
  }),

  newPage('ulavi', 'marketing-things-to-do-ulavi', {
    title: 'Ulavi near Dandeli: Channabasaveshwara temple and caves | Namaste Dandeli',
    description:
      'Ulavi, in the Western Ghats forest, is a Lingayat pilgrimage centre around the samadhi of Channabasavanna, with caves and forest all around.',
    pageTitle: 'Ulavi',
    lede: 'A forest village with the samadhi of the Lingayat saint Channabasavanna, and caves in the hills around it.',
    quickFacts: [
      fact('What', 'Pilgrimage centre of the Lingayat faith'),
      fact('Who', 'Samadhi of Channabasavanna, a revered saint'),
      fact('Where', 'Joida (Supa) taluk, Uttara Kannada'),
      fact('Also here', 'Akka Nagalambike cave, in the hills'),
      fact('Setting', 'Dense Western Ghats forest'),
    ],
    geo: { lat: 15.0064658, lng: 74.5092623 },
    body: body(
      h1('Who Ulavi is for'),
      p(
        'Ulavi is first a place of pilgrimage. It holds the samadhi of Channabasavanna, one of the most revered saints of the Lingayat faith, who by tradition travelled here from Kalyana in the 12th century. The temple has been looked after by a trust of the Kittur family for more than 200 years. Pilgrims from across Karnataka come for the annual jathre.',
      ),
      ig('kali3'),
      h1('The forest around it'),
      p(
        'Ulavi sits in the Western Ghats, in thick forest that is home to tiger, leopard, elephant and other wildlife. That is the reason to go slowly and be sensible on the road, particularly early or late in the day. It is also why a visit combines naturally with [Kali Tiger Reserve](/things-to-do/kali-tiger-reserve).',
      ),
      h1('The caves'),
      p(
        'The hills hold caves, among them the Akka Nagalambike cave, named after Channabasavanna’s mother. Treat cave visits as a walk with a guide, not a casual scramble, and expect access arrangements to change. Irshad finds out what is open before he takes you.',
      ),
      ig('kali2'),
      h1('Respect and timing'),
      p(
        'It is a working temple and a pilgrim site, so dress modestly and keep voices low. It is busiest around the jathre; if you would rather have it quiet, go on another week. Tell Irshad what you are hoping to see and he will say honestly whether it works that day.',
      ),
    ),
    faqs: [
      faq(
        'What is Ulavi known for?',
        'The Channabasaveshwara temple, a pilgrimage centre of the Lingayat faith that holds the samadhi of the saint Channabasavanna, and the caves in the surrounding hills.',
      ),
      faq(
        'Where is Ulavi?',
        'In Joida (Supa) taluk of Uttara Kannada district, in the Western Ghats forest.',
      ),
      faq(
        'Is Ulavi a trek or a temple visit?',
        'It is first a temple and pilgrimage site. Caves and forest walks are possible around it, but access can change, so Irshad checks first.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'kali-tiger-reserve'),
      rel('things-to-do', 'anshi-sightseeing'),
      rel('things-to-do', 'kavala-caves'),
    ],
    heroImage: g('kali3'),
    cardImage: g('kali3'),
    whatsappMessage: wa('visit Ulavi'),
    enquiryTopic: 'Ulavi',
  }),

  newPage('anshi-sightseeing', 'marketing-things-to-do-anshi-sightseeing', {
    title: 'Anshi, Kali Tiger Reserve: the western side of the forest | Namaste Dandeli',
    description:
      'Anshi National Park is the western half of Kali Tiger Reserve. What it is, how it differs from the Dandeli side, and how to plan a day around it.',
    pageTitle: 'Anshi',
    lede: 'Anshi National Park is the western half of Kali Tiger Reserve: deeper forest, fewer people, and the same river.',
    quickFacts: [
      fact('What', 'Anshi National Park, part of Kali Tiger Reserve'),
      fact('Other half', 'Dandeli Wildlife Sanctuary'),
      fact('Setting', 'Deep valleys and dense forest on the Kali'),
      fact('Wildlife', 'Black panther, tiger, elephant and hornbills'),
    ],
    body: body(
      h1('Anshi in one line'),
      p(
        'Kali Tiger Reserve is made of two parts. Dandeli Wildlife Sanctuary is the side most visitors know. Anshi National Park is the other part: deep valleys, dense forest and narrow hill slopes overlooking the Kali. Older websites use “Dandeli–Anshi” for the whole reserve, which is its former name.',
      ),
      ig('kali2'),
      h1('What to expect'),
      p(
        'Anshi is about forest more than sights. It is quiet, green and sparsely visited. The same wildlife as the rest of the reserve lives here, including the black panther, but no one can honestly promise a sighting, and Irshad will not.',
      ),
      ig('kali1'),
      h1('How to see it'),
      p(
        'Most visitors see the reserve through the two-hour [jungle safari](/things-to-do/jungle-safari). Whether other access in Anshi is open to you depends on the Forest Department, and it changes. Tell Irshad what you are hoping for and he will find out what is possible before you set out.',
      ),
      h1('Around it'),
      p(
        '[Ulavi](/things-to-do/ulavi) is on the western side too, and [Kali Tiger Reserve](/things-to-do/kali-tiger-reserve) explains how the whole reserve fits together.',
      ),
    ),
    faqs: [
      faq(
        'What is Anshi National Park?',
        'The western part of Kali Tiger Reserve, next to Dandeli Wildlife Sanctuary. Together they make the reserve.',
      ),
      faq(
        'Is Anshi the same as Kali Tiger Reserve?',
        'Anshi National Park is one part of Kali Tiger Reserve. The reserve was called Dandeli–Anshi until December 2015.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'kali-tiger-reserve'),
      rel('things-to-do', 'ulavi'),
      rel('things-to-do', 'jungle-safari'),
    ],
    heroImage: g('kali2'),
    cardImage: g('kali1'),
    whatsappMessage: wa('see Anshi'),
    enquiryTopic: 'Anshi',
  }),

  newPage('kayaking', 'marketing-things-to-do-kayaking', {
    title: 'Kayaking in Dandeli: on the Kali river | Namaste Dandeli',
    description:
      'Kayaking on the Kali near Dandeli: where it is based, the season when the river flows well, and how to line it up with rafting and a coracle ride.',
    pageTitle: 'Kayaking in Dandeli',
    lede: 'A quiet way onto the Kali, run by licensed operators on the river stretches near Ganeshgudi.',
    quickFacts: [
      fact('Where', 'Designated stretches of the Kali, mainly near Ganeshgudi'),
      fact('Season', 'November to June, when the flow is good'),
      fact('Run by', 'Licensed operators, with safety gear'),
      fact('Rapids on the river', 'Easy to moderate'),
    ],
    body: body(
      h1('Kayaking on the Kali'),
      p(
        'Karnataka Tourism lists kayaking among the water activities on designated stretches of the Kali, mainly near Ganeshgudi, run by licensed private and forest-authorised teams with proper safety gear. The rapids are classed as easy to moderate.',
      ),
      ig('kr1'),
      h1('When the river is right'),
      p(
        'The Kali here runs on water released from [Supa Dam](/things-to-do/supa-dam), not on rain alone. Karnataka Tourism puts the good flow between November and June. That is why we never promise a date: if the river is low, the honest advice is to wait.',
      ),
      h1('What to line it up with'),
      ...ul([
        'A morning on the river, then the [coracle ride](/things-to-do/coracle-ride) for something slower.',
        'Kayaking one day and [white water rafting](/things-to-do/white-water-rafting) another.',
        'Early-morning [birdwatching](/things-to-do/birdwatching) before it gets warm.',
      ]),
      ig('kr2'),
      h1('How Irshad helps'),
      p(
        'The kayaking itself is run by the river operators. Irshad does the part you need: he drives you to Ganeshgudi, checks whether the river is in a good state that week, and tells you honestly if it is not. Say whether you have paddled before so he can pass that on.',
      ),
    ),
    faqs: [
      faq(
        'Where can you go kayaking in Dandeli?',
        'On designated stretches of the Kali river, mainly near Ganeshgudi, with licensed operators.',
      ),
      faq(
        'When is the best season for kayaking in Dandeli?',
        'Karnataka Tourism puts the ideal river flow between November and June. It depends on water released from Supa Dam.',
      ),
      faq(
        'Do you need to be an experienced paddler?',
        'The river stretches are classed as easy to moderate and activities are run under supervision with safety gear. Tell the operator your experience.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'white-water-rafting'),
      rel('things-to-do', 'coracle-ride'),
      rel('things-to-do', 'supa-dam'),
    ],
    heroImage: g('kr1'),
    cardImage: g('kr2'),
    whatsappMessage: wa('go kayaking on the Kali'),
    enquiryTopic: 'Kayaking',
  }),

  newPage('zorbing', 'marketing-things-to-do-zorbing', {
    title: 'Zorbing in Dandeli: rolling in the Kali shallows | Namaste Dandeli',
    description:
      'Water zorbing in Dandeli: an inflatable ball on the Kali river shallows near Ganeshgudi. What it is, who it suits, and when the river allows it.',
    pageTitle: 'Zorbing in Dandeli',
    lede: 'A giant inflatable ball, a stretch of calm water and a lot of laughing. Light fun for a family day.',
    quickFacts: [
      fact('What', 'Water zorbing: a transparent inflatable ball on the river'),
      fact('Where', 'Designated stretches of the Kali, mainly near Ganeshgudi'),
      fact('Season', 'November to June, when the flow is good'),
      fact('Run by', 'Licensed operators, with safety gear'),
    ],
    body: body(
      h1('What zorbing is'),
      p(
        'Zorbing means rolling around inside a large transparent inflatable ball. On the Kali it is done as water zorbing, on a calm stretch of shallows. Karnataka Tourism lists zorbing among the water activities near Ganeshgudi, run under supervision with safety gear.',
      ),
      ig('zorbing-yercaud'),
      h1('Who it suits'),
      p(
        'It is the low-stakes option: no rapids, no fitness test, mostly about laughing. It suits families and groups who want something lighter than rafting. Tell the operator about anyone who is nervous or unwell.',
      ),
      h1('When the river allows it'),
      p(
        'The Kali depends on water released from [Supa Dam](/things-to-do/supa-dam), and the good-flow season is November to June. A low or fast river changes what is sensible, so Irshad checks before he drives you rather than promising.',
      ),
      ig('kr2'),
      h1('A day on the river'),
      ...ul([
        '[White water rafting](/things-to-do/white-water-rafting) for the adrenaline.',
        'A [coracle ride](/things-to-do/coracle-ride) for the quiet.',
        '[Kayaking](/things-to-do/kayaking) if you want to paddle yourself.',
      ]),
    ),
    faqs: [
      faq(
        'What is water zorbing in Dandeli?',
        'Rolling inside a large transparent inflatable ball on a calm stretch of the Kali, run by licensed operators near Ganeshgudi.',
      ),
      faq(
        'Is zorbing safe for children?',
        'It is run under supervision with safety gear. Tell the operator the ages in your group so they can advise.',
      ),
      faq(
        'When can you go zorbing in Dandeli?',
        'The good-flow season on the Kali is November to June. Irshad checks the river before you go.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'white-water-rafting'),
      rel('things-to-do', 'kayaking'),
      rel('things-to-do', 'coracle-ride'),
    ],
    heroImage: g('kr1'),
    cardImage: g('kr2'),
    whatsappMessage: wa('try zorbing'),
    enquiryTopic: 'Zorbing',
  }),

  newPage('zipline', 'marketing-things-to-do-zipline', {
    title: 'Zipline in Dandeli: canopy rides near Ganeshgudi | Namaste Dandeli',
    description:
      'Ziplines and rope courses in Dandeli: forest canopy rides at the adventure camps around Ganeshgudi and Old Dandeli. What they are and how to plan around them.',
    pageTitle: 'Zipline in Dandeli',
    lede: 'A line over the forest canopy, a harness and a helmet. Run by adventure camps near Ganeshgudi and Old Dandeli.',
    quickFacts: [
      fact('What', 'Zipline, rope cycling and Burma bridge courses'),
      fact('Where', 'Adventure camps at Ganeshgudi and Old Dandeli'),
      fact('Kit', 'Helmet, harness and gloves are provided'),
      fact('Run by', 'The camps’ own instructors'),
    ],
    body: body(
      h1('What is on offer'),
      p(
        'Karnataka Tourism lists ziplining across the forest canopy, rope cycling and Burma bridge among the adventure courses in Dandeli, at the adventure camps in Ganeshgudi and Old Dandeli, close to the Kali and the sanctuary. The courses are run by the camps’ instructors, who supply helmet, harness and gloves.',
      ),
      ig('kali2'),
      h1('How it fits the day'),
      p(
        'Ziplining is a short activity, so it works as a half-hour add-on rather than a day. Combine it with a morning of [rafting](/things-to-do/white-water-rafting) or an evening at [Sykes Point](/things-to-do/sykes-point).',
      ),
      h1('Honest notes'),
      ...ul([
        'Each camp sets its own age, weight and health rules. Ask before you travel, especially for children.',
        'Weekends and holidays book up; tell Irshad your dates early.',
        'We do not name camps here. Irshad tells you what is running that week when you message him.',
      ]),
      ig('kr1'),
      h1('What Irshad does'),
      p(
        'The courses are the camps’ business. Irshad’s part is the drive: he takes you to the right place on the right day and tells you plainly if a camp is not running.',
      ),
    ),
    faqs: [
      faq(
        'Where can you zipline in Dandeli?',
        'At the adventure camps around Ganeshgudi and Old Dandeli, near the Kali river.',
      ),
      faq(
        'What other rope courses are there in Dandeli?',
        'Rope cycling and Burma bridge are listed alongside ziplining at the same camps.',
      ),
      faq(
        'Is ziplining safe for beginners?',
        'Camps provide helmet, harness and gloves with instructors. Ask the camp about age and health rules.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'white-water-rafting'),
      rel('things-to-do', 'kayaking'),
      rel('things-to-do', 'sykes-point'),
    ],
    heroImage: g('kali2'),
    cardImage: g('kr1'),
    whatsappMessage: wa('try the zipline'),
    enquiryTopic: 'Zipline',
  }),

  newPage('river-crossing', 'marketing-things-to-do-river-crossing', {
    title: 'River crossing in Dandeli: rope across the Kali | Namaste Dandeli',
    description:
      'River crossing in Dandeli: a harnessed rope traverse over the Kali. What it involves, who it suits, and how it fits a day of rafting and kayaking.',
    pageTitle: 'River crossing in Dandeli',
    lede: 'A rope, a harness and a stretch of the Kali beneath you. Short, a little scary, and usually the thing people remember.',
    quickFacts: [
      fact('What', 'A harnessed rope traverse across the river'),
      fact('Where', 'Designated stretches of the Kali near Ganeshgudi'),
      fact('Run by', 'Licensed operators, with safety gear'),
      fact('Season', 'November to June, when the river flows well'),
    ],
    body: body(
      h1('What it is'),
      p(
        'River crossing means crossing the breadth of the river by slithering along a rope while a harness holds you in place. It is one of the activities listed at Dandeli alongside rafting, kayaking and zorbing, on the designated stretches of the Kali.',
      ),
      ig('kr2'),
      h1('Who it suits'),
      p(
        'It suits people who like a little nerve with their sightseeing. It is more about confidence than strength. Tell the operator about any fear of heights or water so they can brief you.',
      ),
      h1('The river matters'),
      p(
        'The Kali depends on water released from [Supa Dam](/things-to-do/supa-dam), so what is sensible changes with the flow. Irshad checks before he drives you instead of promising a date.',
      ),
      h1('Putting it together'),
      ...ul([
        'Cross in the morning, then run the river on a [raft](/things-to-do/white-water-rafting).',
        'Add [zorbing](/things-to-do/zorbing) if there are children in the group.',
        'Finish with the evening light at [Sykes Point](/things-to-do/sykes-point).',
      ]),
      ig('kr1'),
    ),
    faqs: [
      faq(
        'What is river crossing in Dandeli?',
        'Crossing the river on a rope while held by a safety harness, run by licensed operators on designated stretches of the Kali.',
      ),
      faq(
        'Is river crossing safe?',
        'It is run under supervision with safety gear. Tell the operator about nerves or health issues beforehand.',
      ),
    ],
    relatedPages: [
      rel('things-to-do', 'white-water-rafting'),
      rel('things-to-do', 'kayaking'),
      rel('things-to-do', 'zorbing'),
    ],
    heroImage: g('kr2'),
    cardImage: g('kr1'),
    whatsappMessage: wa('try river crossing'),
    enquiryTopic: 'River crossing',
  }),

  /* ------------------------------------------------- additions to live pages */
  extend('marketing-things-to-do-supa-dam', (base) => ({
    heroImage: base.heroImage ?? g('supa2'),
    body: more(
      base,
      ig('supa1'),
      h1('Supa Dam, in plain answers'),
      ...ul([
        '**Which district?** Uttara Kannada, in Karnataka. The dam is at Ganeshgudi in Joida (Supa) taluk.',
        '**How big is the reservoir?** The gross storage is about 4.2 billion cubic metres. Capacity is also quoted in TMC ft, but sources give different figures, so we use cubic metres.',
        '**What is the backwater?** The reservoir behind the dam, spread over hills and forest, which is the view people photograph.',
        '**Who runs it?** Karnataka Power Corporation Limited (KPCL).',
      ]),
      ig('supa2'),
      h1('The viewpoint and the bridge'),
      p(
        'The inside of the dam is restricted. What the public can usually do is look from the bridge over the Kali, with the river below and forest on both banks. Access is controlled by KPCL, so Irshad checks what is open before he drives you. Pair it with [Sykes Point](/things-to-do/sykes-point) for the evening light.',
      ),
      ig('kr2'),
    ),
    faqs: addFaqs(base, [
      faq(
        'Which district is Supa Dam in?',
        'Uttara Kannada district, Karnataka. The dam is at Ganeshgudi, in Joida (Supa) taluk, on the Kali river.',
      ),
      faq(
        'What is the capacity of Supa Dam?',
        'The reservoir has a gross storage of about 4.2 billion cubic metres. Capacity is sometimes quoted in TMC ft, but published TMC figures differ.',
      ),
      faq(
        'Is there a Supa Dam view point?',
        'People look at the dam and reservoir from the public bridge over the Kali. The inside of the dam is restricted by KPCL, and Irshad checks what is open on the day.',
      ),
      faq(
        'What is the Supa Dam backwater?',
        'The reservoir behind the dam, with hills, forest and small islands. It is the view most people photograph.',
      ),
      faq(
        'Is Supa Dam near Dandeli?',
        'Yes. It is at Ganeshgudi on the Kali, about 1 km from the Ganeshgudi bus stand, and is the dam whose releases set the Dandeli rafting season.',
      ),
    ]),
    relatedPages: [
      ...(base.relatedPages ?? []),
      rel('things-to-do', 'kali-tiger-reserve'),
    ],
  })),

  extend('marketing-things-to-do-supa-dam-sykes-point', (base) => ({
    body: more(
      base,
      ig('syk1'),
      h1('Sykes Point, the quick answers'),
      ...ul([
        '**What is it?** A viewpoint near Ganeshgudi looking over a forested valley and the river, at its best around sunset.',
        '**Timings and permission:** Access is controlled by KPCL and the rules can change. Listings often show daytime hours, but they differ by source, so Irshad confirms what applies on your day rather than quoting a number.',
        '**Is it the same as Supa Dam?** No. They are close, but different places with different access. See [Supa Dam](/things-to-do/supa-dam).',
      ]),
      h1('Why the evening'),
      p(
        'The light is the point. Plan the drive for late afternoon so you are in position before sunset, and bring a layer: valley air cools quickly. If the viewpoint is closed, Irshad tells you before you set out and offers the bridge at Supa Dam instead.',
      ),
    ),
    faqs: addFaqs(base, [
      faq(
        'What are Sykes Point timings?',
        'Listings show daytime hours but they differ between sources, and access is controlled and can change. Irshad confirms what applies on your day before you set out.',
      ),
      faq(
        'Is Sykes Point the same as Sykes view point?',
        'Yes. It is also written Sykes View Point, near Ganeshgudi.',
      ),
    ]),
  })),

  extend('marketing-things-to-do-white-water-rafting', (base) => ({
    body: more(
      base,
      ig('raft1'),
      h1('Why rafting here is based at Ganeshgudi'),
      p(
        'Ganeshgudi is the rafting hub on the Kali. It sits just below [Supa Dam](/things-to-do/supa-dam), so the dam’s releases decide the river you get. It is also where serious birders base themselves and where [Sykes Point](/things-to-do/sykes-point) is, so a rafting morning and an evening viewpoint fit in one place.',
      ),
      ig('raft2'),
      h1('If rafting is not for you'),
      p(
        'There are gentler ways onto the river: a [coracle ride](/things-to-do/coracle-ride), [kayaking](/things-to-do/kayaking) or [zorbing](/things-to-do/zorbing).',
      ),
    ),
    faqs: addFaqs(base, [
      faq(
        'Where is rafting in Dandeli based?',
        'At Ganeshgudi on the Kali river, just below Supa Dam.',
      ),
      faq(
        'Is Ganeshgudi the same as Dandeli?',
        'No. Ganeshgudi is a short drive from Dandeli town and is the rafting hub, close to Supa Dam and Sykes Point.',
      ),
    ]),
    relatedPages: [
      ...(base.relatedPages ?? []),
      rel('things-to-do', 'kayaking'),
      rel('things-to-do', 'zorbing'),
    ],
  })),

  extend('marketing-things-to-do-birdwatching', (base) => ({
    body: more(
      base,
      ig('gan1'),
      h1('Ganeshgudi, the birders’ base'),
      p(
        'Ganeshgudi is where serious birders stay. Photographers have recorded Malabar trogon, scarlet minivet, oriental magpie robin and red-whiskered bulbul around the village, alongside the hornbills. A good guide matters more than a long list: the forest rewards patience.',
      ),
      ig('gan2'),
      h1('And the hornbills'),
      p(
        'Four hornbill species live here. Read [hornbills in Dandeli](/things-to-do/hornbills) for how to tell them apart.',
      ),
    ),
    faqs: addFaqs(base, [
      faq(
        'Where is the best place for bird watching in Dandeli?',
        'Ganeshgudi, on the Kali near Supa Dam, is where serious birders base themselves, with forest edge and river close by.',
      ),
    ]),
    relatedPages: [...(base.relatedPages ?? []), rel('things-to-do', 'hornbills')],
  })),

  extend('marketing-things-to-do-syntheri-rocks', (base) => ({
    body: more(
      base,
      ig('syn1'),
      h1('Syntheri Rock, Syntheri Rocks'),
      p(
        'People write it both ways, and sometimes “synthetic rock”. It is one place: the roughly 300 ft rock face carved by the Kaneri river, not the Kali, inside Dandeli Wildlife Sanctuary. For context on the forest around it, see [Kali Tiger Reserve](/things-to-do/kali-tiger-reserve).',
      ),
    ),
    faqs: addFaqs(base, [
      faq(
        'Is Syntheri Rock the same as Syntheri Rocks?',
        'Yes, the same place, also spelled “synthetic rock” by mistake. It is the roughly 300 ft rock face on the Kaneri river inside Dandeli Wildlife Sanctuary.',
      ),
    ]),
    relatedPages: [
      ...(base.relatedPages ?? []),
      rel('things-to-do', 'kali-tiger-reserve'),
    ],
  })),

  extend('marketing-things-to-do-jungle-safari', (base) => ({
    body: more(
      base,
      ig('kali5'),
      h1('Kali Tiger Reserve, by name'),
      p(
        'The safari runs inside [Kali Tiger Reserve](/things-to-do/kali-tiger-reserve), formerly Dandeli–Anshi. The reserve page explains the name change, what lives here and what to expect.',
      ),
    ),
    relatedPages: [
      ...(base.relatedPages ?? []),
      rel('things-to-do', 'kali-tiger-reserve'),
    ],
  })),

  extend('marketing-things-to-do-hub', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'What are the best things to do in Dandeli?',
        'Start with Supa Dam, Syntheri Rocks, a jungle safari in Kali Tiger Reserve, white water rafting at Ganeshgudi, Sykes Point and a coracle ride on the Kali. Birdwatching and hornbills come next, then waterfalls and caves further out.',
      ),
    ]),
  })),

  /* ------------------------------------------------------------ routes */
  extend('marketing-routes-hub', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'What is the nearest airport to Dandeli, Karnataka?',
        'Hubballi (HBX) is the closest airport by road. Belagavi (IXG) is next, then Dabolim in Goa (GOI). Each route page shows its measured distance and drive time, and Irshad meets your flight whichever you choose.',
      ),
      faq(
        'Which is better for Dandeli: Hubballi, Belagavi or Goa airport?',
        'Hubballi is the shortest drive. Belagavi and Dabolim have different flight options, so the better one is the one that suits your flights. The cab is the same on all three.',
      ),
    ]),
  })),
  extend('marketing-routes-londa-junction', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'How far is Londa Junction from Dandeli?',
        'The measured distance and drive time are at the top of this page. Irshad meets your train at Londa and drives you straight to your stay.',
      ),
      faq(
        'Londa to Dandeli: is there a cab at the station?',
        'Irshad’s cab meets the train. Message him your train number and arrival time, and he plans the pickup around it.',
      ),
    ]),
  })),
  extend('marketing-routes-alnavar-junction', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'How far is Alnavar Junction from Dandeli?',
        'The measured distance and drive time are at the top of this page. Irshad meets your train at Alnavar and drives you to your stay.',
      ),
      faq(
        'Alnavar to Dandeli: bus or taxi?',
        'Irshad runs the taxi: a pickup timed to your train, with a drop at your stay. For bus timings, check with the state bus service, since schedules change.',
      ),
    ]),
  })),
  extend('marketing-routes-hubballi-airport', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'How far is Hubli airport from Dandeli?',
        'The measured distance and drive time are at the top of this page. Hubballi (HBX) is the closest airport to Dandeli by road.',
      ),
    ]),
  })),
  extend('marketing-routes-dabolim-goa', (base) => ({
    faqs: addFaqs(base, [
      faq(
        'How far is Goa from Dandeli?',
        'The measured distance and drive time from Dabolim airport are at the top of this page. Dabolim (GOI) is closer than Mopa (GOX), which many sites get the wrong way round.',
      ),
      faq(
        'Is there a Goa to Dandeli taxi?',
        'Yes. Irshad meets your flight at Dabolim and drives you to Dandeli. Message him your flight number and arrival time.',
      ),
    ]),
  })),
];
