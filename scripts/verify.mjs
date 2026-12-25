// Runs after `astro build` and stamp-sizes.mjs. Fails the build (exit 1) if any page has invalid
// HTML, a broken internal link, a missing or out-of-date Content Security Policy, or goes over its
// size budget, so the footer's "Valid HTML: 0 errors", the colophon's "Broken links: 0" and the size
// claims can never be false.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { HtmlValidate } from 'html-validate';
import { META, policyFor } from './csp.mjs';

// Budgets. Pages: 14 KB gzip-compressed (as GitHub Pages serves them), about what a server sends
// in its first round trip, so every page's text and styles arrive at once. Images under /_astro/:
// 60 KB each. Inline scripts: 2 KB each, before compression.
const KB = 1024;
const PAGE_BUDGET = 14 * KB, IMAGE_BUDGET = 60 * KB, SCRIPT_BUDGET = 2 * KB;
// Share pictures (public/share/) are fetched only by LinkedIn and other link previewers, never by visitors.
const SHARE_BUDGET = 120 * KB;
const gz = (s) => gzipSync(Buffer.from(s), { level: 9 }).length;
const SCRIPT = /<script(?![^>]*type="(?:application\/ld\+json|speculationrules)")[^>]*>([\s\S]*?)<\/script>/g;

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
    if (e.isDirectory()) yield* htmlFiles(p);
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

let htmlErrors = 0, broken = 0, cspErrors = 0, privacyErrors = 0, pages = 0, links = 0, overBudget = 0, largest = 0;
for await (const file of htmlFiles(DIST)) {
  pages++;
  const name = relative(DIST, file).split(sep).join('/');
  const html = await readFile(file, 'utf8');

  const size = gz(html), budget = PAGE_BUDGET;
  largest = Math.max(largest, size / budget);
  if (size > budget) { overBudget++; console.error(`  over budget   ${name}  ${size} B > ${budget} B (gzip)`); }
  for (const [, code] of html.matchAll(SCRIPT)) {
    const bytes = Buffer.byteLength(code);
    if (bytes > SCRIPT_BUDGET) { overBudget++; console.error(`  over budget   ${name}  inline script ${bytes} B > ${SCRIPT_BUDGET} B`); }
  }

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

  // No email address on any public page: contact is LinkedIn only (Jorge's rule).
  for (const [found] of html.matchAll(/mailto:|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
    privacyErrors++;
    console.error(`  email address ${name}  ${found}`);
  }

  // Exactly one policy, ahead of every script, allowing exactly this page's inline scripts.
  // A script changed after finish.mjs wrote the policy would otherwise be blocked in the browser.
  const policies = [...html.matchAll(META)];
  const firstScript = html.search(/<script[\s>]/);
  if (policies.length !== 1 || (firstScript >= 0 && policies[0].index > firstScript) || policies[0][1] !== policyFor(html)) {
    cspErrors++;
    console.error(`  CSP           ${name}  missing, misplaced or out of date`);
  }

  for (const [, url] of html.matchAll(/\s(?:href|src|srcset)="(\/[^"\s,]*)/g)) {
    if (url.startsWith('//')) continue;
    links++;
    if (!(await resolves(url))) { broken++; console.error(`  broken link   ${name} → ${url}`); }
  }
  // The share picture must exist on this site.
  for (const [, url] of html.matchAll(/property="og:image" content="https:\/\/jorgecaridad\.dev(\/[^"]*)"/g)) {
    links++;
    if (!(await resolves(url))) { broken++; console.error(`  broken link   ${name} → ${url} (share picture)`); }
  }
}

// Images under /_astro/ (built by astro:assets) must each stay within the image budget.
async function* assetFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* assetFiles(p);
    else if (/\.(avif|webp|png|jpe?g|gif|svg)$/i.test(e.name)) yield p;
  }
}
let images = 0;
if (await exists(join(DIST, '_astro'))) {
  for await (const file of assetFiles(join(DIST, '_astro'))) {
    images++;
    const size = (await stat(file)).size;
    if (size > IMAGE_BUDGET) { overBudget++; console.error(`  over budget   ${relative(DIST, file).split(sep).join('/')}  ${size} B > ${IMAGE_BUDGET} B`); }
  }
}
if (await exists(join(DIST, 'share'))) {
  for await (const file of assetFiles(join(DIST, 'share'))) {
    images++;
    const size = (await stat(file)).size;
    if (size > SHARE_BUDGET) { overBudget++; console.error(`  over budget   ${relative(DIST, file).split(sep).join('/')}  ${size} B > ${SHARE_BUDGET} B (share picture)`); }
  }
}

// The same email rule for the text files served beside the pages.
for (const name of ['llms.txt', 'rss.xml', 'robots.txt']) {
  if (!(await exists(join(DIST, name)))) continue;
  for (const [found] of (await readFile(join(DIST, name), 'utf8')).matchAll(/mailto:|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
    privacyErrors++;
    console.error(`  email address ${name}  ${found}`);
  }
}

console.log(`verify: ${pages} pages · ${links} internal links · ${htmlErrors} HTML errors · ${broken} broken links · ${cspErrors} CSP errors · ${privacyErrors} email addresses · ${overBudget} over budget (fullest page at ${Math.round(largest * 100)}% of its budget, ${images} images checked)`);
if (htmlErrors || broken || cspErrors || privacyErrors || overBudget) process.exit(1);
