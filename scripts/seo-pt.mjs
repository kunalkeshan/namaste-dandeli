/**
 * Tiny Portable Text builder for seed scripts.
 *
 *   h1('Heading')                         -> style h1 (renders as h2 on the page)
 *   h2('Sub heading')                     -> style h2 (renders as h3)
 *   p('Text with a [link](/routes/hub).') -> normal block with a link annotation
 *   ul(['one', 'two'])                    -> bullet list
 *
 * Output matches studio/schemas/objects/blockContent.ts exactly, with
 * markDefs on the block that uses them (a body is read whole).
 */
let n = 0;
const key = (p) => `${p}${(n++).toString(36)}`;

function inline(text) {
  const children = [];
  const markDefs = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last)
      children.push({
        _type: 'span',
        _key: key('s'),
        text: text.slice(last, m.index),
        marks: [],
      });
    if (m[1]) {
      const k = key('l');
      markDefs.push({ _type: 'link', _key: k, href: m[2] });
      children.push({ _type: 'span', _key: key('s'), text: m[1], marks: [k] });
    } else {
      children.push({ _type: 'span', _key: key('s'), text: m[3], marks: ['strong'] });
    }
    last = re.lastIndex;
  }
  if (last < text.length)
    children.push({ _type: 'span', _key: key('s'), text: text.slice(last), marks: [] });
  return { children, markDefs };
}

const block = (text, style = 'normal', extra = {}) => ({
  _type: 'block',
  _key: key('b'),
  style,
  ...inline(text),
  ...extra,
});

export const h1 = (t) => block(t, 'h1');
export const h2 = (t) => block(t, 'h2');
/** A callout: renders as the site's blockquote style. */
export const callout = (t) => block(t, 'blockquote');
export const p = (t) => block(t);
export const ul = (items) =>
  items.map((t) => block(t, 'normal', { listItem: 'bullet', level: 1 }));
export const body = (...parts) => parts.flat();
