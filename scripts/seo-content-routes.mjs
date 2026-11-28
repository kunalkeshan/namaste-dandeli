/**
 * Draft depth for the route pages (web-sourced, to be verified with Irshad).
 *
 * SOURCING: route order and junction geography come from several
 * aggregator and encyclopedia sources that agree (Wikipedia on Londa and
 * Ramnagar; travel guides on the Hubballi–Dharwad–Haliyal corridor and
 * the Goa road via Anmod Ghat). Distances and drive times are NOT here:
 * they render from the measured, Confirmed<T> route data. Conflicting
 * web figures (highway numbers, fares, minutes) are deliberately left out.
 * Every "time of day" and "eating" point is general advice, listed in
 * docs/seo-route-verification.md for Irshad to confirm or correct.
 * Held back: the Alnavar DEMU train (do-not-publish), Dudhsagar,
 * Goa 130 km / 3h23, any named restaurant or resort.
 */
import { h1, p, ul, body } from './seo-pt.mjs';
import { faq, fact, rel, addFaqs } from './seo-helpers.mjs';

const common = (to) => [
  fact('Pickup', to),
  fact('Drop', 'Dandeli bus stand, or straight to your stay'),
  fact('Fare', 'Quoted on WhatsApp or call once he knows date, time and group size'),
];

