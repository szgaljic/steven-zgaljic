# Steven Zgaljic

Personal site for [stevenzgaljic.com](https://stevenzgaljic.com). The pages are static HTML, with shared templates, locally hosted fonts, and small enhancements for the menu, archive filters and calculator.

## Local development

Use Node.js 22 or newer. No packages need installing.

- `npm test` builds and checks internal links, IDs, assets, metadata, sitemap and RSS.
- `npm start` builds and serves the result on [localhost](http://127.0.0.1:8080/). Rebuild after edits with `npm run build`.
- `npm run build` creates `dist/`. Only that directory is deployed.

## Updating the site

- Edit the homepage, profile and advisory copy in `scripts/pages.mjs`. Navigation, contact and metadata are in `scripts/layout.mjs`.
- Add an external article or interview to `content/publications.mjs`.
- For a new board memo, add its HTML fragment at `content/<slug>.html`, put a 3:2 WebP illustration in `assets/images/` and prepend the details to `memos` in `content/publications.mjs`. The home feature, archive, RSS feed and sitemap update on build.
- Replace `assets/steven-zgaljic-board-bio.pdf` to update all bio links.

## Deployment

The GitHub Pages workflow tests pull requests. A push to `main` builds and deploys the site. The custom domain is in `CNAME` and the canonical origin is in `scripts/layout.mjs`. The previous Hugo site remains in Git history.

The portrait illustration is based on Steven’s headshot. The accompanying font licenses are in `assets/fonts/`.
