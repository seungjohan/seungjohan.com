# Changelog

Versions are `MAJOR.MINOR.PATCH.MICRO`. `/ship` writes them — do not hand-edit
`VERSION` or `package.json`. MINOR is reserved for a big feature or design
change; SEO work, small fixes, and tooling fold into the version above them.
Entries before 1.5.1.0 were reconstructed from git history on 2026-08-09 and
tagged `v0.1.0.0` … `v1.5.0.0`.

## [1.5.1.0] - 2026-08-09

### Added

- Version tracking: a `VERSION` file, this changelog, and annotated git tags on
  every release back to the first deploy.

## [1.5.0.0] - 2026-08-07

Main page redesign, on top of the largest hardening batch the repo has had.

### Changed

- Redesigned the main page; polished the project pages.
- Blog posts and projects each moved to one folder per item, with metadata in
  frontmatter instead of a registry.
- Rewrote the PRD as product intent, added CLAUDE.md as the entry point, and
  deleted six dead documents.

### Added

- An SEO checklist and a prebuild stage that gates the build on it.
- A smoke test.

### Fixed

- Unmatched URLs serve a real 404 instead of the homepage.
- The build gates actually gate — they previously passed regardless of result.
- Accessibility: reduced motion, keyboard navigation, contrast, image weight.
- Replaced fabricated case-study copy with real project data.
- Repaired the `Blog.tsx` import broken by the content refactor.

### Removed

- The oversized-asset exemption list; the assets were re-encoded instead.
- Stock imagery.

## [1.4.0.0] - 2026-07-19

Rearchitecture. The site became fully static.

### Changed

- Every route prerenders at build time; there is no runtime server.
- Fixed hydration mismatches.

### Removed

- The admin panel and its API surface — roughly 14,900 lines.

### Fixed

- Admin API 500s caused by missing `.js` extensions on ESM imports.

## [1.3.0.0] - 2026-07-11

### Added

- An admin panel, with authentication moved server-side.

### Fixed

- Sitemap fetch error.
- Image rendering.

### Changed

- Copy on the About and Blog pages.
- Google Search Console wiring.

## [1.2.0.0] - 2026-06-03

### Added

- Detail pages for projects and blog posts.
- `react-helmet-async` for per-page document head control.
- SEO keys.

### Changed

- Design and feature updates across the projects and blog sections.
- Refreshed project imagery.

## [1.1.0.0] - 2026-05-31

First full visual redesign.

### Added

- Google Analytics, Tag Manager, and Search Console.

### Changed

- New design across the site.
- Vercel output directory set to `dist`.

### Fixed

- Sitemap error.
- README case conflict.

## [1.0.0.0] - 2026-05-26

The site goes live on Vercel — the first public deploy, with the basics, initial
SEO, and analytics groundwork in place.

## [0.1.0.0] - 2026-04-30

First prototype. Not deployed.
