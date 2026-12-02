import { confirmedFact, confirmedDistance } from './objects/confirmedFact';
import { imageWithMeta } from './objects/imageWithMeta';
import { blockContent, guideContent } from './objects/blockContent';
import { faqItem } from './objects/faqItem';
import { pageSection } from './objects/pageSection';
import { pageQuote } from './objects/pageQuote';
import { routeStop } from './objects/routeStop';
import { quickFact } from './objects/quickFact';
import { relatedPage } from './objects/relatedPage';
import { siteSettings } from './documents/siteSettings';
import { legalPage } from './documents/legalPage';
import { marketingPage } from './documents/marketingPage';
import { vehicle, activity, stay, route, review, assurance } from './documents/content';

/** Objects first, then documents — objects must be registered before use. */
export const schemaTypes = [
  confirmedFact,
  confirmedDistance,
  imageWithMeta,
  blockContent,
  guideContent,
  faqItem,
  pageSection,
  pageQuote,
  routeStop,
  quickFact,
  relatedPage,
  siteSettings,
  vehicle,
  activity,
  stay,
  route,
  review,
  assurance,
  legalPage,
  marketingPage,
];

/** Types pinned to a fixed document id — see structure.ts and sanity.config.ts. */
export const SINGLETONS = ['siteSettings'] as const;
