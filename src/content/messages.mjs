/** What the scripts say by themselves. Every other text is already in the page, in the two languages. */
export const messages = {
  copy: { pt: 'Copiar', en: 'Copy' },
  copied: { pt: 'Copiado', en: 'Copied' },
  emailCopied: { pt: 'E-mail copiado', en: 'Email copied' },
  phoneCopied: { pt: 'Número copiado', en: 'Number copied' },
  lightMode: { pt: 'Modo claro', en: 'Light mode' },
  darkMode: { pt: 'Modo escuro', en: 'Dark mode' },
  languageName: { pt: 'Português', en: 'English' },
  menu: 'Menu',
  close: { pt: 'Fechar', en: 'Close' },
  rendered: { pt: '// pronto', en: '// done' },
};

/** The message the contact form writes in WhatsApp. */
export const whatsappMessage = {
  pt: ({ name, subject, details }) =>
    `Olá Nuryan!${name && ` Sou ${name}.`} Gostava de falar sobre ${subject}.${details && `\n\n${details}`}`,
  en: ({ name, subject, details }) =>
    `Hi Nuryan!${name && ` I'm ${name}.`} I'd like to talk about ${subject}.${details && `\n\n${details}`}`,
};
