# profcode101.github.io

Personal site of Tasnim Rahmatullah, written in plain HTML, CSS and vanilla
JavaScript. There's no framework and no build step: GitHub Pages serves the
repo root as-is from the `main` branch.

Live: <https://profcode101.github.io/>

## Structure

```
index.html            All page content: hero, summary, experience, case studies,
                      leadership, contact, plus meta / Open Graph / JSON-LD tags
404.html              Not-found page
assets/css/style.css  All styles; design tokens (colours, type scale) at the top
assets/js/main.js     Mobile menu, active-link highlight, copy-email, footer year
assets/img/           Favicon and social preview image
assets/resume.pdf     Resume (linked from the nav, hero area and contact section)
.nojekyll             Tells GitHub Pages to skip Jekyll processing
```

## Editing content

All content is static HTML in `index.html`, so it's indexed by search engines
and renders without layout shift.

| What | Where in `index.html` |
|------|-------|
| Headline / intro | `<section class="hero">` |
| Competency cards | `#about`: the three `<article class="card competency">` blocks |
| Jobs & education | `#experience`: each `<li class="timeline-item">` |
| Case studies | `#case-studies`: each `<article class="card case">` has a kicker, title, `badges` list, links, and a Problem / Approach / Impact `<dl>` |
| Leadership, certifications | `#leadership` |
| Email / links | `#contact` (update `data-email` on the copy button too) |

Search the file for `TODO` to find spots where a metric, year or link would
strengthen the page.

### Design tokens

At the top of `assets/css/style.css`:

- `--accent` is the single accent colour (Deep Navy `#1E3A8A`). Swap in
  Forest Slate `#0F4C5C` to change every CTA, link and marker.
- `--step-*` is the type scale, and `--measure` (68ch) is the reading width.

### Social preview

`assets/img/og-image.svg` is the share card. LinkedIn and Facebook ignore SVG,
so export it as a 1200×630 PNG (e.g. open it in a browser and screenshot, or
use Figma) and update the `og:image` / `twitter:image` tags.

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
