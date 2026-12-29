import { all, byId } from '../core/dom.js';
import { dataText } from '../core/language.js';
import { closeOutside } from './dialog.js';

/** projeto-….html#video opens the page with its film already playing (the commands link to it). */
const FILM = '#video';

export function startVideoViewer() {
  const dialog = byId('video-viewer');
  if (!dialog) return;
  const player = byId('video-player');
  const buttons = all('[data-video]');

  const open = (button) => {
    const { video, poster } = button.dataset;
    player.poster = poster;
    player.src = video;
    byId('video-caption').textContent = dataText(button, 'title');
    dialog.showModal();
    // The browser may ask for a press first; the controls are there for that.
    player.play().catch(() => {});
  };

  const openFromAddress = () => {
    if (location.hash === FILM && !dialog.open) open(buttons[0]);
  };

  buttons.forEach((button) => button.addEventListener('click', () => open(button)));
  byId('video-close').addEventListener('click', () => dialog.close());
  closeOutside(dialog);

  // However it closes, the film stops and stops being fetched, and the address forgets it.
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (location.hash === FILM) history.replaceState(null, '', location.pathname + location.search);
  });

  addEventListener('hashchange', openFromAddress);
  openFromAddress();
}
