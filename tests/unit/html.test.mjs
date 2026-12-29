import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html, trusted } from '../../src/templates/html.mjs';

const attack = '"><img src=x onerror=alert(1)>\'&';

test('um texto nunca se torna HTML, nem dentro de um atributo', () => {
  const escaped = '&quot;&gt;&lt;img src=x onerror=alert(1)&gt;&#39;&amp;';
  assert.equal(String(html`<p title="${attack}">${attack}</p>`), `<p title="${escaped}">${escaped}</p>`);
});

test('um modelo dentro de outro entra como está, e os textos dele continuam protegidos', () => {
  const inside = html`<b>${'<i>'}</b>`;
  assert.equal(String(html`<p>${inside}</p>`), '<p><b>&lt;i&gt;</b></p>');
});

test('uma lista entra linha a linha, com o recuo do seu lugar', () => {
  const items = ['a', 'b'].map((name) => html`<li>${name}</li>`);
  assert.equal(
    String(html`
<ul>
  ${items}
</ul>`),
    '<ul>\n  <li>a</li>\n  <li>b</li>\n</ul>',
  );
});

test('o que não existe não deixa espaço nem linha vazia', () => {
  for (const nothing of [null, undefined, false, []]) {
    assert.equal(String(html`<a ${nothing}>x</a>`), '<a>x</a>');
    assert.equal(
      String(html`
<p>
  ${nothing}
</p>`),
      '<p>\n</p>',
    );
  }
});

test('o zero é um valor como os outros', () => {
  assert.equal(String(html`<b>${0}</b>`), '<b>0</b>');
});

test('um objecto que não é texto nem modelo pára a construção', () => {
  assert.throws(() => html`<p>${{ pt: 'Olá' }}</p>`, TypeError);
  assert.throws(() => html`<p>${true}</p>`, TypeError);
});

test('trusted() é a única maneira de pôr HTML escrito à mão', () => {
  assert.equal(String(html`<svg>${trusted('<path/>')}</svg>`), '<svg><path/></svg>');
});
