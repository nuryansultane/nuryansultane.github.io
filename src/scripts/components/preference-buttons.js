import { messages } from '../../content/messages.mjs';
import { byId } from '../core/dom.js';
import { say, toggleLanguage } from '../core/language.js';
import { theme, toggleTheme } from '../core/theme.js';
import { toast } from './toast.js';

/** The two buttons of the header that change how the whole page looks and speaks. */
export function startPreferenceButtons() {
  byId('theme-button').addEventListener('click', () => {
    toggleTheme();
    toast(say(theme() === 'light' ? messages.lightMode : messages.darkMode));
  });
  byId('language-button').addEventListener('click', () => {
    toggleLanguage();
    toast(say(messages.languageName));
  });
}
