/**
 * Draft depth for the stay pages. Qualitative and generic by design.
 *
 * NO RESORT IS NAMED, anywhere, ever: a named resort gets booked direct
 * and Irshad loses the introduction. verify:content scans for the names.
 * Stay-type descriptions follow general web descriptions of the area
 * (rooms, cottages, tents, jungle camps, pools) and the copy already
 * live on the site. No price, no star rating, no inclusion promised.
 * To be confirmed with Irshad: see docs/seo-route-verification.md.
 */
import { h1, p, ul, body } from './seo-pt.mjs';
import { faq, fact, rel, addFaqs } from './seo-helpers.mjs';

export const pages = [
  {
    id: 'marketing-stays-on-the-river',
    basedOn: 'marketing-stays-on-the-river',
    fields: (base) => ({
      description:
        'Riverside stays near Dandeli: cottages and tents close to the Kali, who they suit, how they fit rafting and coracle days, and how Irshad books them.',
      quickFacts: [
        fact('What it is', 'Cottages and tents close to the Kali'),
        fact('Best for', 'Guests who came for the river'),
        fact('Booked through', 'Irshad, by his own contacts'),
        fact('Price', 'Quoted for your dates and group, not a brochure rate'),
      ],
      body: body(
        h1('What a riverside stay is like'),
        p(
          'These are cottages and tents close enough to the Kali that you can hear it at night. The setting is the point: water on one side and forest on the other, with the rafting and coracle put-ins easier to reach than from a stay in town.',
        ),
        h1('Who it suits'),
        ...ul([
          'Guests whose trip is built around [white water rafting](/things-to-do/white-water-rafting) and the river.',
          'Families who want a [coracle ride](/things-to-do/coracle-ride) without a long transfer.',
          'Anyone who values waking up to the river rather than traffic.',
        ]),
        h1('What to tell Irshad'),
        p(
          'Message him your check-in and check-out dates, group size, ages of any children and a rough budget per night. He checks what is actually available and holds the room through his own contact, then confirms the name once your booking is agreed.',
        ),
        h1('Getting there'),
        p(
          'Arriving by air or rail? See [routes and transfers](/routes) for pickup from Hubballi, Belagavi, Goa, Alnavar or Londa.',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'What kinds of riverside stays are there near Dandeli?',
          'Cottages and tents close to the Kali. Irshad matches one to your dates, group and budget.',
        ),
        faq(
          'Why is the resort name not shown on the page?',
          'Irshad books people into places he works with and gives you the name once your dates and budget are agreed, so you are not left comparing listings on your own.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'white-water-rafting'),
        rel('things-to-do', 'coracle-ride'),
        rel('stays', 'hub'),
      ],
    }),
  },

  {
    id: 'marketing-stays-in-the-trees',
    basedOn: 'marketing-stays-in-the-trees',
    fields: (base) => ({
      description:
        'Forest stays near Dandeli: treehouses and jungle camps set back among the trees, who they suit, birdwatching and safari mornings, and how Irshad books them.',
      quickFacts: [
        fact('What it is', 'Treehouses and jungle camps set back in the forest'),
        fact('Feels like', 'Quieter and darker, with birds from first light'),
        fact('Best for', 'Birdwatching and early safari starts'),
        fact('Price', 'Quoted for your dates and group, not a brochure rate'),
      ],
      body: body(
        h1('What a forest stay is like'),
        p(
          'Treehouses and jungle camps sit back in the forest: quieter and darker than a stay in town, with the birds starting early. It suits guests who want to be inside the landscape rather than beside a road.',
        ),
        h1('Who it suits'),
        ...ul([
          'Birders planning [early morning birdwatching](/things-to-do/birdwatching).',
          'Guests booked on the 6 AM [jungle safari](/things-to-do/jungle-safari), where a shorter transfer helps.',
          'Couples and small groups after quiet.',
        ]),
        h1('Questions worth asking Irshad'),
        ...ul([
          'How far is the stay from the road, and how is access at night?',
          'Is the stay suitable for young children or older relatives?',
          'What is nearby for activities, so you are not driving every day?',
        ]),
        h1('Getting there'),
        p('See [routes and transfers](/routes) for pickup from airports and stations.'),
      ),
      faqs: addFaqs(base, [
        faq(
          'What are forest stays near Dandeli like?',
          'Treehouses and jungle camps set back in the forest, quieter and darker than a stay in town, with birds from first light.',
        ),
        faq(
          'Are forest stays good for early safari mornings?',
          'They can be. A stay in the forest can shorten the early transfer. Tell Irshad your safari slot and he suggests a base.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'birdwatching'),
        rel('things-to-do', 'jungle-safari'),
        rel('stays', 'hub'),
      ],
    }),
  },

  {
    id: 'marketing-stays-pool-and-family',
    basedOn: 'marketing-stays-pool-and-family',
    fields: (base) => ({
      description:
        'Family and pool resorts near Dandeli: larger resorts with a pool, restaurant and room to spread out, easiest with children or a big group. Booked through Irshad.',
      quickFacts: [
        fact('What it is', 'Larger resorts with a pool and a restaurant'),
        fact('Best for', 'Children and big groups'),
        fact('Booked through', 'Irshad, by his own contacts'),
        fact('Price', 'Quoted for your dates and group, not a brochure rate'),
      ],
      body: body(
        h1('What a pool-and-family stay is like'),
        p(
          'Larger resorts with a pool, a restaurant and space to spread out. It is the easiest option with children or a big group because meals and room layouts are easier to organise in one place.',
        ),
        h1('Who it suits'),
        ...ul([
          'Families with children, and groups with mixed ages.',
          'Guests who want a restful day between activities.',
          'Larger parties needing several rooms together.',
        ]),
        h1('What to say when you message'),
        p(
          'Share the number of adults and children, their ages, how many rooms and any meal needs. Tell him if you want activities such as a [coracle ride](/things-to-do/coracle-ride), which suits mixed ages, so he can plan transfers.',
        ),
        h1('Getting there'),
        p('See [routes and transfers](/routes) for pickup from airports and stations.'),
      ),
      faqs: addFaqs(base, [
        faq(
          'What should I tell Irshad when booking a family stay?',
          'Dates, the number of adults and children, their ages, rooms needed, a rough budget and any meal needs.',
        ),
        faq(
          'Which activities suit a mixed-age family in Dandeli?',
          'A coracle ride is the gentle option and works with small children and grandparents. For rafting, tell Irshad the ages and swimming comfort in your group and he raises it with the operator.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'coracle-ride'),
        rel('things-to-do', 'white-water-rafting'),
        rel('stays', 'hub'),
      ],
    }),
  },

  {
    id: 'marketing-stays-hub',
    basedOn: 'marketing-stays-hub',
    fields: {
      description:
        'Resort stays in Dandeli, booked through Irshad: on the river, in the trees, or pool and family. Resorts are not named on purpose; he quotes for your dates.',
      body: body(
        h1('Three kinds of stay'),
        ...ul([
          '[On the river](/stays/on-the-river): cottages and tents beside the Kali, best if you came for the water.',
          '[In the trees](/stays/in-the-trees): treehouses and jungle camps, quieter and darker, with early birds.',
          '[Pool and family](/stays/pool-and-family): larger resorts with a pool and restaurant, easiest with children or a group.',
        ]),
        h1('How booking works'),
        p(
          'Message Irshad your dates, group size and budget. He checks what is free, quotes the price for your dates rather than a brochure rate, and holds the room through his own contact. The resort name follows once you have agreed.',
        ),
        h1('Plan the rest of the trip'),
        p(
          'See [things to do](/things-to-do) for what each stay is close to, and [routes](/routes) for getting here.',
        ),
      ),
      relatedPages: [rel('things-to-do', 'hub'), rel('routes', 'hub')],
    },
  },
];
