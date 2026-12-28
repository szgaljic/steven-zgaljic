# Steven Zgaljic

Static personal site for [stevenzgaljic.com](https://stevenzgaljic.com) on GitHub Pages. Node.js 22 or newer runs only at build time. Install the pinned build tools with `npm ci --ignore-scripts`.

- `npm test` builds and checks links, article metadata, feed, sitemap and share cards.
- `npm start` rebuilds and serves the result at [localhost](http://127.0.0.1:8080/).
- `npm run build` generates `dist/`. Only this directory is deployed. A pull request runs the checks. A push to `main` runs them again and publishes to Pages.

## Publishing with an AI assistant

One Markdown file in `content/posts/` produces one complete article. Use a short descriptive filename. For example, `technology-budgets.md` lives at `/writing/technology-budgets/`. Keep the filename stable after publication.

```markdown
---
title: "An approved headline"
date: "2026-12-27"
topic: "Software strategy"
description: "A short, specific summary of this article for search results and social previews."
draft: true
---

The opening paragraph goes here.

## First section

The article template already supplies the headline and byline.
```

- Use the author's actual text and approved publication date. Keep unapproved drafts private. The repository is public. A `draft: true` flag excludes a file from the deployed site but does not hide its source on GitHub.
- Set `draft: false` or remove that field when the article is ready for publication. The build uses `date` to order entries. Keep publication and revision dates in the source files only. Pages, share metadata, RSS and sitemap omit them.
- The optional `art` key selects an illustration by filename without the extension in `assets/images/`. Use a 3:2 WebP. The default is `pen`. The generated 1200 × 630 PNG in `dist/assets/cards/` uses the article title and illustration.
- `featured: true` pins one essay to the homepage. Clear the previous flag when changing the feature. `shortTitle` supplies a shorter homepage headline. Recent essays, related reading, archive, metadata, reading time, RSS and sitemap update automatically.
- The six migrated articles display a plain-text credit to Jahnel Group. Omit `originalPublisher` for new original writing.
- Run `npm test`, inspect the article on desktop and mobile, then open or update a pull request. After publication, share the canonical URL on LinkedIn or X. Neither the build nor the share links post automatically.

## Migration

After the new pages are live, the old publisher can redirect the corresponding source paths to the personal site. These paths are for reference only. No redirect is performed on the old host by this project.

| Former Insights path | Destination on stevenzgaljic.com |
| --- | --- |
| `/whats-your-origin-story` | `/writing/whats-your-origin-story/` |
| `/proactive-communication-a-sign-of-professional-growth` | `/writing/proactive-communication/` |
| `/hiring-in-the-age-of-ai-what-really-matters` | `/writing/hiring-in-the-age-of-ai/` |
| `/from-skeptic-to-advocate-navigating-the-ai-landscape-in-engineering` | `/writing/from-skeptic-to-advocate/` |
| `/software-is-a-depreciating-asset-why-your-software-is-never-done` | `/writing/software-is-a-depreciating-asset/` |
| `/adapting-to-change-a-c-suite-guide-to-building-resilient-teams` | `/writing/adapting-to-change/` |

## Other changes

- Edit the homepage, profile and advisory copy in `scripts/pages.mjs`. Navigation, contact details and the canonical origin are in `scripts/layout.mjs`.
- Video and company recognition links are in `content/publications.mjs`. The AI pilot calculator runs in the browser and sends no inputs to a server.
- Replace `assets/steven-zgaljic-board-bio.pdf` to update the downloadable profile. Check its article links against the current permalinks.
- The custom domain is in `CNAME`. The portrait illustration is based on Steven’s headshot. Font licenses are in `assets/fonts/`.
