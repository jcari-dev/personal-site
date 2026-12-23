// Project data for the home and Work pages. Facts come from each project's own README,
// benchmarks or store listing. Only public projects get an `href`; `status` is shown as written.
export type Project = {
  name: string; kind: string; status: string;
  problem: string; built: string; proof?: string; href?: string;
  // One plain fact shown beside the project as it scrolls into view.
  note?: string;
};

// Featured on the home and Work pages, in this order.
export const featured: Project[] = [
  // Figures from the castmod README's "The numbers, good and bad" table (github.com/jcari-dev/castmod), 2026-12-13.
  {
    name: 'castmod (Chat Analysis & Safety Triage)', kind: 'npm package · TypeScript', status: 'Open source · on npm · live demo',
    problem: 'Paying an AI, or a moderator’s time, to look at every chat message, when most of them are plainly fine.',
    built: 'A first check that gives every message one answer, allow, escalate or block, in about a microsecond, right where the app runs. It sees through disguised words, and only the hard cases go on to the AI or the moderators.',
    proof: '0 of 402,578 real YouTube chat messages blocked. 53× fewer AI calls on a synthetic stream. 5.78 million messages a second on one core.',
    href: 'https://github.com/jcari-dev/castmod',
    note: 'Version 0.2.0 on npm, with zero runtime dependencies.',
  },
  {
    name: 'PyWorldAtlas', kind: 'Python package', status: 'Published · v0.13.3',
    problem: 'Getting reliable geography data in Python without a network connection or an outside API.',
    // Places ship in a packed file that is loaded into SQLite on first search.
    built: 'An offline library of 49 fully typed, immutable models over bundled data, with checksums published for every release.',
    proof: '248 country and territory profiles and 200,000 places built in. No required dependencies, Python 3.10 to 3.15.',
    href: 'https://github.com/jcari-dev/pyworldatlas',
    note: 'Version 0.13.3 on PyPI. Works with no network connection.',
  },
  {
    name: 'Easy Custom Autofill', kind: 'Chrome extension · JavaScript', status: 'Published on the Chrome Web Store',
    problem: 'Typing the same text into forms over and over.',
    built: 'Save snippets once, then fill any field from the right-click menu or a few keys. Everything stays on the device; no user data is collected.',
    proof: '1,000+ users, found organically.',
    href: 'https://chromewebstore.google.com/detail/easy-custom-autofill/ilhgjljloaeeiognllkcpcfhiegoacfm',
    note: '1,000+ users on the Chrome Web Store.',
  },
  // Figures from the Paper File README.
  {
    name: 'Paper File', kind: 'Browser tool · JavaScript', status: 'Open source · live demo',
    problem: 'Keeping a file readable for years on paper, with no app or service needed to get it back.',
    built: 'A browser tool that prints a file on one A4 sheet, protected by Reed-Solomon error correction with an optional password, and reads it back from a scan. The page carries its own decoder: you type 9 printed lines and they load the rest.',
    proof: 'About 9.7 KB per sheet. In simulation it survives a stain covering 16% of the grid. Read back exactly from a home print and scan.',
    href: 'https://github.com/jcari-dev/paper-file',
    note: 'Read back exactly from a home print and scan.',
  },
  {
    name: 'Display Hub', kind: 'Python · React · Raspberry Pi', status: 'Finished',
    problem: 'E-ink dashboards usually have their content hard-coded.',
    built: 'A Python/Bottle REST backend and a React drag-and-drop editor that render live data on Raspberry Pi e-ink displays, packaged with Docker and a one-command installer.',
    href: 'https://github.com/jcari-dev/display-hub-e-ink-display-dashboard',
    note: 'Installs on a Raspberry Pi with one command.',
  },
];

