import { onSphere, turn } from '../../shared/sphere.mjs';
import { all, byId } from '../core/dom.js';
import { prefersLessMotion } from '../core/environment.js';
import { approach, createFrameLoop } from '../core/frame-loop.js';
import { watch } from '../core/observe.js';

/** The radius, as a share of the width of its place. */
const RADIUS = 0.36;

/** In radians per frame: how fast it turns by itself, and how much a pixel of the finger turns it. */
const BY_ITSELF = 0.005;
const PER_PIXEL = 0.005;

/** It never tips over. */
const STEEPEST = 1.2;

/** The technologies on a sphere that turns slowly and follows the finger. */
export function startTechnologySphere() {
  const sphere = byId('sphere');
  if (!sphere) return;
  const items = all('.sphere-item', sphere);
  const points = onSphere(items.length);

  const angle = { across: 0, up: -0.3 };
  const speed = { across: BY_ITSELF, up: 0 };
  let finger = null;
  let inView = true;

  const draw = () => {
    const radius = sphere.clientWidth * RADIUS;
    items.forEach((item, index) => {
      const { x, y, z } = turn(points[index], angle);
      const nearness = (z + 1) / 2;
      item.style.transform = `translate3d(${(x * radius).toFixed(1)}px, ${(y * radius).toFixed(1)}px, 0) scale(${(0.55 + 0.6 * nearness).toFixed(3)})`;
      item.style.opacity = (0.2 + 0.8 * nearness).toFixed(2);
      item.style.zIndex = Math.round(nearness * 100);
    });
  };

  const advance = () => {
    speed.across = approach(speed.across, BY_ITSELF, 0.02);
    speed.up *= 0.95;
    angle.across += speed.across;
    angle.up = Math.max(-STEEPEST, Math.min(STEEPEST, angle.up + speed.up));
  };

  const loop = createFrameLoop(() => {
    if (!finger) advance();
    draw();
    return inView;
  });

  sphere.addEventListener('pointerdown', (event) => {
    finger = { x: event.clientX, y: event.clientY };
    sphere.setPointerCapture(event.pointerId);
  });
  sphere.addEventListener('pointermove', (event) => {
    if (!finger) return;
    speed.across = (event.clientX - finger.x) * PER_PIXEL;
    speed.up = (finger.y - event.clientY) * PER_PIXEL;
    angle.across += speed.across;
    angle.up += speed.up;
    finger = { x: event.clientX, y: event.clientY };
    if (prefersLessMotion) draw();
  });
  ['pointerup', 'pointercancel'].forEach((type) =>
    sphere.addEventListener(type, () => {
      finger = null;
    }),
  );

  addEventListener('resize', draw);
  draw();
  if (prefersLessMotion) return;
  watch(sphere, (visible) => {
    inView = visible;
    if (visible) loop.wake();
  });
}
