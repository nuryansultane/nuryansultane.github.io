import { contact } from '../content/contact.mjs';
import { contacts } from '../content/contacts.mjs';
import { html } from './html.mjs';
import { icon } from './icon.mjs';
import { en, label, newTab, pt } from './language.mjs';

const { form, rows } = contact;

const kindButton = (kind, index) => html`
<button class="composer-kind" type="button" aria-pressed="${index === 0 ? 'true' : 'false'}" data-kind="${kind.id}" data-subject="${kind.subject.pt}" data-en-subject="${kind.subject.en}" ${en(kind.name)}>${pt(kind.name)}</button>`;

/** The form writes the message; it is the visitor who sends it, in WhatsApp. Nothing typed here goes to any server. */
const composer = html`
<form class="composer" id="composer" novalidate>
  <h2 ${en(form.title)}>${pt(form.title)}</h2>
  <div class="composer-kinds" role="group" ${label(form.kindsLabel)}>
    ${form.kinds.map(kindButton)}
  </div>
  <div class="composer-fields">
    <div class="composer-field"><input id="composer-name" name="nome" placeholder=" " autocomplete="name" maxlength="80"><label for="composer-name" ${en(form.nameLabel)}>${pt(form.nameLabel)}</label></div>
    <div class="composer-field"><textarea id="composer-message" name="mensagem" rows="2" placeholder=" " maxlength="1500"></textarea><label for="composer-message" ${en(form.messageLabel)}>${pt(form.messageLabel)}</label></div>
  </div>
  <div class="composer-send">
    <small ${en(form.hint)}>${pt(form.hint)}</small>
    <a class="button button-primary magnetic" id="composer-send" href="${contacts.whatsapp}" ${newTab}><span ${en(form.send)}>${pt(form.send)}</span>${icon('button-diagonal')}</a>
  </div>
</form>`;

const copyRow = ({ id, symbol, name, value, shown = value, copied }) => html`
<button class="contact-row" id="${id}" type="button" data-copy="${value}" data-copied="${copied}">
  ${icon(symbol)}
  <span class="visually-hidden" ${en(name)}>${pt(name)}</span>
  <span class="contact-row-value">${shown}</span>
  <span class="contact-row-action"><span class="contact-row-state" ${en(rows.copy)}>${pt(rows.copy)}</span>${icon('copy')}${icon('check')}</span>
</button>`;

/** What the invitation says when it is read aloud: its own words and where it leads. */
const callName = Object.fromEntries(
  ['pt', 'en'].map((language) => [
    language,
    `${contact.call.map((word) => word[language]).join(' ')} (WhatsApp)`,
  ]),
);

/** The end of every page: the invitation, the form and the direct contacts. `opensPage` when it is the page itself. */
export const contactSection = ({ opensPage = false } = {}) => html`
<section class="contact" id="contacto">
  <div class="container">
    <a class="contact-call display-text section-heading" id="contact-call" href="${contacts.whatsapp}" ${newTab} ${label(callName)}>
      ${contact.call.map((word) => html`<span class="line-mask" aria-hidden="true"><span class="line split-letters" ${en(word)}>${pt(word)}</span></span>`)}
    </a>
    <span class="note contact-answer${opensPage && ' page-enter'}" ${en(contact.answerTime)}>${pt(contact.answerTime)}</span>
    ${composer}
    <div class="contact-rows">
      ${copyRow({ id: 'contact-email', symbol: 'mail', name: rows.email, value: contacts.email, copied: 'email' })}
      ${copyRow({ id: 'contact-phone', symbol: 'phone', name: rows.phone, value: contacts.phone.dial, shown: contacts.phone.shown, copied: 'phone' })}
      <a class="contact-row" id="contact-whatsapp" href="${contacts.whatsapp}" ${newTab}>
        ${icon('whatsapp')}
        <span class="contact-row-value">WhatsApp</span>
        <span class="contact-row-action"><span ${en(rows.open)}>${pt(rows.open)}</span>${icon('arrow-up-right')}</span>
      </a>
    </div>
  </div>
</section>`;
