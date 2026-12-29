import { messages } from '../../../content/messages.mjs';
import { easeInOut } from '../../../shared/easing.mjs';
import { createDecoration } from '../../core/dom.js';
import { createFrameLoop } from '../../core/frame-loop.js';
import { say } from '../../core/language.js';
import { theme } from '../../core/theme.js';
import { createCodeCanvas } from './code-canvas.js';
import { createStatus } from './status.js';

const CODE_FONT = '500 12px "IBM Plex Mono"';

/** After a pause (another tab, a slow frame) it goes on from where it was instead of jumping ahead. */
const LONGEST_FRAME = 0.05;

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
const whatever = (promise) => promise.catch(() => {});

/** The picture and the letters of the code, or whatever there is of them after `limit`. True when the picture is there. */
export async function isReady(image, limit) {
  const both = Promise.all([whatever(image.decode()), whatever(document.fonts.load(CODE_FONT))]);
  await Promise.race([both, wait(limit)]);
  return image.complete && image.naturalWidth > 0;
}

/** The line at a height of the picture, from 0 (nothing revealed) to `reaches` (all of it), in %. */
const setLine = (stage, height) => stage.style.setProperty('--reveal', `${height.toFixed(2)}%`);

/**
 * Writes a picture in code and then uncovers it with a line that comes down.
 *
 * `stage` holds the picture, `code` is what is written and `codeLine` what is typed beside it. The promise ends when the whole
 * picture shows, and gives what is needed afterwards: `clear` takes the code away, `coverTo` writes it over the picture again,
 * from the bottom up, and `setTheme` changes its colours. If `signal` is aborted before the end, the picture shows at once and
 * the promise gives nothing.
 */
export function revealFromCode({ stage, image, preset, code, codeLine, signal }) {
  const canvas = createCodeCanvas(image, stage, preset, { code, theme: theme() });
  const line = createDecoration('span', 'reveal-line');
  const result = ` ${say(messages.rendered)}`;
  const status = createStatus(codeLine, result);
  const { startsAt, takes, reaches } = preset.line;
  const lineEnds = startsAt + takes;

  const show = () => stage.classList.remove('is-revealing', 'is-scanning');
  const clear = () => {
    show();
    canvas.element.remove();
    line.remove();
  };
  const coverTo = (share) => {
    const covered = share > 0.002;
    stage.classList.toggle('is-revealing', covered);
    stage.classList.toggle('is-scanning', covered && share < 0.985);
    setLine(stage, covered ? reaches - easeInOut(share) * 96 : reaches);
  };

  setLine(stage, 0);
  stage.append(canvas.element, line, status.element);
  stage.classList.add('is-revealing');

  return new Promise((resolve) => {
    let time = 0;
    let last = null;

    const loop = createFrameLoop((now) => {
      if (signal?.aborted) {
        clear();
        status.element.remove();
        resolve(null);
        return false;
      }
      time += last === null ? 0 : Math.min(LONGEST_FRAME, (now - last) / 1000);
      last = now;

      if (time < lineEnds) canvas.drawAt(time);
      if (time >= startsAt) {
        const down = Math.min(1, (time - startsAt) / takes);
        stage.classList.toggle('is-scanning', down < 1);
        setLine(stage, easeInOut(down) * reaches);
      }
      const letters = Math.floor((time - preset.status.startsAt) / preset.status.perLetter);
      status.type(Math.min(letters, codeLine.length + result.length));
      if (time < lineEnds + preset.rests) return true;

      coverTo(0);
      setTimeout(status.leave, preset.status.stays * 1000);
      resolve({ clear, coverTo, setTheme: canvas.setTheme });
      return false;
    });
    loop.wake();
  });
}
