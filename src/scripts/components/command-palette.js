import { all, byId } from '../core/dom.js';
import { hasMouse, isApple } from '../core/environment.js';
import { theme } from '../core/theme.js';
import { closeOutside } from './dialog.js';
import { goTo } from './page-links.js';

/** The window closes before the command runs, so what it opens or changes is seen. */
const RUNS_AFTER = 60;

const AIR = 8;

/** "Preferências" is found by "preferencias" too. */
const plain = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase();

/** The list is in the page: each command with its place in it and the title of its group. */
function readCommands(list) {
  let group = null;
  const commands = [];
  [...list.children].forEach((item) => {
    if (item.matches('.palette-group')) {
      group = item;
      return;
    }
    item.id = `command-${commands.length + 1}`;
    commands.push({ item, group, name: item.querySelector('.palette-label') });
  });
  return commands;
}

/** Of the two themes, only the one that is not on is worth offering. */
const isOffered = ({ item }) => item.dataset.themeChoice !== theme();

const answersTo = (words, { name, group }) =>
  plain(name.textContent).includes(words) || plain(group.textContent).includes(words);

const run = ({ item }) => {
  const { go, press } = item.dataset;
  if (press) byId(press).click();
  else goTo(go);
};

/** The chosen line stays in view and, when it is the first of its group, so does the title. */
function keepInView(list, { item, group }) {
  const isFirst = item.previousElementSibling === group;
  const top = item.offsetTop - (isFirst ? group.offsetHeight : 0);
  const bottom = item.offsetTop + item.offsetHeight;
  if (top < list.scrollTop) list.scrollTop = top - AIR;
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + AIR;
}

/** Ctrl K, or ⌘K: every page, project, contact and preference, by name and without the mouse. */
export function startCommandPalette() {
  const dialog = byId('command-palette');
  const input = byId('palette-input');
  const list = byId('palette-list');
  const empty = byId('palette-empty');
  const commands = readCommands(list);

  let shown = commands;
  let chosen = 0;

  const choose = (index) => {
    chosen = index;
    commands.forEach(({ item }) => item.setAttribute('aria-selected', String(item === shown[chosen]?.item)));
    if (shown[chosen]) input.setAttribute('aria-activedescendant', shown[chosen].item.id);
    else input.removeAttribute('aria-activedescendant');
  };

  const move = (step) => {
    if (shown.length === 0) return;
    choose((chosen + step + shown.length) % shown.length);
    keepInView(list, shown[chosen]);
  };

  const filter = () => {
    const words = plain(input.value.trim());
    shown = commands.filter((command) => isOffered(command) && answersTo(words, command));
    commands.forEach((command) => {
      command.item.hidden = !shown.includes(command);
    });
    all('.palette-group', list).forEach((group) => {
      group.hidden = !shown.some((command) => command.group === group);
    });
    empty.hidden = shown.length > 0;
    choose(0);
  };

  const open = () => {
    if (dialog.open) return;
    input.value = '';
    filter();
    dialog.showModal();
    list.scrollTop = 0;
    // On a phone the keyboard would cover the list before anyone asked for it.
    if (hasMouse) input.focus();
  };

  const runCommand = (command) => {
    if (!command) return;
    dialog.close();
    setTimeout(run, RUNS_AFTER, command);
  };

  const commandAt = (event) => {
    const item = event.target.closest('.palette-command');
    return shown.find((command) => command.item === item);
  };

  const keys = {
    ArrowDown: () => move(1),
    ArrowUp: () => move(-1),
    Enter: () => runCommand(shown[chosen]),
  };

  input.addEventListener('input', filter);
  input.addEventListener('keydown', (event) => {
    if (!keys[event.key] || event.isComposing) return;
    event.preventDefault();
    keys[event.key]();
  });
  list.addEventListener('click', (event) => runCommand(commandAt(event)));
  list.addEventListener('mousemove', (event) => {
    const command = commandAt(event);
    if (command && command !== shown[chosen]) choose(shown.indexOf(command));
  });
  closeOutside(dialog);

  addEventListener('keydown', (event) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    else open();
  });
  byId('command-button').addEventListener('click', open);
  byId('footer-shortcuts').addEventListener('click', open);
  if (isApple) {
    all('.shortcut-keys').forEach((keysName) => {
      keysName.textContent = '⌘K';
    });
  }
}
