# CLAUDE.md

Guidance for Claude Code (and other contributors) working in this repository.

## Project purpose and current state

This is the source for **lydiadrakelibrary.org**, a low-traffic, mostly-static
library website. It was rebuilt from a WordPress site as a static [Hugo](https://gohugo.io/)
site deployed to GitHub Pages, to eliminate hosting cost and maintenance.

The site is intentionally simple: a handful of informational pages (home,
About, Hours, Contact, Donate). There is no regular blog/posting cadence
expected, so the theme is configured for static-page use rather than a blog.

**Newsletter signup is handled outside of Hugo** (e.g. a third-party embed or
external link) and has not been built yet. See "Open decisions" below.

All content currently in `content/` is **placeholder copy**, clearly marked
with `[PLACEHOLDER]` tags and bracketed fields like `[ADDRESS]` / `[PHONE]`.
It needs to be replaced with real library information before launch — none of
the hours, addresses, staff names, or contact details are real.

## Theme: Congo

This site uses the [Congo](https://github.com/jpanther/congo) Hugo theme,
added as a git submodule at `themes/congo`, pinned to tag `v2.14.0`.

**Why Congo:** evaluated against Congo and `hugo-universal-theme`. Congo won
on active maintenance (near-continuous commits, last release within the
current month vs. `hugo-universal-theme`'s multi-month gaps between pushes)
and on ease of customization without deep CSS work (colors/layout are mostly
config-driven via `colorScheme` and boolean toggles in `params.toml`; a
`custom.css` override file is supported for anything else). It's not a
dedicated "business template" the way `hugo-universal-theme` is, but its
`homepage.layout = "page"` mode renders the homepage as a plain Markdown
page, which suits a static informational site fine.

- Theme docs: https://jpanther.github.io/congo/docs/
- Theme's own exampleSite (useful reference for config options, shortcodes,
  and front matter): `themes/congo/exampleSite/`
- Requires **Hugo Extended >= 0.158.0** (needed for WebP image processing and
  the theme's native Tailwind CSS v4 compilation — no Node.js/npm required
  for normal use). Local dev and CI are both pinned to Hugo Extended
  **0.164.0**; keep these in sync (`.github/workflows/hugo.yml` and your
  local Hugo install).
- Upgrading the theme: `cd themes/congo && git fetch --tags && git checkout vX.Y.Z`,
  then commit the updated submodule ref from the repo root.

## Local dev commands

```sh
hugo server -D          # local dev server with drafts, http://localhost:1313
hugo                    # production build to ./public
hugo --minify            # production build, minified (what CI runs)
```

First-time clone requires initializing the submodule:

```sh
git clone --recurse-submodules <repo-url>
# or, if already cloned without submodules:
git submodule update --init --recursive
```

## Content structure

- `content/_index.md` — homepage (rendered via `homepage.layout = "page"` in
  `config/_default/params.toml`, i.e. it's just a normal Markdown page)
- `content/about.md`, `content/hours.md`, `content/contact.md`,
  `content/donate.md` — standalone pages, one file each (no section bundles
  needed since none of these have child pages)
- Navigation is **not** driven by front matter; it's explicitly defined in
  `config/_default/menus.en.toml` in a fixed order (About, Hours, Contact,
  Donate). The site title in the header already links home, so "Home" is
  intentionally omitted from the menu.

### Front matter conventions this theme expects

Congo reads standard Hugo front matter plus its own optional keys (full list
in `themes/congo/exampleSite/content/docs/front-matter/index.md`). For this
site's plain content pages, the ones actually in use are:

- `title` — page title (used in `<title>`, nav breadcrumbs if enabled, etc.)
- `description` — meta description
- Per-page overrides of `article.*` boolean toggles (e.g. `showDate`,
  `showToC`) are available but not currently used — site-wide defaults for
  these live in `config/_default/params.toml` under `[article]` / `[list]`
  and are tuned for static pages (dates, authors, reading time, etc. are all
  off, since these aren't blog posts).

### Config layout

Config is split under `config/_default/` (Congo's recommended structure)
rather than a single root `hugo.toml`:

- `hugo.toml` — core site config, `baseURL`, output/privacy settings
- `languages.en.toml` — site title, locale, copyright, meta description
- `menus.en.toml` — main nav menu
- `markup.toml` — Goldmark/markdown rendering settings required by the theme
- `params.toml` — all Congo theme parameters (color scheme, header/footer,
  homepage layout, per-type display toggles)

## Deployment flow

Push to `main` → `.github/workflows/hugo.yml` builds the site with
`hugo build --gc --minify` (Hugo Extended, submodules initialized
recursively) → publishes via `actions/upload-pages-artifact` →
`actions/deploy-pages` deploys to GitHub Pages.

The workflow follows Hugo's current official GitHub Pages Actions pattern
(see https://gohugo.io/host-and-deploy/host-on-github-pages/), trimmed of
steps this project doesn't need (no Go/Node/Dart Sass install, since there's
no `go.mod` or `package-lock.json` at the repo root and the theme's Tailwind
CSS compiles natively via Hugo Extended).

`baseURL` is overridden at build time to whatever `actions/configure-pages`
reports (`steps.pages.outputs.base_url`), so it will automatically resolve
correctly whether the site is served from the default `github.io` URL or the
custom domain, once that's configured (see below).

## What's NOT done yet (manual steps required)

These require manual action in the GitHub/Cloudflare web UIs and were
explicitly left out of this session's scope:

1. **Enable GitHub Pages via Actions** — in the repo's Settings → Pages,
   set **Source: GitHub Actions**. Until this is done, the workflow will run
   and build successfully but there's nowhere for `deploy-pages` to publish
   to.
2. **Custom domain field** — in Settings → Pages → Custom domain, enter
   `lydiadrakelibrary.org`. Note: because deployment uses a GitHub Actions
   workflow (not the legacy "deploy from a branch" method), GitHub does
   **not** need a `CNAME` file in the repo — none was added, and any such
   file would be ignored. The domain is entirely a Pages-settings concern.
3. **Cloudflare DNS records** — point the domain at GitHub Pages. Exact
   record types/targets were provided separately in the session summary
   (see chat history); this repo has no Cloudflare access and can't verify
   DNS itself.

## Open decisions / possible follow-ups

- **Decap CMS** — not implemented. Could be added later to give
  non-technical editors a web UI for editing content without touching
  Markdown/git directly. Would live under `/admin` with a `config.yml`
  pointing at this repo; doesn't require changing the current Hugo/Congo
  setup.
- **Newsletter signup** — deliberately not built. When ready, the simplest
  integration point is probably a link or embed snippet dropped into
  `content/_index.md` (and/or `content/donate.md`), or a small Congo footer
  partial override in `layouts/_partials/footer.html` if it should appear
  site-wide. No newsletter provider has been chosen.
- **Search** (`enableSearch = true` in `params.toml`) is on by default via
  Congo's built-in client-side Fuse.js search. With only 5 pages it's not
  essential — worth revisiting if it feels like overkill, or keeping if more
  content pages get added later.
