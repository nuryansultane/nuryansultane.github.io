import { create, createDecoration } from '../../core/dom.js';

const FADES_IN = 800;

/** The small label where the code that draws the picture is typed: "nserp.render() // pronto". */
export function createStatus(code, result) {
  const typedCode = create('span');
  const typedResult = create('b');
  const element = createDecoration('span', 'reveal-status', typedCode, typedResult, create('i'));

  let typed = -1;

  return {
    element,
    type(letters) {
      if (letters === typed || letters < 0) return;
      typed = letters;
      element.classList.add('is-active');
      typedCode.textContent = code.slice(0, typed);
      typedResult.textContent = result.slice(0, Math.max(0, typed - code.length));
      typedResult.hidden = typed <= code.length;
    },
    leave() {
      element.classList.remove('is-active');
      setTimeout(() => element.remove(), FADES_IN);
    },
  };
}
