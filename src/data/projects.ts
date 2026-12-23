// One page per featured project, at /work/<slug>/, rendered by src/pages/work/[slug].astro.
// Every statement comes from the project's own README and docs.
// Pictures: the projects' own screenshots and photos. The Iceland map is drawn by PyWorldAtlas from
// NOAA ETOPO 2022 (CC0), Natural Earth (public domain) and Beck et al. climate (CC0) data.
// The street address on the Display Hub screen was replaced with a made-up one, for privacy.
import type { ImageMetadata } from 'astro';
import iceland from '../assets/projects/pyworldatlas/iceland.png';
import fillWays from '../assets/projects/autofill/ways-to-fill.png';
import fillSave from '../assets/projects/autofill/save.png';
import hubScreen from '../assets/projects/display-hub/screen.jpg';
import paperScan from '../assets/projects/paper-file/scan.png';

export type ProjectPage = {
  slug: string;
  name: string; // must match the name in `featured` (site.ts), which supplies kind and status
  lede: string;
  pics: { src: ImageMetadata; alt: string; caption: string; narrow?: boolean }[];
  code?: { title: string; lang: 'python' | 'bash'; text: string; caption?: string };
  steps?: { title: string; items: string[] };
  glance: string[];
  decisions: { title: string; text: string }[];
  links: { label: string; href: string }[]; // the first one is the main button
  ask?: string; // private projects: an "Ask me about it" button instead of a code link
};

// The address of a project's own page, if it has one; the home and Work pages link there instead of GitHub.
export const pageFor = (name: string) => {
  const page = projectPages.find((p) => p.name === name);
  return page && `/work/${page.slug}/`;
};

// A project link and its page title share a view-transition name, so the name glides from the list into
// the page heading. A name must be unique on a page: give it to one list per page (home and Work's Featured).
export const glide = (href?: string) => {
  const slug = href?.match(/^\/work\/([a-z0-9-]+)\/$/)?.[1];
  return slug ? { class: 'glide', style: `view-transition-name: project-${slug}; view-transition-class: glide` } : {};
};

