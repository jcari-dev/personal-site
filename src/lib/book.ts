import { getCollection } from 'astro:content';

export const roman = (n: number) => {
  const map: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
};

export const longDate = (d: Date) =>
  d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 230));

/** Journal entries, oldest first, each numbered like an entry in a diary. */
export async function entries() {
  const posts = (await getCollection('journal')).sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  return posts.map((p, i) => ({ ...p, n: i + 1 }));
}
