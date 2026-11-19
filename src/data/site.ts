export const work = [
  { name: 'Chess Online', blurb: 'Real-time multiplayer chess with an AI opponent.', tags: ['Real-time', 'AI'] },
  { name: 'PyWorldAtlas', blurb: 'A Python package of country profiles on a compact SQLite database.', tags: ['Python', 'SQLite'] },
  { name: 'Easy Custom Autofill', blurb: 'A Chrome extension that makes repetitive form-filling fast and safe.', tags: ['Chrome extension', 'JavaScript'] },
];

// Every project from the current site. "kind"/"stack" only where the old site states it.
export const archive = [
  { name: 'Chess Online', kind: 'Web app', stack: 'Real-time, AI', status: 'Featured', blurb: 'Online chess platform with real-time multiplayer and an AI opponent.' },
  { name: 'PyWorldAtlas', kind: 'Python package', stack: 'Python, SQLite', status: 'Featured', blurb: 'Comprehensive country profiles served from an efficient SQLite database.' },
  { name: 'Easy Custom Autofill', kind: 'Browser extension', stack: 'Chrome', status: 'Featured', blurb: 'Streamlines and secures repetitive form-filling.' },
  { name: 'Messaging App', kind: 'Web app', stack: 'React, Django', status: 'Archived', blurb: 'A messaging app built with privacy in mind.' },
  { name: 'Gutenberg Semantic Search', kind: 'Data', stack: 'Python', status: 'Archived', blurb: 'Semantic search over the entire English Project Gutenberg collection, from download to cleaned corpus.' },
  { name: 'Tech Jobs Finder', kind: 'Dataset', stack: '—', status: 'Archived', blurb: '1,800 tech companies with their data and careers-page URLs.' },
  { name: 'Chinese Character Quiz', kind: 'Web app', stack: '—', status: 'Archived', blurb: 'A personal tool for practicing Chinese radicals.' },
  { name: 'Inventory Checker', kind: 'Web app', stack: 'Django', status: 'Archived', blurb: 'Emails you when an out-of-stock item is back.' },
  { name: 'Reddit Scraper + Discord Bot', kind: 'Bot', stack: 'Python, Discord', status: 'Archived', blurb: 'Saves memes from Reddit and posts them to your Discord server.' },
  { name: 'Pokémon Emerald Bot', kind: 'Desktop', stack: 'Computer vision', status: 'Archived', blurb: 'Reads the screen every few seconds to work out where you are in the game. macOS, Linux and Windows.' },
  { name: 'Camera Equation Solver', kind: 'Web app', stack: 'React, OCR', status: 'Archived', blurb: 'Point the camera at a simple equation and it solves it.' },
  { name: 'Stock Recommendations', kind: 'Web app', stack: '—', status: 'Archived', blurb: 'A stock recommendation website.' },
];

export const writing = [
  { date: '2024-10-07', title: 'Finding text across files on Windows with findstr' },
  { date: '2024-09-14', title: 'Caching a Django app with Redis' },
];

export const links = {
  linkedin: 'https://www.linkedin.com/in/jorge-cardad',
  github: 'https://github.com/jcari-dev',
};

// Experience timeline for the About page. Newest first. The section stays hidden
// until at least one entry is added, so the page never shows invented history.
// Example shape: { when: '2024 – now', what: 'Software Engineer', where: 'Company', note: 'One line of impact.' }
export const experience: { when: string; what: string; where?: string; note?: string }[] = [];

// Résumé PDF path (e.g. '/jorge-caridad-resume.pdf' in public/). Empty hides the link.
export const resume = '';

export const fmt = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
