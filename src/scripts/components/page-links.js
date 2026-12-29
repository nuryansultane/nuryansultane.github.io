import { targetOnThisPage } from '../core/addresses.js';
import { scrollToElement } from '../core/scroll.js';

const opensElsewhere = (event, link) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target;

/** The keyboard goes on from where the page went, as it does when the browser itself follows the link. */
function moveFocus(element) {
  if (element.contains(document.activeElement)) return;
  element.tabIndex = -1;
  element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true });
  element.focus({ preventScroll: true });
}

/** Goes to a part of this page, or opens another one. */
export function goTo(address) {
  const target = targetOnThisPage(address);
  if (!target) {
    location.assign(address);
    return;
  }
  scrollToElement(target);
  moveFocus(target);
}

/** A link to a part of this page, or to the page that is already open, moves along it instead of loading it again. */
export function startPageLinks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || opensElsewhere(event, link)) return;
    if (!targetOnThisPage(link.href)) return;
    event.preventDefault();
    goTo(link.href);
  });
}
