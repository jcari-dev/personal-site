// Runs after finish.mjs and before stamp-sizes.mjs. Each page carries its styles inline (one
// request per page), and Astro puts the whole stylesheet on every page that imports it. This keeps,
// on each page, only the rules whose selectors match something in that page's own HTML, so no page
// sends CSS for elements it doesn't have.
//
// Kept on purpose:
// - Classes the optional copy-button script adds after load (SAFE below). Add any new class a
//   script creates to this list, or its styles disappear.
// - At-rules (@media, @supports, @page, @view-transition, @keyframes) and their matching rules,
//   pseudo-classes (:hover, :checked, :has) and custom properties: PurgeCSS keeps these unless
//   their selector names an element, class or id the page lacks. Inside :is() it drops only the
//   missing names (`:is(h2, h3)` becomes `:is(h2)` on a page with no h3), which matches the same.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PurgeCSS } from 'purgecss';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
// Created by the copy-button script in src/layouts/Shell.astro.
const SAFE = ['code', 'copy', 'sr-only'];
const STYLE = /(<style[^>]*>)([\s\S]*?)(<\/style>)/g;

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let pages = 0, before = 0, after = 0;
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  const blocks = [...html.matchAll(STYLE)];
  if (!blocks.length) continue;
  // The page without its styles, so selectors can't match words inside the CSS itself.
  const content = html.replace(STYLE, '');
  const results = await new PurgeCSS().purge({
    content: [{ raw: content, extension: 'html' }],
    css: blocks.map(([, , css]) => ({ raw: css })),
    safelist: { standard: SAFE },
  });
  let i = 0;
  const out = html.replace(STYLE, (_, open, css, close) => {
    const kept = results[i++].css.trim();
    before += css.length;
    after += kept.length;
    return kept ? open + kept + close : '';
  });
  await writeFile(file, out);
  pages++;
}
console.log(`css: trimmed on ${pages} pages, ${(before / 1024).toFixed(1)} KB → ${(after / 1024).toFixed(1)} KB before compression`);
