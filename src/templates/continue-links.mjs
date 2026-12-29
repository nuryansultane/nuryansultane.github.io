import { projectPage as words } from '../content/project-page.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';

/** The end of a page: where to go next, one line each. */
export const continueLinks = (links) => html`
<nav class="continue-links" ${label(words.continue)}>
  <div class="container">
    ${links.map(({ address, name, text }) => html`<a href="${address}"><b ${en(name)}>${pt(name)}</b><span ${en(text)}>${pt(text)}</span>${icon('arrow-right')}</a>`)}
  </div>
</nav>`;
