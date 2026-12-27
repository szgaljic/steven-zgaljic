# Steven Zgaljic

Personal site for [stevenzgaljic.com](https://stevenzgaljic.com). The pages are static HTML, with shared templates, locally hosted fonts, and small enhancements for the menu, archive filters and calculator.

## Local development

Use Node.js 22 or newer. No packages need installing.

- `npm test` builds and checks internal links, IDs, assets, metadata, sitemap and RSS.
- `npm start` builds and serves the result on [localhost](http://127.0.0.1:8080/). Rebuild after edits with `npm run build`.
- `npm run build` creates `dist/`. Only that directory is deployed.

## Updating the site

- Edit the homepage, profile and advisory copy in `scripts/pages.mjs`. Navigation, contact and metadata are in `scripts/layout.mjs`.
- Add published articles with their original URLs and dates to `content/publications.mjs`. The archive and RSS feed use these records. Select the featured essay there and update its introduction in `scripts/pages.mjs`.
- Update the video and company recognition links in `content/publications.mjs`. The AI pilot calculator lives separately under `/tools/ai-pilot/` and uses visitor inputs only.
- Replace `assets/steven-zgaljic-board-bio.pdf` to update all bio links.

## Deployment

The GitHub Pages workflow tests pull requests. A push to `main` builds and deploys the site. The custom domain is in `CNAME` and the canonical origin is in `scripts/layout.mjs`. The previous Hugo site remains in Git history.

The portrait illustration is based on Steven’s headshot. The accompanying font licenses are in `assets/fonts/`.
