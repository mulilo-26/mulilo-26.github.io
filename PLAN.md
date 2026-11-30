# Portfolio Improvement Plan

**Owner:** Emmanuel Mulilo
**Site:** <https://mulilo-26.github.io>
**Repo:** `mulilo-26/mulilo-26.github.io`
**Status:** Active — post-rebuild improvements
**Last updated:** 2026-11-30
**Working mode:** build-out

> This file replaces the original staged rebuild plan. The React + PWA rebuild is
> complete and live; the old plan is preserved in git history. This document now
> tracks the next round of work on the existing `app/`.

---

## 1. Purpose

The site is built, deployed, and content-complete enough to share. This plan
focuses on the gaps that still limit its usefulness:

1. Make every route a real, shareable page with correct HTTP status and metadata.
2. Make the visual identity consistent across the page, social card, and icons.
3. Put the two highest-value actions — see the work, download the CV — in front
   of visitors immediately.
4. Make the projects feel evidenced: dates, source links, and measured outcomes.
5. Fix small accessibility and responsive issues without redesigning the site.
6. Keep the build static, dependency-light, and easy to maintain.

### Current strengths to protect

- Content-driven project and site data.
- Strong case-study writing: problem → constraints → approach → result → retrospective.
- Accessible foundations: skip link, focus rings, reduced-motion handling, semantic landmarks.
- Self-hosted variable font and a small asset footprint.
- Installable PWA with an offline shell.
- Static deployment with no backend or database.

### Non-goals

- No full redesign. The current Story-inspired editorial layout stays.
- No backend, contact-form service, CMS, or database.
- No blog unless there is a real, ongoing writing habit behind it.
- No analytics until a tool and privacy stance are chosen.
- No new UI framework, state library, or animation library.
- No 3D/WebGL hero.

---

## 2. Current architecture

| Area | Location |
|---|---|
| App entry | `app/src/main.tsx` |
| Routes | `app/src/App.tsx` |
| Page components | `app/src/pages/` |
| Shared components | `app/src/components/` |
| Site metadata and navigation | `app/src/data/site.ts` |
| Projects and case studies | `app/src/data/projects.ts` |
| Design tokens and base styles | `app/src/index.css` |
| Build and PWA config | `app/vite.config.ts` |
| Post-build (404, sitemap) | `app/scripts/postbuild.mjs` |
| SSR route smoke test | `app/scripts/ssr-smoke.tsx` |
| Deployment | `.github/workflows/deploy.yml` |

Stack: React 19, Vite 8, TypeScript, Tailwind 4, React Router, and
`vite-plugin-pwa`. Static hosting on GitHub Pages.

### Architecture decisions already made

- **Path A (Vite + React SPA + PWA)** stays for now. The rebuild is complete and
  the single-runtime model is easy to maintain.
- **GitHub Pages** stays unless prerendering proves unworkable. Moving to
  Cloudflare Pages or Netlify would add rewrites but also a host migration.
- **Content lives in typed data files**, not a CMS. Adding a project should stay
  a one-file edit.
- **Prerendering is the next architectural step**, because the current SPA ships
  an empty HTML shell and every deep link returns 404 to crawlers.

---

## 3. Evidence from the live site

- `https://mulilo-26.github.io/work/air-gapped-notes` returns **HTTP 404**.
  GitHub Pages serves `404.html`, which is a copy of `index.html`, so browsers
  render the page but crawlers and social previews see a 404 and an empty shell.
- The homepage HTML is only ~3.2 KB and contains no rendered content until JS runs.
- `app/index.html` hardcodes the canonical URL as the homepage and hardcodes all
  OG/Twitter tags. `usePageMeta` updates only `<title>` and the description.
- `app/public/og.png` still uses the old green design from before the restyle.
  The favicon and app icons use a beige/terracotta palette while the current site
  is grey/black with an orange project accent.
- The hero's only action is "Get started". The CV is one navigation step away.
- On viewports below `lg`, the hero image appears before the name because of
  `order-first`.
