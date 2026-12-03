# lighthouse

The website of UCCP Bradford Church – Cebu, at <https://uccpbradford.org/>. It is built with
[Hugo](https://gohugo.io/).

## Work on the site

```sh
hugo server
```

Then open <http://localhost:1313/>. The page reloads when a file changes.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/pages.yml`). The built files are not committed: the `public/` folder is
ignored.

The workflow uses Hugo 0.162.0. When you update Hugo on your computer, change `HUGO_VERSION`
in the workflow too.
