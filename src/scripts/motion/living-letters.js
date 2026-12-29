import { all, byId } from '../core/dom.js';
import { approach, createFrameLoop } from '../core/frame-loop.js';

/** In pixels: how far from the pointer a letter still feels it. */
const REACH = 170;
const FAR_AWAY = -9999;

/** The width and the weight of a letter at rest, and how much of each it loses right under the pointer. */
const REST = { width: 125, weight: 800 };
const LOSES = { width: 55, weight: 500 };

const EASE = 0.14;
const STILL = 0.2;

/** 1 under the pointer, and less and less around it. */
const closeness = (letter, pointer) => {
  const { left, top, width, height } = letter.getBoundingClientRect();
  const across = pointer.x - (left + width / 2);
  const down = pointer.y - (top + height / 2);
  return Math.exp(-(across ** 2 + down ** 2) / (2 * REACH ** 2));
};

/** The letters of a part of the page get narrower and lighter around the pointer: the font is variable. */
function bringToLife(place) {
  const pointer = { x: FAR_AWAY, y: FAR_AWAY };
  const shapes = new WeakMap();

  const loop = createFrameLoop(() => {
    // The letters are other ones after a change of language.
    const letters = all('.letter', place);
    const targets = letters.map((letter) => closeness(letter, pointer));
    let moving = false;
    letters.forEach((letter, index) => {
      const shape = shapes.get(letter) ?? { ...REST };
      const width = REST.width - LOSES.width * targets[index];
      const weight = REST.weight - LOSES.weight * targets[index];
      shape.width = approach(shape.width, width, EASE);
      shape.weight = approach(shape.weight, weight, EASE);
      if (Math.abs(width - shape.width) > STILL) moving = true;
      shapes.set(letter, shape);
      letter.style.fontVariationSettings = `"wdth" ${shape.width.toFixed(1)}, "wght" ${shape.weight.toFixed(0)}`;
    });
    return moving;
  });

  place.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    loop.wake();
  });
  place.addEventListener('pointerleave', () => {
    pointer.x = FAR_AWAY;
    pointer.y = FAR_AWAY;
    loop.wake();
  });
}

export function startLivingLetters() {
  ['hero', 'contacto'].map(byId).filter(Boolean).forEach(bringToLife);
}
