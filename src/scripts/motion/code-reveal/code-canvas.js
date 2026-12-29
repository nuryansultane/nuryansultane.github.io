import { createDecoration } from '../../core/dom.js';

/** What a character passes through before it settles. */
const LOOSE = '01<>/{}[]=;:+*#$&%abcdef';
const looseCharacter = () => LOOSE[Math.floor(Math.random() * LOOSE.length)];

/** A loose character lasts this many frames. */
const LASTS = 3;

/** Under this, a point of the picture is not there: around the portrait it is transparent. */
const VISIBLE = 128;

const SHARPEST = 2;

const newCanvas = (width, height) => {
  const canvas = createDecoration('canvas', 'reveal-code');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  return canvas;
};

/**
 * The picture as the page shows it: it covers its place from the top left corner. It is always drawn whole, and what does not
 * fit stays out, because browsers do not agree on how to measure a part of an image that has several files (srcset).
 */
const drawLikeOnPage = (context, image, { clientWidth, clientHeight }) => {
  const { width, height } = context.canvas;
  const { naturalWidth, naturalHeight } = image;
  const scale = Math.max(clientWidth / naturalWidth, clientHeight / naturalHeight);
  const across = (naturalWidth * scale) / clientWidth;
  const down = (naturalHeight * scale) / clientHeight;
  context.drawImage(image, 0, 0, across * width, down * height);
};

/** From 0, black, to 1, white. */
const lightOf = (red, green, blue) => (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255;

/** The picture with one point for each character. */
function readPicture(image, stage, { columns, rows }) {
  const sample = newCanvas(columns, rows).getContext('2d', { willReadFrequently: true });
  drawLikeOnPage(sample, image, stage);
  return sample.getImageData(0, 0, columns, rows);
}

/** One cell for each character of the code: where it goes, when it starts, when it settles and how strong it is. */
function readCells({ data }, { columns, rows, cellWidth, cellHeight }, preset, code) {
  const cells = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const at = (row * columns + column) * 4;
      if (data[at + 3] < VISIBLE) continue;
      cells.push({
        x: (column + 0.5) * cellWidth,
        y: (row + 0.5) * cellHeight,
        character: code[cells.length % code.length],
        order: preset.order({ across: column / columns, down: row / rows }),
        strength: preset.strength(lightOf(data[at], data[at + 1], data[at + 2])),
      });
    }
  }

  const last = cells.reduce((largest, { order }) => Math.max(largest, order), 0);
  cells.forEach((cell) => {
    cell.startsAt = preset.startsAt(cell.order / last);
    cell.settlesAt = cell.startsAt + preset.settlesIn();
  });
  return cells;
}

/**
 * A canvas where a picture is written in code. `drawAt` draws it at a time, in seconds; the characters that have settled are a
 * stencil, and the picture shows through them. `setTheme` gives it the colours of the other theme.
 */
export function createCodeCanvas(image, stage, preset, { code, theme }) {
  const density = Math.min(devicePixelRatio || 1, SHARPEST);
  const cellWidth = preset.cell(stage.clientWidth);
  const cellHeight = cellWidth * preset.lineHeight;
  const grid = {
    cellWidth,
    cellHeight,
    columns: Math.floor(stage.clientWidth / cellWidth),
    rows: Math.floor(stage.clientHeight / cellHeight),
  };
  const cells = readCells(readPicture(image, stage, grid), grid, preset, code);
  const waiting = cells.sort((a, b) => b.startsAt - a.startsAt);
  const passing = new Set();

  const newLayer = () =>
    newCanvas(stage.clientWidth * density, stage.clientHeight * density).getContext('2d');
  const [code2d, stencil, picture] = [newLayer(), newLayer(), newLayer()];
  [code2d, stencil].forEach((context) => {
    context.font = `${preset.font.weight} ${(cellHeight * preset.font.size).toFixed(1)}px "IBM Plex Mono", ui-monospace, Menlo, monospace`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
  });
  stencil.scale(density, density);
  stencil.fillStyle = '#fff';

  let colours = theme;
  let frame = 0;

  const paint = () => {
    const { width, height } = code2d.canvas;
    code2d.setTransform(1, 0, 0, 1, 0, 0);
    code2d.clearRect(0, 0, width, height);
    code2d.drawImage(stencil.canvas, 0, 0);
    code2d.globalCompositeOperation = 'source-in';
    code2d.drawImage(picture.canvas, 0, 0);
    code2d.globalCompositeOperation = 'source-over';
    code2d.setTransform(density, 0, 0, density, 0, 0);
    code2d.fillStyle = preset.passing[colours];
    passing.forEach((cell) => code2d.fillText(cell.loose, cell.x, cell.y));
  };

  const setTheme = (name) => {
    colours = name;
    picture.clearRect(0, 0, picture.canvas.width, picture.canvas.height);
    // Safari has no filters here: the picture is then a little darker, and that is all.
    if ('filter' in picture) picture.filter = preset.filter[colours];
    drawLikeOnPage(picture, image, stage);
    paint();
  };

  const drawAt = (time) => {
    frame += 1;
    while (waiting.length > 0 && waiting[waiting.length - 1].startsAt <= time) {
      const cell = waiting.pop();
      cell.loose = looseCharacter();
      passing.add(cell);
    }
    passing.forEach((cell) => {
      if (time >= cell.settlesAt) {
        stencil.globalAlpha = cell.strength;
        stencil.fillText(cell.character, cell.x, cell.y);
        passing.delete(cell);
      } else if (frame % LASTS === 0) {
        cell.loose = looseCharacter();
      }
    });
    paint();
  };

  setTheme(theme);
  return { element: code2d.canvas, drawAt, setTheme };
}
