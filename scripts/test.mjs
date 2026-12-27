import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {feature, writing, media, recognition} from '../content/publications.mjs';
import {origin, pdf} from './layout.mjs';

const read = path => readFileSync('dist/' + path, 'utf8');
const pages = readdirSync('dist', {recursive:true}).filter(path => path.endsWith('.html'));
const ids = html => [...html.matchAll(/ id="([^"]+)"/g)].map(match=>match[1]);

test('domain, PDF, social preview, sitemap and RSS', () => {
  assert.equal('https://' + read('CNAME').trim(), origin);
  assert.equal(read(pdf.slice(1)).slice(0,5), '%PDF-');
  assert.ok(read('sitemap.xml').includes('<loc>' + origin + '/writing/</loc>'));
  assert.ok(read('sitemap.xml').includes('<loc>' + origin + '/tools/ai-pilot/</loc>'));
  const feed = read('index.xml');
  assert.equal(feed.match(/<item>/g).length, writing.length);
  for (const article of writing) {
    assert.ok(feed.includes('<link>' + article.url + '</link>'));
  }
  for (const [,file] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g)) {
    assert.ok(existsSync('dist/assets/' + file), file);
  }
});
test('the feature and archive link to original publications', () => {
  const archive = read('writing/index.html');
  const entries = [...writing, ...media];
  assert.equal(new Set(entries.map(e=>e.url)).size, entries.length);
  assert.equal(archive.match(/<li data-type=/g).length, entries.length);
  assert.ok(writing.includes(feature));
  assert.ok(read('index.html').includes('href="' + feature.url + '"'));
  for (const entry of entries) {
    assert.ok(archive.includes('href="' + entry.url + '"'));
  }
  for (const award of recognition) {
    assert.ok(read('index.html').includes('href="' + award.url + '"'));
  }
});

for (const page of pages) {
  test(page + ' has valid internal destinations, metadata and accessible landmarks', () => {
    const html = read(page);
    const targets = ids(html);
    assert.equal(new Set(targets).size, targets.length, 'duplicate ID');
    assert.equal(html.match(/<h1\b/g)?.length,1);
    assert.ok(targets.includes('main') && targets.includes('contact'));
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(graph['@graph'][0].name, 'Steven Zgaljic');
    const card = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
    assert.ok(existsSync('dist' + card.pathname));
    for (const img of html.matchAll(/<img [^>]+>/g)) assert.ok(img[0].includes('alt="'));
    for (const [,address] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      assert.match(address,/^(?:https:\/\/|\/|#)/);
      const url = new URL(address, origin + '/' + page);
      if (url.origin !== origin) continue;
      const file = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync('dist/' + file), address);
      if (url.hash) assert.ok(ids(read(file)).includes(url.hash.slice(1)), address);
    }
  });
}
