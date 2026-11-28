/**
 * Activity documents for the Supa Dam / Sykes Point split, and new
 * attraction pages that stay UNPUBLISHED until Irshad confirms.
 *
 * Activities drive the homepage cards. The old single card
 * ("Supa Dam & Sykes Point") becomes two: the dam and the viewpoint are
 * different searches, different access rules and different pages.
 */
import { h1, p, ul, body } from './seo-pt.mjs';
import { faq, fact, rel, supaBackwaters, supaReservoir } from './seo-helpers.mjs';

export const pages = [
  {
    id: 'activity-5',
    type: 'activity',
    basedOn: 'activity-5',
    fields: {
      name: 'Sykes Point',
      blurb:
        'A viewpoint over the forested valley near Ganeshgudi. The evening run, for the light.',
    },
  },
  {
    id: 'activity-6',
    type: 'activity',
    basedOn: 'activity-5',
    fields: {
      name: 'Supa Dam',
      blurb:
        'A 101 m concrete dam on the Kali at Ganeshgudi. Its releases are why Dandeli rafting runs when it does.',
      duration: null,
      season: null,
      caveat:
        'The dam is run by KPCL and access is controlled, so I check what is open before we go.',
      photos: [supaReservoir(), supaBackwaters()],
    },
  },

  {
    id: 'marketing-things-to-do-ganeshgudi',
    basedOn: 'marketing-things-to-do-kayaking',
    fields: {
      slug: 'ganeshgudi',
      activityName: null,
      quotes: [],
      published: false,
      blocker:
        'Confirm with Irshad what he organises at Ganeshgudi, and that the facts below match what guests find on the ground.',
      title:
        'Ganeshgudi, Dandeli: rafting hub, Supa Dam and Sykes Point | Namaste Dandeli',
      description:
        'Ganeshgudi is the rafting hub on the Kali near Dandeli, close to Supa Dam and Sykes Point, and a base for serious birders. What is here and how to plan it.',
      pageTitle: 'Ganeshgudi, Dandeli',
      eyebrow: 'Things to do',
      lede: 'The rafting hub on the Kali, with Supa Dam about a kilometre from the bus stand and Sykes Point nearby.',
      sections: [],
      quickFacts: [
        fact('What it is', 'The rafting hub on the Kali'),
        fact('Supa Dam', 'About 1 km from Ganeshgudi bus stand'),
        fact('Also here', 'Sykes Point, and serious birders'),
        fact('District', 'Joida taluk, Uttara Kannada, Karnataka'),
      ],
      body: body(
        h1('Why Ganeshgudi matters'),
        p(
          'Ganeshgudi is where white water rafting on the Kali is based. [Supa Dam](/things-to-do/supa-dam), whose releases decide when the river runs, is about a kilometre from the bus stand, and [Sykes Point](/things-to-do/sykes-point) is nearby. Serious birders also base themselves here.',
        ),
        h1('What to do here'),
        ...ul([
          '[White water rafting](/things-to-do/white-water-rafting): Grade II–III, 9–12 km.',
          '[Birdwatching](/things-to-do/birdwatching): about 270 species.',
          '[Supa Dam](/things-to-do/supa-dam) and [Sykes Point](/things-to-do/sykes-point).',
        ]),
        h1('Getting here'),
        p(
          'Irshad drives guests to Ganeshgudi from their stay or the bus stand, and from airports and stations: see [routes](/routes).',
        ),
      ),
      faqs: [
        faq(
          'What is Ganeshgudi known for?',
          'It is the rafting hub on the Kali. Supa Dam is about a kilometre from the bus stand, and serious birders base themselves here.',
        ),
        faq(
          'Where is Ganeshgudi?',
          'In Joida taluk of Uttara Kannada district, Karnataka, on the Kali river.',
        ),
      ],
      relatedPages: [
        rel('things-to-do', 'white-water-rafting'),
        rel('things-to-do', 'supa-dam'),
        rel('things-to-do', 'sykes-point'),
      ],
      heroImage: supaBackwaters(),
      cardImage: supaBackwaters(),
      whatsappMessage:
        'Hi Irshad, we would like to spend time around Ganeshgudi.\n\nDates: \nGroup size: \nPickup from: ',
      enquiryTopic: 'Ganeshgudi',
    },
  },

  {
    id: 'marketing-things-to-do-kali-tiger-reserve',
    basedOn: 'marketing-things-to-do-jungle-safari',
    fields: {
      slug: 'kali-tiger-reserve',
      activityName: null,
      quotes: [],
      published: false,
      blocker:
        'Confirm with Irshad: the safari gate and fee, which stay unpublished until he does.',
      title:
        'Kali Tiger Reserve, Dandeli: safari, wildlife and the name | Namaste Dandeli',
      description:
        'Kali Tiger Reserve is the current name of the Dandeli–Anshi reserve. Black panthers, four hornbill species, safari slots, and what to expect near Dandeli.',
      pageTitle: 'Kali Tiger Reserve, Dandeli',
      eyebrow: 'Things to do',
      lede: 'The reserve around Dandeli, officially Kali Tiger Reserve since December 2015, one of India’s best-known black panther territories.',
      sections: [],
      quickFacts: [
        fact('Official name', 'Kali Tiger Reserve'),
        fact('Previous name', 'Dandeli–Anshi (changed December 2015)'),
        fact('Size', 'Over 1,300 sq km'),
        fact('Birds', 'Around 270 species'),
        fact('Hornbills', 'Four of India’s nine'),
        fact('Safari slots', '6–8 AM and 4–6 PM, about 2 hours'),
      ],
      body: body(
        h1('The name, and why you see two'),
        p(
          'The reserve was renamed from Dandeli–Anshi to Kali Tiger Reserve by gazette notification in December 2015. Older websites, and some official pages, still use the former name, so searches often show both.',
        ),
        h1('What lives here'),
        p(
          'The reserve covers over 1,300 sq km. It holds around 270 bird species, including four of India’s nine hornbills, and is one of the best-known black panther territories in the country. Tigers, elephants and the black panther are here but rarely seen, and no one can honestly promise a sighting.',
        ),
        h1('Seeing it'),
        p(
          'The usual way is a two-hour open-jeep [jungle safari](/things-to-do/jungle-safari) with a forest department guide, in the 6–8 AM or 4–6 PM slots. Birders should read [birdwatching in Dandeli](/things-to-do/birdwatching).',
        ),
      ),
      faqs: [
        faq(
          'What is the Kali Tiger Reserve called today?',
          'Kali Tiger Reserve is the current official name, since December 2015. It was previously called the Dandeli–Anshi reserve.',
        ),
        faq(
          'How big is the Kali Tiger Reserve?',
          'Over 1,300 sq km. Published figures differ, so treat any precise number with caution.',
        ),
      ],
      relatedPages: [
        rel('things-to-do', 'jungle-safari'),
        rel('things-to-do', 'birdwatching'),
      ],
      whatsappMessage:
        'Hi Irshad, we would like a safari in Kali Tiger Reserve.\n\nDates: \nGroup size: \nPickup from: ',
      enquiryTopic: 'Kali Tiger Reserve',
    },
  },
];
