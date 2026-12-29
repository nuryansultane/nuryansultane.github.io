import { isExternal, parseRichText } from '../../shared/rich-text.mjs';
import { create } from './dom.js';

const link = ({ text, address }) => {
  const element = create('a', '', text);
  element.href = address;
  if (isExternal(address)) {
    element.target = '_blank';
    element.rel = 'noopener';
  }
  return element;
};

const parts = {
  text: ({ text }) => text,
  bold: ({ text }) => create('b', '', text),
  link,
};

/** A text with bold and links, as the elements that go into the page. */
export const richText = (source) => parseRichText(source).map((part) => parts[part.type](part));
