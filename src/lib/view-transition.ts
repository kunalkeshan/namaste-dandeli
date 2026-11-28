/**
 * Shared-element names for cross-document View Transitions.
 *
 * A card's image and the hero (or map) of the page it links to must carry
 * the SAME `view-transition-name`, and every name must be unique within a
 * page. Deriving it from the destination path satisfies both without any
 * lookup table: the card knows its `href`, the detail page knows its own
 * `Astro.url.pathname`.
 *
 *   /things-to-do/rafting  ->  vt-things-to-do-rafting
 */
export function vtName(path: string | undefined | null): string | undefined {
  if (!path) return undefined;
  const clean = path.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  if (!clean) return undefined;
  return 'vt-' + clean.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Inline-style value, or undefined so no empty `style` attribute renders. */
export function vtStyle(path: string | undefined | null): string | undefined {
  const name = vtName(path);
  return name ? `view-transition-name:${name}` : undefined;
}
