import { contact } from '../content/contact.mjs';
import { contactSection } from '../templates/contact-section.mjs';
import { html } from '../templates/html.mjs';
import { en, pt } from '../templates/language.mjs';

export const contactPage = {
  file: 'contacto.html',
  section: 'contacto',
  title: contact.title,
  description: contact.description,
  skip: { address: '#contacto' },
  main: html`
<h1 class="visually-hidden" ${en(contact.heading)}>${pt(contact.heading)}</h1>
${contactSection({ opensPage: true })}`,
};
