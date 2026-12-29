import { html } from '../templates/html.mjs';
import { sprite } from '../templates/icon.mjs';

/** An address the way it is read on paper: "github.com/name". */
export const shortAddress = (address) => address.replace(/^https:\/\/(?:www\.)?/, '').replace(/\/$/, '');

/** Something made from the same content that is not a page of the site. Its style is the file with the same name, here. */
export const printed = ({ name, language, title, kind = name, content }) => html`
<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<title>${title}</title>
<link rel="stylesheet" href="src/print/${name}.css">
</head>
<body class="${kind}">
${sprite(content)}
${content}
</body>
</html>
`;
