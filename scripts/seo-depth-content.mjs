/**
 * Draft SEO-depth content. Seed data only: once imported, Sanity is the
 * source of truth and the site reads nothing from this file.
 *
 * FACT RULE: every figure here is on the approved Supa Dam ledger
 * (docs/dandeli-facts.md). Held back on purpose: "dam opened 1987",
 * coordinates, distance from Dandeli, entry fee, boating, TMC figures,
 * the "suparulu" etymology, and "tallest in Karnataka".
 */
import { h1, h2, p, ul, body } from './seo-pt.mjs';

import { faq, fact, rel, supaBackwaters, supaReservoir } from './seo-helpers.mjs';

export const pages = [
  /* ── Supa Dam: new page ─────────────────────────────────────── */
  {
    id: 'marketing-things-to-do-supa-dam',
    basedOn: 'marketing-things-to-do-supa-dam-sykes-point',
    fields: {
      slug: 'supa-dam',
      activityName: 'Supa Dam',
      heroImage: supaBackwaters(),
      cardImage: supaReservoir(),
      published: false,
      blocker:
        'Before publishing: confirm with Irshad (1) whether visitors can stand on the public bridge today and whether any fee applies, (2) the photo credits shown in the footer look right.',
      title: 'Supa Dam, Dandeli: facts, access and how to visit | Namaste Dandeli',
      description:
        'Supa Dam on the Kali at Ganeshgudi: height, length, power, what visitors can actually see, and how the dam decides when Dandeli rafting runs.',
      pageTitle: 'Supa Dam, Dandeli: what it is and how to see it',
      eyebrow: 'Things to do',
      lede: 'A 101 m concrete dam on the Kali at Ganeshgudi. It generates power, stores the reservoir behind it, and its releases are why Dandeli rafting runs when it does.',
      sections: [],
      quickFacts: [
        fact('River', 'Kali (Kalinadi)'),
        fact('Where', 'Ganeshgudi, Joida taluk, Uttara Kannada, Karnataka'),
        fact('Type', 'Concrete gravity dam'),
        fact('Height', '101 m'),
        fact('Length', '332 m'),
        fact('Spillway gates', '3 radial gates, each 15 m × 10 m'),
        fact('Reservoir', 'About 4.2 billion cubic metres'),
        fact('Catchment', '1,057 km²'),
        fact('Power at the dam', '2 × 50 MW (100 MW), Francis turbines'),
        fact('Construction began', '1974'),
        fact('Powerhouse commissioned', '1985'),
        fact('Built by', 'Hindustan Steel Works Construction Limited'),
        fact('Owner and operator', 'Karnataka Power Corporation Limited (KPCL)'),
      ],
      quickFactsHeading: 'Supa Dam at a glance',
      body: body(
        h1('What Supa Dam is'),
        p(
          'Supa Dam is a concrete gravity dam across the Kali river at Ganeshgudi, in Joida taluk of Uttara Kannada district. It is about 1 km from Ganeshgudi bus stand. The dam is 101 m high and 332 m long, with three radial gates of 15 m × 10 m, and it is owned and operated by Karnataka Power Corporation Limited (KPCL).',
        ),
        p(
          'Behind it sits the main storage reservoir of the Kalinadi hydroelectric project, which has 1,180 MW of installed capacity in total, including the 810 MW Nagjhari powerhouse. At the dam itself there are two 50 MW Francis turbines, 100 MW in all. Work began in 1974 and the powerhouse was commissioned in 1985.',
        ),
        h1('How Supa Dam decides when Dandeli rafts'),
        p(
          'The Kali below the dam does not run on monsoon rain alone. Rafting here depends on water released from Supa Dam for power generation, which is why the usual season is October to June, subject to dam flow and forest clearance, and never a fixed calendar date.',
        ),
        p(
          'The commercial run is 9 to 12 km of Grade II–III rapids with Ganeshgudi as the hub, so the dam and the rafting sit in the same part of the valley. If you are planning a rafting day, read the [white water rafting guide](/things-to-do/white-water-rafting), and ask Irshad to check the release before you pay.',
        ),
        h1('Can you visit the dam?'),
        p(
          'Supa is a working hydroelectric installation, so access is controlled by KPCL. Visitors are generally not allowed near the main entrance. A bridge over the Kali nearby gives a view of the dam. Rules for the interior can change and sometimes need permission, so do not assume access on the day.',
        ),
        p(
          'Irshad checks what is open before you set out, and fits the dam around your other plans: it pairs naturally with the evening view at [Sykes Point](/things-to-do/sykes-point), or with a rafting morning at Ganeshgudi.',
        ),
        h1('Getting to Supa Dam from Dandeli'),
        p(
          'Supa Dam is at Ganeshgudi, the rafting hub on the Kali. Irshad drives guests there from their stay or the bus stand. See [routes and transfers](/routes) if you are arriving from Hubballi, Belagavi, Londa, Alnavar or Goa.',
        ),
        h1('Plan the day around it'),
        ...ul([
          'Rafting at Ganeshgudi in the morning, then the dam and its bridge view.',
          'The dam in the afternoon, then [Sykes Point](/things-to-do/sykes-point) for the evening light.',
        ]),
      ),
      faqs: [
        faq(
          'Where is Supa Dam?',
          'On the Kali river at Ganeshgudi, in Joida taluk of Uttara Kannada district, Karnataka. It is about 1 km from Ganeshgudi bus stand.',
        ),
        faq(
          'How tall and how long is Supa Dam?',
          'Supa Dam is 101 m high and 332 m long, a concrete gravity dam with three radial gates of 15 m × 10 m.',
        ),
        faq(
          'Who owns and runs Supa Dam?',
          'Karnataka Power Corporation Limited (KPCL) owns and operates it. It forms the main storage reservoir of the Kalinadi hydroelectric project.',
        ),
        faq(
          'How much power does Supa Dam generate?',
          'The powerhouse at the dam has two 50 MW Francis turbines, 100 MW in total. The wider Kalinadi project is 1,180 MW including the 810 MW Nagjhari powerhouse.',
        ),
        faq(
          'Can tourists go inside Supa Dam?',
          'Access is controlled by KPCL and visitors are generally not allowed near the main entrance. A bridge over the Kali nearby gives a view of the dam. Irshad checks what is open before you go.',
        ),
        faq(
          'How does Supa Dam affect rafting in Dandeli?',
          'Rafting on the Kali depends on water released from the dam for power generation, not on rainfall alone. The usual window is October to June, subject to dam flow and forest clearance.',
        ),
      ],
      relatedPages: [
        rel('things-to-do', 'white-water-rafting'),
        rel('things-to-do', 'sykes-point', 'Sykes Point, the evening viewpoint'),
        rel('things-to-do', 'jungle-safari'),
        rel('routes', 'hub', 'Routes and airport transfers to Dandeli'),
      ],
      whatsappMessage:
        'Hi Irshad, we would like to visit Supa Dam near Ganeshgudi.\n\nDates: \nGroup size: \nPickup from: ',
      enquiryTopic: 'Supa Dam',
    },
  },

  /* ── Sykes Point: deepen the existing page (draft of the live doc) ── */
  {
    id: 'marketing-things-to-do-supa-dam-sykes-point',
    basedOn: 'marketing-things-to-do-supa-dam-sykes-point',
    fields: {
      slug: 'sykes-point',
      activityName: 'Sykes Point',
      enquiryTopic: 'Sykes Point',
      whatsappMessage:
        'Hi Irshad, we would like to go to Sykes Point near Ganeshgudi.\n\nDates: \nGroup size: \nPickup from: ',
      title: 'Sykes Point, Ganeshgudi: sunset viewpoint over the Kali | Namaste Dandeli',
      description:
        'Sykes Point near Ganeshgudi: a valley viewpoint at its best in evening light. What to expect, why access can need permission, and how to pair it with Supa Dam.',
      pageTitle: 'Sykes Point, Ganeshgudi',
      lede: 'A viewpoint over forested valley near Ganeshgudi, best in the evening light. Access sometimes needs permission, so Irshad checks before you set out.',
      quickFacts: [
        fact('Where', 'Near Ganeshgudi, Uttara Kannada, Karnataka'),
        fact('Best for', 'Evening light over the valley'),
        fact('Time it takes', 'Half day with the drive'),
        fact('Access', 'Can need permission. Irshad checks first'),
      ],
      body: body(
        h1('What Sykes Point is'),
        p(
          'Sykes Point is a viewpoint near Ganeshgudi, looking out over forested valley where the Kali runs below. Guests go for the evening light over the valley, which is why visits are timed for the end of the day.',
        ),
        h1('Do you need permission?'),
        p(
          'Sometimes. Access is not guaranteed on any given evening, so do not drive out assuming it is open. Irshad confirms before you set out and will tell you plainly if it is closed.',
        ),
        h1('How it fits with the dam and rafting'),
        p(
          'The reservoir behind [Supa Dam](/things-to-do/supa-dam) is what feeds the Kali below, and the water released from it is why [rafting](/things-to-do/white-water-rafting) runs at Ganeshgudi. Seeing the valley from above puts the river in context. Many guests combine rafting or the dam in the day with Sykes Point as the evening stop.',
        ),
        h1('Timing the evening'),
        p(
          'Irshad books the timing for the viewpoint once he knows your other plans that day, and plans the return around sunset. Tell him if you want it on the same day as rafting or coracles.',
        ),
      ),
      relatedPages: [
        rel('things-to-do', 'supa-dam', 'Supa Dam: facts and how to visit'),
        rel('things-to-do', 'white-water-rafting'),
        rel('things-to-do', 'coracle-ride'),
        rel('stays', 'hub', 'Where to stay near Ganeshgudi'),
      ],
    },
  },
];
