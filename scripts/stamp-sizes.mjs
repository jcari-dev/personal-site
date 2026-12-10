// Runs after `astro build` and finish.mjs, before verify.mjs. For every built page it measures:
//   - size:  what a visitor downloads (the page, Brotli-compressed like the CDN serves it)
//   - CO₂:   estimated grams per visit, Sustainable Web Design model v4 (@tgwf/co2)
//   - grade: Flesch–Kincaid reading grade of the page's prose (code blocks excluded)
// and writes them into the page in place of the markers below. The colophon also gets a
// table of every page. Nothing is typed by hand.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
import { co2 } from '@tgwf/co2';

// Astro adds a scoping attribute (data-astro-cid-…) to elements in pages with scoped styles.
// Capture it so the injected rows carry it too and pick up the colophon's table styles.
const MARK_ROW = /<tr((?:\s+data-astro-cid-[\w-]+)*)><td colspan="?4"?(?:\s+data-astro-cid-[\w-]+)*>__SPEC_TABLE__<\/td><\/tr>/;
const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const swd = new co2({ model: 'swd', version: 4 });
const brotli = (s) => brotliCompressSync(Buffer.from(s), { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
const kb = (b) => `${(b / 1024).toFixed(1)} KB`;
const grams = (b) => { const g = swd.perByte(b, false); return `≈${g < 0.001 ? g.toFixed(4) : g.toFixed(3)} g`; };

function readingGrade(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [, ''])[1]
    .replace(/<(pre|script|style|figure|dl)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  const words = main.match(/[A-Za-z][A-Za-z'’-]*/g) || [];
  if (words.length < 30) return '—';
  const sentences = Math.max(1, (main.match(/[.!?](\s|$)/g) || []).length);
  const syll = (w) => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (w.length <= 3) return 1;
    w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); return Math.max(1, (w.match(/[aeiouy]{1,2}/g) || []).length); };
  const syllables = words.reduce((n, w) => n + syll(w), 0);
  const g = 0.39 * (words.length / sentences) + 11.8 * (syllables / words.length) - 15.59;
  return `Grade ${Math.max(1, Math.round(g))}`;
}

// The page's own scripts (not JSON-LD or speculation rules, which are data), Brotli-compressed
// on their own. They are inline, so this is already counted in the page size too.
const SCRIPT = /<script(?![^>]*type="(?:application\/ld\+json|speculationrules)")[^>]*>([\s\S]*?)<\/script>/g;
const jsLabel = (html) => { const code = [...html.matchAll(SCRIPT)].map((m) => m[1]).join('\n'); return code ? kb(brotli(code)) : '0 KB'; };

function stamp(html, gradeLabel) {
  // The numbers change the size by a few bytes, so measure, write, and measure again.
  let out = html;
  const js = jsLabel(html);
  for (let i = 0; i < 3; i++) {
    const size = brotli(out);
    out = html.replaceAll('__PAGE_SIZE__', kb(size)).replaceAll('__PAGE_CO2__', grams(size)).replaceAll('__PAGE_GRADE__', gradeLabel).replaceAll('__PAGE_JS__', js);
  }
  return out;
}

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const rows = [];
let colophon = null;
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('__PAGE_SIZE__')) continue;
  const name = '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, '');
  if (html.includes('__SPEC_TABLE__')) { colophon = { file, html, name }; continue; }
  const grade = readingGrade(html);
  const out = stamp(html, grade);
  await writeFile(file, out);
  const size = brotli(out);
  rows.push({ name, size, grade });
  console.log(`stamped ${kb(size).padStart(7)} ${grams(size).padStart(9)} ${grade.padStart(9)}  ${name}`);
}

if (colophon) {
  const grade = readingGrade(colophon.html);
  // Include the colophon itself, sized after the table is written.
  const m = colophon.html.match(MARK_ROW);
  if (!m) throw new Error('stamp-sizes: __SPEC_TABLE__ marker row not found in the colophon');
  const c = m[1]; // scoping attribute(s), e.g. " data-astro-cid-ijudnm3j"
  const tableFor = (list) => list.sort((a, b) => a.name.localeCompare(b.name)).map((r) =>
    `<tr${c}><th${c} scope="row"><a${c} href="${r.name}">${r.name}</a></th><td${c}>${kb(r.size)}</td><td${c}>${grams(r.size)}</td><td${c}>${r.grade}</td></tr>`).join('');
  let html = colophon.html.replace(MARK_ROW, tableFor([...rows, { name: colophon.name, size: brotli(colophon.html), grade }]));
  for (let i = 0; i < 2; i++) {
    const self = { name: colophon.name, size: brotli(stamp(html, grade)), grade };
    html = colophon.html.replace(MARK_ROW, tableFor([...rows, self]));
  }
  const out = stamp(html, grade);
  await writeFile(colophon.file, out);
  console.log(`stamped ${kb(brotli(out)).padStart(7)} ${grams(brotli(out)).padStart(9)} ${grade.padStart(9)}  ${colophon.name} (+ table of ${rows.length + 1} pages)`);
}
