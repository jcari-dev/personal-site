// Runs after `astro build`. Two finishing touches on the built pages:
//
// 1. Old addresses. GitHub Pages has no redirect rules, so each address from the previous (Sphinx)
//    journal gets a tiny page that forwards to its new home. The old domain forwards here with the
//    path kept, so these paths must exist here too.
// 2. § links on journal headings. Astro 7's default Markdown processor runs no rehype plugins, so
//    the link is added here, with the same markup as src/components/Anchor.astro.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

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
    return `<${tag}${attrs}>${inner} <a class="anchor" href="#${id}" aria-label="Link to this section">§</a></${tag}>`;
  });
  await writeFile(file, html.slice(0, start) + body + html.slice(end));
}
console.log(`anchors: § links on ${anchored} journal headings`);
