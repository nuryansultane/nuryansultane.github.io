/** What this visit has and asks for, read once as the page opens. */
const asksFor = (query) => matchMedia(query).matches;

export const prefersLessMotion = asksFor('(prefers-reduced-motion: reduce)');

export const hasMouse = asksFor('(pointer: fine)');

export const isApple = /Mac|iPhone|iPad/.test(navigator.platform);

/** Data saver on, or a connection where a film would be a cost: nothing that can be done without is fetched. */
export const savesData = () => {
  const { saveData = false, effectiveType = '' } = navigator.connection ?? {};
  return saveData || /2g|3g/.test(effectiveType);
};
