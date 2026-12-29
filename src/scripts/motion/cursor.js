import { all, byId } from '../core/dom.js';
import { approach, createFrameLoop } from '../core/frame-loop.js';

const FOLLOWS = 0.2;
const ARRIVED = 0.1;

/** How much of the way to the pointer a button goes, and how it comes back. */
const PULL = { across: 0.3, down: 0.4 };
const RETURNS = { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };

/** The ring that follows the mouse, a little behind it, and opens over what can be pressed. */
export function startCursor() {
  const cursor = byId('cursor');
  const mouse = { x: -100, y: -100 };
  const place = { ...mouse };

  const loop = createFrameLoop(() => {
    place.x = approach(place.x, mouse.x, FOLLOWS);
    place.y = approach(place.y, mouse.y, FOLLOWS);
    cursor.style.transform = `translate(${place.x}px, ${place.y}px)`;
    return Math.hypot(mouse.x - place.x, mouse.y - place.y) > ARRIVED;
  });

  addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    loop.wake();
  });
  document.addEventListener('mouseover', (event) => {
    cursor.classList.toggle('is-hovering', Boolean(event.target.closest('a, button')));
  });
}

/** The main buttons lean towards the mouse and spring back when it leaves. */
export function startMagneticButtons() {
  all('.magnetic').forEach((button) => {
    button.addEventListener('mousemove', (event) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      const across = (event.clientX - left - width / 2) * PULL.across;
      const down = (event.clientY - top - height / 2) * PULL.down;
      button.style.transform = `translate(${across}px, ${down}px)`;
    });
    button.addEventListener('mouseleave', () => {
      button.animate({ transform: [button.style.transform || 'none', 'none'] }, RETURNS);
      button.style.transform = '';
    });
  });
}
