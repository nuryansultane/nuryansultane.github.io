import { byId } from '../core/dom.js';
import { prefersLessMotion } from '../core/environment.js';
import { createFrameLoop } from '../core/frame-loop.js';
import { dataText, onLanguageChange } from '../core/language.js';
import { mix } from '../../shared/scramble.mjs';

const CHANGES_EVERY = 2600;
const FRAMES = 30;

/**
 * "Construo sistemas de gestão": what comes after the verb changes by itself, passing through loose characters. For who prefers
 * less motion it is always the first one, in the language of the page.
 */
export function startScramble() {
  const element = byId('scramble');
  if (!element) return;

  let words = [];
  let index = 0;
  let from = '';
  let frame = 0;

  const loop = createFrameLoop(() => {
    frame += 1;
    element.textContent = mix(from, words[index], frame / FRAMES);
    return frame < FRAMES;
  });

  const read = () => {
    words = dataText(element, 'words').split('|');
    index = 0;
    frame = FRAMES;
    element.textContent = words[index];
  };

  onLanguageChange(read);
  read();
  if (prefersLessMotion) return;
  setInterval(() => {
    from = element.textContent;
    index = (index + 1) % words.length;
    frame = 0;
    loop.wake();
  }, CHANGES_EVERY);
}
