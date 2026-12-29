/*
 * Inside the home page, right after the drawing of the loader: whether this visit has the opening, decided before the first
 * paint. motion/intro.js plays it. Each wait has a limit, so the page always shows, even if the scripts never arrive.
 */
import { root } from './core/dom.js';
import { prefersLessMotion } from './core/environment.js';

const VISIT = 'ns-seen';

const isFirstPage = () => {
  try {
    const seen = sessionStorage.getItem(VISIT);
    sessionStorage.setItem(VISIT, '1');
    return !seen;
  } catch {
    return true;
  }
};

const waitFor = (className, limit) => {
  root.classList.add(className);
  setTimeout(() => root.classList.remove(className), limit);
};

const firstPage = isFirstPage();

if (!prefersLessMotion) {
  waitFor('waits-reveal', 6000);
  if (firstPage) waitFor('is-loading', 4000);
}
