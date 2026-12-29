import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { contact } from '../../src/content/contact.mjs';
import { whatsappMessage } from '../../src/content/messages.mjs';
import { COMPUTER, needsBrowser, settle, useSite } from '../support/browser.mjs';

const site = useSite();
const { kinds } = contact.form;

const messageOf = async (page) =>
  new URL(await page.getAttribute('#composer-send', 'href')).searchParams.get('text');

describe('o formulário de contacto', needsBrowser, () => {
  test('escreve a mensagem à medida, nas duas línguas, e não envia nada', async (t) => {
    const page = await site.open(t, 'contacto.html', COMPUTER);
    // The pictures of the menu may still be arriving; nothing else may leave the page.
    const sent = [];
    page.on('request', (request) => {
      if (request.resourceType() !== 'image') sent.push(request.url());
    });

    const [, kind] = kinds;
    await page.locator('.composer-kind', { hasText: kind.name.pt }).click();
    await page.fill('#composer-name', ' Ana & Filhos ');
    await page.fill('#composer-message', 'Uma loja.\nQuanto custa? 100% #urgente');
    const words = { name: 'Ana & Filhos', details: 'Uma loja.\nQuanto custa? 100% #urgente' };
    assert.equal(await messageOf(page), whatsappMessage.pt({ ...words, subject: kind.subject.pt }));
    await page.click('#language-button');
    assert.equal(await messageOf(page), whatsappMessage.en({ ...words, subject: kind.subject.en }));

    await page.press('#composer-name', 'Enter');
    assert.equal(new URL(page.url()).pathname, '/contacto.html');
    assert.deepEqual(sent, []);
    assert.deepEqual(page.problems, []);
  });

  test('"Pedir orçamento" traz o assunto já escolhido', async (t) => {
    const page = await site.open(t, 'servicos.html', COMPUTER);
    const links = page.locator('[data-kind-choice]');
    for (let index = 0; index < (await links.count()); index += 1) {
      const link = links.nth(index);
      await link.click();
      await settle(page);
      const wanted = await link.getAttribute('data-kind-choice');
      assert.equal(await page.getAttribute('.composer-kind[aria-pressed="true"]', 'data-kind'), wanted);
      assert.ok(await page.locator('#composer').isVisible());
    }
  });
});

describe('copiar um contacto', needsBrowser, () => {
  test('copia o que se vê e diz que copiou', async (t) => {
    const page = await site.open(t, 'contacto.html', {
      ...COMPUTER,
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    for (const id of ['contact-email', 'contact-phone']) {
      await page.click(`#${id}`);
      await page.locator(`#${id}.is-copied`).waitFor();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      const shown = await page.innerText(`#${id} .contact-row-value`);
      assert.ok(copied === shown.replace(/\s+/g, copied.includes('@') ? ' ' : ''), id);
      assert.ok((await page.innerText('#toast')).length > 0);
    }
  });

  test('se o navegador não deixar, o contacto fica seleccionado para copiar à mão', async (t) => {
    const page = await site.open(t, 'contacto.html', {
      ...COMPUTER,
      script: () => {
        navigator.clipboard.writeText = () => Promise.reject(new DOMException('no', 'NotAllowedError'));
      },
    });
    await page.click('#contact-email');
    await page.waitForFunction(() => getSelection().toString().length > 0);
    const [selected, shown] = await Promise.all([
      page.evaluate(() => getSelection().toString().trim()),
      page.innerText('#contact-email .contact-row-value'),
    ]);
    assert.ok(selected === shown.trim());
    assert.ok(await page.locator('#contact-email:not(.is-copied)').isVisible());
  });
});
