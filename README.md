# Varun Nallamothu — Portfolio

Personal portfolio built with Angular 16 (standalone components, lazy-loaded routes), Bootstrap 5 and
Font Awesome. Live site: https://nallamothu-varun.github.io/varun-nallamothu-portfolio/

## Getting started

Requires Node 18.13+ and npm 9+.

```bash
npm ci          # install exact dependencies
npm start       # dev server at http://localhost:4200
```

## Scripts

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm start`            | Development server with live reload                   |
| `npm run build`        | Production build to `dist/my-profile`                 |
| `npm run lint`         | ESLint (Angular rules, template accessibility checks) |
| `npm run format`       | Format the code with Prettier                         |
| `npm run format:check` | Verify formatting without changing files              |
| `npm test`             | Unit tests in Chrome, watch mode                      |
| `npm run test:ci`      | Unit tests once, headless, with a coverage summary    |

## Project structure

```
src/
  main.ts                     # bootstrapApplication + router setup
  index.html                  # theme, fonts, Bootstrap CDN
  styles.scss                 # design tokens and shared classes
  app/
    app.component.*           # shell: header, <router-outlet>, footer
    app.routes.ts             # lazy-loaded routes with page titles
    header/ footer/           # layout components
    landing-page/ resume/
    projects/ contact/        # one standalone component per page
  assets/
    images/                   # logos and photos (kebab-case names)
    Resume/                   # downloadable resume PDF
```

Page content (experience, projects, skills, contact channels) lives as typed, read-only data in each
component, so updating the site means editing the arrays — not the templates.

## Conventions

- Standalone components with `ChangeDetectionStrategy.OnPush`; no NgModules.
- Strict TypeScript and strict templates; data arrays are `readonly` and typed with interfaces.
- `*ngFor` always uses `trackBy`. Images have `alt` text and intrinsic `width`/`height`.
- External links use `rel="noopener noreferrer"`.
- Reuse the shared classes and tokens in `src/styles.scss` before adding new styles.
- Run `npm run lint`, `npm run format:check` and `npm run test:ci` before pushing.

## Deployment

Every push to `main` runs `.github/workflows/deploy-pages.yml`: lint, test, build with
`--base-href /varun-nallamothu-portfolio/`, then publish to GitHub Pages. `index.html` is copied to
`404.html` so direct visits to `/resume`, `/projects` and `/contact` work. Don't pass `--base-href`
for local builds.

> Everything under `src/assets` is published with the site and is publicly downloadable. Keep private
> files (original photos, drafts) outside it.