// Checkmate Claw, the robot: the lead project, with its own page. The main program isn't written
// yet, so the site states the goal and the progress, never that it plays.
export const robot = {
  name: 'Checkmate Claw',
  href: '/work/checkmate-claw/',
  status: 'In progress',
  started: 'Nov 2026',
  goal: 'Two people play chess online, and a claw-machine robot will make each of their moves on a real board, on a livestream. No one touches the board.',
  log: [
    { date: '2026-11-23', text: 'Wrote SKR Control, a Python desktop app that drives all four motors from the SKR Pico motor board.', pic: 'app' },
    { date: '2026-11-20', text: 'Claw v0.3: a servo turns one gear between two racks, so two hook fingers close on a piece’s neck. Modeled in Python as printable parts.', pic: 'claw' },
    { date: '2026-11-15', text: 'Chose an XY gantry over a robot arm: every square gets the same accuracy, and each square is just an X and a Y.' },
    { date: '2026-11-15', text: 'Sensor board v0.2.1: a pull-down resistor so a broken sensor reads zero. Made printable test pieces for finding the right magnet depth.' },
    { date: '2026-11-11', text: 'Designed my first circuit board, the sensor board, in KiCad, and got a factory quote: $17.20 for 10 bare boards.' },
  ] as { date: string; text: string; pic?: 'app' | 'claw' }[],
};

// The Work page timeline: finished, published and retired work, by the year it started.
// `years` = repository created – last pushed. Prototypes and design-only ideas are left out.
export type Entry = { name: string; years: string; status: string; kind: string; blurb: string; href?: string };
export const timeline: { year: string; entries: Entry[] }[] = [
  { year: '2026', entries: [
    // Throughput measured over 10 runs on one desktop CPU core (the castmod README).
    { name: 'castmod (Chat Analysis & Safety Triage)', years: '2026', status: 'Open source · npm', kind: 'TypeScript · Node.js', href: 'https://github.com/jcari-dev/castmod',
      blurb: 'A chat-moderation check that runs before an AI moderator: 5.8 million messages a second on one core.' },
    { name: 'Checkmate Claw', years: '2026', status: 'In progress', kind: 'Robot · Python · Raspberry Pi', href: '/work/checkmate-claw/',
      blurb: 'A claw-machine robot that will make every move of an online chess game on a real board, on a livestream.' },
    { name: 'Paper File', years: '2026', status: 'Open source', kind: 'Browser tool · JavaScript', href: 'https://github.com/jcari-dev/paper-file',
      blurb: 'A file on one sheet of paper, read back from a scan by a decoder printed on the page.' },
    // Not public yet: add the link once the repository is published.
    { name: 'What Your Browser Told Me', years: '2026', status: 'Finished · not yet public', kind: 'Web page · JavaScript',
      blurb: 'A receipt of everything your browser tells every site, worked out on your own device.' },
    { name: 'Cues', years: '2026', status: 'Open source', kind: 'Java · Spring Boot · PostgreSQL', href: 'https://github.com/jcari-dev/cues-app',
      blurb: 'Links each click in a tagged flow to the server’s response, so support can check “I clicked cancel and you still charged me.”' },
  ] },
  { year: '2025', entries: [
    { name: 'Code Refresh Labs', years: '2025', status: 'Live', kind: 'React · TypeScript', href: 'https://coderefresh.dev/',
      blurb: 'Short daily coding warm-ups in Python, JavaScript, TypeScript and SQL, run right in the browser.' },
  ] },
  { year: '2024', entries: [
    { name: 'Display Hub', years: '2024 – 2025', status: 'Finished', kind: 'Python · React · Raspberry Pi', href: 'https://github.com/jcari-dev/display-hub-e-ink-display-dashboard',
      blurb: 'Live data on e-ink displays, laid out in a drag-and-drop editor.' },
    { name: 'PyWorldAtlas', years: '2024 – 2026', status: 'Published', kind: 'Python package', href: 'https://github.com/jcari-dev/pyworldatlas',
      blurb: 'Offline geography data for Python: 248 countries and territories, 200,000 places.' },
    { name: 'Easy Custom Autofill', years: '2024 – 2026', status: 'Published', kind: 'Chrome extension', href: 'https://chromewebstore.google.com/detail/easy-custom-autofill/ilhgjljloaeeiognllkcpcfhiegoacfm',
      blurb: 'Fill any form field from saved snippets. 1,000+ users.' },
    { name: 'Online Chess', years: '2024 – 2026', status: 'Retired', kind: 'React · Django · Redis', href: 'https://github.com/jcari-dev/chess-react',
      blurb: 'Real-time multiplayer chess in the browser, with an engine-backed AI opponent.' },
  ] },
  { year: '2023', entries: [
    { name: 'Private messaging app', years: '2023', status: 'Retired', kind: 'React · Django',
      blurb: 'A messaging app built with privacy in mind.' },
    { name: 'Chinese radical quiz', years: '2023', status: 'Retired', kind: 'Web page',
      blurb: 'A personal tool for practicing Chinese radicals.' },
  ] },
  { year: '2022', entries: [
    { name: 'Screen-reading game bot', years: '2022', status: 'Retired', kind: 'Python · computer vision',
      blurb: 'Read the screen every few seconds to work out where the player was in a game.' },
  ] },
  { year: '2021', entries: [
    { name: 'Camera equation solver', years: '2021 – 2022', status: 'Retired', kind: 'React · OCR',
      blurb: 'Point the camera at a simple equation and it solves it.' },
    { name: 'Inventory checker', years: '2021 – 2022', status: 'Retired', kind: 'Python · Django',
      blurb: 'Emailed you when an out-of-stock item came back.' },
    { name: 'Reddit-to-Discord bot', years: '2021 – 2022', status: 'Retired', kind: 'JavaScript',
      blurb: 'Saved posts from Reddit and shared them to a Discord server.' },
    { name: 'General Assembly bootcamp', years: '2021', status: 'Certificate', kind: '420 hours',
      blurb: 'Software Engineering, March to August 2021.' },
  ] },
];

