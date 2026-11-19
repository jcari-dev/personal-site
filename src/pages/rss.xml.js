import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('journal')).sort((a, b) => b.data.date - a.data.date);
  return rss({
    title: 'Jorge Caridad: Journal',
    description: 'What Jorge Caridad built, and what he learned building it.',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/journal/${p.id}/`,
    })),
  });
}
