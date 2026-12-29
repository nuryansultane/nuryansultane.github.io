const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Points spread evenly over a sphere of radius one, from the top to the bottom. */
export const onSphere = (count) =>
  Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = GOLDEN_ANGLE * index;
    return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
  });

/** Where a point goes when the sphere turns: first sideways, then up and down. `z` grows towards who is looking. */
export function turn({ x, y, z }, { across, up }) {
  const turnedX = x * Math.cos(across) + z * Math.sin(across);
  const turnedZ = z * Math.cos(across) - x * Math.sin(across);
  return {
    x: turnedX,
    y: y * Math.cos(up) - turnedZ * Math.sin(up),
    z: y * Math.sin(up) + turnedZ * Math.cos(up),
  };
}
