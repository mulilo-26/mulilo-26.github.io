# Emmanuel Mulilo — Portfolio

Personal portfolio for **Emmanuel Mulilo**, a Computer Science student at The
Copperbelt University working across data analysis, local AI, database systems,
and networking.

**Live:** <https://mulilo-26.github.io>

The site is a static React application: no backend, database, or CMS. Content
lives in typed data files under `app/src/data/`, the interface is built with
React 19 and Tailwind 4, and a Workbox service worker makes the site installable
and usable offline.

## What the site includes

- **Home** — hero, featured case studies, skills, education facts, stats, and contact.
- **Work** — every project with a discipline filter.
- **Case studies** — problem, constraints, approach, result, retrospective, section
  navigation, and previous/next project links.
- **Résumé** — a web résumé plus the downloadable CV.
- **Theme** — light and dark palettes, persisted in `localStorage`.
- **PWA** — installable, offline shell, auto-update, and a CV download that is
  excluded from the SPA fallback.
- **SEO basics** — per-route titles and descriptions, `Person` JSON-LD, sitemap,
  `robots.txt`, and OG/Twitter tags.
- **Accessibility** — skip link, semantic landmarks, visible focus rings,
  reduced-motion support, and keyboard-safe reveal animations.
- **Typography** — self-hosted Source Sans 3 variable font, preloaded in
  `app/index.html`.

## Stack

| Layer | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind 4 with CSS design tokens |
| Routing | React Router |
| PWA | `vite-plugin-pwa` + Workbox |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/work` | All projects |
| `/work/:slug` | Project case study |
| `/resume` | Web résumé and CV download |
| `*` | Custom 404 page |

## Run locally

Requires **Node 24** and npm.

```bash
cd app
npm install
npm run dev       # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check, build, then generate `404.html`, `.nojekyll`, and `sitemap.xml` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run TypeScript project checks |
| `npm run lint` | Run oxlint |
| `npm run smoke` | Render every route server-side and assert that expected content appears |

## Project structure

```text
.
├── app/
│   ├── public/              # CV, banner, icons, OG image, fonts, robots.txt
│   ├── scripts/
│   │   ├── postbuild.mjs    # 404.html, .nojekyll, sitemap.xml
│   │   └── ssr-smoke.tsx    # route content smoke test
│   ├── src/
│   │   ├── components/      # Header, Footer, Spotlight, ProjectCover, etc.
│   │   ├── data/
│   │   │   ├── projects.ts  # projects and case studies
│   │   │   └── site.ts      # name, contact, nav, skills, education, stats
│   │   ├── lib/             # theme and page metadata hooks
│   │   ├── pages/           # Home, Work, ProjectDetail, Resume, NotFound
│   │   ├── App.tsx          # route table
│   │   ├── index.css        # design tokens, fonts, base styles, motion
│   │   └── main.tsx         # React entry point
│   ├── index.html           # static head, JSON-LD, pre-paint theme script
│   └── vite.config.ts       # Vite + PWA configuration
├── .github/workflows/deploy.yml
├── PLAN.md                  # current improvement roadmap
└── LICENSE
```

## Content and configuration

### Site details

Edit `app/src/data/site.ts` for the name, role, tagline, summary, email, location,
CV path, banner image, social links, navigation, stats, skills, and education.

The CV is served from `app/public/resume/emmanuel-mulilo-cv.pdf`. Replace that
file to update the download. If a CV is temporarily unavailable, set
`cvAvailable: false` and the UI shows a fallback message instead of a dead link.

The hero image defaults to `/banner.svg`. To use a photo, add it to
`app/public/` and change `bannerImage` in `site.ts`.

### Adding or editing a project

Projects live in `app/src/data/projects.ts`. Each entry has:

- `slug`, `title`, `subtitle`, `summary`
- `discipline`, `role`
- `year`, `timeline` — use `null` when unknown; the UI omits them
- `stack`, `metrics`
- `cover` — a path under `app/public/`, or `null` to use the generated artwork
- `links` — `live` and `repo`, each `string | null`
- `featured`, `order`
- `caseStudy` — `problem`, `constraints[]`, `approach[]`, `result`, `retrospective`

