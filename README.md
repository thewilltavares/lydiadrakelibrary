# Lydia Drake Library website

The website for the Lydia Drake Library in Pembroke, Massachusetts: [lydiadrakelibrary.org](https://lydiadrakelibrary.org).

## Making a change

You can do all of this on github.com, with no software to install.

1. Open the file from the list below.
2. Click the pencil icon, make the change, and click **Commit changes**.
3. Give it a few minutes, then refresh the website.

| To change | Edit |
|---|---|
| Opening hours, or a closure notice | `data/hours.yaml` |
| Phone, address or email | `data/library.yaml` |
| The card catalog drawers | `data/drawers.yaml` |
| Pine Room rental details | `content/the-pine-room.md` |
| The history page | `content/history.md` |
| The welcome line on the homepage | `content/_index.md` |

Keep the quotation marks and the spaces at the start of each line as they are. If something goes wrong, the site stays as it was, and GitHub shows a red X beside the change.

### Closing for a holiday or snow

In `data/hours.yaml`, change the last line, for example:

```yaml
notice: "Closed Thursday, December 24 and Friday, December 25."
```

It shows in a yellow bar on every page. Set it back to `notice: ""` afterward.

### Adding or replacing a photo

Upload it to `assets/img`, then use its file name wherever `photo:` appears. The site makes the smaller sizes itself. Use lowercase names with hyphens, such as `front-porch.jpg`.

Shoot sideways (landscape), at the largest size the camera offers, and leave some space around the subject. Drawer photos are trimmed to a 3:2 shape, and most other photos show whole.

## Running it on your own computer

Install [Hugo](https://gohugo.io/installation/) (extended, version 0.164.0), then run:

```sh
hugo server --environment preview
```

Open http://localhost:1313. Preview mode marks any missing details with "[To confirm]".

## Before launch

- [ ] Decide the opening hours and add them to `data/hours.yaml`. Until then the homepage asks people to call
- [ ] Fill in the Pine Room cost, availability, what's included, and parking and access
- [ ] Decide on programs. The site doesn't list any yet
- [ ] Decide whether to list an email address
- [ ] Have someone who knows the history read the history page. It follows the Association’s written history and Dan Murphy’s booklet “Remembering Lydia Drake”
- [ ] In the repo's Settings, under Pages, set the custom domain to `lydiadrakelibrary.org` and turn on Enforce HTTPS
