# CLAUDE.md

Guidance for Claude Code and other contributors.

## What this is

The website for the Lydia Drake Library, a small volunteer-run library in Pembroke, MA.
Hugo, no theme, published to GitHub Pages. The goals are almost no upkeep, no hosting
cost, and edits that a volunteer can make on github.com. `README.md` is written for those
volunteers: keep it plain, and update it when a file moves.

## Rules

- **Don't invent facts** about the library: hours, rates, access, history. Leave the value
  blank and add it to "Before launch" in `README.md`.
- **Don't hardcode** hours, phone, address or email in a template. They live in `data/`.
- **No dependencies** without a strong reason: no theme, npm packages, CSS framework,
  outside fonts or trackers.
- Use `.RelPermalink` for anything the page loads. An earlier version built `http://`
  addresses, and browsers blocked its stylesheet.

## Where things are

- `data/hours.yaml`, `data/library.yaml`, `data/drawers.yaml`: facts and homepage drawers
- `content/`: three pages. History and the Pine Room keep most of their text in front matter
- `layouts/`: `home.html`, `history.html`, `pine-room.html`, and `page.html` for any plain page
- `layouts/_partials/photo.html`: every photo goes through this, for sizes and WebP
- `assets/css/site.css`, `assets/js/drawers.js`: all of the styling and script
- `assets/img/`: corrected photos. `drawer-1.jpg` to `drawer-6.jpg` are cut from a photo of
  the real card catalog, and the CSS places each label inside the brass frame. All six have
  the same framing, so a replacement must match it

The drawers are plain links that `drawers.js` turns into tabs. With JavaScript off, every
card shows.

## Building

Hugo Extended 0.164.0, pinned in `.github/workflows/hugo.yml`.

```sh
hugo server --environment preview   # marks blank details "[To confirm]"
hugo build                          # the live version, which hides blank details
```

GitHub Actions builds every branch and publishes only `main`. Warnings fail the build.

## Undecided

- Newsletter: to be handled outside Hugo, if at all
- An editing interface such as Decap CMS: left out, since volunteers can edit on github.com
