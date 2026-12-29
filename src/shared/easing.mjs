/** Slow at the start and at the end: 0 stays 0, 1 stays 1. */
export const easeInOut = (share) => (share < 0.5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2);
