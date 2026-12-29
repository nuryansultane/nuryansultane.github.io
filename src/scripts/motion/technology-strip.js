import { byId } from '../core/dom.js';
import { approach, createFrameLoop } from '../core/frame-loop.js';

const EASE = 0.12;
const PER_PIXEL = 0.45;
const STILL = 0.02;

/** The line of technologies moves with the page and rests when the page rests: nothing runs by itself beside the text. */
export function startTechnologyStrip() {
  const strip = byId('technology-strip');
  if (!strip) return;
  let place = 0;
  let speed = 0;
  let last = scrollY;

  const loop = createFrameLoop(() => {
    const moved = scrollY - last;
    last = scrollY;
    speed = approach(speed, moved, EASE);
    // The line is there twice: half of it later, it looks the same.
    const half = strip.scrollWidth / 2;
    place = (place - speed * PER_PIXEL) % half;
    if (place > 0) place -= half;
    strip.style.transform = `translate3d(${place.toFixed(1)}px, 0, 0)`;
    return moved !== 0 || Math.abs(speed) > STILL;
  });
  addEventListener('scroll', loop.wake, { passive: true });
}
