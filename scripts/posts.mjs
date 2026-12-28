import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {parse} from 'yaml';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({html:false});
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;

export function readPost(file, source) {
  const fail = problem => { throw new Error(file + ': ' + problem); };
  const slug = file.replace(/\.md$/, '');
  if (!slugPattern.test(slug)) fail('Use a lowercase hyphenated filename.');
  const match = source.replaceAll('\r\n','\n').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/);
  if (!match) fail('Expected YAML metadata between --- lines.');
  const meta = parse(match[1], {maxAliasCount:0});
  if (meta?.draft === true) return null;
  for (const key of ['title','date','description','topic']) {
    if (typeof meta?.[key] !== 'string' || !meta[key].trim()) fail('Missing ' + key);
  }
  for (const key of ['draft','featured']) {
    if (key in meta && typeof meta[key] !== 'boolean') fail(key + ' should be true or false.');
  }
  if (!validDate(meta.date) || ('updated' in meta && (!validDate(meta.updated) || meta.updated < meta.date))) {
    fail('Check the publication and update dates. Use YYYY-MM-DD.');
  }
  const art = meta.art ?? 'pen';
  if (!slugPattern.test(art) || !existsSync('assets/images/' + art + '.webp')) fail('Invalid art filename');
  const tokens = md.parse(match[2].trim(), {});
  const headings = [];
  const plainText = [];
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open') {
      if (token.tag === 'h1') fail('The article template already supplies the headline.');
      if (token.tag === 'h2') {
        const id = slug + '-section-' + (headings.length + 1);
        token.attrSet('id', id);
        headings.push({id, title:tokens[index+1].content});
      }
    }
    if (token.type === 'inline') {
      for (const child of token.children) {
        if (child.type === 'text' || child.type === 'code_inline') plainText.push(child.content);
      }
    }
  }
  const content = plainText.join(' ').trim();
  if (!content) fail('Empty article body');
  const words = content.split(/\s+/).length;
  return {
    ...meta, slug, url:'/writing/' + slug + '/', type:'Essay',
    headline:meta.shortTitle || meta.title, artwork:'/assets/images/' + art + '.webp',
    card:'/assets/cards/' + slug + '.png', words, minutes:Math.ceil(words/220), headings,
    body:md.renderer.render(tokens, md.options, {})
  };
}

const directory = 'content/posts/';
export const writing = readdirSync(directory).filter(file=>file.endsWith('.md'))
  .map(file=>readPost(file, readFileSync(directory+file, 'utf8')))
  .filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const featured = writing.filter(post=>post.featured);
if (featured.length > 1) throw new Error('Choose just one featured essay.');
export const feature = featured[0] ?? writing[0];
export function postBySlug(slug) {
  const post = writing.find(p=>p.slug===slug);
  if (!post) throw new Error('Missing linked article ' + slug);
  return post;
}
