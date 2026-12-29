import { site } from '../src/content/site.mjs';
import { pageAddress } from '../src/templates/head.mjs';

const entry = ({ file }) => `  <url><loc>${pageAddress(file)}</loc><lastmod>${site.updated}</lastmod></url>`;

/** The pages for search engines. */
export const sitemap = (pages) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(entry).join('\n')}
</urlset>
`;
