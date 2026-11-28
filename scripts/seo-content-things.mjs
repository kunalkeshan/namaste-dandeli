/**
 * Draft depth for the existing things-to-do pages and the hub.
 * Facts: docs/dandeli-facts.md verified table + copy already live on the site.
 * Nothing here promises a date, a sighting, a fare or a drive time.
 */
import { h1, p, ul, body } from './seo-pt.mjs';
import { faq, fact, rel, addFaqs } from './seo-helpers.mjs';

export const pages = [
  {
    id: 'marketing-things-to-do-white-water-rafting',
    basedOn: 'marketing-things-to-do-white-water-rafting',
    fields: (base) => ({
      description:
        'White water rafting on the Kali at Ganeshgudi: Grade II–III rapids, 9–12 km, why Supa Dam releases set the season, who can go, and how Irshad books it.',
      quickFacts: [
        fact('Where', 'Ganeshgudi, on the Kali river'),
        fact('Rapids', 'Grade II–III'),
        fact('Trail length', '9–12 km, varying with water release'),
        fact('Usual season', 'October to June, subject to dam flow and forest clearance'),
        fact('What sets the calendar', 'Water released from Supa Dam, not rainfall'),
        fact('Non-swimmers', 'Can go, with a life jacket and a guide in every raft'),
      ],
      body: body(
        h1('How rafting on the Kali works'),
        p(
          'The commercial run starts at Ganeshgudi and follows the Kali for 9 to 12 km through Grade II and III rapids. The length varies from day to day with the water released from [Supa Dam](/things-to-do/supa-dam) upstream. Some listings say Grade IV; that is not the case here. Grade II–III is a moderate river, not an expert-only one.',
        ),
        h1('Why the dam, not the rain, sets the season'),
        p(
          'The Kali here does not depend on monsoon rainfall. It runs on releases from the dam, made for power generation, which is why the usual window is October to June and why nobody can honestly promise you a date months ahead. Irshad checks the release before you pay and will tell you to postpone rather than drive you to a river that is too low.',
        ),
        h1('Who it suits'),
        p(
          'Non-swimmers go too: every raft carries a guide and everyone wears a life jacket. The honest limit is whether the river is flowing that week, not your swimming. When you message Irshad, tell him the group size and anyone nervous about water so he can raise it with the operator.',
        ),
        h1('Making a day of it'),
        ...ul([
          'Raft in the morning, then see the dam at [Supa Dam](/things-to-do/supa-dam).',
          'Finish with evening light at [Sykes Point](/things-to-do/sykes-point), if access is open.',
          'Want something gentler the same trip? A [coracle ride](/things-to-do/coracle-ride) takes 30–45 minutes.',
          'Stay close to the water: see [stays on the river](/stays/on-the-river).',
        ]),
      ),
      faqs: addFaqs(base, [
        faq(
          'How long is the white water rafting trail at Dandeli?',
          'The commercial run is 9 to 12 km. The exact length varies with how much water is being released from Supa Dam that day.',
        ),
        faq(
          'What is the best time for rafting in Dandeli?',
          'The usual window is October to June, subject to dam flow and forest clearance. It is never on a fixed calendar date, so check with Irshad before you travel.',
        ),
        faq(
          'How do I book Dandeli rafting through Irshad?',
          'Message or call with your dates, group size and where you are staying. He checks the release, books the operator slot and drives you to Ganeshgudi.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'supa-dam', 'Supa Dam: what it is and why it matters'),
        rel('things-to-do', 'sykes-point'),
        rel('things-to-do', 'coracle-ride'),
        rel('stays', 'on-the-river'),
      ],
    }),
  },

  {
    id: 'marketing-things-to-do-jungle-safari',
    basedOn: 'marketing-things-to-do-jungle-safari',
    fields: (base) => ({
      description:
        'Jungle safari in Kali Tiger Reserve near Dandeli: open jeep, 2 hours, 6–8 AM and 4–6 PM slots, what lives there, and why no one can promise a sighting.',
      quickFacts: [
        fact('Where', 'Kali Tiger Reserve'),
        fact('Length', '2 hours'),
        fact('Slots', '6–8 AM and 4–6 PM'),
        fact('Vehicle', 'Open jeep with a forest department guide'),
        fact(
          'Reserve name',
          'Kali Tiger Reserve (called Dandeli–Anshi before December 2015)',
        ),
        fact('Sightings', 'Never promised'),
      ],
      body: body(
        h1('What the safari is'),
        p(
          'An open jeep drive into Kali Tiger Reserve with a forest department guide. It lasts about two hours, and there are two windows in the day: 6–8 AM and 4–6 PM. Gaur, sambar, langur and the Malabar giant squirrel are common.',
        ),
        h1('The reserve, and its name'),
        p(
          'Kali Tiger Reserve is the current official name, changed from Dandeli–Anshi by notification in December 2015. Older websites, and even some official pages, still use the old name, so you may see both when you search. The reserve is one of the best-known black panther territories in India.',
        ),
        h1('Tigers, panthers and honesty'),
        p(
          'Tigers, elephants and the black panther live here but are rarely seen. Anyone who promises you a sighting is selling you something. Go for the forest itself: the birds, the light and the quiet.',
        ),
        h1('Morning or evening?'),
        p(
          'The morning slot starts at 6 AM, so Irshad collects you around 5:15. The evening slot is easier if you are not an early riser. Tell him which you prefer and what else is in your day, and he will fit the safari around it.',
        ),
        h1('The gate and the fee'),
        p(
          'Sources disagree on which entry gate is used and what the fee is, so Irshad confirms the current gate and fee when you book rather than us quoting a number that may be out of date.',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'What time are the Dandeli jungle safari slots?',
          'The two windows are 6–8 AM and 4–6 PM, and the drive lasts about two hours.',
        ),
        faq(
          'Will I see a tiger or a black panther on the Dandeli safari?',
          'Probably not, and no one can promise it. The reserve is home to both, and is one of the best-known black panther territories in India, but sightings are rare.',
        ),
        faq(
          'Is it Kali Tiger Reserve or Dandeli–Anshi Tiger Reserve?',
          'Kali Tiger Reserve is the current official name, since December 2015. Dandeli–Anshi is the older name and still appears on some websites.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'birdwatching'),
        rel('things-to-do', 'white-water-rafting'),
        rel('stays', 'in-the-trees'),
      ],
    }),
  },

  {
    id: 'marketing-things-to-do-coracle-ride',
    basedOn: 'marketing-things-to-do-coracle-ride',
    fields: (base) => ({
      description:
        'A coracle ride on the Kali near Dandeli: a round bamboo boat, 30–45 minutes, quiet enough to spot crocodiles and kingfishers. The gentle option for families.',
      quickFacts: [
        fact('Boat', 'Round bamboo coracle that spins on the current'),
        fact('Takes', '30–45 minutes'),
        fact('Good for', 'Small children and grandparents'),
        fact('You may see', 'A basking crocodile or a kingfisher'),
      ],
      body: body(
        h1('What a coracle ride is'),
        p(
          'A coracle is a round bamboo boat that turns slowly on the current. A ride lasts 30 to 45 minutes and moves quietly, which is the point: the boat drifts up on birds and wildlife that a motor would send away. A basking crocodile or a kingfisher are the sightings people remember.',
        ),
        h1('Who it suits'),
        p(
          'It is the gentle option, and it works well with small children and grandparents. If your group has a mix of ages and only some want white water, a coracle ride is how everyone gets on the river on the same day.',
        ),
        h1('Pairing it with a day'),
        ...ul([
          'A coracle ride beside [white water rafting](/things-to-do/white-water-rafting) lets the cautious ones join in.',
          'Pair it with early [birdwatching](/things-to-do/birdwatching), since the water is quietest early.',
          'Choose a stay close to the water: [stays on the river](/stays/on-the-river).',
        ]),
      ),
      faqs: addFaqs(base, [
        faq(
          'How long is a coracle ride in Dandeli?',
          'A ride takes about 30 to 45 minutes.',
        ),
        faq(
          'Is a coracle ride suitable for children and older relatives?',
          'It is the gentle option and works well with small children and grandparents. Tell Irshad the ages in your group when you message him.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'white-water-rafting'),
        rel('things-to-do', 'birdwatching'),
        rel('stays', 'on-the-river'),
      ],
    }),
  },

  {
    id: 'marketing-things-to-do-birdwatching',
    basedOn: 'marketing-things-to-do-birdwatching',
    fields: (base) => ({
      description:
        'Birdwatching around Dandeli and Ganeshgudi: about 270 species, four of India’s nine hornbills, why early mornings matter, and how Irshad fits it in.',
      quickFacts: [
        fact('Species', 'Around 270'),
        fact(
          'Hornbills',
          'Four of India’s nine: Great Pied, Malabar Pied, Malabar Grey, Indian Grey',
        ),
        fact('Best time of day', 'Early morning, 3–4 hours'),
        fact('Hub for birders', 'Ganeshgudi'),
      ],
      body: body(
        h1('What you can see'),
        p(
          'The forests around Dandeli hold about 270 bird species, including four of India’s nine hornbills: the Great Pied, Malabar Pied, Malabar Grey and Indian Grey. Ganeshgudi is where serious birders base themselves.',
        ),
        h1('Why the early start matters'),
        p(
          'Birds are most active in the first hours of the morning, which is why a birding session runs early and lasts three to four hours. Irshad plans the pickup around first light so you are in position when the forest wakes up.',
        ),
        h1('Honest expectations'),
        p(
          'No guide can promise a particular species on a particular day, and we will not. What you can count on is the habitat: riverside and forest edge on the doorstep of Kali Tiger Reserve.',
        ),
        h1('Combine it with'),
        ...ul([
          'A quiet [coracle ride](/things-to-do/coracle-ride) on the Kali.',
          'The [jungle safari](/things-to-do/jungle-safari) in Kali Tiger Reserve.',
          'A forest stay: [stays in the trees](/stays/in-the-trees).',
        ]),
      ),
      faqs: addFaqs(base, [
        faq(
          'How many bird species are there around Dandeli?',
          'Around 270 species. Higher figures you may see online are not supported by the evidence.',
        ),
        faq(
          'Which hornbills can you see near Dandeli?',
          'Four of India’s nine hornbill species live here: the Great Pied, Malabar Pied, Malabar Grey and Indian Grey.',
        ),
      ]),
      relatedPages: [
        rel('things-to-do', 'jungle-safari'),
        rel('things-to-do', 'coracle-ride'),
        rel('stays', 'in-the-trees'),
      ],
    }),
  },

  {
    id: 'marketing-things-to-do-syntheri-rocks',
    basedOn: 'marketing-things-to-do-syntheri-rocks',
    fields: (base) => ({
      description:
        'Syntheri Rocks near Dandeli: a granite monolith about 300 ft high carved by the Kaneri river, ₹50 entry, the steps down, and when to avoid it.',
      quickFacts: [
        fact('What', 'Granite monolith, about 300 ft high'),
        fact('Carved by', 'The Kaneri river, not the Kali'),
        fact('Entry', '₹50'),
        fact('The walk', 'A few hundred steps down to the base'),
        fact('Avoid', 'Heavy monsoon, when the steps get slick'),
      ],
      body: body(
        h1('What Syntheri Rocks is'),
        p(
          'A single granite monolith about 300 feet high, carved by the Kaneri river. It is a common mistake to credit the Kali; the Kaneri is the river that carved it.',
        ),
        h1('The steps down'),
        p(
          'The base is a few hundred steps down, and they are worth it. Wear shoes with grip. In heavy monsoon the steps get slick, so that is the time to skip it or ask Irshad whether it is sensible that week.',
        ),
        h1('Entry'),
        p('Entry is ₹50. Irshad can fit the visit into a half-day.'),
        h1('Fitting it in'),
        ...ul([
          'Pair it with a morning [jungle safari](/things-to-do/jungle-safari) for a full day.',
          'Or with [Supa Dam](/things-to-do/supa-dam) and [Sykes Point](/things-to-do/sykes-point).',
        ]),
      ),
      faqs: addFaqs(base, [
        faq(
          'Which river carved Syntheri Rocks?',
          'The Kaneri river, not the Kali. It is a granite monolith about 300 feet high.',
        ),
        faq('Is there an entry fee at Syntheri Rocks?', 'Entry is ₹50.'),
      ]),
      relatedPages: [
        rel('things-to-do', 'jungle-safari'),
        rel('things-to-do', 'supa-dam'),
        rel('things-to-do', 'sykes-point'),
      ],
    }),
  },

  {
    id: 'marketing-things-to-do-hub',
    basedOn: 'marketing-things-to-do-hub',
    fields: {
      description:
        'Things to do around Dandeli: white water rafting, jungle safari, coracle rides, birdwatching, Syntheri Rocks, Supa Dam and Sykes Point, and how Irshad fits them together.',
      body: body(
        h1('What to do around Dandeli'),
        p(
          'Dandeli sits on the Kali river at the edge of Kali Tiger Reserve. Most of what people come for is within a short drive of town and clusters around Ganeshgudi, the rafting hub. Each guide below says what the activity is, what is verified about it and what depends on conditions.',
        ),
        h1('Where to start'),
        ...ul([
          '[White water rafting](/things-to-do/white-water-rafting): Grade II–III rapids, 9–12 km, season set by Supa Dam releases.',
          '[Jungle safari](/things-to-do/jungle-safari): two hours in Kali Tiger Reserve, 6–8 AM and 4–6 PM.',
          '[Coracle ride](/things-to-do/coracle-ride): the gentle option on the river.',
          '[Birdwatching](/things-to-do/birdwatching): about 270 species and four hornbills.',
          '[Syntheri Rocks](/things-to-do/syntheri-rocks): a 300 ft monolith on the Kaneri.',
          '[Supa Dam](/things-to-do/supa-dam) and [Sykes Point](/things-to-do/sykes-point): the dam, and the evening viewpoint.',
        ]),
        h1('Plan with one call'),
        p(
          'You do not need to book each separately. Tell Irshad your dates and how many days you have; he checks the dam release, fits activities around your arrival, and drives you between them. See [routes and transfers](/routes) for getting here and [stays](/stays) for where to sleep.',
        ),
      ),
      relatedPages: [
        {
          _type: 'relatedPage',
          _key: 'r',
          section: 'routes',
          slug: 'hub',
          label: 'Getting to Dandeli',
        },
        {
          _type: 'relatedPage',
          _key: 's',
          section: 'stays',
          slug: 'hub',
          label: 'Where to stay',
        },
      ],
    },
  },
];
