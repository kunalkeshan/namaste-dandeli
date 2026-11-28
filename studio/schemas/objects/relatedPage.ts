import { defineField, defineType } from 'sanity';

export const relatedPage = defineType({
  name: 'relatedPage',
  title: 'Related page',
  type: 'object',
  fields: [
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
      description: 'The target page slug. Use "hub" for the section index.',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'label',
      type: 'string',
      description: 'Link text. Falls back to the target page title.',
    }),
  ],
  preview: {
    select: { section: 'section', slug: 'slug', label: 'label' },
    prepare: ({ section, slug, label }) => ({
      title: label ?? slug,
      subtitle: `${section}/${slug}`,
    }),
  },
});
