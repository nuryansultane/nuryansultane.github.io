import { all, byId, create } from '../core/dom.js';
import { onLanguageChange } from '../core/language.js';

const toLetters = (element) => {
  const letters = [...element.textContent].map((letter) => create('span', 'letter', letter));
  element.replaceChildren(...letters);
};

/**
 * The largest words are made of letters that move one by one. A screen reader still gets each word whole: from the page, for the
 * name and the invitation, and from here for the title of a project.
 */
export function splitLetters() {
  const lines = all('.split-letters');
  lines.forEach(toLetters);
  onLanguageChange(() => lines.forEach(toLetters));

  all('.tour-title h1').forEach((title) => {
    title.setAttribute('aria-label', title.textContent);
    all('.title-word', title).forEach((word) => {
      word.setAttribute('aria-hidden', 'true');
      toLetters(word);
    });
  });
}

const wrapWords = (node) => {
  [...node.childNodes].forEach((child) => {
    if (child.nodeType === Node.ELEMENT_NODE) wrapWords(child);
    if (child.nodeType !== Node.TEXT_NODE) return;
    const parts = child.textContent.split(/(\s+)/).filter(Boolean);
    child.replaceWith(...parts.map((part) => (part.trim() ? create('span', 'word', part) : part)));
  });
};

/** The sentence about the author, word by word. `use` gets the words, now and each time the language changes. */
export function splitStatement(use) {
  const statement = byId('about-statement');
  if (!statement) return;
  const split = () => {
    wrapWords(statement);
    use(all('.word', statement));
  };
  onLanguageChange(split);
  split();
}
