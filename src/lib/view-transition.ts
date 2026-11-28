/**
 * Shared-element names for cross-document View Transitions.
 *
 * A card element and the matching element on the page it links to must carry
 * the SAME `view-transition-name`, and every name must be unique within a
 * page. Names are derived from the destination path, so no lookup table is
 * needed: the card knows its `href`, the detail page knows
 * `Astro.url.pathname`.
 *
 *   /things-to-do/rafting  ->  vt-title-things-to-do-rafting
 *                              vt-img-things-to-do-rafting
 *
 * Titles keep their name in both directions (card title -> page heading).
 * Images are DIRECTION-SPECIFIC: the name is carried in `--vt-name` and
 * only applied by CSS when navigating back, so the photo shrinks into its
 * card on return but does not fly across the hero on the way in. See
 * styles/view-transitions.css.
 */
type Kind = 'img' | 'title';

export function vtName(path: string | undefined | null, kind: Kind): string | undefined {
  if (!path) return undefined;
  const clean = path.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  if (!clean) return undefined;
  return `vt-${kind}-` + clean.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Spread onto an image/map wrapper: `<div {...vtImg(href)}>`. */
export function vtImg(path: string | undefined | null): Record<string, string> {
  const name = vtName(path, 'img');
  return name ? { 'data-vt-img': '', style: `--vt-name:${name}` } : {};
}

/**
 * Spread onto a heading. `fit-content` keeps the captured box the width of
 * the text, so the card title and the page heading morph as text rather
 * than as a full-width strip.
 */
export function vtTitle(
  path: string | undefined | null,
  /** Inline links can't be captured; make them inline-block instead. */
  inline = false,
): Record<string, string> {
  const name = vtName(path, 'title');
  if (!name) return {};
  const box = inline ? 'display:inline-block' : 'width:fit-content';
  return { style: `view-transition-name:${name};${box}` };
}
