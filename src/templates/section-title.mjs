import { html } from './html.mjs';
import { en, pt } from './language.mjs';

/** The name of a section, which slides into place as it comes up, and what it is about beside it. */
export const sectionTitle = ({ name, summary, first = false }) => html`
<div class="section-title${first && ' page-enter'}">
  <h2 class="display-text section-heading kinetic" ${en(name)}>${pt(name)}</h2>
  <span class="note" ${en(summary)}>${pt(summary)}</span>
</div>`;
