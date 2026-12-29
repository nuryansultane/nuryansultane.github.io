import { header } from '../content/interface.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, pt } from './language.mjs';
import { isHere, pages } from './navigation.mjs';

/** Every page ends with the contacts: there is no need to leave it for them. */
const addressOf = ({ id, address }) => (id === 'contact' ? '#contacto' : address);

const link = (entry, page) =>
  html`<a href="${addressOf(entry)}"${isHere(entry, page)}>${icon(entry.icon)}<span ${en(entry.name)}>${pt(entry.name)}</span></a>`;

/** The small panel under the Menu button of the phone. */
export const phoneMenu = (page) => html`
<div class="phone-menu-backdrop" id="phone-menu-backdrop" hidden></div>
<nav class="phone-menu" id="phone-menu" ${label(header.menu)} hidden>
  ${pages.map((entry) => link(entry, page))}
</nav>`;
