// Runs after `astro build`. Three finishing touches on the built pages:
//
// 1. Old addresses. GitHub Pages has no redirect rules, so each address from the previous (Sphinx)
//    journal gets a tiny page that forwards to its new home. The old domain forwards here with the
//    path kept, so these paths must exist here too.
// 2. § links on journal headings. Astro 7's default Markdown processor runs no rehype plugins, so
//    the link is added here, with the same markup as src/components/Heading.astro: the heading
//    and its § link side by side in a wrapper, so the link isn't part of the heading's name.
// 3. Content Security Policy. Every page gets a <meta> policy right after its charset, allowing
//    only its own inline scripts, by hash (see csp.mjs).
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { tagFor } from './csp.mjs';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SITE = 'https://jorgecaridad.dev';

// Old path (as a file in dist) → new path.
const moved = [
  ['about me/index.html', '/about/'],
  ['projects/index.html', '/work/'],
  ['blog/index.html', '/journal/'],
  ['blog/supercharge_django_with_redis.html', '/journal/caching-django-with-redis/'],
  ['blog/supercharge_windows_search_with_findstr.html', '/journal/finding-text-with-findstr/'],
  ['contact information/index.html', '/about/'],
  ['genindex.html', '/'],
  ['search.html', '/'],
];

const page = (to) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>This page moved</title>` +
  `<meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}">` +
  `</head><body><p>This page moved to <a href="${to}">${SITE}${to}</a>.</p></body></html>\n`;

for (const [from, to] of moved) {
  const file = join(DIST, from);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(to));
}
console.log(`redirects: ${moved.length} old addresses forward to their new pages`);

// Headings inside the post body (div.prose) that have an id: h2 and h3.
const HEADING = /<(h[23])((?:\s[^>]*)?\sid="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g;
let anchored = 0;
for (const slug of await readdir(join(DIST, 'journal'), { withFileTypes: true })) {
  if (!slug.isDirectory()) continue;
  const file = join(DIST, 'journal', slug.name, 'index.html');
  const html = await readFile(file, 'utf8');
  const start = html.indexOf('class="prose"');
  if (start < 0) continue;
  const end = html.indexOf('</article>', start);
  const body = html.slice(start, end).replace(HEADING, (_, tag, attrs, id, inner) => {
    anchored++;
    return `<div class="hx hx-${tag[1]}"><${tag}${attrs}>${inner} </${tag}><a class="anchor" href="#${id}" aria-label="Link to this section">§</a></div>`;
  });
  await writeFile(file, html.slice(0, start) + body + html.slice(end));
}
console.log(`anchors: § links on ${anchored} journal headings`);

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}
const CHARSET = '<meta charset="utf-8">';
let secured = 0;
// Code is marked translate="no" here too, so a browser's translate button leaves it alone.
const CODE = /<(pre|code)(?![^>]*\stranslate=)(?=[\s>])/g;
for await (const file of htmlFiles(DIST)) {
  const html = (await readFile(file, 'utf8')).replace(CODE, '<$1 translate="no"');
  const at = html.indexOf(CHARSET);
  if (at < 0) throw new Error(`no ${CHARSET} in ${file}`);
  const end = at + CHARSET.length;
  await writeFile(file, html.slice(0, end) + tagFor(html) + html.slice(end));
  secured++;
}
console.log(`csp: a Content Security Policy on ${secured} pages`);
