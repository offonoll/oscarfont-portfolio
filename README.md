# Oscar Font — Portfolio

Static portfolio site: plain HTML, CSS and vanilla JavaScript, no dependencies. The pages are written by one small generator script so the navigation, footer and case-study layout stay identical everywhere.

## Structure

```
build.mjs                  Generator: all page text and layout. Writes the HTML files below.
index.html                 Home
work/<project>/index.html  Case studies (theia, databook, billups, vacasa)
about/index.html           About
contact/index.html         Contact form
css/style.css              All styles (colour and type tokens at the top, light and dark themes)
js/main.js                 Line field, "Ask the portfolio" demo, theme switch, reveals, menu, audio, form
assets/img|audio           Images and podcast audio
works/…                    Old addresses; each forwards to the matching page under work/
```

Fonts (Instrument Serif, Newsreader, Geist, Geist Mono) load from Google Fonts.

## Changing content

Edit the text in `build.mjs`, then regenerate the pages:

```bash
node build.mjs
```

Do not edit the generated HTML files by hand; the next run overwrites them. `css/style.css` and `js/main.js` are edited directly.

Unfinished pages are kept out of the repository in `drafts.local.mjs`. To preview them locally:

```bash
node build.mjs --drafts
```

Run `node build.mjs` again before committing so the drafts are left out.

## Preview locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Contact form

The form sends through [Web3Forms](https://web3forms.com) (free plan). `contact/index.html` posts to
`https://api.web3forms.com/submit` with the form's access key in a hidden `access_key` field. The key is
public by design and only lets people send messages to the account's inbox; the email address itself is
never in the page. Manage the form (or rotate the key) in the Web3Forms dashboard.

A hidden `botcheck` field silently drops most bot submissions.

## Hosting on GitHub Pages (free)

GitHub Pages is free for public repositories on a free account.

1. Push this folder to a public GitHub repository.
2. In the repository: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.

All links are relative, so the site works from a sub-path or a custom domain without changes.
