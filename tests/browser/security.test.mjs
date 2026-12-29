import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { pages } from '../support/pages.mjs';
import { COMPUTER, needsBrowser, PHONE, readThrough, useSite } from '../support/browser.mjs';

const site = useSite();

describe('a segurança, no navegador', needsBrowser, () => {
  for (const [name, device] of [
    ['computador', COMPUTER],
    ['telemóvel', PHONE],
  ]) {
    test(`${name}: percorrer o site inteiro não pede nada a outros nem quebra a política`, async (t) => {
      const outside = [];
      for (const { file } of pages) {
        const page = await site.open(t, '404.html', {
          ...device,
          script: () => {
            window.violations = [];
            document.addEventListener('securitypolicyviolation', ({ effectiveDirective, blockedURI }) =>
              window.violations.push(`${effectiveDirective} ${blockedURI}`),
            );
          },
        });
        page.on('request', (request) => {
          if (!request.url().startsWith(site.address('')) && !/^(?:data|blob):/.test(request.url())) {
            outside.push(request.url());
          }
        });
        await page.goto(site.address(file));
        await readThrough(page);
        assert.deepEqual(await page.evaluate(() => window.violations), [], file);
        assert.deepEqual(page.problems, [], file);
        assert.deepEqual(await page.context().cookies(), [], file);
      }
      assert.deepEqual(outside, []);
    });
  }

  test('a política trava código posto na página, e um texto não consegue tornar-se HTML', async (t) => {
    const page = await site.open(t, 'index.html', COMPUTER);
    // Each attack runs from a timer: what the test itself runs is above the policy.
    const attacks = await page.evaluate(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
      const blocked = (attack) => {
        try {
          attack();
          return false;
        } catch (error) {
          return error instanceof TypeError || error instanceof EvalError;
        }
      };
      const script = document.createElement('script');
      const markup = document.createElement('div');
      const results = {
        html: blocked(() => (markup['inner' + 'HTML'] = '<img src=x onerror="window.hacked = 1">')),
        script: blocked(() => (script.text = 'window.hacked = 2')),
        eval: blocked(() => window['ev' + 'al']('window.hacked = 3')),
      };
      const handler = document.createElement('a');
      results.attribute = blocked(() => handler.setAttribute('onclick', 'window.hacked = 4'));
      handler.click();
      await new Promise((resolve) => setTimeout(resolve, 100));
      return { ...results, hacked: window.hacked ?? null };
    });
    assert.equal(attacks.hacked, null);
    assert.deepEqual([attacks.html, attacks.script, attacks.eval], [true, true, true]);
  });

  test('uma página de outro sítio não consegue mudar para onde vão as ligações', async (t) => {
    const page = await site.open(t, 'index.html', COMPUTER);
    const address = await page.evaluate(() => {
      const base = document.createElement('base');
      base.href = 'https://exemplo.invalid/';
      document.head.prepend(base);
      return document.querySelector('a[href="servicos.html"]').href;
    });
    assert.equal(address, site.address('servicos.html'));
  });
});
