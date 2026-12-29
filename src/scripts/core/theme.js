import { all, root } from './dom.js';
import { savedTheme, systemTheme } from './preferences.js';

/** The bar of a phone's browser takes the colour of the page. */
const BROWSER_BAR = { light: '#f1f2f6', dark: '#08090b' };

const listeners = [];

export const theme = () => root.dataset.theme;

const apply = (name) => {
  root.dataset.theme = name;
  all('meta[name="theme-color"]').forEach((meta) => {
    meta.content = BROWSER_BAR[name];
  });
  listeners.forEach((listener) => listener());
};

/** The page already has its theme (scripts/head.js). It follows the device for as long as the visitor does not choose one. */
export function startTheme() {
  apply(theme());
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
    if (!savedTheme.read()) apply(systemTheme());
  });
}

export function toggleTheme() {
  const name = theme() === 'light' ? 'dark' : 'light';
  savedTheme.keep(name);
  apply(name);
}

export const onThemeChange = (listener) => listeners.push(listener);
