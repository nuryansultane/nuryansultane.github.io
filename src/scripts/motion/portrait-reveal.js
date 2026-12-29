import { byId, root } from '../core/dom.js';
import { gsap } from '../core/libraries.js';
import { onThemeChange, theme } from '../core/theme.js';
import { PORTRAIT } from './code-reveal/presets.js';
import { isReady, revealFromCode } from './code-reveal/reveal.js';

const LONGEST_WAIT = 1500;

/** The portrait waits hidden from the first paint (scripts/intro.js). */
const stopWaiting = () => root.classList.remove('waits-reveal');

/** Going down the page writes the portrait back into code, from the bottom up. */
const tieToScroll = (written) => {
  const covered = { share: 0 };
  gsap.to(covered, {
    share: 1,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 15%', scrub: 0.5 },
    onUpdate: () => written.coverTo(covered.share),
  });
};

/** The portrait on the opening: written in code and then revealed, or just faded in when that cannot be. */
export async function revealPortrait() {
  const stage = byId('hero-photo');
  const image = stage.querySelector('img');
  const { code, codeLine } = stage.dataset;

  if (!(await isReady(image, LONGEST_WAIT))) {
    stopWaiting();
    gsap.from(stage, { opacity: 0, duration: 1 });
    return;
  }
  try {
    const reveal = revealFromCode({ stage, image, preset: PORTRAIT, code, codeLine });
    stopWaiting();
    const written = await reveal;
    written.setTheme(theme());
    onThemeChange(() => written.setTheme(theme()));
    tieToScroll(written);
  } finally {
    stopWaiting();
  }
}
