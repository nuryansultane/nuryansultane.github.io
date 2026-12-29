import { gsap, Lenis, ScrollTrigger } from '../core/libraries.js';
import { moveWith } from '../core/scroll.js';

/** The page moves with a little weight, and whatever is tied to the scroll moves with it. */
export function startSmoothScroll() {
  if (!Lenis) return;
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((seconds) => lenis.raf(seconds * 1000));
  gsap.ticker.lagSmoothing(0);
  moveWith(lenis);
}
