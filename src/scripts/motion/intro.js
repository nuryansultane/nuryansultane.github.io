import { byId, root } from '../core/dom.js';
import { gsap } from '../core/libraries.js';
import { revealPortrait } from './portrait-reveal.js';

const isLoading = () => root.classList.contains('is-loading');

/** The header comes in only on the first page of a visit; from one page to the next it stays where it is. */
const headerIn = () =>
  isLoading()
    ? gsap.from('.site-header > .container > *', {
        y: -20,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: 'expo.out',
      })
    : [];

const timeline = () => gsap.timeline({ defaults: { ease: 'expo.out' } });

const homeIn = () =>
  timeline()
    .from('#hero-name .letter', { yPercent: 120, rotate: 8, duration: 1.4, stagger: 0.04 })
    .from('.hero-enter', { y: 30, opacity: 0, duration: 1.1, stagger: 0.08 }, '-=1.1')
    .add(headerIn(), '-=1.1')
    .add(revealPortrait, 0.1)
    .from('.hero-light', { opacity: 0, duration: 2 }, 0)
    .from('.technology-strip', { y: 24, duration: 1.2 }, '-=1.2')
    // From here on the letters may grow out of their line.
    .call(() => byId('hero-name').classList.add('is-done'), null, 2);

const pageIn = () =>
  timeline()
    .add(headerIn())
    .from('.page-enter', { y: 30, opacity: 0, duration: 1.1, stagger: 0.08 }, isLoading() ? 0.3 : 0);

/** 000 to 100 on the first page of a visit, and the curtain that opens on the page. */
function openCurtain(pageStarts) {
  const count = byId('loader-count');
  const bar = byId('loader-bar');
  const loaded = { value: 0 };
  gsap
    .timeline()
    .to(loaded, {
      value: 100,
      duration: 0.9,
      ease: 'power2.inOut',
      onUpdate() {
        count.textContent = String(Math.round(loaded.value)).padStart(3, '0');
        bar.style.transform = `scaleX(${loaded.value / 100})`;
      },
    })
    .to('#loader-curtain', { yPercent: -101, duration: 0.5, ease: 'expo.inOut' })
    .to(
      '#loader',
      {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.7,
        ease: 'expo.inOut',
        onStart: pageStarts,
        onComplete: skipIntro,
      },
      '-=.2',
    );
}

/** The page as it is, without the opening. */
export function skipIntro() {
  root.classList.remove('is-loading', 'waits-reveal');
}

/** How a page comes in: the home page letter by letter, the others all at once. */
export function playIntro() {
  const comeIn = byId('hero') ? homeIn : pageIn;
  if (isLoading()) openCurtain(comeIn);
  else comeIn();
}
