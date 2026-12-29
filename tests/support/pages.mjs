import { siteFiles } from '../../tools/site-files.mjs';

const ENTITIES = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&amp;': '&' };
const decode = (text) => text.replace(/&(?:lt|gt|quot|#39|amp);/g, (entity) => ENTITIES[entity]);

const NOT_MARKUP = /<!--[\s\S]*?-->|(?<=<(script|style)\b[^>]*>)[\s\S]*?(?=<\/\1>)/g;
const TAG = /<([a-z][a-z0-9-]*)((?:\s+[^\s=>"/]+(?:="[^"]*")?)*)\s*\/?>/gi;
const ATTRIBUTE = /([^\s=]+)(?:="([^"]*)")?/g;

/** The elements of a page, in order: `{ name, attributes }`. Enough for pages that the build itself writes. */
export const elementsOf = (html) =>
  [...html.replace(NOT_MARKUP, '').matchAll(TAG)].map(([, name, attributes]) => ({
    name: name.toLowerCase(),
    attributes: Object.fromEntries(
      [...attributes.matchAll(ATTRIBUTE)].map(([, key, value = '']) => [key, decode(value)]),
    ),
  }));

/** What the build makes now, from src/. */
export const files = await siteFiles();

export const pages = [...files]
  .filter(([file]) => file.endsWith('.html'))
  .map(([file, html]) => ({ file, html, elements: elementsOf(html) }));

export const sitePages = pages.filter(({ file }) => file !== '404.html');

/** The values of an attribute in a page, without the ones that are not there. */
export const valuesOf = ({ elements }, name) =>
  elements.map(({ attributes }) => attributes[name]).filter((value) => value !== undefined);

/** Everything a page fetches: pictures, films, fonts, scripts and styles, by the path it has on the site. */
export const fetchedBy = ({ elements }) =>
  elements.flatMap(({ name, attributes: a }) => [
    ...(a.src ? [a.src] : []),
    ...(name === 'link' && a.rel !== 'canonical' ? [a.href] : []),
    ...(a.srcset ?? a.imagesrcset ?? '')
      .split(',')
      .map((candidate) => candidate.trim().split(' ')[0])
      .filter(Boolean),
    ...(a['data-video'] ? [a['data-video'], a['data-poster']] : []),
    ...(a['data-image'] ? [`${a['data-image']}.webp`, `${a['data-image']}-m.webp`] : []),
    ...(a['data-opening'] ? [`${a['data-opening']}.mp4`, `${a['data-opening']}-m.mp4`] : []),
  ]);
