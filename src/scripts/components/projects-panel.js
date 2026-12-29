import { all, byId } from '../core/dom.js';
import { onScroll } from '../core/scroll.js';

/** In milliseconds: the mouse rests on the word before it opens, and may leave for a moment on its way to the panel. */
const OPENS_AFTER = 120;
const CLOSES_AFTER = 260;

/** The mouse has just opened it: the click that follows does not close it. */
const JUST_OPENED = 400;

/** In pixels: how far the page moves before the panel is in the way. */
const SCROLLED_AWAY = 60;

const onlyMouse = (run) => (event) => {
  if (event.pointerType === 'mouse') run();
};

/** "Projetos" in the header: the arrow, or the mouse resting on the word, opens every project under it. */
export function startProjectsPanel() {
  const header = byId('site-header');
  const opener = byId('header-projects');
  const button = byId('projects-button');
  const panel = byId('projects-panel');

  let openedAt = 0;
  let openedOver = 0;
  let timer = 0;

  const isOpen = () => !panel.hidden;
  const isInside = (element) => panel.contains(element) || opener.contains(element);

  const setOpen = (open) => {
    clearTimeout(timer);
    panel.hidden = !open;
    header.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };

  const open = () => {
    if (isOpen()) return;
    openedAt = Date.now();
    openedOver = scrollY;
    setOpen(true);
  };

  const close = () => {
    if (!isOpen()) return;
    const hadFocus = panel.contains(document.activeElement);
    setOpen(false);
    if (hadFocus) button.focus({ preventScroll: true });
  };

  const after = (wait, run) => () => {
    clearTimeout(timer);
    timer = setTimeout(run, wait);
  };

  // The pictures are fetched when the mouse first comes near, so they are there when it opens.
  const fetchPictures = onlyMouse(() => {
    all('img', panel).forEach((image) => {
      image.loading = 'eager';
    });
  });
  header.addEventListener('pointerenter', fetchPictures, { once: true });

  opener.addEventListener('pointerenter', onlyMouse(after(OPENS_AFTER, open)));
  opener.addEventListener('pointerleave', onlyMouse(after(CLOSES_AFTER, close)));
  panel.addEventListener('pointerenter', () => clearTimeout(timer));
  panel.addEventListener('pointerleave', onlyMouse(after(CLOSES_AFTER, close)));

  button.addEventListener('click', (event) => {
    if (isOpen() && Date.now() - openedAt > JUST_OPENED) {
      close();
      return;
    }
    open();
    const byKeyboard = event.detail === 0;
    if (byKeyboard) panel.querySelector('a').focus({ preventScroll: true });
  });

  // It closes with Esc, a press outside, a link, the page moving away or the keyboard going on.
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!isInside(event.target)) close();
  });
  header.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  header.addEventListener('focusout', ({ relatedTarget }) => {
    if (relatedTarget && !isInside(relatedTarget)) close();
  });
  onScroll(({ top }) => {
    if (Math.abs(top - openedOver) > SCROLLED_AWAY) close();
  });
  addEventListener('pageshow', close);
}
