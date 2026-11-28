import { defineField, defineType } from 'sanity';

export const quickFact = defineType({
  name: 'quickFact',
  title: 'Quick fact',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (R) => R.required() }),
    defineField({
      name: 'value',
      type: 'string',
      validation: (R) => R.required(),
      description:
        'Only a fact that is in the approved ledger (docs/dandeli-facts.md). No unmeasured figures.',
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'value' } },
});