- Body copy uses `font-weight: 300`, which is thin at 16px on a light background.
- Every project has `year: null`, `timeline: null`, and
  `links: { live: null, repo: null }`. SmartQueue has no metrics.
- Homepage stats and the Work page headline are hardcoded to three projects.
- The theme toggle uses `aria-pressed={isLight}`, which is ambiguous. The theme
  always defaults to light instead of respecting the OS preference.
- The project filter shows one project per discipline because there are only
  three projects.

---

## 4. Priority 1 — Prerender routes and make metadata per-page

**Why:** Deep links currently return 404 and every page claims to be the homepage.
This is the single biggest discoverability and sharing problem.

### Tasks

1. **Extract the route table into a shared module** (for example
   `app/src/routes.tsx`) so the browser router, the SSR smoke test, and the
   prerender script all describe the same routes.
2. **Add a prerender step to the build.** Recommended minimal approach:
   - Render each known route with `renderToString` and `MemoryRouter`, similar to
     `app/scripts/ssr-smoke.tsx`.
   - Inject the rendered HTML into a copy of the built `index.html`.
   - Write `dist/work/index.html`, `dist/resume/index.html`, and
     `dist/work/<slug>/index.html`.
   - Keep `dist/404.html` as the fallback for unknown paths.
   - Hydrate prerendered roots with `hydrateRoot`; keep `createRoot` for a missing
     or empty root so `npm run dev` still works.
   - Alternative: migrate to React Router framework mode with `prerender`. This
     is more correct long-term but a larger change; only choose it if the
     migration is explicitly wanted.
3. **Create a shared metadata function** used by both the client and prerender:
   - title
   - description
   - canonical URL
   - `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`
   - `twitter:title`, `twitter:description`, `twitter:image`
   - optional per-project preview image
4. **Update `app/src/lib/usePageMeta.ts`** to update all of the above on
   client-side navigation, not just title and description.
5. **Handle theme hydration** so prerendered HTML does not mismatch:
   - Apply the saved or system theme before first paint, as the inline script
     already does.
   - Avoid theme-dependent markup in the prerendered header. Prefer CSS-driven
     sun/moon icons and a static action label, or scope a
     `suppressHydrationWarning` to the toggle if stateful labels are kept.
6. **Update `app/scripts/postbuild.mjs`** to generate the prerendered files and a
   sitemap with `<lastmod>`.

### Acceptance criteria

- `curl -I https://mulilo-26.github.io/work/air-gapped-notes` resolves to `200`
  (a trailing-slash `301` from GitHub Pages is acceptable).
- View-source on a project page contains its title, description, canonical URL,
  and project-specific OG tags.
- LinkedIn Post Inspector and the X card validator show the correct page.
- No React hydration warnings in the console.
- Unknown paths still show the 404 page.
- `npm run build`, `npm run smoke`, and a new prerender check all pass.

### Risks / decisions

- Prerendering adds a build step and a small risk of hydration drift. The existing
  SSR smoke test makes this tractable.
- Decide between minimal prerender and a React Router framework migration.
- Decide whether GitHub Pages stays the host.

---

## 5. Priority 2 — Refresh brand and social assets

**Why:** The social card predates the current design, and the icon palette does not
match the site.

### Tasks

1. Regenerate `app/public/og.png` at 1200×630 in the current visual language.
2. Add `og:image:alt` and make the image path easy to change per route.
3. Decide the brand palette:
   - Option A: unify the favicon/app icons with the site's grey/black/orange
     palette.
   - Option B: keep the beige/terracotta mark but use it consistently as an accent
     across the site and OG card.
4. Regenerate `favicon.svg`, `icon-192.png`, `icon-512.png`, and
   `icon-maskable-512.png` if the palette changes.
5. Keep each asset reasonably small and verify maskable safe-area padding.

### Acceptance criteria

- The OG image visually matches the current site.
- Favicon, PWA icons, and OG card share one intentional palette.
- Assets are under a sensible size budget.
- Social previews render correctly on at least LinkedIn and X.

