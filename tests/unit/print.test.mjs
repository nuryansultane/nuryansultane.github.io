import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';
import { contacts } from '../../src/content/contacts.mjs';
import { projects } from '../../src/content/projects/index.mjs';
import { resumeIn } from '../../src/print/resume.mjs';
import { shareImages } from '../../src/print/share-images.mjs';
import { elementsOf } from '../support/pages.mjs';
import { root } from '../support/source.mjs';

const isHere = (file) => existsSync(new URL(file, root));

describe('o currículo', () => {
  for (const language of ['pt', 'en']) {
    const { file, page } = resumeIn(language);
    const text = String(page);

    test(`${file}: está feito, e escrito na sua língua`, () => {
      assert.ok(isHere(file));
      assert.equal(elementsOf(text).find(({ name }) => name === 'html').attributes.lang, language);
      assert.doesNotMatch(text, /undefined|\[object/);
    });

    test(`${file}: leva os contactos do site`, () => {
      const addresses = elementsOf(text)
        .filter(({ name }) => name === 'a')
        .map(({ attributes }) => attributes.href);
      const own = [
        `mailto:${contacts.email}`,
        `tel:${contacts.phone.dial}`,
        contacts.github,
        contacts.linkedin,
      ];
      // Said this way so that a failure does not print them.
      assert.ok(own.every((address) => addresses.includes(address)));
    });

    test(`${file}: diz de cada projeto os mesmos testes que a página dele`, () => {
      const entries = text.split('<article>').map((entry) => entry.split('</article>')[0]);
      for (const project of projects) {
        // A company where the author also worked is there by its job.
        const entry = entries.find((one) => one.split('</h3>')[0].includes(project.fullName ?? project.name));
        assert.ok(entry, `falta ${project.name}`);
        const [, said] = /(\d+) (?:testes automáticos|automated tests)/.exec(entry) ?? [];
        const shown = project.numbers.find(({ label }) => /testes/.test(label.pt))?.value;
        if (said) assert.equal(`${said}+`, shown, project.name);
      }
    });
  }
});

describe('as imagens das ligações partilhadas', () => {
  test('há uma para a página inicial e uma para cada projeto, feitas', () => {
    assert.deepEqual(
      shareImages.map(({ id }) => id),
      ['nuryan', ...projects.map(({ id }) => id)],
    );
    assert.deepEqual(
      shareImages.map(({ id }) => `media/og-${id}.jpg`).filter((file) => !isHere(file)),
      [],
    );
  });

  test('mostram ecrãs que existem', () => {
    const pictures = shareImages.flatMap(({ page }) =>
      elementsOf(String(page))
        .filter(({ name }) => name === 'img')
        .map(({ attributes }) => attributes.src),
    );
    assert.equal(pictures.length, shareImages.length);
    assert.deepEqual(
      pictures.filter((file) => !isHere(file)),
      [],
    );
  });
});
