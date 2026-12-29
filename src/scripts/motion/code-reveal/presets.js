/**
 * The two pictures that are written in code. Times are in seconds from the start and sizes are shares of the cell of one
 * character:
 *
 * - `cell`: the width of a character, from the width of the picture; `lineHeight` and `font` follow it;
 * - `order`: which characters come first (the smallest value); `startsAt` turns that order, from 0 to 1, into a time;
 * - `strength`: how visible a character is, from the light of the picture under it;
 * - `filter` lifts the picture so it still reads when it is made of characters;
 * - `line`: when the line comes down, in how long, and how far past the end it goes (in %);
 * - `status`: when the line of code starts to be typed, the time of each letter and how long it stays at the end;
 * - `rests`: how long everything stays as it is before the end.
 */
export const PORTRAIT = {
  cell: (width) => Math.max(4.2, width / 128),
  lineHeight: 1.55,
  font: { weight: 600, size: 0.86 },
  // From the face outwards.
  order: ({ across, down }) => Math.hypot(across - 0.42, (down - 0.2) * 1.3),
  startsAt: (order) => 2 * order ** 0.9 + Math.random() * 0.35,
  settlesIn: () => 0.28 + Math.random() * 0.3,
  strength: () => 1,
  filter: { dark: 'brightness(1.9) contrast(1.12) saturate(1.1)', light: 'contrast(1.18)' },
  passing: { dark: 'rgba(169, 182, 255, 0.9)', light: 'rgba(58, 82, 240, 0.9)' },
  line: { startsAt: 2.6, takes: 1.7, reaches: 108 },
  status: { startsAt: 2.9, perLetter: 0.06, stays: 2.6 },
  rests: 0.5,
};

const SCREEN_FILTER = 'brightness(1.45) contrast(1.08) saturate(1.4)';
const SCREEN_PASSING = 'rgba(169, 182, 255, 0.9)';

export const SCREEN = {
  cell: (width) => Math.max(5, width / 118),
  lineHeight: 1.6,
  font: { weight: 500, size: 0.84 },
  // From the top left corner, as one writes.
  order: ({ across, down }) => across * 0.55 + down * 0.85,
  startsAt: (order) => 1.4 * order + Math.random() * 0.22,
  settlesIn: () => 0.16 + Math.random() * 0.2,
  strength: (light) => 0.5 + 0.5 * (1 - light),
  // A screen is dark around in the two themes.
  filter: { dark: SCREEN_FILTER, light: SCREEN_FILTER },
  passing: { dark: SCREEN_PASSING, light: SCREEN_PASSING },
  line: { startsAt: 1.55, takes: 1.05, reaches: 106 },
  status: { startsAt: 1.45, perLetter: 0.05, stays: 2.2 },
  rests: 0.3,
};
