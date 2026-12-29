/**
 * The index of the place nearest to a position, in a row that scrolls up to `end`. Within a few pixels of the end it is always
 * the last one: the last card of a row often cannot reach the edge.
 */
const ALMOST = 4;

export function nearest(places, position, end = Infinity) {
  const isAtTheEnd = end > 0 && position >= end - ALMOST;
  if (isAtTheEnd) return places.length - 1;
  const distances = places.map((place) => Math.abs(place - position));
  return distances.indexOf(Math.min(...distances));
}
