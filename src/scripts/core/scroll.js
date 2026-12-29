import { root } from './dom.js';
import { prefersLessMotion } from './environment.js';

const listeners = [];

const position = () => {
  const length = root.scrollHeight - innerHeight;
  return { top: scrollY, progress: length > 0 ? scrollY / length : 0 };
};

/** One reading of the page for all who follow its scroll: how far from the top it is and how much of it was read. */
export function onScroll(listener) {
  if (listeners.length === 0) {
    const tell = () => {
      const now = position();
      listeners.forEach((tellOne) => tellOne(now));
    };
    addEventListener('scroll', tell, { passive: true });
  }
  listeners.push(listener);
  listener(position());
}

let smooth = null;

/** The library that moves the page, when there is one (motion/smooth-scroll.js). */
export const moveWith = (library) => {
  smooth = library;
};

/**
 * Takes the page to one of its parts, clear of the header (each one's scroll-margin-top, in the style). The place is worked
 * out from the real scroll: the library keeps its own, which can be a step behind and would stop short.
 */
export function scrollToElement(element) {
  if (!smooth) {
    element.scrollIntoView({ behavior: prefersLessMotion ? 'auto' : 'smooth' });
    return;
  }
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  smooth.scrollTo(element.getBoundingClientRect().top + scrollY - margin);
}
