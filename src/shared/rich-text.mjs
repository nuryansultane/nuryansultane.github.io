/**
 * The two marks a text may have: `**bold**` and `[a link](address)`. The build turns them into HTML and the browser into
 * elements, from this same reading, so no text of the site is ever handed over as markup.
 */
const MARKS = /\*\*(?<bold>[^*]+)\*\*|\[(?<label>[^\]]+)\]\((?<address>[^)\s]+)\)/g;

/** Where a link may go: another site by https, or a page of this one. Never `javascript:` or anything else. */
const ADDRESS = /^(?:https:\/\/[^\s"'<>]+|[a-z0-9-]+\.html(?:#[a-z0-9-]+)?)$/;

export const isSafeAddress = (address) => ADDRESS.test(address);
export const isExternal = (address) => address.startsWith('https://');

export function parseRichText(source) {
  const parts = [];
  let read = 0;
  for (const match of source.matchAll(MARKS)) {
    if (match.index > read) parts.push({ type: 'text', text: source.slice(read, match.index) });
    const { bold, label, address } = match.groups;
    if (bold) parts.push({ type: 'bold', text: bold });
    else if (isSafeAddress(address)) parts.push({ type: 'link', text: label, address });
    else throw new Error(`A text links to an address that is not allowed: ${address}`);
    read = match.index + match[0].length;
  }
  if (read < source.length) parts.push({ type: 'text', text: source.slice(read) });
  return parts;
}
