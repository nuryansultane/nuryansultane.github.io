/**
 * Something that moves frame by frame: `step` runs on each one while it returns true and then rests, spending nothing, until
 * the next `wake`.
 */
export function createFrameLoop(step) {
  let running = false;

  const frame = (now) => {
    running = step(now);
    if (running) requestAnimationFrame(frame);
  };

  return {
    wake() {
      if (running) return;
      running = true;
      requestAnimationFrame(frame);
    },
  };
}

/** A value a little closer to another; `share` is how much of the way it goes on each frame. */
export const approach = (value, target, share) => value + (target - value) * share;
