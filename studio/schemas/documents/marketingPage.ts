import { defineField, defineType } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';

export const marketingPage = defineType({
  name: 'marketingPage',
  title: 'SEO page',
  type: 'document',
  fields: [
    // Drag-and-drop rank from "Things to do pages"; also orders the /things-to-do cards.
    orderRankField({ type: 'marketingPage' }),
    defineField({
      name: 'section',
      type: 'string',
      options: {
        list: [
          { title: 'Things to do', value: 'things-to-do' },
          { title: 'Routes', value: 'routes' },
          { title: 'Stays', value: 'stays' },
        ],
      },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'slug',
      type: 'string',
      description: 'URL segment after the section. Use "hub" for the section index.',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: false,
      description: 'Unpublished pages are not built, linked, or in the sitemap.',
    }),
    defineField({
      name: 'blocker',
      type: 'string',
      description: 'Question for Irshad while unpublished.',
    }),
    defineField({
      name: 'title',
      type: 'string',
      description: '<title> / social',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
      validation: (R) => R.max(160),
    }),
    defineField({
      name: 'pageTitle',
      type: 'string',
      description: 'The one <h1>',
      validation: (R) => R.required(),
    }),
    defineField({ name: 'eyebrow', type: 'string' }),
    defineField({ name: 'lede', type: 'text', rows: 3, validation: (R) => R.required() }),
    defineField({
      name: 'sections',
      type: 'array',
      of: [{ type: 'pageSection' }],
    }),
    defineField({
      name: 'quickFacts',
      title: 'Quick facts',
      type: 'array',
      of: [{ type: 'quickFact' }],
      description:
        'Short label/value pairs shown as a fact box (e.g. Height — 101 m). Only facts from the approved fact ledger in docs/dandeli-facts.md.',
    }),
    defineField({
      name: 'body',
      title: 'Guide body',
      type: 'guideContent',
      description:
        'Long-form guide. Insert photographs inline with the image block (alt text and credit required for CC images). Heading 1 renders as h2, Heading 2 as h3 (the page title is the only h1). Link to other pages with a relative URL such as /things-to-do/white-water-rafting. Shown after the short sections above.',
    }),
    defineField({
      name: 'quickFactsHeading',
      type: 'string',
      description: 'Optional. Heading above the fact box. Blank shows "Quick facts".',
    }),
    defineField({
      name: 'relatedHeading',
      type: 'string',
      description: 'Optional. Heading above related links. Blank shows "Related guides".',
    }),
    defineField({
      name: 'serviceType',
      type: 'string',
      description:
        'Route pages only. Plain-words service for search engines, e.g. "Airport transfer". Blank omits it.',
    }),
    defineField({
      name: 'relatedPages',
      title: 'Related pages',
      type: 'array',
      of: [{ type: 'relatedPage' }],
      description:
        'Internal links shown at the foot of the page. A link to a page that is not published is dropped at build.',
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      of: [{ type: 'faqItem' }],
    }),
    defineField({
      name: 'quotes',
      type: 'array',
      of: [{ type: 'pageQuote' }],
      validation: (R) => R.max(3),
    }),
    defineField({
      name: 'whatsappMessage',
      type: 'text',
      rows: 4,
      description: 'Prefilled WhatsApp text for this page.',
    }),
    defineField({
      name: 'enquiryTopic',
      type: 'string',
      description: 'Activity or route name for the enquiry hand-off.',
    }),
    defineField({
      name: 'heroImage',
      type: 'imageWithMeta',
    }),
    defineField({
      name: 'routeStops',
      type: 'array',
      of: [{ type: 'routeStop' }],
      description: 'Optional. Diagram renders only when lat/lng exist.',
    }),
    defineField({
      name: 'routeRefFrom',
      type: 'string',
      description:
        'Matches a route document `from` for distance lookup. Also decides which page the homepage card links to: set it only on the main page for a topic.',
    }),
    defineField({
      name: 'geo',
      title: 'Coordinates',
      type: 'object',
      description:
        'Optional. WGS84 of the attraction, emitted as schema.org geo. Fill ONLY after verifying on OpenStreetMap; never guess.',
      fields: [
        defineField({ name: 'lat', type: 'number' }),
        defineField({ name: 'lng', type: 'number' }),
      ],
    }),
    defineField({
      name: 'activityName',
      type: 'string',
      description:
        'Matches an activity document `name` (things-to-do child pages). Also decides which page the homepage card links to: set it only on the main page for a topic.',
    }),
    defineField({
      name: 'stayKind',
      type: 'string',
      description:
        'Matches a stay document `kind` (stays child pages). Also decides which page the homepage card links to: set it only on the main page for a topic.',
    }),
    defineField({
      name: 'gallery',
      title: 'Photo gallery (carousel)',
      type: 'array',
      of: [{ type: 'imageWithMeta' }],
      description:
        'Shown as a scrolling carousel near the top of the page. Use real photographs of the place or activity; credit and licence are required for CC images. Never reuse the same asset on a different subject.',
    }),
    defineField({
      name: 'cardImage',
      type: 'imageWithMeta',
      description: 'Thumbnail for hub list cards. Falls back to heroImage.',
    }),
    defineField({
      name: 'alongTheWay',
      type: 'text',
      rows: 4,
      description:
        'Vague “along the way” notes for route pages — no fabricated milestones.',
    }),
  ],
  preview: {
    select: {
      section: 'section',
      slug: 'slug',
      title: 'pageTitle',
      published: 'published',
    },
    prepare: ({ section, slug, title, published }) => ({
      title: title ?? slug,
      subtitle: `${section}/${slug}${published ? '' : ' · draft'}`,
    }),
  },
});
