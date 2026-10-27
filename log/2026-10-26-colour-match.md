# 2026-10-26 · colour match with konnellkelly · Claude

Site colours matched to konnellkelly v2.46 (the 유재하 '사랑하기 때문에' cover palette), and the Home "Writing" label renamed to "Blog".

- `src/styles/theme.css`: new `--album-blue` (`#4152b2`) and `--hover` (`#afb9f4`), exposed as `--color-album-blue` / `--color-hover`. `::selection` is now album blue on white text (was pale plum on ink).
- Every `hover:text-plum` / `group-hover:text-plum` (43 uses across Layout, AnchorNav, SearchModal, Home, Blog, BlogPost, Projects, ProjectCase) is now `hover:text-hover`. Plum remains for hover borders/backgrounds and the hero italic and quote bar.
- `Home.tsx`: project titles, post titles and the contact heading ("Building something where ambiguity is the hard part?…") are `text-album-blue`. Section label "Writing" → "Blog".
- `BlogPost.tsx`: "← Back to Writing" and the `Writing` back link → "Blog". The About section "Music and Writing" is unchanged on purpose.
- `npm run check` passes (15 SEO warnings, unchanged in kind).
- Known cost: `#afb9f4` hover text is ~1.9:1 on white, below AA. Accepted for parity with konnellkelly; recorded in `docs/BACKLOG.md`.
- Also this session: advised on linking the separate resume site (`seungjohan.resume`); parked in `docs/BACKLOG.md`, nothing built.
