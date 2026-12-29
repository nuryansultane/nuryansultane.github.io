import { icons } from '../content/icons.mjs';
import { technologies } from '../content/technologies.mjs';
import { html, trusted } from './html.mjs';

const known = (set, name) => {
  if (!Object.hasOwn(set, name)) throw new Error(`There is no drawing called "${name}"`);
  return set[name];
};

/** An icon: a reference to its drawing, which the page carries once (see `sprite`). */
export const icon = (name) => {
  const { grid = 24, filled } = known(icons, name);
  const classes = ['icon', `icon-${name}`, filled && 'icon-filled'].filter(Boolean).join(' ');
  return html`<svg class="${classes}" viewBox="0 0 ${grid} ${grid}" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
};

/** The logo of a technology, in its colour where the style asks for it. */
export const logo = (id) => {
  const { outlined } = known(technologies, id);
  return html`<svg class="logo${outlined && ' logo-outlined'}" viewBox="0 0 24 24" aria-hidden="true"><use href="#logo-${id}"/></svg>`;
};

/** The drawings a page uses, once each, whatever the number of times they show. */
export function sprite(page) {
  const used = new Set(
    [...String(page).matchAll(/<use href="#((?:icon|logo)-[\w-]+)"/g)].map(([, id]) => id),
  );
  const symbols = [...used].sort().map((id) => {
    const [, kind, name] = /^(icon|logo)-(.+)$/.exec(id);
    const {
      grid = 24,
      drawing,
      logo: mark,
    } = kind === 'icon' ? known(icons, name) : known(technologies, name);
    return html`<symbol id="${id}" viewBox="0 0 ${grid} ${grid}">${trusted(drawing ?? mark)}</symbol>`;
  });
  return html`<svg class="sprite" aria-hidden="true">
  ${symbols}
</svg>`;
}
