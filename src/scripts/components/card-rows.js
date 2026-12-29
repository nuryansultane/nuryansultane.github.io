import { nearest } from '../../shared/nearest.mjs';
import { create, createDecoration } from '../core/dom.js';
import { prefersLessMotion } from '../core/environment.js';

/** Where the style turns the steps and the phone screens into rows that scroll sideways. */
const narrow = matchMedia('(max-width: 999px)');

/** In milliseconds: after this long without moving, a row has settled on a card. */
const SETTLES_IN = 140;

const placeOf = (cards, index) => cards[index].offsetLeft - cards[0].offsetLeft;

const moveTo = (row, cards, index) =>
  row.scrollTo({ left: placeOf(cards, index), behavior: prefersLessMotion ? 'auto' : 'smooth' });

/** The card the row is on. At the end of the row it is the last one, even if another is nearer to the edge. */
const cardInView = (row, cards) => {
  const places = cards.map((_, index) => placeOf(cards, index));
  return nearest(places, row.scrollLeft, row.scrollWidth - row.clientWidth);
};

/** One dot for each card, under the row. They repeat what a finger already does, so they are not in the keyboard's way. */
function addDots(row, cards) {
  const dots = cards.map((_, index) => {
    const dot = create('button');
    dot.type = 'button';
    dot.tabIndex = -1;
    dot.addEventListener('click', () => moveTo(row, cards, index));
    return dot;
  });
  const line = createDecoration('div', 'card-dots', ...dots);
  const mark = () => {
    const current = cardInView(row, cards);
    dots.forEach((dot, index) => dot.classList.toggle('is-active', index === current));
    line.hidden = row.scrollWidth <= row.clientWidth;
  };
  row.after(line);
  row.addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
}

/** The row of phone screens: there is nothing to press in it, so where it scrolls the keyboard has to reach the row itself. */
export function startPhoneScreens() {
  const row = document.querySelector('.phone-screens-row');
  if (!row) return;
  const setFocusable = () => {
    if (narrow.matches) row.tabIndex = 0;
    else row.removeAttribute('tabindex');
  };
  addDots(row, [...row.children]);
  narrow.addEventListener('change', setFocusable);
  setFocusable();
}

/** The steps of a tour as a row of cards: it follows the screen as the steps go by, and a swipe chooses the step. */
export function startStepRow(tour) {
  const [firstStep] = tour.steps;
  const row = firstStep.parentElement;
  let chosenByRow = false;
  let timer = 0;

  const settle = () => {
    const index = cardInView(row, tour.steps);
    if (tour.steps[index].classList.contains('is-active')) return;
    chosenByRow = true;
    tour.show(index);
    chosenByRow = false;
  };

  row.addEventListener(
    'scroll',
    () => {
      if (!narrow.matches) return;
      clearTimeout(timer);
      timer = setTimeout(settle, SETTLES_IN);
    },
    { passive: true },
  );
  tour.onStep((index) => {
    if (narrow.matches && !chosenByRow) moveTo(row, tour.steps, index);
  });
}
