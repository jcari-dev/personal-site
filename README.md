# jorgecaridad.dev

[![Deploy](https://github.com/jcari-dev/personal-site/actions/workflows/deploy.yml/badge.svg)](https://github.com/jcari-dev/personal-site/actions/workflows/deploy.yml)

The source of my personal site: projects, a build log for the chess robot I'm building, and a journal.
Live at **[jorgecaridad.dev](https://jorgecaridad.dev)**.

## What it does differently

- **Lighthouse 100** in performance, accessibility, best practices and SEO, on every page, on phone and desktop.
- **One round trip.** Every page's HTML, with its styles inlined, is under 14 KB gzip-compressed, so it is readable after the first response, even on a slow connection. The build fails if a page grows past that.
- **No JavaScript required.** Two small optional inline scripts remember your theme and add copy buttons. Everything else, including the theme picker, is HTML and CSS.
- **Built for everyone.** Semantic HTML, full keyboard use with a visible focus outline, at least 7:1 text contrast in every theme (computed from the palette at build time), light, dark and high-contrast themes, reduced motion, reflow at 400% zoom, and a black-and-grey print stylesheet.
- **Private.** No analytics, cookies, ads, third-party scripts or web fonts.
- **Locked down.** A Content Security Policy on every page: a script runs only if its SHA-256 hash is in the policy, so injected code never does.
- **Images that wait their turn.** AVIF with WebP fallback, several widths per image, and space reserved so nothing shifts. A page's main picture loads first; the rest load as you scroll.
- **Numbers that can't drift.** The size, carbon and reading-grade figures in each page's footer are measured after every build and written into the page, never typed by hand.

## Stack

[Astro](https://astro.build) (static output) with MDX, [sharp](https://sharp.pixelplumbing.com) for images, [html-validate](https://html-validate.org), and the Green Web Foundation's [CO2.js](https://www.thegreenwebfoundation.org/co2-js/). Hosted on GitHub Pages, deployed by GitHub Actions on every push to `main`.

## Running it

Requires Node.js 22 or later.

```sh
npm ci            # install exact dependency versions
npm run dev       # local dev server at http://localhost:4321
npm run build     # build, measure and check the site into dist/
npm run preview   # serve the built site
```

## How the build checks itself

`npm run build` runs four steps, and any failure stops the deploy:

1. `astro build` renders every page to static HTML, with all CSS inlined.
2. `scripts/finish.mjs` adds forwarding pages for addresses from my previous journal, section links on journal headings, and each page's Content Security Policy.
3. `scripts/stamp-sizes.mjs` measures each page (compressed size, estimated CO2 per visit, reading grade) and writes the figures into its footer and the colophon.
4. `scripts/verify.mjs` validates the HTML of every page, checks every internal link and image, checks that each page's security policy matches its scripts, and enforces the size budgets: 14 KB per page, 60 KB per image, 2 KB per inline script.

## Where things live

```text
src/
  pages/        routes: home, work, project pages, journal, about, accessibility, colophon
  content/      journal posts (MDX)
  data/         project and profile data shown across pages
  components/   figures, theme picker, spec footer
  layouts/      page shell and document head
  styles/       the design system (site.css) and journal styles (post.css)
  lib/          palette and contrast maths, journal helpers
scripts/        post-build steps: finish, measure, verify
public/         favicon, touch icon, robots.txt
```

## License

The code is released under the [MIT License](LICENSE).

The content is not: my writing (`src/content/`), photos, screenshots and renders (`src/assets/`), and the J. mark (`public/favicon.ico`, `public/apple-touch-icon.png`) are © Jorge Caridad, all rights reserved.

The Iceland map on the PyWorldAtlas page is drawn from NOAA ETOPO 2022 (CC0), Natural Earth (public domain) and Beck et al. climate data (CC0). The two 2024 journal posts first appeared on my previous journal and keep their original dates.
