/*
 * In the <head>, before the first paint: the theme and the language chosen before. It goes inside the page (tools/build.mjs)
 * because even a small file would arrive after the page had already shown in the wrong colours.
 */
import { root } from './core/dom.js';
import { chosenLanguage, chosenTheme } from './core/preferences.js';

/** If the scripts do not arrive, the page shows in Portuguese instead of not showing. */
const LONGEST_WAIT = 1500;

root.dataset.theme = chosenTheme();

if (chosenLanguage() === 'en') {
  root.classList.add('waits-language');
  setTimeout(() => root.classList.remove('waits-language'), LONGEST_WAIT);
}
