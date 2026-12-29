/** Short names for what is asked of the page all the time. */
export const root = document.documentElement;

export const byId = (id) => document.getElementById(id);

export const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];

/** A new element with its class and what goes inside: other elements or text, never markup. */
export function create(tag, className = '', ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

/** Something drawn that says nothing: a screen reader passes over it. */
export function createDecoration(tag, className, ...children) {
  const element = create(tag, className, ...children);
  element.setAttribute('aria-hidden', 'true');
  return element;
}