---

## 6. Priority 3 — Hero actions, mobile order, and typography

**Why:** Visitors should see the name and the two useful actions first, especially
on mobile.

### Tasks

1. In `app/src/pages/Home.tsx`:
   - Remove `order-first` from the image so the name and tagline come first on
     mobile; keep the desktop split.
   - Replace "Get started" with a specific action, for example "Read the case
     studies".
   - Add a secondary "Download CV" action when `site.cvAvailable` is true.
   - Optionally add a compact CV link in the header, but do not crowd the mobile nav.
2. In `app/src/index.css`:
   - Use `font-weight: 400` for body copy.
   - Keep `font-weight: 300` for `.display` and large headings.
   - Check the result at 320 px, 768 px, and 1440 px.
3. Verify that the hero still fits `100svh` on desktop after the text changes.

### Acceptance criteria

- At 320 px wide, the name and tagline are visible before the image.
- The CV downloads as a PDF from the hero.
- Body text is comfortable to read in both themes.
- No layout shift introduced by the image.

---

## 7. Priority 4 — Add proof and context to projects

**Why:** The case studies are good, but the site does not show dates, source code,
or measured outcomes.

### Tasks

1. In `app/src/data/projects.ts`:
   - Fill `year` and/or `timeline` for every project where the date is known.
   - Add `links.repo` and `links.live` where public.
   - For the autonomous portfolio agent, link to this repository as the artifact.
   - For private projects, add a short "source available on request" note rather
     than leaving the field silently empty. Add an optional `links.note` field if
     that is cleaner than prose.
   - Add SmartQueue metrics: latency under load before/after, throughput trade-off,
     or another measured number. Only use numbers that exist.
   - Consider adding one real cover image or architecture diagram per project;
     the drawn artwork can remain as a fallback.
2. Reframe homepage stats in `app/src/data/site.ts`:
   - Replace "01 Reverted experiment" with a stronger proof point, for example
     "0 network calls" or "3 systems measured".
   - Derive project counts from `projects.length` instead of hardcoding `03`.
3. Make the Work page headline count-aware instead of "Three systems, three
   constraints" (`app/src/pages/Work.tsx`).
4. Add a "last updated" date to the resume page and to the downloadable CV label
   ("PDF, 60 KB" or the current size).
5. Decide whether the discipline filter stays. With three projects it shows one
   result per filter; either keep it for growth or hide it until the catalogue is
   larger.

### Acceptance criteria

- Project pages show a date and a source/demo link where available.
- No hardcoded project counts remain in copy.
- SmartQueue has at least one outcome metric, or an explicit statement that the
  result was qualitative.
- Stats on the homepage are accurate and generated from data.

---

## 8. Priority 5 — Accessibility and theme polish

**Why:** These are low-risk improvements that make the site feel more polished.

### Tasks

1. **Theme toggle semantics** (`app/src/components/ThemeToggle.tsx`):
   - Prefer `role="switch"` with `aria-checked={theme === "dark"}` and a label such
     as "Dark mode"; if hydration makes stateful labels awkward, use a plain
     button with a static action label such as "Toggle colour theme" and no
     `aria-pressed`.
2. **System theme preference** (`app/src/lib/useTheme.ts`):
   - On first visit, default to `prefers-color-scheme: dark` when set.
   - Keep the explicit saved choice as the override.
   - Keep the pre-paint inline script in sync so there is no flash.
3. **Tap targets:**
   - Increase the theme toggle to at least 44×44 px on touch.
   - Check nav links and footer links for comfortable targets at 320 px.
4. **Mobile header:**
   - Test at 280–320 px. If the four nav items crowd the logo and toggle, collapse
     the nav into a menu below `sm`.
5. **Print styles:**
   - Verify the resume prints cleanly, or rely on the PDF and remove misleading
     print rules.
6. **Minor SEO:**
   - Add `og:image:alt`.
   - Add `<lastmod>` to the sitemap.
   - Consider `rel="me"` on GitHub and LinkedIn links.

