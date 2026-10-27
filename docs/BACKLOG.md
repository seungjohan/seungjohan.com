# Backlog

Every improvement idea for this site, in one place, so nothing is lost between
sessions. **This is the tracker — when Seungjo asks for a feature, product, or
design improvement, add it here in the same turn.**

Seeded 2026-09-06 by sweeping every source of record: the seven Claude Code
session transcripts for this repo (2026-08-06 → 08-27), the two gstack design
audits, the `/autoplan` review of 2026-07-27 and its four review queues,
`PRD.md` §8, `STRATEGY.md`, and the gstack decisions log. Items were then
checked against the code on `develop` at `1bc4098`, so a status here means it
was verified, not assumed.

## How to use this

| Status | Meaning |
|---|---|
| **Open** | Agreed it's worth doing. Not started. |
| **Owner** | Only Seungjo can do it — needs a fact, a judgment, or content he has. |
| **Parked** | Deliberately not doing it *now*, with the reason recorded. Revisit freely. |
| **Blocked** | Waiting on a decision or an external fix. |
| **Done** | Shipped. Kept for a while so the trail is readable, then trimmed. |

Priority is **P1** (hurts the site today) / **P2** (real improvement) /
**P3** (nice to have). Every row carries where it came from, so a future
session can read the original context instead of re-deriving it.

---

## 1. Credibility and content

The site's own rule is *every claim must be true*. These are the places that
rule is not yet fully satisfied.

