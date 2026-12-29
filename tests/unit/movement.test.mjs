import assert from 'node:assert/strict';
import { test } from 'node:test';
import { easeInOut } from '../../src/shared/easing.mjs';
import { nearest } from '../../src/shared/nearest.mjs';
import { mix } from '../../src/shared/scramble.mjs';
import { onSphere, turn } from '../../src/shared/sphere.mjs';

const isClose = (value, expected) => assert.ok(Math.abs(value - expected) < 1e-9, `${value} ≠ ${expected}`);
const lengthOf = ({ x, y, z }) => Math.hypot(x, y, z);

test('o movimento começa em 0, acaba em 1 e nunca volta atrás', () => {
  const steps = Array.from({ length: 101 }, (_, index) => easeInOut(index / 100));
  isClose(steps[0], 0);
  isClose(steps[50], 0.5);
  isClose(steps[100], 1);
  assert.ok(steps.every((value, index) => index === 0 || value >= steps[index - 1]));
});

test('o cartão mais perto é o que conta', () => {
  assert.equal(nearest([0, 300, 600], 0), 0);
  assert.equal(nearest([0, 300, 600], 160), 1);
  assert.equal(nearest([0, 300, 600], 600), 2);
});

test('no fim da fila conta sempre o último cartão, mesmo sem chegar à borda', () => {
  assert.equal(nearest([0, 300, 600], 380, 382), 2);
  assert.equal(nearest([0, 300, 600], 0, 0), 0);
});

test('uma palavra vira outra e acaba exactamente nela', () => {
  assert.equal(mix('sistemas', 'plataformas', 0), 'sistemas');
  assert.equal(mix('sistemas', 'plataformas', 1), 'plataformas');
  assert.equal(mix('uma loja', 'um site novo', 0.5).length <= 'um site novo'.length, true);
});

test('os pontos da esfera estão à superfície, de cima para baixo', () => {
  const points = onSphere(21);
  assert.equal(points.length, 21);
  points.forEach((point) => isClose(lengthOf(point), 1));
  isClose(points[0].y, 1);
  isClose(points.at(-1).y, -1);
});

test('rodar a esfera não a deforma, e uma volta inteira fica no mesmo sítio', () => {
  const point = onSphere(9)[4];
  isClose(lengthOf(turn(point, { across: 0.7, up: -1.3 })), 1);
  const back = turn(point, { across: 2 * Math.PI, up: 0 });
  ['x', 'y', 'z'].forEach((axis) => isClose(back[axis], point[axis]));
});