### Acceptance criteria

- Axe or Lighthouse reports no new accessibility violations.
- Keyboard navigation works in both themes.
- A first-time visitor with OS dark mode gets the dark theme without a flash.
- The header fits at 320 px.

---

## 9. Priority 6 — Optional content and discovery work

Only pursue after the items above are stable.

1. **Notes / short write-ups:** a small section for technical notes such as
   "measuring bufferbloat on an LTE link" or "what fit in 8 GB of RAM". Revisit
   only if there is an ongoing writing habit.
2. **Evidence visuals:** a latency chart for SmartQueue, a simple RAG architecture
   diagram, or a sanitized agent log. These are stronger than abstract artwork.
3. **Scroll-spy** for the case-study section nav.
4. **Privacy-friendly analytics:** GoatCounter or Plausible, if the owner wants to
   know which projects recruiters open.
5. **Per-project OG images** generated from the project title and artwork.

---

## 10. Performance and quality budgets

Carried forward from the rebuild, still relevant:

| Metric | Target |
|---|---|
| LCP (mid-tier Android, 4G) | < 1.8 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| JS shipped, home | < 120 KB gzip |
| JS shipped, case study | < 30 KB gzip |
| Lighthouse (all four) | ≥ 95 |
| axe violations | 0 |
| Contrast | ≥ 4.5:1 in both themes |

Prerendering is the main lever for LCP and link previews. Avoid adding client JS
for content that can ship as HTML.

---

## 11. Suggested implementation order

1. **Foundation:** shared route table + metadata module + prerender + hydration.
2. **Assets:** OG image and icon palette.
3. **First impression:** hero actions, mobile order, body weight.
4. **Proof:** project dates, links, metrics, dynamic stats.
5. **Polish:** theme semantics, system preference, tap targets, print, sitemap.
6. **Optional:** notes, evidence visuals, analytics.

Each phase should end with:

```bash
cd app
npm run typecheck
npm run lint
npm run build
npm run smoke
```

Plus a manual check at 320 px, 768 px, and 1440 px in light and dark mode, with
reduced motion enabled, and a keyboard-only pass.

---

## 12. Open questions

1. **Prerender approach:** minimal `renderToString` prerender, or migrate to React
   Router framework mode? Recommendation: minimal prerender first.
2. **Hosting:** stay on GitHub Pages, or move to Cloudflare Pages/Netlify for
   rewrite support? Recommendation: stay, because prerendering helps SEO anyway.
3. **Brand palette:** unify the beige/terracotta icon mark with the grey/orange
   site, or keep it as a separate mark?
4. **Banner:** keep the SVG landscape, or replace it with a real photo or a
   project-specific visual? If a photo, provide the asset and alt text.
5. **Project links:** which repos are public? Can the autonomous-agent project link
   to this repository?
6. **Project dates:** what years or timelines should be shown?
7. **SmartQueue numbers:** are there recorded latency/throughput measurements, or
   should the result stay qualitative?
8. **Filter:** keep the discipline filter for future projects, or hide it until
   there are more than three?
9. **Notes section:** is there a real writing habit to justify it now?
10. **Analytics:** any preference, or leave it out for now?

---

## 13. Definition of done

- [ ] Every known route returns `200` after the expected trailing-slash redirect.
- [ ] Every route has unique title, description, canonical, and OG/Twitter tags.
- [ ] Social previews show the current design and the correct project.
- [ ] The hero puts the name, work link, and CV first on mobile and desktop.
- [ ] Every project shows a date and either a source link or an explicit privacy note.
- [ ] Homepage and Work copy no longer hardcode the number of projects.
- [ ] Theme respects the OS preference and the toggle is unambiguous to screen readers.
- [ ] `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run smoke` pass.
- [ ] The site has been checked at 320 px, 768 px, and 1440 px in both themes.
- [ ] Lighthouse categories are ≥ 95 and axe reports no violations.
