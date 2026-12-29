import { html } from './html.mjs';
import { en, pt } from './language.mjs';

/** The head of each part of a project page that comes after the tour: a title, and a line about it. */
export const projectSectionHead = ({ id, title, text }) => html`
<div class="project-section-head">
  <h2 id="${id}" ${en(title)}>${pt(title)}</h2>
  <p class="note" ${en(text)}>${pt(text)}</p>
</div>`;
