import { whenSeen } from '../core/observe.js';
import { SCREEN } from './code-reveal/presets.js';
import { isReady, revealFromCode } from './code-reveal/reveal.js';

const LONGEST_WAIT = 1800;
const IN_VIEW = 0.4;
const HELD = 'is-held';

/** The first screen of a project: written in the code of that project, once, as it comes into view. */
export function revealFirstScreen({ element, screen, onStep }) {
  const image = screen.querySelector('img');
  const { code, codeLine } = element.dataset;
  const chooseAnother = new AbortController();
  const show = () => image.classList.remove(HELD);

  const reveal = async () => {
    try {
      const ready = await isReady(image, LONGEST_WAIT);
      if (!ready || chooseAnother.signal.aborted) return;
      const written = revealFromCode({
        stage: screen,
        image,
        preset: SCREEN,
        code,
        codeLine,
        signal: chooseAnother.signal,
      });
      show();
      (await written)?.clear();
    } finally {
      show();
    }
  };

  image.classList.add(HELD);
  // Another step was chosen meanwhile: its screen takes the place, and the code goes.
  onStep(() => chooseAnother.abort());
  whenSeen([screen], reveal, { threshold: IN_VIEW });
}
