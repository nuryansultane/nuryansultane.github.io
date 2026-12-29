import { whatsappMessage } from '../../content/messages.mjs';
import { all, byId } from '../core/dom.js';
import { hasMouse } from '../core/environment.js';
import { dataText, language, onLanguageChange } from '../core/language.js';

/** The page is still on its way to the form when the link is pressed. */
const ARRIVES_IN = 1100;

/** The form writes the message and the link takes it to WhatsApp, where the visitor sends it. Nothing goes to a server. */
export function startContactForm() {
  const form = byId('composer');
  const name = byId('composer-name');
  const details = byId('composer-message');
  const send = byId('composer-send');
  const kinds = all('.composer-kind', form);
  const conversation = send.getAttribute('href');

  let kind = kinds[0];

  const write = () => {
    const message = whatsappMessage[language()]({
      name: name.value.trim(),
      subject: dataText(kind, 'subject'),
      details: details.value.trim(),
    });
    send.href = `${conversation}?text=${encodeURIComponent(message)}`;
  };

  const choose = (chosen) => {
    kind = chosen;
    kinds.forEach((one) => one.setAttribute('aria-pressed', String(one === kind)));
    write();
  };

  kinds.forEach((one) => one.addEventListener('click', () => choose(one)));
  [name, details].forEach((field) => field.addEventListener('input', write));
  form.addEventListener('submit', (event) => event.preventDefault());

  // "Pedir orçamento", in the list of services, brings its subject already chosen.
  all('[data-kind-choice]').forEach((link) => {
    link.addEventListener('click', () => {
      choose(kinds.find((one) => one.dataset.kind === link.dataset.kindChoice) ?? kind);
      if (hasMouse) setTimeout(() => name.focus({ preventScroll: true }), ARRIVES_IN);
    });
  });

  onLanguageChange(write);
  write();
}