export const projectPages: ProjectPage[] = [
  {
    slug: 'pyworldatlas',
    name: 'PyWorldAtlas',
    lede: 'An offline world atlas for Python: 248 countries and territories, 200,000 places built in, statistics since 1960 and 3D maps, with zero dependencies.',
    pics: [{
      src: iceland,
      alt: 'A 3D elevation map of Iceland with Reykjavík and the river Þjórsá labeled, and an elevation color scale',
      caption: 'A 3D map of Iceland, drawn by the library from public-domain and CC0 data.',
    }],
    code: {
      title: 'A taste',
      lang: 'python',
      text: `from datetime import date
from pyworldatlas import Atlas

with Atlas() as atlas:
    print(atlas.country("Japan").travel.summary)      # Plugs A, B · 100 V, 50/60 Hz · drives on the left
    print(atlas.search_places("Everest", limit=1)[0])  # Mount Everest, mountain (NP)
    print(atlas.sun("Oslo", date(2026, 12, 21)).daylight)  # 5 h 54 min`,
      caption: 'From the README. The comments show what each line prints.',
    },
    glance: [
      '248 countries and territories, 200,000 places built in, 11 million with optional packs',
      'Zero dependencies, Python 3.10 to 3.15',
      'Built for computers with 512 MB of memory, like a Raspberry Pi Zero 2 W',
      'Latest release v0.13.3, December 2026',
    ],
    decisions: [
      { title: 'It never touches the network', text: 'Using the package makes no network requests and needs no API key. Data is downloaded only by a separate build pipeline, never at run time.' },
      { title: 'The standard library and one SQLite file', text: 'No ORM, dataframe or GIS stack. The core installs in under a minute on slow 3G.' },
      { title: 'Missing data stays missing', text: 'Every value is traced to a named source. When a source has no value, the atlas says so instead of guessing.' },
      { title: 'A small core, with optional packs', text: 'Maps, statistics and the 11 million places come as packs, each checked against a SHA-256 checksum pinned in the library.' },
    ],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/jcari-dev/pyworldatlas' },
      { label: 'PyPI', href: 'https://pypi.org/project/pyworldatlas/' },
      { label: 'Documentation', href: 'https://jcari-dev.github.io/pyworldatlas-documentation/' },
      { label: 'Try it in your browser', href: 'https://jcari-dev.github.io/pyworldatlas-documentation/playground.html' },
    ],
  },
  {
    slug: 'easy-custom-autofill',
    name: 'Easy Custom Autofill',
    lede: 'Save text you type often, then fill it into any text box with a right-click or a few keys. Everything stays in your browser.',
    pics: [
      { src: fillWays, alt: 'Store screenshot titled Two quick ways to fill anything. One: right-click a message box, open Easy Custom Autofill, pick More details, and a reply asking for a screenshot, steps and browser fills in. Two: type two commas and avail, and it becomes office hours every Tuesday from 2 to 4 PM.', caption: 'Two ways to fill: pick an entry from the right-click menu, or type a short name. A store screenshot with demo text.' },
      { src: fillSave, alt: 'Store screenshot: highlighted text on a page, a right-click menu item to save it, and a message confirming it was saved', caption: 'Saving text from any page. A store screenshot with demo text.' },
    ],
    steps: {
      title: 'How it works',
      items: [
        'Highlight text on any page, right-click and choose Save, or add entries in the extension.',
        'Right-click a text box and pick an entry. The ones you used recently are at the top.',
        'Or turn on Type to fill, then type two commas and a short name, like “,,avail”.',
        'Or open it from the toolbar and search your entries.',
      ],
    },
    glance: [
      '1,000+ users on the Chrome Web Store',
      'Collects none of the data types the store asks about',
      'Tested with Playwright on real form libraries (React Hook Form, Vue, IMask, Lexical, a web component and a cross-origin iframe), plus axe accessibility checks',
    ],
    decisions: [
      { title: 'Nothing leaves your browser', text: 'No account, no tracking, nothing sent anywhere. Entries live in the browser’s own storage, and backups are plain files you download.' },
      { title: 'Nothing runs until you use it', text: 'The fill code is added to a page only at the moment you fill. Type to fill, which has to watch what you type, is off by default.' },
      { title: 'Access to all sites is optional', text: 'It isn’t granted at install. Chrome asks only if you turn on Type to fill or fill a form embedded from another site.' },
      { title: 'Updates that don’t break it', text: 'Version 3 needs no new permissions, so Chrome doesn’t switch it off after the update, and old backups still import. It never fills password fields.' },
    ],
    links: [
      { label: 'Add to Chrome', href: 'https://chromewebstore.google.com/detail/easy-custom-autofill/ilhgjljloaeeiognllkcpcfhiegoacfm' },
      // No code link: the extension's source is not public.
    ],
  },
  {
    slug: 'display-hub',
    name: 'Display Hub',
    lede: 'A small e-ink dashboard on a Raspberry Pi, set up from a drag-and-drop web editor instead of code.',
    pics: [{
      src: hubScreen,
      alt: 'The e-ink screen, with colored wires plugged into the top. It shows a traffic alert, lane closed near an address in Boston; the weather, 32.7°F and clear; a stock, NFLX 975.23, down 0.24%; and a news headline cut off mid-word, U.S. Students Posted Dire Math Declines on an Interna, at 19:05.',
      caption: 'Four modules on a Waveshare 2.13-inch e-ink screen: traffic, weather, a stock price and a news headline. The street address on screen was changed for privacy.',
    }],
    steps: {
      title: 'How it works',
      items: [
        'One command on the Pi downloads Display Hub and starts it with Docker.',
        'Open the Pi’s address in a browser to get the editor.',
        'Drag modules onto a 2 × 4 grid and set each one up. Settings are saved on the Pi.',
        'Press Render: the Pi fetches live data, draws a black-and-white image, shows it on the screen, then puts the screen to sleep.',
      ],
    },
    code: {
      title: 'Install',
      lang: 'bash',
      text: 'curl -S https://raw.githubusercontent.com/jcari-dev/display-hub-e-ink-display-dashboard/refs/heads/main/setup.sh | bash',
      caption: 'The one command from the README. It needs Docker on the Pi first.',
    },
    glance: [
      'Modules: traffic (TomTom), news headlines (The New York Times), weather (Open-Meteo) and stocks',
      'Python and Bottle with SQLite behind a React editor, all in Docker',
      'Built December 2024 to February 2025',
    ],
    decisions: [
      { title: 'Modules, not a hard-coded screen', text: 'Each piece of data is a module, so the screen can be rearranged without touching code.' },
      { title: 'Set up from a browser', text: 'A drag-and-drop editor, so someone with no technical background can change what the screen shows.' },
      { title: 'One command to install', text: 'A setup script clones the project, points the editor at the Pi’s address and starts everything, so first-time users get going in minutes.' },
    ],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/jcari-dev/display-hub-e-ink-display-dashboard' },
    ],
  },
  {
    slug: 'paper-file',
    name: 'Paper File',
    lede: 'Put a file on one sheet of A4 and get it back years later with only a scanner, a browser and nine typed lines. The program that reads the page is printed on it.',
    pics: [{
      src: paperScan,
      narrow: true,
      alt: 'A scanned A4 sheet. The header names the file grandmas-cookbook.md and says LOCKED. Below it are a few lines of code, then a dense grid of black and white cells fills the rest of the page.',
      caption: 'A real home scan of a password-locked sheet, read back byte for byte.',
    }],
    steps: {
      title: 'How it works',
      items: [
        'Pick a file in the encoder page, wait for its green self-check, and print the sheet at 100%.',
        'Years later, scan it flat at 300 dpi.',
        'Type the nine black lines from the top of the sheet into a text file and save it as get.html.',
        'Open get.html, choose the scan, and save your file. A locked sheet asks for its password first.',
      ],
    },
    glance: [
      'About 9.7 KB on one sheet, with the reader printed on it; 9 lines (985 characters) to type',
      'Reed-Solomon error correction repairs up to 62 stained bytes in every 255',
      'Optional password: AES-256-GCM, with PBKDF2-SHA256 at 250,000 rounds',
      'On real paper: two sheets printed at home, scanned and read back exactly. Stains, folds and phone photos are tested in simulation only, where all 40 damage cases pass',
    ],
    decisions: [
      { title: 'The reader is printed on the page', text: 'A tiny typed loader reads the rest of the program from printed cells. Typing fell from 38 lines to 9, and the space went to data.' },
      { title: 'Stains are treated as known gaps', text: 'A byte known to be missing costs half as much to repair as an unknown wrong one. Marking stained cells as missing about doubled how much staining a sheet survives.' },
      { title: 'No quietly wrong files', text: 'A repair is kept only when there are 2 check bytes to spare. Otherwise it reports the damage instead of guessing.' },
      { title: 'A locked sheet prints no hash', text: 'A hash of the file would let whoever holds the sheet test password guesses offline.' },
    ],
    links: [
      { label: 'Try the live demo', href: 'https://jcari-dev.github.io/paper-file/' },
      { label: 'Code on GitHub', href: 'https://github.com/jcari-dev/paper-file' },
    ],
  },
];
