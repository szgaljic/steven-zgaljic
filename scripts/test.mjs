import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {writing, feature, readPost} from './posts.mjs';
import {media, recognition} from '../content/publications.mjs';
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
    assert.ok(feed.includes('<link>' + origin + article.url + '</link>'));
  }
  for (const [,file] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g)) {
    assert.ok(existsSync('dist/assets/' + file), file);
  }
});
test('the feature and archive link to local essays and external videos', () => {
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
test('drafts cannot enter the site and invalid posts fail the build', () => {
  assert.equal(readPost('pending.md', '---\ndraft: true\n---\nNotes'), null);
  assert.throws(()=>readPost('missing.md','no metadata'));
  const fields = '---\ntitle: Test\ntopic: Sample\ndescription: Test\ndate: 2025-01-01\n---\n';
  assert.throws(()=>readPost('bad.md',fields+'# Heading'));
  assert.throws(()=>readPost('bad.md',fields.replace('01-01','02-31')+'Body'));
  assert.equal(readPost('test.md',fields+'Body').artwork, '/assets/images/pen.webp');
});
test('each published post is crawlable and shares its own local permalink and image', () => {
  const sitemap = read('sitemap.xml');
  const descriptions = new Set();
  for (const post of writing) {
    const html = read(post.url.slice(1)+'index.html');
    const url = origin + post.url;
    assert.ok(html.includes('<link rel="canonical" href="'+url+'">'));
    assert.ok(html.includes('property="og:url" content="'+url+'"'));
    assert.ok(html.includes('property="og:type" content="article"'));
    assert.ok(html.includes('property="og:image" content="'+origin+post.card+'"'));
    assert.ok(html.includes('name="twitter:image" content="'+origin+post.card+'"'));
    assert.ok(html.includes('data-copy-url="'+url+'"'));
    assert.equal(html.split(encodeURIComponent(url)).length - 1, 2);
    assert.ok(!html.includes('content="noindex"') && html.includes(post.body));
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
    const data = graph.find(o=>o['@type']==='BlogPosting');
    assert.equal(data.headline, post.title);
    assert.equal(data.mainEntityOfPage, url);
    assert.equal(data.author['@id'], graph[0]['@id']);
    assert.equal(data.datePublished, undefined);
    assert.equal(data.dateModified, undefined);
    assert.ok(graph.some(o=>o['@type']==='BreadcrumbList'));
    const card = readFileSync('dist'+post.card);
    assert.equal(card.readUInt32BE(16),1200);
    assert.equal(card.readUInt32BE(20),630);
    assert.ok(card.length < 5_000_000);
    descriptions.add(post.description);
  }
  assert.equal(descriptions.size, writing.length);
});
test('no old article destinations in pages, feeds, or the downloadable bio', () => {
  for (const path of [...pages, 'index.xml', 'sitemap.xml', pdf.slice(1)]) {
    assert.doesNotMatch(read(path), /insights\.jahnelgroup\.com/i);
  }
});

test('article dates stay in source while reading times remain visible', () => {
  const home = read('index.html');
  const archive = read('writing/index.html');
  assert.ok(home.includes('>' + feature.minutes + ' min read</span>'));
  for (const post of writing) {
    const article = read(post.url.slice(1) + 'index.html');
    assert.ok(article.includes('>' + post.minutes + ' min read</span>'));
    if (post.originalPublisher) {
      assert.ok(article.includes('First published by ' + post.originalPublisher + '.</p>'));
    }
    const published = new Date(post.date).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
    });
    for (const html of [home,archive,article]) {
      assert.doesNotMatch(html, /<time\b|article:(published|modified)_time/);
      assert.ok(!html.includes(published));
    }
  }
  assert.doesNotMatch(read('index.xml'), /<pubDate>/);
  assert.doesNotMatch(read('sitemap.xml'), /<lastmod>/);
});
