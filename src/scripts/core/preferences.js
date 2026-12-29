/**
 * What the visitor chose, kept in their browser and nowhere else. The browser may refuse to keep it (private windows, blocked
 * cookies), and what comes back is used only when it is one of the values that exist.
 */
const choice = (key, values) => ({
  read() {
    try {
      const value = localStorage.getItem(key);
      return values.includes(value) ? value : null;
    } catch {
      return null;
    }
  },
  keep(value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The choice still holds while the page is open.
    }
  },
});

export const savedTheme = choice('ns-theme', ['light', 'dark']);
export const savedLanguage = choice('ns-lang', ['pt', 'en']);

export const systemTheme = () => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

export const chosenTheme = () => savedTheme.read() ?? systemTheme();

/** A link with ?lang=en opens the site in English. */
export const requestedLanguage = () => /[?&]lang=(pt|en)(?:&|$)/.exec(location.search)?.[1] ?? null;

export const chosenLanguage = () => requestedLanguage() ?? savedLanguage.read() ?? 'pt';