Use `null` for facts that are not known. The UI omits missing values rather than
inventing them.

After adding a project:

1. Give it a unique `slug`; the `/work/:slug` route comes from the data.
2. Set `featured` and `order` to control what appears on the home page.
3. Add a cover image if you have one, or leave `cover: null` for the SVG artwork.
4. Run `npm run build`; `scripts/postbuild.mjs` reads the slugs and adds the new
   case-study URL to `sitemap.xml`.
5. Optionally add a matching case in `scripts/ssr-smoke.tsx` so the smoke test
   covers the new route.

If a project has no cover, `ProjectCover.tsx` draws artwork based on the slug.
Add a new branch there for a new project, or supply a real cover image.

### Theme and design tokens

`app/src/index.css` is the source of truth for colour tokens, typography, and base
styles. Tokens are defined with Tailwind 4's `@theme` block and overridden under
`html.dark`.

The theme preference is stored in `localStorage` under `mulilo-theme`. The inline
script in `app/index.html` applies the saved theme before first paint to avoid a
flash.

Useful primitives:

- `.pill` — the thin, tracked, rounded action button
- `.display` — large, light headings with tight tracking
- `.art-panel` — the dark project-artwork panel used in both themes
- `.reveal` / `.reveal-up` — scroll-triggered fade and translate

Motion is disabled when `prefers-reduced-motion: reduce` is set. The reveal
component also makes content visible on keyboard focus.

### SEO and metadata

The static base tags and `Person` JSON-LD live in `app/index.html`.
`app/src/lib/usePageMeta.ts` updates the document title and description when the
route changes.

Current limitation: the canonical URL and OG/Twitter tags are still homepage-wide,
and deep links return an HTTP 404 from GitHub Pages even though the app renders.
Per-route metadata and prerendering are Priority 1 in [PLAN.md](PLAN.md).

## Build and deployment

`npm run build` runs three steps:

1. `tsc -b` — type-check the app.
2. `vite build` — build the client bundle and PWA assets into `app/dist`.
3. `node scripts/postbuild.mjs` — copy `index.html` to `404.html`, write
   `.nojekyll`, and generate `sitemap.xml` from the route table and project slugs.

Deployment is automatic: pushing to `main` triggers
`.github/workflows/deploy.yml`, which installs dependencies, builds `app/`, and
publishes `app/dist` to GitHub Pages.

- GitHub Pages **Settings → Source** must be **GitHub Actions**.
- `404.html` is what makes SPA deep links render on Pages.
- The previous HTML5 UP version is preserved at the `v1-static` tag.

## PWA behaviour

The PWA is configured in `app/vite.config.ts`:

- `registerType: 'autoUpdate'`
- Precaches JS, CSS, HTML, SVG, PNG, and WOFF2 assets.
- Caches images with `StaleWhileRevalidate`.
- Excludes `/resume/` and `*.pdf` from the navigation fallback so the CV
  downloads as a real PDF rather than an HTML file.
- Footer install button appears when the browser fires `beforeinstallprompt`.

Icons and install metadata live in `app/public/` and the manifest block in
`vite.config.ts`.

## Quality checks

Before shipping a change:

```bash
cd app
npm run typecheck
npm run lint
npm run build
npm run smoke
```

Then check:

- 320 px, 768 px, and 1440 px widths
- light and dark themes
- keyboard-only navigation
- reduced-motion mode
- CV download
- no console errors or hydration warnings

The performance, accessibility, and SEO targets are in [PLAN.md](PLAN.md).

## Current gaps

These are known and tracked in [PLAN.md](PLAN.md):

- Deep links return HTTP 404, and canonical/social metadata is still homepage-wide.
- The OG image predates the current visual design.
- Most projects have no dates, source links, or measured outcomes yet.
- The hero image appears before the name on mobile.
- Body copy is lighter than ideal at small sizes.

## License

The source code is MIT-licensed — see [LICENSE](LICENSE). The MIT licence covers
the code, not the personal content (CV, project write-ups, and photographs).

Source Sans 3 is used under the SIL Open Font License. The licence text ships at
`app/public/fonts/OFL-SourceSans3.txt`.
