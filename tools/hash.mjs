import { createHash } from 'node:crypto';

const sha256 = (content, encoding) => createHash('sha256').update(content).digest(encoding);

/** The form a content security policy asks for. */
export const policyHash = (source) => `'sha256-${sha256(source, 'base64')}'`;

/** Short enough for an address (`site.css?v=1f0c9a2b`): it only has to change when the content does. */
export const version = (...contents) => sha256(Buffer.concat(contents.map(Buffer.from)), 'hex').slice(0, 8);
