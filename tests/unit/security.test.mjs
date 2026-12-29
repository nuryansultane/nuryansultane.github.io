import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir } from 'node:fs/promises';
import { describe, test } from 'node:test';
import { fetchedBy, files, pages, sitePages, valuesOf } from '../support/pages.mjs';
import { filesIn, read, root } from '../support/source.mjs';

const policyOf = ({ elements }) =>
  elements.find(({ attributes }) => attributes['http-equiv'] === 'Content-Security-Policy')?.attributes
    .content;

const directivesOf = (page) =>
  Object.fromEntries(
    policyOf(page)
      .split('; ')
      .map((directive) => {
        const [name, ...sources] = directive.split(' ');
        return [name, sources];
      }),
  );

const hashOf = (source) => `'sha256-${createHash('sha256').update(source).digest('base64')}'`;

describe('a política de segurança do conteúdo', () => {
  for (const page of pages) {
    test(`${page.file}: só o que é do site, e nada escrito por fora`, () => {
      const { 'script-src': scripts, 'style-src': styles, ...others } = directivesOf(page);
      assert.deepEqual(others, {
        'default-src': ["'none'"],
        'img-src': ["'self'"],
        'font-src': ["'self'"],
        'media-src': ["'self'"],
        'connect-src': ["'self'"],
        'base-uri': ["'none'"],
        'form-action': ["'none'"],
        'require-trusted-types-for': ["'script'"],
        'trusted-types': ["'none'"],
      });
      [...scripts, ...styles].forEach((source) => assert.match(source, /^'(?:self|sha256-[\w+/]{43}=)'$/));
    });

    test(`${page.file}: a política vem antes de tudo o que protege`, () => {
      const head = page.html.slice(page.html.indexOf('<head>'));
      const first = head.search(/<(?:script|style|link|title)\b/);
      assert.ok(head.indexOf('Content-Security-Policy') < first);
    });

    test(`${page.file}: cada código dentro da página está autorizado pelo seu hash, e mais nenhum`, () => {
      const inline = (tag) =>
        [...page.html.matchAll(new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)</${tag}>`, 'g'))]
          .filter(([, attributes]) => !/\bsrc=|ld\+json/.test(attributes))
          .map(([, , source]) => hashOf(source));
      const { 'script-src': scripts, 'style-src': styles } = directivesOf(page);
      assert.deepEqual(scripts.slice(1), inline('script'));
      assert.deepEqual(styles.slice(1), inline('style'));
    });

    test(`${page.file}: nenhum código nem estilo escrito nos elementos`, () => {
      const names = page.elements.flatMap(({ attributes }) => Object.keys(attributes));
      assert.deepEqual(
        names.filter((name) => name === 'style' || /^on/.test(name)),
        [],
      );
    });
  }
});

describe('os outros sites', () => {
  test('nenhuma página vai buscar nada fora', () => {
    for (const page of pages) {
      assert.deepEqual(
        fetchedBy(page).filter((address) => /^(?:[a-z]+:)?\/\//i.test(address)),
        [],
      );
    }
    assert.doesNotMatch(files.get('assets/site.css'), /url\(["']?(?:https?:)?\/\/|@import/);
  });

  test('as ligações para fora vão por https e abrem sem acesso a este site', () => {
    const outside = sitePages
      .flatMap(({ elements }) => elements)
      .filter(({ name, attributes }) => name === 'a' && /^[a-z]+:/i.test(attributes.href))
      .map(({ attributes }) => attributes);
    assert.ok(outside.length > 0);
    outside.forEach(({ href, rel, target }) => {
      assert.match(href, /^https:\/\//);
      assert.equal(target, '_blank', href);
      assert.equal(rel, 'noopener', href);
    });
  });

  test('cada página diz só o seu nome a quem ela leva', () => {
    for (const page of sitePages) {
      const referrer = page.elements.find(({ attributes }) => attributes.name === 'referrer');
      assert.equal(referrer.attributes.content, 'strict-origin-when-cross-origin');
    }
  });
});

describe('o código', () => {
  const scripts = async () =>
    Promise.all((await filesIn('src/scripts')).map(async (file) => [file, await read(file)]));

  test('o site não envia nada a ninguém nem usa cookies', async () => {
    const calls = /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|document\.cookie|importScripts/;
    const callers = (await scripts()).filter(([, source]) => calls.test(source)).map(([file]) => file);
    assert.deepEqual(callers, []);
  });

  test('o que se guarda no navegador passa só por dois ficheiros', async () => {
    const keepers = (await scripts())
      .filter(([, source]) => /\b(?:local|session)Storage\b/.test(source))
      .map(([file]) => file);
    assert.deepEqual(keepers, ['src/scripts/core/preferences.js', 'src/scripts/intro.js']);
  });

  test('só os desenhos e o código da construção entram nas páginas sem serem protegidos', async () => {
    const sources = await Promise.all(
      [...(await filesIn('src')), ...(await filesIn('tools'))].map(async (file) => [file, await read(file)]),
    );
    const users = sources
      .filter(([file, source]) => file !== 'src/templates/html.mjs' && /\btrusted\(/.test(source))
      .map(([file]) => file);
    assert.deepEqual(users, [
      'src/pages/home.mjs',
      'src/pages/not-found.mjs',
      'src/templates/head.mjs',
      'src/templates/icon.mjs',
      'src/templates/layout.mjs',
    ]);
  });
});

describe('o que se publica', () => {
  test('só o site: tudo o resto do repositório está de fora em _config.yml', async () => {
    const excluded = [...(await read('_config.yml')).matchAll(/^ {2}- (.+)$/gm)].map(([, name]) => name);
    const published = (await readdir(root)).filter((name) => !/^[._]/.test(name) && !excluded.includes(name));
    const site =
      /^(?:assets|media|robots\.txt|sitemap\.xml|apple-touch-icon\.png|Nuryan-Sultane-CV(?:-EN)?\.pdf)$/;
    assert.deepEqual(
      published.filter((name) => !site.test(name) && !files.has(name)),
      [],
    );
  });

  test('os contactos que se copiam são os que se vêem', () => {
    for (const page of sitePages) {
      const plain = page.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '');
      const copied = valuesOf(page, 'data-copy').map((value) => value.replace(/\s+/g, ''));
      assert.equal(copied.length, 2);
      assert.ok(
        copied.every((value) => plain.includes(value)),
        page.file,
      );
    }
  });
});
