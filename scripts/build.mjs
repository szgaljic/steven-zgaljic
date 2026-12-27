import {cpSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {layout, origin, escape} from './layout.mjs';
import {home, about, archive, privacy, terms, missing, calculator, articlePage} from './pages.mjs';
import {writing} from './posts.mjs';
import {makeCard} from './cards.mjs';

const pages = [home, about, archive, privacy, terms, missing, calculator, ...writing.map(articlePage)];
rmSync('dist', {recursive: true, force: true});
mkdirSync('dist');
cpSync('assets', 'dist/assets', {recursive:true});
cpSync('CNAME','dist/CNAME');
for (const page of pages) {
  if (page.post) await makeCard(page.post);
  const base = 'dist' + page.path;
  const directory = base.endsWith('/');
  if (directory) mkdirSync(base, {recursive:true});
  writeFileSync(directory ? base + 'index.html' : base, layout(page));
}
writeFileSync('dist/robots.txt', `User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(page=>!page.noindex).map(page=>`  <url><loc>${origin}${page.path}</loc>${page.post ? `<lastmod>${page.post.updated || page.post.date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`);
writeFileSync('dist/index.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Steven Zgaljic · Writing</title>
    <link>${origin}/writing/</link>
    <atom:link href="${origin}/index.xml" rel="self" type="application/rss+xml"/>
    <description>Notes on software, AI investment and technology leadership.</description>
    ${writing.map(article => `<item>
      <title>${escape(article.title)}</title>
      <link>${origin}${article.url}</link>
      <guid>${origin}${article.url}</guid>
      <description>${escape(article.description)}</description>
      <category>${escape(article.topic)}</category>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>`);
console.log(`Built ${pages.length} pages in dist.`);
