import { byId } from '../core/dom.js';

/** On a phone the names of the projects do not fit side by side: the one that is open starts in the middle. */
export function startProjectBar() {
  const list = byId('project-bar-list');
  const current = list?.querySelector('[aria-current]');
  if (!current || list.scrollWidth <= list.clientWidth) return;
  list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
}
