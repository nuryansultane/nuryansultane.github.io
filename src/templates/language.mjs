import { isExternal, parseRichText } from '../shared/rich-text.mjs';
import { html } from './html.mjs';

/**
 * A text of the site is a pair, `{ pt, en }`, or a plain string when it is the same in both languages. The page is
 * written in Portuguese and each element carries its own English, which scripts/core/language.js puts in place.
 */
export const pt = (text) => (typeof text === 'string' ? text : text.pt);

const hasTranslation = (text) => typeof text !== 'string' && text.en !== text.pt;

/** `<p ${en(text)}>${pt(text)}</p>` */
export const en = (text) => hasTranslation(text) && html`data-en="${text.en}"`;

/** For texts with bold or links: `<p ${enRich(text)}>${rich(text)}</p>` */
export const enRich = (text) => hasTranslation(text) && html`data-en-rich="${text.en}"`;

/** An attribute that is read or shown, in the two languages. */
const attribute = (name, short) => (text) =>
  hasTranslation(text)
    ? html`${name}="${text.pt}" data-en-${short}="${text.en}"`
    : html`${name}="${pt(text)}"`;

export const label = attribute('aria-label', 'label');
export const alt = attribute('alt', 'alt');
export const placeholder = attribute('placeholder', 'placeholder');
export const href = attribute('href', 'href');

/** A link to another site opens in another tab, which gets no hold of this one. */
export const newTab = html`target="_blank" rel="noopener"`;

const inline = {
  text: ({ text }) => html`${text}`,
  bold: ({ text }) => html`<b>${text}</b>`,
  link: ({ text, address }) => html`<a href="${address}" ${isExternal(address) && newTab}>${text}</a>`,
};

export const rich = (text) =>
  parseRichText(pt(text)).reduce((before, part) => html`${before}${inline[part.type](part)}`, html``);
