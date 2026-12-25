// /llms.txt: a plain-text map of the site for AI assistants and crawlers (format: llmstxt.org).
// Built from the same data as the pages, so it can't say anything the site doesn't. No email
// address: contact is LinkedIn only.
import { getCollection } from 'astro:content';
import { featured, robot, links } from '../data/site';
import { pageFor } from '../data/projects';

export async function GET({ site }: { site: URL }) {
  const url = (path: string) => new URL(path, site).href;
  const posts = (await getCollection('journal')).sort((a, b) => +b.data.date - +a.data.date);
  const project = (p: (typeof featured)[number]) => {
    const href = pageFor(p.name) ?? p.href;
    const head = href ? `[${p.name}](${href.startsWith('/') ? url(href) : href})` : p.name;
    return `- ${head}: ${p.kind}. ${p.built}${p.proof ? ` ${p.proof}` : ''}`;
  };
  const body = [
    '# Jorge Caridad',
    '',
    '> Full-stack software engineer in Greater Boston, working in Python, Django, SQL, JavaScript and TypeScript, from the database to the browser.',
    '',
    '## Projects',
    '',
    `- [${robot.name}](${url(robot.href)}): ${robot.status}. ${robot.goal}`,
    ...featured.map(project),
    `- [All projects, year by year](${url('/work/')})`,
    '',
    '## Writing',
    '',
    ...posts.map((p) => `- [${p.data.title}](${url(`/journal/${p.id}/`)}): ${p.data.description}`),
    '',
    '## About',
    '',
    `- [About](${url('/about/')}): profile, experience and how I work`,
    `- [Accessibility](${url('/accessibility/')}): what was tested and how to report a problem`,
    `- [Colophon](${url('/colophon/')}): how the site is built, with each page's measured size`,
    `- [LinkedIn](${links.linkedin})`,
    `- [GitHub](${links.github})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