| ID | Item | P | Status | Source |
|---|---|---|---|---|
| **C-1** | **Verify, correct, or delete the six portfolio stat numbers.** `HERO_STATS` (`6` Years of Experience, `10M+` Users Impacted, `12+` Products Shipped) and `BOTTOM_STATS` (`15+` Partner Integrations, `88%` Engineering Team Retention, `5` App Stores Simultaneously) at [Projects.tsx:19-28](../src/app/pages/Projects.tsx#L19-L28). None traces to anything in `projects.ts`. Same shape as the fabricated case-study copy already deleted. An unverifiable round number sitting next to five real ones discounts all six. | P1 | **Owner** | Design review D1, 2026-07-27; still open in `next-checklist.md` §0 |
| **C-2** | **Update the project case studies.** Stated intent on 2026-08-19: "I will update contents (which is updated version of blog and projects, especially the projects) and improve my project more." Six projects live; scratchpad is `drafts/projects.md`. | P1 | **Owner** | Session `b81f4ba3`, 2026-08-19 |
| **C-3** | **Publishing cadence.** Four posts total: two dated Sep 2024, one Dec 2022, the newest Feb 2026 — seven months old. The site's pitch is the writing, so the newest post is the strongest signal on it. Scratchpad is `drafts/blog.md`. | P2 | **Owner** | Hardening review §5 ("content cadence — product decision") |
| **C-4** | **Vary image sizes inside blog posts.** All post images currently render at one size; the Substack originals mix large / medium / small, and the repo already supports `![alt \| size=small\|medium\|wide]`. Decided on 2026-08-26 to do this by hand, post by post, rather than have it inferred: *"go back to the past, I will resize one by one by myself."* | P2 | **Owner** | Session `c2133f48`, 2026-08-26 |

## 2. Design system

The 2026-08-19 audit graded the site **B+ design / A anti-slop** — the palette,
the two real typefaces, and the composition are genuinely good. Everything here
is the gap between *good* and *systematic*.

| ID | Item | P | Status | Source |
|---|---|---|---|---|
| **D-1** | **Extend the type scale above 24px.** `theme.css` tops out at `--text-2xl` = 24px, so every display size is hand-authored: **54 inline `fontSize` declarations across 23 distinct values**, including 11 separate `clamp()` display sizes. `/projects` still sets its `h1` at `clamp(2.2rem, 5.5vw, 3.8rem)` while `/about`, `/blog`, `/blog/:slug` and `/projects/:slug` all use `clamp(1.8rem, 4vw, 2.6rem)` — two rules for one role. Fix: add `--text-3xl … --text-6xl` and a `--leading-display`, then retire the inline values. *(Verified 2026-09-06: still 54.)* | P2 | **Open** | Design audit FINDING-002, 2026-08-19 |
| **D-2** | **Retire the raw Tailwind greys for the theme tokens.** **86 `text-gray-*` / `text-slate-*` usages across 9 files**, competing with `--ink` `#16161a` and `--ink-2` `#5f5f68`. This is not pedantry: `--ink` is near-neutral, Tailwind `gray-900` `#111827` is distinctly blue, so the post `h1` and the home `h1` are literally different inks. `NotFound.tsx:23` is a visible instance. *(Verified 2026-09-06: still 86.)* | P2 | **Open** | Design audit FINDING-003, 2026-08-19 |
| **D-3** | **Decide the fate of the dead token layer.** `src/styles/theme.css` ships ~140 lines of shadcn semantic tokens (`--background`, `--foreground`, `--muted-foreground`, `@theme inline` mappings) that **nothing references**. Any colour change made there has no visible effect — a real trap for a future session. Either wire the consumers up (this is D-2) or delete the layer. | P2 | **Open** | `/design-consultation` learning `theme-tokens-are-dead-code`, 2026-08-06 |
| **D-4** | **`/blog` filter row buries the posts.** Nine-to-ten tag pills wrap to two rows on desktop (first post at ~y=580) and three ragged rows on mobile (~150px above the fold). On a blog index the posts are the content and the filters are chrome. A horizontal scroll row is the conventional mobile answer — but it is a design change, so it needs a look before it is built, not an automatic fix. | P2 | **Open** | Design audit FINDING-006 + mobile audit "Not proposed", 2026-08-19/25 |
| **D-5** | **`Blog` as an `h1` is a label, not a statement** — weak next to the confident home hero, on a site whose whole pitch is the writing. Same question was already answered well once on `/projects` ("Featured case studies" → a better line). | P3 | **Open** | Design audit FINDING-006, 2026-08-19 |
| **D-6** | **Per-card tag chips on `/projects` are 26px** while the filter chips on the same page and the chips on `/blog` are 44px — inconsistent within one page. Left deliberately: they may be decorative rather than tappable, which is a design call, not a bug. | P3 | **Parked** | Mobile audit MOB-005, 2026-08-25 — owner's decision |

## 3. Features

| ID | Item | P | Status | Source |
|---|---|---|---|---|
| **F-1** | **Search only indexes blog posts.** `SearchModal.tsx` imports `POSTS` and nothing else, so the six projects are unsearchable — "fintech", "prototyping", "market research" and "leadership" all return nothing on a portfolio site. Highest-value item in this section: it makes existing content findable rather than adding new content. *(Verified 2026-09-06.)* | P2 | **Open** | Mobile audit open question, 2026-08-25 |
| **F-2** | **RSS feed** generated from the posts. Low effort — the build already walks every post folder for the sitemap. | P3 | **Open** | PRD §8 #2 |
| **F-3** | **Per-post OG images.** Today `coverImage` doubles as the social card. | P3 | **Open** | PRD §8 #5 |
| **F-4** | **Reading progress indicator** on long posts. | P3 | **Open** | PRD §8 #6 |
| **F-5** | **Dark mode.** | P3 | **Parked** | PRD §8 #4 — no signal it's wanted; the palette work has all been light-ground |
| **F-6** | **Korean `/ko/*` variant.** Blocked on one question that has never been answered: is the audience Korean or international employers? Answer that and this becomes either high value or dead. | P2 | **Blocked** | PRD §8 #3, hardening review §5 |
| **F-7** | **Custom domain.** `seungjohan.vercel.app` is production today, and `SITE_URL` is correct as written. A branding call, not an SEO one. | P3 | **Parked** | Hardening review §5 |
| **F-8** | **"Magical moments" in the blog and project views** — the one open experience item on the roadmap, still unspecified. Needs a brief before it needs code. | P3 | **Open** | `STRATEGY.md` roadmap |
| **F-9** | **Inline search bar instead of the modal.** Explicitly settled on 2026-08-25: *"I will keep the search feature the same as the past. don't change anything."* Measured cost if revisited: +68px on `/blog`, pushing the first post below the fold. Comparison preserved at `~/.gstack/projects/seungjohan-seungjohan.com/designs/design-audit-20260825/search-comparison.html`. | — | **Parked** | Session `c2133f48`, 2026-08-25 |

## 4. Build gates and tooling

This repo has no test runner by design — the gates *are* the tests, so a
missing gate is a missing test.

| ID | Item | P | Status | Source |
|---|---|---|---|---|
| **G-1** | **Add a gate for invisible prerendered content.** The blank-page-without-JS bug (`initial={{opacity:0}}` inlined into static HTML) shipped, was fixed on Home, then recurred on `/projects` and `/blog` — because `npm run check` asserts that pages prerender, never that anything in them is *visible*. ~5 lines in `check-seo.mjs` failing on inline `opacity:0` outside the carousel would have caught it both times. *(Verified 2026-09-06: no opacity check in `check-seo.mjs`. The 12 remaining `opacity:0` nodes in the built `/projects` are legitimate inactive carousel slides — each carousel does ship one visible frame.)* | P2 | **Open** | Design audit process recommendation, 2026-08-19 |
| **G-2** | **Codex CLI is broken on this machine.** The npm install pulled the `darwin-x64` vendor binary onto an arm64 Mac, so `codex exec` fails with ENOENT and every gstack review has run single-voice — including both design audits above. Fix: `npm i -g @openai/codex`. Until then, treat review findings as one opinion. | P3 | **Open** | `next-checklist.md` §7; learning `codex-binary-broken-arm64` |
| **G-3** | **Automate compound-note generation** after task completion. | P3 | **Open** | `STRATEGY.md` roadmap |

## 5. Design decisions on the record

Not tasks — the settled calls, kept because they get revisited and the
reasoning is worth more than the outcome. Rejected candidates are preserved
deliberately.

- **Accent: plum `#954c7e`.** Chosen over the blue-deep `#204173` experiment and reverted to in `1bc4098` (2026-08-25). Reasons, both raised by Seungjo: plum keeps all three album-sleeve colours in play (gold 40.9%, blue 41.6%, mauve 14.6%) where blue-only retires the mauve; and the visited-link objection doesn't apply, because links rest at `--blue` and go `--navy` when visited, so plum only ever appears on transient hover. Cost accepted: 5.81:1 contrast vs blue's 10.17:1.
- **The colour concept is 유재하's 1987 sleeve, *사랑하기 때문에*.** Standing instruction from 2026-08-18: *"the concept of the color combination in my website is that album, keep in mind."*
- **Links are blue at rest, plum on hover** — knowingly the inverse of the usual blue-link / purple-visited convention. *"That's my difference and concept of my website, so I think it'll be fine."*
- **Ink is black.** Chosen over subtle-blue and album-strength ink, 2026-08-18.
- **Background is white.** Chosen over the warmer options; the constraint behind it is blunt — *"I hate brown-ish style."*
- **Body is 19px Instrument Sans**, sized against Substack's body. The sans body is deliberate and documented in `fa388da`.
- **Body margin follows master, not the narrower proposal** — *"your proposed one is too narrow for me."*
- **Home is layout variant A** with a larger portrait and a white ground; sections ordered projects-with-explanation, then blog-with-pictures.
- **Never put `border-b` back on the sticky header.** It measured 65px with the border and 64px with the scrolled shadow, so the document changed height by 1px every time the 8px scroll threshold was crossed. Both states now draw the divider with `box-shadow`.
- **The 44px mobile hit-area idiom is `min-h-11 sm:min-h-0`** (or `py-N -my-N` for inline links) — layout-neutral, and a no-op from `sm:` up.

Preserved comparison pages, all still on disk under
`~/.gstack/projects/seungjohan-seungjohan.com/designs/`: `color-2026-08-12/`
(background, selection, link ladder, marks), `design-system-20260815/` (album
palette, mauve combinations, blue ink), `body-size-20260818/`,
`design-audit-20260825/` (colour and search comparisons).

## 6. Recently shipped

Kept short — the full trail is `docs/plans/next-checklist.md` and `CHANGELOG.md`.

- Mobile pass, 2026-08-25: search modal no longer stacks under the open menu; body scroll-locked behind the modal; 44px hit areas on project cards, post nav and share; `⌘K` hint hidden on touch; the 1px header height shift fixed.
- Type pass, 2026-08-19/21: page titles unified to Newsreader 400 at 1.15 leading on the ink token; label text lifted off the 12px floor; all seven `transition-all` uses replaced with explicit property lists *(verified 2026-09-06: 0 remaining)*.
- Credibility slice, 2026-07-27/28: fabricated case-study copy deleted from all six project pages; content moved to one-folder-per-item with the directory as the slug; real prerendered 404; accessibility baseline; `public/` 38MB → 9MB; post-deploy smoke test.

## 2026-10-26 — Match konnellkelly colours; "Writing" → "Blog"
- Source: owner request, 26 Oct 2026.
- Status: done (uncommitted). Home project titles, post titles and the contact heading are --album-blue #4152b2; hover text is --hover #afb9f4 sitewide; selection is #4152b2/white. Section label and back-links say "Blog".
- Supersedes the 25 Aug plum-hover decision; plum is still used for hover borders/backgrounds.
- Open: #afb9f4 hover text measures ~1.9:1 on white (fails AA) — accepted for parity with konnellkelly, revisit if hover feels washed out.
- Parked: resume site link (seungjohan.resume) — nav/About link plus a link back.

## 2026-10-27 — Colour roles: four colours, one job each
- Source: owner request, 27 Oct 2026 ("black for everything, two blues, purple — set clear roles").
- Status: A chosen and applied 27 Oct 2026, with one exception from the owner: filled buttons and pills (Home "My work", Blog and Projects filters) keep their current colours, navy at rest and album blue on hover. Comparison: ~/.gstack/projects/seungjohan-seungjohan.com/designs/colour-roles-20261027/index.html
- A (recommended): black = reading; album blue #4152b2 = clickable (links, buttons, title hover); pale blue #afb9f4 = never text (hover underline, selection, fills); plum #954c7e = one highlight per page, never clickable. Retires navy #2a3255 and link blue #4364a5.
- B: current state (blue titles at rest, pale-blue hover text, 6 colours in use). Rejected-if-A: hover text at 1.9:1.
- C: plum = clickable, album blue = highlight. Breaks the konnellkelly match.
