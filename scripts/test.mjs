import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {memos, writing, media} from '../content/publications.mjs';
import {origin, pdf} from './layout.mjs';

const read = path => readFileSync('dist/' + path, 'utf8');
const pages = readdirSync('dist', {recursive:true}).filter(path => path.endsWith('.html'));
const ids = html => [...html.matchAll(/ id="([^"]+)"/g)].map(match=>match[1]);

test('domain, PDF, social preview, sitemap and RSS', () => {
  assert.equal('https://' + read('CNAME').trim(), origin);
  assert.equal(read(pdf.slice(1)).slice(0,5), '%PDF-');
  for (const memo of memos) {
    const url = origin + '/writing/' + memo.slug + '/';
    assert.ok(read('sitemap.xml').includes('<loc>' + url + '</loc>'));
    assert.ok(read('index.xml').includes('<link>' + url + '</link>'));
  }
  assert.equal(new Set(memos.map(m => m.slug)).size, memos.length);
  const count = read('writing/index.html').match(/<li data-type=/g).length;
  assert.equal(count, memos.length + writing.length + media.length);
  for (const [,file] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g)) {
    assert.ok(existsSync('dist/assets/' + file), file);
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
