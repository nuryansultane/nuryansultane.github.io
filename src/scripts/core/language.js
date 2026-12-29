import { all, root } from './dom.js';
import { chosenLanguage, requestedLanguage, savedLanguage } from './preferences.js';
import { richText } from './rich-text.js';

/**
 * The page is written in Portuguese and each element carries its own English in data-en, data-en-rich, data-en-label… Here the
 * Portuguese is kept before anything else changes the page, and one or the other is put in place.
 */
const ATTRIBUTES = {
  enLabel: 'aria-label',
  enAlt: 'alt',
  enPlaceholder: 'placeholder',
  enHref: 'href',
};

const plainText = (element) => {
  const portuguese = element.textContent;
  return (language) => {
    element.textContent = language === 'en' ? element.dataset.en : portuguese;
  };
};

const richTextOf = (element) => {
  const portuguese = element.cloneNode(true);
  return (language) => {
    const content =
      language === 'en' ? richText(element.dataset.enRich) : portuguese.cloneNode(true).childNodes;
    element.replaceChildren(...content);
  };
};

const attribute = (data, name) => (element) => {
  const portuguese = element.getAttribute(name);
  return (language) => element.setAttribute(name, language === 'en' ? element.dataset[data] : portuguese);
};

const inPage = (data, writer) => {
  const name = data.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  return all(`[data-${name}]`).map(writer);
};

const writers = [];
const listeners = [];
let current = 'pt';

const apply = () => {
  root.lang = current;
  writers.forEach((write) => write(current));
  root.classList.remove('waits-language');
  listeners.forEach((listener) => listener());
};

/** First of all: from here on the page can change language. */
export function startLanguage() {
  writers.push(
    ...inPage('en', plainText),
    ...inPage('enRich', richTextOf),
    ...Object.entries(ATTRIBUTES).flatMap(([data, name]) => inPage(data, attribute(data, name))),
  );
  current = chosenLanguage();
  if (requestedLanguage()) savedLanguage.keep(current);
  if (current !== root.lang) apply();
}

export const language = () => current;

export function toggleLanguage() {
  current = current === 'pt' ? 'en' : 'pt';
  savedLanguage.keep(current);
  apply();
}

/** Whoever writes texts by itself writes them again when the language changes. */
export const onLanguageChange = (listener) => listeners.push(listener);

/** One of the texts of content/messages.mjs, in the language of the page. */
export const say = (message) => (typeof message === 'string' ? message : message[current]);

/** What an element says in a data attribute: data-title or, in English, data-en-title when it is not the same. */
export const dataText = (element, name) => {
  const english = `en${name[0].toUpperCase()}${name.slice(1)}`;
  return (current === 'en' && element.dataset[english]) || element.dataset[name];
};
