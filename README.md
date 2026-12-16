# Oscar Font — Portfolio

Static rebuild of the portfolio that used to live on Framer. Plain HTML, CSS and a little vanilla JavaScript — no build step, no dependencies.

## Structure

```
index.html                 Home
works/index.html           All works
works/<project>/index.html Case studies (theia, databook, billups, vacasa)
about/index.html           About
contact/index.html         Contact form
assets/css/style.css       All styles (design tokens at the top)
assets/js/main.js          Mobile menu, audio player, contact form
assets/img|fonts|audio     Images, self-hosted fonts, podcast audio
```

Breakpoints match the original: desktop ≥ 1200px, tablet 810–1199px, phone ≤ 809px.

The navigation and footer are repeated in each HTML file, so a change to either has to be made in all eight pages.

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
