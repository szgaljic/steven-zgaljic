import {cpSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {layout, origin, escape} from './layout.mjs';
import {home, about, archive, privacy, terms, missing, memoPage, memoPath} from './pages.mjs';
import {memos} from '../content/publications.mjs';

const pages = [home, about, archive, privacy, terms, missing, ...memos.map(memoPage)];
rmSync('dist', {recursive: true, force: true});
mkdirSync('dist');
cpSync('assets', 'dist/assets', {recursive:true});
cpSync('CNAME','dist/CNAME');
for (const page of pages) {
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
${pages.filter(page=>!page.noindex).map(page=>`  <url><loc>${origin}${page.path}</loc></url>`).join('\n')}
</urlset>`);
writeFileSync('dist/index.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Steven Zgaljic · Board memos</title>
    <link>${origin}/writing/</link>
    <atom:link href="${origin}/index.xml" rel="self" type="application/rss+xml"/>
    <description>Notes on software, AI investment and technology leadership.</description>
    ${memos.map(memo => `<item>
      <title>${escape(memo.title)}</title>
      <link>${origin}${memoPath(memo)}</link>
      <guid>${origin}${memoPath(memo)}</guid>
      <description>${escape(memo.summary)}</description>
      <pubDate>${new Date(memo.date).toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>`);
console.log(`Built ${pages.length} pages in dist.`);
