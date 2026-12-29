import { all } from '../core/dom.js';
import { prefersLessMotion } from '../core/environment.js';
import { onLanguageChange } from '../core/language.js';
import { watch } from '../core/observe.js';

/** Under this width the pictures are the smaller ones. */
const SMALL_WINDOW = 700;

/** How much of the tour has to be in view for its time to run. */
const IN_VIEW = 0.35;

/** In milliseconds: how long each step stays open. */
const STEP_TIME = 6000;

const CHANGE = { duration: 900, easing: 'cubic-bezier(0.87, 0, 0.13, 1)' };

const twoDigits = (number) => String(number).padStart(2, '0');

const pictureOf = (step) => `${step.dataset.image}${innerWidth < SMALL_WINDOW ? '-m' : ''}.webp`;

const newPicture = (address, description = '') => {
  const image = new Image();
  image.src = address;
  image.alt = description;
  return image;
};

/** The new picture comes in from the side it is on, over the one before. */
const comeIn = (image, direction) =>
  image.animate(
    {
      clipPath: [direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', 'inset(0)'],
      transform: ['scale(1.08)', 'none'],
    },
    CHANGE,
  ).finished;

/**
 * The screens of a project, one step at a time. The time of the open step runs along its line and, when it ends, the next one
 * opens; it waits while the tour is out of view or someone is on it, with the mouse or the keyboard. For who prefers less
 * motion the steps only change when chosen.
 */
export function createTour(element) {
  const steps = all('.tour-step', element);
  const titles = steps.map((step) => step.querySelector('h2'));
  const buttons = steps.map((step) => step.querySelector('button'));
  const bars = steps.map((step) => step.querySelector('.tour-step-progress i'));
  const grid = element.querySelector('.tour-grid');
  const screen = element.querySelector('.device-screen');
  const segments = all('.device-segments b', element);
  const caption = element.querySelector('.device-caption');
  const listeners = [];

  const waitsFor = { view: true, mouse: false, keyboard: false };

  let current = 0;
  let time = null;

  const writeCaption = () => {
    caption.textContent = `${twoDigits(current + 1)} / ${twoDigits(steps.length)} · ${titles[current].textContent}`;
  };

  const mark = () => {
    steps.forEach((step, index) => step.classList.toggle('is-active', index === current));
    segments.forEach((segment, index) => segment.classList.toggle('is-active', index <= current));
    buttons.forEach((button, index) => {
      if (index === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    writeCaption();
  };

  const change = async (direction) => {
    const image = newPicture(pictureOf(steps[current]), titles[current].textContent);
    screen.append(image);
    if (!prefersLessMotion) await comeIn(image, direction);
    // Whatever is under the last picture has been covered by it.
    if (image.isConnected) while (screen.firstChild !== image) screen.firstChild.remove();
  };

  const runTime = () => {
    if (Object.values(waitsFor).includes(true)) time?.pause();
    else time?.play();
  };

  const setWaiting = (reason, waiting) => {
    waitsFor[reason] = waiting;
    runTime();
  };

  const startTime = () => {
    if (prefersLessMotion) return;
    time?.cancel();
    time = bars[current].animate({ transform: ['scaleX(0)', 'none'] }, STEP_TIME);
    time.onfinish = () => show((current + 1) % steps.length);
    runTime();
  };

  function show(index) {
    const direction = index - current;
    current = index;
    startTime();
    if (direction === 0) return;
    mark();
    change(direction);
    listeners.forEach((listener) => listener(current));
  }

  steps.forEach((step, index) => step.addEventListener('click', () => show(index)));

  const fetchPictures = () => steps.forEach((step) => newPicture(pictureOf(step)));
  let fetched = false;
  watch(
    grid,
    (inView) => {
      setWaiting('view', !inView);
      if (inView && !fetched) {
        fetched = true;
        fetchPictures();
      }
    },
    { threshold: IN_VIEW },
  );
  grid.addEventListener('pointerenter', (event) => setWaiting('mouse', event.pointerType === 'mouse'));
  grid.addEventListener('pointerleave', () => setWaiting('mouse', false));
  grid.addEventListener('focusin', () => setWaiting('keyboard', true));
  grid.addEventListener('focusout', () => setWaiting('keyboard', false));

  onLanguageChange(writeCaption);
  mark();
  startTime();

  return { element, steps, screen, show, onStep: (listener) => listeners.push(listener) };
}
