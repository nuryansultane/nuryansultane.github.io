import { byId } from '../core/dom.js';
import { watch } from '../core/observe.js';
import { onScroll } from '../core/scroll.js';

/** In pixels: less than this is the hand resting, not a change of direction. */
const A_REAL_MOVE = 6;

/** They only make sense after this much of a window. */
const FAR_FROM_TOP = 0.6;

/**
 * "Voltar ao topo" and, on phones, "Falar comigo". They stay away while someone reads down the page and come back on the way
 * up, when they are looking for something; and they leave with the form at the end, which they would cover.
 */
export function startFloatingButtons() {
  const toTop = byId('to-top');
  const talk = byId('talk-button');
  const ring = byId('to-top-ring');
  const circumference = Number(ring.getAttribute('stroke-dasharray'));

  let last = scrollY;
  let goingUp = false;
  let atTheEnd = false;

  const show = () => {
    const visible = goingUp && !atTheEnd && scrollY > innerHeight * FAR_FROM_TOP;
    [toTop, talk].forEach((button) => button.classList.toggle('is-active', visible));
  };

  onScroll(({ top, progress }) => {
    if (Math.abs(top - last) > A_REAL_MOVE) {
      goingUp = top < last;
      last = top;
    }
    ring.style.strokeDashoffset = (circumference * (1 - progress)).toFixed(1);
    show();
  });

  watch(
    byId('contacto'),
    (inView) => {
      atTheEnd = inView;
      show();
    },
    { rootMargin: '0px 0px -15% 0px' },
  );
}