export const pages = [
  {
    id: 'marketing-routes-hubballi-airport',
    basedOn: 'marketing-routes-hubballi-airport',
    fields: (base) => ({
      description:
        'Hubli (Hubballi) airport to Dandeli taxi: the Dharwad–Haliyal road, what the drive is like at different times of day, and how Irshad meets your flight at HBX.',
      quickFacts: [
        ...common('Hubballi Airport (HBX)'),
        fact('Road', 'Hubballi → Dharwad → Haliyal → Dandeli'),
      ],
      body: body(
        h1('The road from Hubballi airport to Dandeli'),
        p(
          'From HBX the usual road runs through the Hubballi–Dharwad belt, on through Haliyal, and then into Dandeli. The measured distance and drive time are shown at the top of this page. Beyond Haliyal the road runs along forest edge toward the Western Ghats.',
        ),
        h1('What the drive is like by time of day'),
        ...ul([
          '**Morning arrivals:** traffic builds through Hubballi and Dharwad as the working day starts, so leaving the airport promptly helps.',
          '**Afternoon:** the easiest light for seeing the landscape change as you near the forest.',
          '**Evening and night:** the final stretch beyond Haliyal is forest edge and darker after sunset. Irshad plans late pickups around your landing time, so tell him your flight number and expected arrival.',
        ]),
        h1('Best time to make the drive'),
        p(
          'Daylight makes the drive easier and shows you the landscape, so an arrival that lets you reach Dandeli before dark is the comfortable choice. In the monsoon, heavy rain slows the road and makes the forest edge muddy, so allow extra time.',
        ),
        h1('Eating and stopping on the way'),
        p(
          'North Karnataka meals are built around jolada rotti (jowar flatbread) with spicy curries and chutneys, and yenne badanekayi, a stuffed brinjal curry. Dharwad is known for its peda sweet. Irshad stops for tea or a meal when you ask, timed around your flight. Say if you want a proper sit-down meal rather than a quick tea.',
        ),
        h1('First afternoon in Dandeli'),
        p(
          'Landing in the morning leaves you a free afternoon. A [coracle ride](/things-to-do/coracle-ride) is the gentle way to start, or settle into a [stay on the river](/stays/on-the-river) and plan rafting for the next day with [white water rafting](/things-to-do/white-water-rafting).',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Which road does the cab take from Hubballi Airport to Dandeli?',
          'The usual road goes through Dharwad and Haliyal into Dandeli. Irshad picks the best route for the day.',
        ),
        faq(
          'Can I travel to Dandeli after dark when my flight lands late?',
          'Yes, late pickups are common. The last stretch is forest edge and darker after sunset, so give Irshad your flight number and landing time and he plans the transfer around it.',
        ),
        faq(
          'Is Hubballi the closest airport to Dandeli?',
          'Yes. Hubballi Airport (HBX) is the nearest airport. Belagavi (IXG) and Goa’s Dabolim (GOI) are farther but work if that is where your flight lands.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'hubballi-city'),
        rel('things-to-do', 'white-water-rafting'),
        rel('stays', 'hub', 'Where to stay in Dandeli'),
      ],
    }),
  },

  {
    id: 'marketing-routes-hubballi-city',
    basedOn: 'marketing-routes-hubballi-city',
    fields: (base) => ({
      description:
        'Hubli city and railway station to Dandeli cab: pickup from Hubballi, the Dharwad–Haliyal road, timing around city traffic, and what to eat on the way.',
      quickFacts: [
        ...common('Hubballi city or the railway station'),
        fact('Road', 'Hubballi → Dharwad → Haliyal → Dandeli'),
      ],
      body: body(
        h1('From Hubballi city to Dandeli'),
        p(
          'If you are already in Hubballi, or arriving at the city railway station, Irshad picks you up from wherever you name: the station, a hotel or an address. The road takes you out through Dharwad and Haliyal to Dandeli. The measured distance and drive time appear at the top of the page.',
        ),
        h1('Beating city traffic'),
        p(
          'Hubballi and Dharwad are busy at the start and end of the working day. A mid-morning or early-afternoon start usually avoids the worst of it, which matters most if you are catching a rafting slot or an evening viewpoint the same day.',
        ),
        h1('A station arrival'),
        p(
          'Trains reach Hubballi at all hours. Send Irshad your train number and arrival time on WhatsApp so he is at the station when you step out, rather than you waiting for a taxi you have not booked.',
        ),
        h1('Eating before you leave'),
        p(
          'Hubballi is a good place for a proper North Karnataka meal before the drive: jolada rotti with spicy curries and chutneys is the local staple. Tell Irshad if you would like to stop for one on the way instead.',
        ),
        h1('What to plan once you arrive'),
        p(
          'Most guests head for the river first. See [things to do around Dandeli](/things-to-do) for the options, and [stays](/stays) for where to base yourself.',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Does the Hubballi city cab also pick up from the railway station?',
          'Yes. Irshad meets guests at the station or at an address you give him. Send the train number and arrival time first.',
        ),
        faq(
          'What is the best time to leave Hubballi for Dandeli?',
          'Mid-morning or early afternoon usually avoids the heaviest city traffic. If you are rafting or going to a viewpoint the same day, tell Irshad so he can time the pickup.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'hubballi-airport'),
        rel('things-to-do', 'hub', 'Things to do around Dandeli'),
        rel('stays', 'hub'),
      ],
    }),
  },

  {
    id: 'marketing-routes-alnavar-junction',
    basedOn: 'marketing-routes-alnavar-junction',
    fields: (base) => ({
      description:
        'Alnavar Junction to Dandeli taxi: the closest railhead, the road through Haliyal, meeting late trains, and how Irshad picks guests up for their stay.',
      quickFacts: [
        ...common('Alnavar Junction railway station'),
        fact('Road', 'Alnavar → Haliyal → Dandeli'),
        fact('Station role', 'The closest railway stop to Dandeli'),
      ],
      body: body(
        h1('Alnavar Junction, the closest railhead'),
        p(
          'Alnavar Junction is the closest railway stop for Dandeli, which makes it popular for resort pickups and family groups. From the station the road runs through Haliyal and on to Dandeli. The measured distance and drive time are shown at the top of this page.',
        ),
        h1('Meeting your train'),
        p(
          'Trains can arrive at awkward hours. Send Irshad the train number and your arrival time so he is at the station. If your train is delayed, tell him; he plans around the actual arrival rather than the timetable.',
        ),
        h1('Time of day and the road'),
        ...ul([
          '**Daytime arrivals:** an easy, short run that leaves most of the day free.',
          '**Early morning or night arrivals:** the road into Dandeli is forest edge, quieter and darker. Tell him your time and he will say what is sensible.',
        ]),
        h1('Eating on the way'),
        p(
          'Haliyal is the natural stop for a meal or tea. Ask Irshad if you want a sit-down meal, or if you would rather go straight to your stay and eat there.',
        ),
        h1('Heading to the river'),
        p(
          'Many guests arrive by train and go straight to a [stay on the river](/stays/on-the-river) or a [forest stay](/stays/in-the-trees). Plan [rafting](/things-to-do/white-water-rafting) for the next morning.',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Is Alnavar the nearest railway station to Dandeli?',
          'Alnavar Junction is the closest railway stop. Irshad meets guests there for the road transfer through Haliyal.',
        ),
        faq(
          'What if my train to Alnavar is late?',
          'Tell Irshad. He plans the pickup around the actual arrival time, not the timetable.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'londa-junction'),
        rel('stays', 'on-the-river'),
        rel('things-to-do', 'white-water-rafting'),
      ],
    }),
  },

  {
    id: 'marketing-routes-londa-junction',
    basedOn: 'marketing-routes-londa-junction',
    fields: (base) => ({
      description:
        'Londa Junction to Dandeli cab: the Ramnagar junction, the road in from Goa and the Konkan coast, and how Irshad meets trains at Londa.',
      quickFacts: [
        ...common('Londa Junction railway station'),
        fact('Road', 'Londa → Ramnagar → Dandeli'),
        fact('Best for', 'Guests coming from Goa or down the Konkan coast'),
      ],
      body: body(
        h1('Londa and the Ramnagar junction'),
        p(
          'Londa sits on the highway between Goa and Belagavi, a short distance from Ramnagar, the junction where the roads from Dharwad, Belagavi and Anmod (Goa) meet. From Londa station the road to Dandeli passes Ramnagar. The measured distance and drive time appear at the top of the page.',
        ),
        h1('Who uses Londa'),
        p(
          'Londa is the stop to choose if you are travelling in from Goa or down the Konkan coast by train. Irshad meets the train and drives you on, so you are not negotiating with taxis outside a junction station.',
        ),
        h1('Time of day'),
        ...ul([
          '**By day:** the drive through the forested Ramnagar side is a pleasant introduction to the Ghats.',
          '**Late trains:** share the train number and expected arrival; he plans around it.',
        ]),
        h1('Eating and stopping'),
        p(
          'Ramnagar is a junction town and a natural place for tea or a meal. Ask if you want a stop; otherwise he heads straight for your stay.',
        ),
        h1('From the station to the river'),
        p(
          'From Ramnagar you are close to the forest and the river. Start with [rafting](/things-to-do/white-water-rafting) or a [jungle safari](/things-to-do/jungle-safari), and see [stays](/stays) for where to sleep.',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Which junction connects Londa to Dandeli?',
          'Ramnagar, where the roads from Dharwad, Belagavi and Anmod in Goa meet, a short distance from Londa.',
        ),
        faq(
          'Is Londa a good station if I am coming from Goa?',
          'Yes. Londa is on the Goa–Belagavi corridor, which is why guests coming from Goa or the Konkan coast often alight here.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'dabolim-goa'),
        rel('routes', 'belagavi-airport'),
        rel('things-to-do', 'jungle-safari'),
      ],
    }),
  },

  {
    id: 'marketing-routes-belagavi-airport',
    basedOn: 'marketing-routes-belagavi-airport',
    fields: (base) => ({
      description:
        'Belagavi (Belgaum) airport to Dandeli taxi: the road via Khanapur and Londa to Ramnagar, timing around your flight, and how Irshad meets IXG arrivals.',
      quickFacts: [
        ...common('Belagavi Airport (IXG)'),
        fact('Road', 'Belagavi → Khanapur → Londa → Ramnagar → Dandeli'),
        fact('Airport name', 'Belagavi (renamed from Belgaum in 2014)'),
      ],
      body: body(
        h1('From Belagavi airport to Dandeli'),
        p(
          'IXG is farther than Hubballi, but it works when that is where your flight lands. The road runs through Khanapur and Londa to the Ramnagar junction, then on to Dandeli. The measured distance and drive time appear at the top of the page.',
        ),
        h1('Belagavi or Belgaum?'),
        p(
          'The city was officially renamed Belagavi in 2014, but older booking sites, maps and signs still say Belgaum. Both names refer to the same airport (IXG).',
        ),
        h1('Timing around your flight'),
        ...ul([
          '**Daytime landings:** a straightforward run through Khanapur and Londa.',
          '**Evening or night landings:** the later stretch is darker; share your flight number and landing time and Irshad plans the pickup around it.',
        ]),
        h1('Eating on the way'),
        p(
          'Khanapur and Londa are the practical places to stop for tea or a meal. If you are hungry after landing, say so and he will plan a stop.',
        ),
        h1('Once you reach Dandeli'),
        p(
          'See the [things to do](/things-to-do) and plan [rafting](/things-to-do/white-water-rafting) for a day with the river flowing. If Hubballi flights suit you better, see [Hubballi airport to Dandeli](/routes/hubballi-airport).',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Is the Belagavi airport the same as Belgaum airport?',
          'Yes. Belagavi is the official name since 2014, and the airport code is IXG. Many sites still say Belgaum.',
        ),
        faq(
          'Which road does the cab take from Belagavi Airport to Dandeli?',
          'The usual road runs through Khanapur and Londa to Ramnagar, then into Dandeli. Irshad chooses the best route for the day.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'hubballi-airport'),
        rel('routes', 'londa-junction'),
        rel('things-to-do', 'hub'),
      ],
    }),
  },

  {
    id: 'marketing-routes-dabolim-goa',
    basedOn: 'marketing-routes-dabolim-goa',
    fields: (base) => ({
      description:
        'Goa Dabolim airport to Dandeli taxi: the Anmod Ghat road, why Dabolim (GOI) is closer than Mopa (GOX), and what the drive is like by day and night.',
      quickFacts: [
        ...common('Dabolim Airport, Goa (GOI)'),
        fact('Road', 'Margao → Ponda → Mollem → Anmod Ghat → Ramnagar → Dandeli'),
        fact('Closer airport', 'Dabolim (GOI) is closer to Dandeli than Mopa (GOX)'),
      ],
      body: body(
        h1('From Goa’s Dabolim airport to Dandeli'),
        p(
          'The road leaves South Goa through Margao and Ponda, passes Mollem, and climbs the Anmod Ghat into Karnataka before reaching the Ramnagar junction and Dandeli. The climb runs through forest, and the measured distance and drive time are shown at the top of this page.',
        ),
        h1('Dabolim, not Mopa'),
        p(
          'Many booking sites get this backwards: Dabolim (GOI) is closer to Dandeli than Mopa (GOX). If you have a choice of Goa airport and are heading to Dandeli, Dabolim saves you drive time. Treat any listing that says otherwise with caution.',
        ),
        h1('The ghat drive by time of day'),
        ...ul([
          '**Daylight:** the Anmod Ghat is the scenic part of the trip, with forest on both sides.',
          '**After dark:** it is a forest road with bends. Late flights are common, so share your landing time and Irshad plans accordingly.',
          '**Monsoon:** rain and low cloud slow the ghat, so allow extra time.',
        ]),
        h1('Eating and stopping'),
        p(
          'Ponda and Mollem are practical stops before the climb; Ramnagar is the tea stop on the Karnataka side.',
        ),
        h1('Combining Goa and Dandeli'),
        p(
          'A common plan is a few days on the river after Goa. See [rafting](/things-to-do/white-water-rafting), the [jungle safari](/things-to-do/jungle-safari), and [stays on the river](/stays/on-the-river).',
        ),
      ),
      faqs: addFaqs(base, [
        faq(
          'Is Dabolim or Mopa closer to Dandeli?',
          'Dabolim (GOI) is closer than Mopa (GOX), despite what many booking sites say.',
        ),
        faq(
          'What is the road from Goa to Dandeli like?',
          'It climbs the Anmod Ghat through forest into Karnataka. It is scenic in daylight, and Irshad plans late arrivals and monsoon days with extra time in mind.',
        ),
      ]),
      relatedPages: [
        rel('routes', 'londa-junction'),
        rel('things-to-do', 'white-water-rafting'),
        rel('stays', 'on-the-river'),
      ],
    }),
  },

  {
    id: 'marketing-routes-hub',
    basedOn: 'marketing-routes-hub',
    fields: {
      description:
        'Cab transfers to Dandeli from Hubballi, Belagavi, Goa Dabolim, Alnavar and Londa: which arrival point suits you, measured on the road, with Irshad meeting you.',
      body: body(
        h1('Which arrival point suits you?'),
        ...ul([
          '[Hubballi Airport (HBX)](/routes/hubballi-airport): the nearest airport, via Dharwad and Haliyal.',
          '[Hubballi city and station](/routes/hubballi-city): for guests already in the city or arriving by train.',
          '[Belagavi Airport (IXG)](/routes/belagavi-airport): farther, but right if that is where your flight lands.',
          '[Dabolim, Goa (GOI)](/routes/dabolim-goa): closer than Mopa, over the Anmod Ghat.',
          '[Alnavar Junction](/routes/alnavar-junction): the closest railway stop.',
          '[Londa Junction](/routes/londa-junction): the stop for Goa and Konkan coast arrivals, near the Ramnagar junction.',
        ]),
        h1('How the fare works'),
        p(
          'There is no fixed online fare. Send Irshad your date, pickup point, drop and passenger count on WhatsApp, or call, and he quotes once he knows those. The distances and drive times on each page are measured on the road to Dandeli bus stand.',
        ),
        h1('After you arrive'),
        p(
          'Plan your days with [things to do](/things-to-do) and pick a base from [stays](/stays).',
        ),
      ),
      relatedPages: [rel('things-to-do', 'hub'), rel('stays', 'hub')],
    },
  },
];
