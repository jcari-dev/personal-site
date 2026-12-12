// Content Security Policy for the built pages. GitHub Pages cannot send headers, so each page
// carries its policy in a <meta> tag. Scripts are allowed only by the SHA-256 hash of their exact
// text, so an injected script never runs. Styles stay 'unsafe-inline': the code highlighter colours
// tokens with style attributes, and CSS cannot run code. 'unsafe-inline' in script-src is only a
// fallback for browsers too old to know hashes: any browser that supports hashes ignores it.
// Used by finish.mjs (adds the tag) and verify.mjs (fails the build if a hash is missing).
import { createHash } from 'node:crypto';

const SCRIPT = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/g;
// Inline scripts the browser runs or acts on. JSON-LD is data, so the policy does not apply to it.
const RUNS = /^(text\/javascript|module|speculationrules)?$/;

export const inlineScriptHashes = (html) => {
  const hashes = new Set();
  for (const [, attrs = '', body] of html.matchAll(SCRIPT)) {
    if (/\ssrc=/.test(attrs)) continue;
    const type = (attrs.match(/\stype="([^"]*)"/) ?? [])[1] ?? '';
    if (!RUNS.test(type)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  return [...hashes];
};

export const policyFor = (html) => {
  const scripts = inlineScriptHashes(html);
  return [
    "default-src 'self'",
    `script-src ${scripts.length ? scripts.join(' ') + " 'unsafe-inline'" : "'none'"}`,
    "style-src 'unsafe-inline'",
    "img-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
};

export const META = /<meta http-equiv="Content-Security-Policy" content="([^"]*)">/g;
export const tagFor = (html) => `<meta http-equiv="Content-Security-Policy" content="${policyFor(html)}">`;
