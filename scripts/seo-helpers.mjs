/** Shared builders for the SEO draft content modules. */
export const k = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 14);
export const faq = (question, answer) => ({
  _type: 'faqItem',
  _key: k(question),
  question,
  answer,
});
export const fact = (label, value) => ({
  _type: 'quickFact',
  _key: k(label),
  label,
  value,
});
export const rel = (section, slug, label) => ({
  _type: 'relatedPage',
  _key: k(`${section}${slug}`),
  section,
  slug,
  ...(label ? { label } : {}),
});
/** Existing FAQs plus new ones, de-duplicated on question text. */
export const addFaqs = (base, extra) => {
  const have = new Set((base.faqs ?? []).map((f) => f.question));
  return [...(base.faqs ?? []), ...extra.filter((f) => !have.has(f.question))];
};
export const image = (assetId, alt, credit, licence, subject = 'region', hotspot) => ({
  _type: 'imageWithMeta',
  _key: assetId.slice(6, 22),
  asset: { _type: 'reference', _ref: assetId },
  alt,
  credit,
  licence,
  subject,
  ...(hotspot ? { hotspot: { _type: 'sanity.imageHotspot', ...hotspot } } : {}),
});
export const SUPA_BACKWATERS =
  'image-925e9b463086533f3f0ed4ae2831ba6969fd6a1c-3840x2199-jpg';
export const SUPA_RESERVOIR =
  'image-ae72f03564cb1f463ed0d5817df979bfefd74951-3840x2160-jpg';
export const supaBackwaters = () =>
  image(
    SUPA_BACKWATERS,
    'Sunset over small islands in the Supa Dam backwaters, with dark hills against a golden sky',
    'Supa dam back waters — Chinmayisk, CC BY-SA 3.0, via Wikimedia Commons',
    'cc-by-sa-3.0',
  );
export const supaReservoir = () =>
  image(
    SUPA_RESERVOIR,
    'The Supa Dam reservoir under a cloudy sky, with red-earth shoreline and islands in the water',
    'Supa Dam — Greet2ankit, CC BY-SA 4.0, via Wikimedia Commons',
    'cc-by-sa-4.0',
  );
