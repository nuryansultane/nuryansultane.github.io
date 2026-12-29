import js from '@eslint/js';
import globals from 'globals';

/** No text of the site can become code or markup (the content security policy says the same to the browser). */
const noCodeFromText = {
  'no-eval': 'error',
  'no-implied-eval': 'error',
  'no-new-func': 'error',
  'no-script-url': 'error',
  'no-restricted-properties': [
    'error',
    ...['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'setHTMLUnsafe', 'createContextualFragment'].map(
      (property) => ({
        property,
        message: 'Usar create() ou richText(): um texto nunca se torna HTML.',
      }),
    ),
    { object: 'document', property: 'write', message: 'Usar create().' },
  ],
};

export default [
  { ignores: ['node_modules/', 'assets/', 'artwork/', 'media/'] },
  js.configs.recommended,
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    languageOptions: { ecmaVersion: 2023, sourceType: 'module' },
    rules: {
      ...noCodeFromText,
      curly: ['error', 'multi-line'],
      eqeqeq: 'error',
      'no-shadow': 'error',
      'no-var': 'error',
      'no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
      'object-shorthand': 'error',
      'prefer-const': 'error',
      complexity: ['error', 12],
      'max-depth': ['error', 3],
      'max-lines': ['error', 200],
      'max-params': ['error', 4],
    },
  },
  { files: ['src/scripts/**'], languageOptions: { globals: globals.browser } },
  { files: ['tools/**', 'tests/**', '*.js'], languageOptions: { globals: globals.node } },
  // These open pages and look inside them.
  {
    files: ['tests/browser/**', 'tests/support/browser.mjs', 'tools/browser.mjs', 'tools/resume.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  { files: ['tests/browser/**'], rules: { 'max-lines': ['error', 260] } },
  // The content is mostly text: it is as long as what there is to say.
  { files: ['src/content/**'], rules: { 'max-lines': 'off' } },
];
