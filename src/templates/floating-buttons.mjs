import { footer } from '../content/interface.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';

/** The circle around the arrow fills up as the page is read. */
const CIRCUMFERENCE = 150.8;

/** They wait out of sight and come back on the way up the page (scripts/components/floating-buttons.js). */
export const floatingButtons = html`
<aside ${label(footer.shortcuts)}>
  <a class="to-top" id="to-top" href="#inicio" ${label(footer.top)}><svg class="to-top-ring" viewBox="0 0 52 52" aria-hidden="true"><circle id="to-top-ring" cx="26" cy="26" r="24" stroke-dasharray="${CIRCUMFERENCE}" stroke-dashoffset="${CIRCUMFERENCE}"/></svg>${icon('arrow-up')}</a>
  <a class="talk-button" id="talk-button" href="#contacto"><span ${en(footer.talk)}>${pt(footer.talk)}</span>${icon('arrow-down')}</a>
</aside>`;
