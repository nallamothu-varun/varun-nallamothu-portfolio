# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Run from the `V3/` directory (the Angular project root; the parent `MyProfile2/` also contains an older `MyProfile/` sibling).

- `npm start` — dev server (`ng serve`, development config) at http://localhost:4200
- `npm run build` — production build to `dist/my-profile` (budgets: 500kb warn / 1mb error initial, 6kb warn / 10kb error per component style)
- `npm run watch` — development build in watch mode
- `npm run lint` — ESLint via `ng lint` (angular-eslint, template accessibility rules, Prettier-compatible)
- `npm run format` / `npm run format:check` — Prettier write / verify
- `npm test` — Karma/Jasmine in watch mode; single spec: `npx ng test --include='src/app/<dir>/<name>.component.spec.ts'`
- `npm run test:ci` — one headless run (`ChromeHeadlessCI`, defined in `karma.conf.js`) with a coverage summary. Needs Chrome; set `CHROME_BIN` if it isn't found.

## Architecture

Single-page Angular 16 portfolio with a dark theme, using Bootstrap 5 (CDN) and Font Awesome 6.

- **No NgModules.** `src/main.ts` calls `bootstrapApplication(AppComponent, …)` with `provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' }))`. Every component is `standalone: true` with `ChangeDetectionStrategy.OnPush` (enforced by ESLint).
- Shell: `AppComponent` renders `<app-header>`, `<main><router-outlet/></main>`, `<app-footer>`.
- Routes are in `src/app/app.routes.ts`: each page is lazy-loaded with `loadComponent` and has its own `title`; unknown URLs redirect to `''`. To add a page: create a standalone component and add a route there.
- Page content (experience, education, skills, projects, contact channels) lives as typed `readonly` data arrays in each component's `.ts` and is rendered with `*ngFor` (always with `trackBy`).
- Theming: `src/index.html` sets `data-bs-theme="dark"` and loads the Inter font. `src/styles.scss` defines the design tokens (`--gradient`, `--glass`, `--c-muted`, ...) and shared classes (`.page`, `.page-title`, `.glass-card`, `.tag`, `.gradient-text`, `.btn-gradient`, footer and navbar styles). Reuse these rather than restyling per page; anything used by more than one page belongs in `styles.scss`, not a component stylesheet.
- Logos are mostly opaque white-background images, so they are shown on fixed-size white "plates"; logos with light lettering (e.g. `cowin.svg`, `informanos-logo.svg`) need a dark plate instead.
- Styles loaded via `angular.json`: Font Awesome 6 (`@fortawesome/fontawesome-free`, local) and `styles.scss`. Bootstrap CSS/JS come from CDN tags (with SRI) in `index.html`. Angular Material, the CDK and Font Awesome 4 were removed because nothing used them; don't reintroduce them without a use.
- Images live in `src/assets/images/` (lowercase kebab-case names), referenced as `assets/images/<name>` in templates. The downloadable resume is `src/assets/Resume/Varun_FullStack_Resume.pdf` (`resumeUrl` in `resume.component.ts`).
- Everything in `src/assets` is published and publicly downloadable. Keep source photos and drafts in `_originals/` (git-ignored, not served).

## Standards

- TypeScript is `strict` with `strictTemplates`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noUnusedLocals` and `noUnusedParameters`.
- ESLint (`.eslintrc.json`) forbids `any`, requires `===`, requires OnPush, and applies template accessibility rules. Prettier (`.prettierrc.json`) owns formatting; don't hand-format.
- Icons use `fa-solid` / `fa-brands` prefixes. External links use `target="_blank" rel="noopener noreferrer"`. Images need `alt` and `width`/`height`.
- Specs test behaviour (rendered content, links, accessibility attributes), not just "should create". Keep coverage at its current level when adding components.

## Deployment

Deployed to GitHub Pages at https://nallamothu-varun.github.io/varun-nallamothu-portfolio/ by `.github/workflows/deploy-pages.yml` on every push to `main`. It runs lint, format check and tests, then builds with `--base-href /varun-nallamothu-portfolio/` (the site lives under the repo-name path), copies `index.html` to `404.html` as the SPA fallback so direct visits to `/resume` etc. work, and publishes `dist/my-profile`. Don't pass `--base-href` for local builds. Under Git Bash on Windows a leading `/` argument is also rewritten to a Windows path.
