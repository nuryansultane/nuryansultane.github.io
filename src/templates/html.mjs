/**
 * HTML written as tagged templates. Whatever goes into a template is escaped, so a text can never become markup by
 * accident; only the result of another `html` template goes in as it is.
 */
class Markup {
  constructor(source) {
    this.source = source;
  }

  toString() {
    return this.source;
  }
}

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (character) => ENTITIES[character]);

/** Markup written in this repository (the drawings, the two inline scripts): the one way around the escaping. */
export const trusted = (source) => new Markup(source);

/** What is inside another template keeps the indentation of the line where it goes. */
const indentLike = (before, source) => {
  const indentation = /(?:^|\n)([ \t]*)$/.exec(before)?.[1];
  return indentation && source.includes('\n') ? source.replaceAll('\n', `\n${indentation}`) : source;
};

/** A value that is not there leaves neither an empty line nor a loose space where it would go. */
const isLoose = (next) => /^[\s>]/.test(next);

const render = (value) => {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof Markup) return value.source;
  if (Array.isArray(value)) return value.map(render).filter(Boolean).join('\n');
  if (typeof value === 'string' || typeof value === 'number') return escapeHtml(value);
  throw new TypeError(`This cannot go into a page: ${JSON.stringify(value)}`);
};

/** A template may start on the line after its opening quote, as they all do here: that first line break is not content. */
const withoutOpeningBreak = (source) => source.replace(/^\n/, '');

export const html = (strings, ...values) =>
  new Markup(
    withoutOpeningBreak(
      strings.reduce((before, string, index) => {
        const source = indentLike(before, render(values[index - 1]));
        return (source || !isLoose(string) ? before + source : before.trimEnd()) + string;
      }),
    ),
  );
