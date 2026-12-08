# profcode101.github.io

My personal portfolio, written in plain HTML, CSS and vanilla JavaScript.
There's no framework and no build step: GitHub Pages serves the repo root
as-is from the `main` branch.

Live: <https://profcode101.github.io/>

## Structure

```
index.html            Page markup: hero, about, skills, contact, meta tags
404.html              Not-found page
assets/css/style.css  All styles; theme colours are at the top
assets/js/main.js     Projects + timeline data, and site behaviour
assets/img/           Favicon, social preview image, project images
assets/resume.pdf     Your resume (add this file)
.nojekyll             Tells GitHub Pages to skip Jekyll processing
```

## Editing content

| What | Where |
|------|-------|
| Projects | `projects` array at the top of `assets/js/main.js`. Each entry has `title`, `description`, `tags`, `github`, `live` and `image`. Use the tags `ML`, `DevOps` or `Web` so the filter buttons pick them up. Set `github` or `live` to `""` to hide that link. |
| Experience & education | `timeline` array in `assets/js/main.js`. `type` is `"experience"` or `"education"`. |
| Skills | The `<ul class="chips">` lists in the Skills section of `index.html`. |
| About / hero text | Edit the text in `index.html`. |
| Resume | Put your PDF at `assets/resume.pdf`. |
| Accent colour | `--accent` / `--accent-strong` in `assets/css/style.css` (one set for dark, one for light). |
| Social preview | `assets/img/og-image.svg`. Some platforms (LinkedIn, Facebook) ignore SVG, so for best results export a 1200×630 PNG and update the `og:image` / `twitter:image` tags. |

### Placeholders to find and replace

- `YOUR_EMAIL`: your email address (used in `index.html`)
- `YOUR_LINKEDIN_URL`: the full URL of your LinkedIn profile (used in `index.html`)
- `PLACEHOLDER` and `20XX`: sample project descriptions and dates in `assets/js/main.js`

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

The 404 page uses root-relative paths (`/assets/...`), so preview it at
`http://localhost:8000/404.html` with the server started from the repo root.

## Deploy

Push to `main`. Under **Settings → Pages**, set the source to *Deploy from a
branch*, with branch `main` and folder `/ (root)`.
