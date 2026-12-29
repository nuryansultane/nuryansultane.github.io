import { messages } from '../../content/messages.mjs';
import { all, byId } from '../core/dom.js';
import { say } from '../core/language.js';
import { toast } from './toast.js';

const SAYS_COPIED_FOR = 1600;

const done = { email: messages.emailCopied, phone: messages.phoneCopied };

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** The browser did not let it be copied: the value is left selected, one key away. */
function select(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const selection = getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

/** A contact that copies itself: the row says so for a moment. */
function startRow(row) {
  const state = row.querySelector('.contact-row-state');
  let timer = 0;

  const setCopied = (copied) => {
    row.classList.toggle('is-copied', copied);
    state.textContent = say(copied ? messages.copied : messages.copy);
  };

  row.addEventListener('click', async () => {
    const { copy: value, copied: kind } = row.dataset;
    if (!(await copy(value))) {
      select(row.querySelector('.contact-row-value'));
      toast(value);
      return;
    }
    toast(say(done[kind]));
    setCopied(true);
    clearTimeout(timer);
    timer = setTimeout(setCopied, SAYS_COPIED_FOR, false);
  });
}

/** An icon that copies the contact of a row, wherever it is on the page. */
function startIcon(icon) {
  icon.addEventListener('click', async () => {
    const { copy: value, copied: kind } = byId(icon.dataset.copyFrom).dataset;
    toast((await copy(value)) ? say(done[kind]) : value);
  });
}

export function startCopyButtons() {
  all('[data-copy]').forEach(startRow);
  all('[data-copy-from]').forEach(startIcon);
}
