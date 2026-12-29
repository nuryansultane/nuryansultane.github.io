import { byId } from '../core/dom.js';
import { approach, createFrameLoop } from '../core/frame-loop.js';

const EASE = 0.06;
const STILL = 0.001;

/** In pixels, from the middle of the window to its edge and back: the portrait is behind the glass, so it goes the other way. */
const DEPTH = { across: -14, down: -8 };

/** The portrait moves a little against the mouse. */
export function startPortraitDepth() {
  const hero = byId('hero');
  const photo = byId('hero-photo');
  if (!hero || !photo) return;
  const mouse = { x: 0, y: 0 };
  const place = { x: 0, y: 0 };

  const loop = createFrameLoop(() => {
    place.x = approach(place.x, mouse.x, EASE);
    place.y = approach(place.y, mouse.y, EASE);
    photo.style.translate = `${(place.x * DEPTH.across).toFixed(1)}px ${(place.y * DEPTH.down).toFixed(1)}px`;
    return Math.hypot(mouse.x - place.x, mouse.y - place.y) > STILL;
  });

  hero.addEventListener('pointermove', (event) => {
    mouse.x = event.clientX / innerWidth - 0.5;
    mouse.y = event.clientY / innerHeight - 0.5;
    loop.wake();
  });
}
