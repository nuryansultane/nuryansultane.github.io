import { byId } from '../core/dom.js';

const STAYS = 1900;

let timer = 0;

/** A word at the bottom of the window for what was just done; a screen reader says it too. */
export function toast(text) {
  const element = byId('toast');
  element.textContent = text;
  element.classList.add('is-active');
  clearTimeout(timer);
  timer = setTimeout(() => element.classList.remove('is-active'), STAYS);
}
