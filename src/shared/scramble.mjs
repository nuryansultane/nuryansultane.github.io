const LOOSE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*/<>';

const looseCharacter = () => LOOSE[Math.floor(Math.random() * LOOSE.length)];

/** How long before its turn a letter starts to shake, and how long after it settles, as shares of the whole change. */
const SHAKES_BEFORE = 0.18;
const SETTLES_AFTER = 0.11;
const LAST_TURN = 0.73;

/**
 * One text on its way to another, from the first letter to the last: `progress` goes from 0 (the first text) to 1 (the
 * second one).
 */
export function mix(from, to, progress) {
  if (progress <= 0) return from;
  if (progress >= 1) return to;
  const length = Math.max(from.length, to.length);
  return Array.from({ length }, (_, index) => {
    const turn = (index / length) * LAST_TURN;
    if (progress > turn + SETTLES_AFTER) return to[index] ?? '';
    if (progress <= turn - SHAKES_BEFORE) return from[index] ?? '';
    return to[index] === ' ' ? ' ' : looseCharacter();
  }).join('');
}
