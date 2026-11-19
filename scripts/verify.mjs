// Runs after `astro build`. Fails the build (exit 1) if any real page has invalid HTML or a
// broken internal link, so the footer's "Valid HTML: 0 errors" and the colophon's
// "Broken links: 0" can never be false. Design explorations under /styles/ are skipped.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { HtmlValidate } from 'html-validate';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const validator = new HtmlValidate({
  extends: ['html-validate:recommended'],
  rules: {
    // Astro minifies output; these rules are about source formatting, not correctness.
    'no-trailing-whitespace': 'off',
    'attribute-boolean-style': 'off',
    'void-style': 'off',
    // Deliberate: Safari/VoiceOver drops list semantics when CSS removes the bullets
    // (list-style: none). role="list" restores them, so it isn't redundant in practice.
    'no-redundant-role': 'off',
    // Chart bars and figure widths are set with tiny inline custom properties.
    'no-inline-style': 'off',
  },
});

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'styles') yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}
const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };
async function resolves(url) {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (path === '') return true;
  const base = join(DIST, path);
  return (await exists(base)) && (await stat(base)).isFile() || (await exists(join(base, 'index.html')));
}

let htmlErrors = 0, broken = 0, pages = 0, links = 0;
for await (const file of htmlFiles(DIST)) {
  pages++;
  const name = relative(DIST, file).split(sep).join('/');
  const html = await readFile(file, 'utf8');

  const report = await validator.validateString(html, name);
  for (const r of report.results) for (const m of r.messages) {
    htmlErrors++;
    console.error(`  invalid HTML  ${name}:${m.line}:${m.column}  ${m.ruleId}: ${m.message}`);
  }

  // A build marker the stamp script failed to replace would show up as raw text on the page.
  for (const [marker] of html.matchAll(/__[A-Z][A-Z0-9_]*__/g)) {
    htmlErrors++;
    console.error(`  unstamped     ${name}  ${marker}`);
  }

  for (const [, url] of html.matchAll(/\s(?:href|src|srcset)="(\/[^"\s,]*)/g)) {
    if (url.startsWith('//')) continue;
    links++;
    if (!(await resolves(url))) { broken++; console.error(`  broken link   ${name} → ${url}`); }
  }
}

console.log(`verify: ${pages} pages · ${links} internal links · ${htmlErrors} HTML errors · ${broken} broken links`);
if (htmlErrors || broken) process.exit(1);
