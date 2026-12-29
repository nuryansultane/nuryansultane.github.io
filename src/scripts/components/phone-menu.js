import { messages } from '../../content/messages.mjs';
import { byId } from '../core/dom.js';
import { prefersLessMotion } from '../core/environment.js';
import { onLanguageChange, say } from '../core/language.js';

const UNDER_THE_HEADER = 8;
const LEAVES_IN = 180;

/**
 * The phone's menu: a small panel under the Menu button with the pages of the site. The button turns into "Fechar"; a press
 * outside, Esc or a link closes it, and the header stays usable above the veil.
 */
export function startPhoneMenu() {
  const header = byId('site-header');
  const button = byId('menu-button');
  const buttonText = byId('menu-button-text');
  const menu = byId('phone-menu');
  const backdrop = byId('phone-menu-backdrop');

  let open = false;

  const label = () => {
    button.setAttribute('aria-expanded', String(open));
    buttonText.textContent = say(open ? messages.close : messages.menu);
  };

  const place = () => {
    menu.style.top = `${Math.round(header.getBoundingClientRect().bottom + UNDER_THE_HEADER)}px`;
  };

  const show = () => {
    open = true;
    label();
    place();
    menu.hidden = false;
    backdrop.hidden = false;
    const link = menu.querySelector('[aria-current]') ?? menu.querySelector('a');
    link.focus({ preventScroll: true });
  };

  /** Fades out, and only then stops being there, unless it was opened again meanwhile. */
  const leave = async (element) => {
    if (!prefersLessMotion) {
      await element.animate({ opacity: [1, 0] }, { duration: LEAVES_IN, easing: 'ease-out' }).finished;
    }
    if (!open) element.hidden = true;
  };

  const hide = ({ atOnce = false } = {}) => {
    if (!open) return;
    open = false;
    label();
    if (menu.contains(document.activeElement)) button.focus({ preventScroll: true });
    [menu, backdrop].forEach((element) => {
      if (atOnce) element.hidden = true;
      else leave(element);
    });
  };

  button.addEventListener('click', () => (open ? hide() : show()));
  backdrop.addEventListener('click', () => hide());
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide();
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) hide({ atOnce: true });
  });
  menu.addEventListener('focusout', ({ relatedTarget }) => {
    const wentToThePage = relatedTarget && !menu.contains(relatedTarget) && !header.contains(relatedTarget);
    if (wentToThePage) hide({ atOnce: true });
  });
  addEventListener('resize', () => {
    if (!open) return;
    if (button.offsetWidth) place();
    else hide({ atOnce: true });
  });
  addEventListener('pageshow', () => hide({ atOnce: true }));
  onLanguageChange(label);
}