// Frozen copy of the old featured list, only for the design explorations in /styles/
// (excluded from the sitemap and robots). Real pages use `featured` above.
export const work = [
  { name: 'Chess Online', blurb: 'Real-time multiplayer chess with an AI opponent.', tags: ['Real-time', 'AI'] },
  { name: 'PyWorldAtlas', blurb: 'A Python package of country profiles on a compact SQLite database.', tags: ['Python', 'SQLite'] },
  { name: 'Easy Custom Autofill', blurb: 'A Chrome extension that makes repetitive form-filling fast and safe.', tags: ['Chrome extension', 'JavaScript'] },
];

// Every project from the original site. "kind"/"stack" only where the old site states it.
// `status` is the old site's grouping (the /styles/ explorations read it).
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

// Shown at the top of the home page and after the project lists on the home and Work pages.
// One wording for every spot, kept here.
export const privateWork = {
  text: 'The projects here are the public ones.',
  claim: 'I build a lot more in private.', // bold in the line at the top of the home page
  ask: 'Ask me about it on LinkedIn',
};

// The "Built for everyone" tags on the home page. Each claim is checked by the build or by a
// Lighthouse and accessibility run on every page, and each links to where it is explained.
export const builtFor = [
  { label: 'Lighthouse 100', href: '/colophon/#checked' },
  { label: 'Screen readers', href: '/accessibility/' },
  { label: 'Keyboard', href: '/accessibility/' },
  { label: '7:1 contrast', href: '/colophon/#accessible' },
  { label: 'Dark mode', href: '/accessibility/' },
  { label: 'Print', href: '/colophon/#printable' },
  { label: 'Works without JavaScript', href: '/colophon/#fast' },
  { label: '0 trackers', href: '/colophon/#private' },
  { label: 'Fast on slow connections', href: '/colophon/#fast' },
];

export const links = {
  linkedin: 'https://www.linkedin.com/in/jorge-caridad',
  github: 'https://github.com/jcari-dev',
  // Public contact address.
};

// Experience for the About page, newest first. The section is hidden while the list is empty.
export const experience: { when: string; what: string; where?: string; before?: string; note?: string }[] = [
  { when: 'Jan 2026 – now', what: 'Associate Banker I', where: 'TD Bank, Greater Boston, MA', before: 'Teller I, Jan – Aug 2026',
    note: 'I resolve customers’ account and transaction issues in English and Spanish, under strict security and compliance rules. I also volunteer as a financial educator at community events.' },
  { when: 'Mar 2022 – Nov 2023', what: 'Database Software Engineer', where: 'Ambri Inc., Marlborough, MA',
    note: 'Built internal Django and MySQL tools used daily by 100+ staff. Ported 6,000+ lines of R to Python, cutting a 23-hour run to under 2 hours, and reworked seven MySQL databases (~3 TB) for up to 70% faster reports. Worked through 300+ GitHub issues.' },
];

export const education = [
  { when: '2021', what: 'Certificate in Software Engineering', where: 'General Assembly', note: '420 hours, March to August 2021.' },
  { when: '2022 – 2025', what: 'Certifications', where: 'HackerRank', note: 'Software Engineer, SQL, JavaScript, Python and REST API.' },
];

// Résumé PDF path (e.g. '/jorge-caridad-resume.pdf' in public/). Empty hides the link.
export const resume = '';
