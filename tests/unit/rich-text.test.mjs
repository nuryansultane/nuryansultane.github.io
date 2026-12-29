import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isSafeAddress, parseRichText } from '../../src/shared/rich-text.mjs';
import { en, enRich, label, rich } from '../../src/templates/language.mjs';

test('o negrito e as ligações separam-se do texto à volta', () => {
  assert.deepEqual(parseRichText('Um **sistema** em [uso](projeto-nserp.html).'), [
    { type: 'text', text: 'Um ' },
    { type: 'bold', text: 'sistema' },
    { type: 'text', text: ' em ' },
    { type: 'link', text: 'uso', address: 'projeto-nserp.html' },
    { type: 'text', text: '.' },
  ]);
});

test('um texto sem marcas fica inteiro', () => {
  assert.deepEqual(parseRichText('2 * 3 [nota]'), [{ type: 'text', text: '2 * 3 [nota]' }]);
});

test('uma ligação só vai por https ou para uma página do site', () => {
  for (const address of ['https://seaviewapart.com', 'projeto-nserp.html', 'percurso.html#stack']) {
    assert.ok(isSafeAddress(address), address);
  }
  for (const address of [
    // eslint-disable-next-line no-script-url -- it is what the test is about
    'javascript:alert(1)',
    'data:text/html,x',
    'http://exemplo.com',
    '//exemplo.com',
    '../segredo.html',
    'https://exemplo.com/"onclick=',
  ]) {
    assert.ok(!isSafeAddress(address), address);
    assert.throws(() => parseRichText(`[x](${address.replaceAll(' ', '')})`), /not allowed/);
  }
});

test('uma ligação para outro site abre noutro separador, sem acesso a este', () => {
  assert.equal(
    String(rich('[Seaview](https://seaviewapart.com)')),
    '<a href="https://seaviewapart.com" target="_blank" rel="noopener">Seaview</a>',
  );
  assert.equal(String(rich('[nsERP](projeto-nserp.html)')), '<a href="projeto-nserp.html">nsERP</a>');
});

test('cada elemento leva o seu inglês, só quando é diferente', () => {
  assert.equal(String(en({ pt: 'Olá', en: 'Hello "you"' })), 'data-en="Hello &quot;you&quot;"');
  assert.equal(en({ pt: 'Stack', en: 'Stack' }), false);
  assert.equal(en('Laravel'), false);
  assert.equal(String(enRich({ pt: '**Sim**', en: '**Yes**' })), 'data-en-rich="**Yes**"');
  assert.equal(String(label({ pt: 'Fechar', en: 'Close' })), 'aria-label="Fechar" data-en-label="Close"');
});
