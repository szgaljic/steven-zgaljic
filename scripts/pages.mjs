import {readFileSync} from 'node:fs';
import {writing, media, memos} from '../content/publications.mjs';
import {icon, escape, bioLink, linkedIn, portrait} from './layout.mjs';

export const memoPath = entry => '/writing/' + entry.slug + '/';
const dateLabel = date => date.length === 4 ? date : new Date(date).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
function item(entry) {
  const category = entry.slug ? 'memos' : entry.type === 'Essay' ? 'essays' : 'media';
  return `<li data-type="${category}">
  <a href="${escape(entry.url || memoPath(entry))}" ${entry.url ? 'target="_blank" rel="noopener"' : ''}>
    <span class="kind">${entry.type || 'Board memo'}</span>
    <span class="item-text">
      <span class="item-title">${escape(entry.title)}</span>
      <span class="meta">${escape(entry.source || 'Steven Zgaljic')} <span>·</span> <time datetime="${entry.date}">${dateLabel(entry.date)}</time></span>
    </span>
    ${icon(entry.url ? 'ne' : 'right')}
  </a></li>`;
}

function featured(memo) {
  return `<section class="feature wrap" aria-labelledby="latest">
    <div class="feature-copy">
      <p class="eyebrow">Latest board memo</p>
      <h2 id="latest"><a href="${memoPath(memo)}">${escape(memo.title)}</a></h2>
      <p>${escape(memo.summary)}</p>
      <div class="actions">
        <a class="text-link" href="${memoPath(memo)}">Read the memo ${icon('right')}</a>
        <span class="read-time">${memo.minutes} min read</span>
      </div>
    </div>
    <img class="art" src="/assets/images/${memo.artwork}" width="1536" height="1024" alt="" loading="lazy">
  </section>`;
}

export const home = {
  path: '/',
  title: 'Steven Zgaljic | CTO at Jahnel Group · Board & fractional CTO advisory',
  description: 'New York technology executive Steven Zgaljic writes about software investment, AI adoption and engineering leadership for CEOs and boards.',
  html: `<section class="hero wrap" aria-labelledby="name">
    <div class="intro">
      <p class="eyebrow">CTO at Jahnel Group</p>
      <h1 id="name">Steven Zgaljic<span>.</span></h1>
      <p class="lead">I help business leaders decide what to build, when to replace aging software, and whether their investment in AI is paying off.</p>
      <div class="actions">
        <a class="button" href="#advisory">Board &amp; advisory work ${icon('down')}</a>
        ${bioLink}
      </div>
    </div>
    <img class="portrait art" src="${portrait}" width="1254" height="1254" fetchpriority="high" alt="An illustrated portrait of Steven Zgaljic against the New York skyline">
  </section>

  <aside class="press wrap" aria-label="Press and appearances">
    <span class="caption">Featured in</span>
    <a class="aws" href="${media[1].url}" target="_blank" rel="noopener" aria-label="AWS Partner Network TV">
      <span class="aws-type">aws<svg viewBox="0 0 64 14" aria-hidden="true"><path d="M2 2 Q26 16 56 4 Q29 23 2 2Z M50 2 Q58 -1 63 1 Q63 7 57 12 L59 4 Q57 3 50 2Z"/></svg></span>
      <span>Partner<br>Network TV</span>
    </a>
    <a class="pod" href="${media[0].url}" target="_blank" rel="noopener">${icon('mic')}<span>The <strong>CTO</strong> Podcast</span></a>
    <a class="times" href="${media[3].url}" target="_blank" rel="noopener">Times Union</a>
  </aside>

  ${featured(memos[0])}

  <section class="advisory" id="advisory" aria-labelledby="advisory-title">
    <div class="wrap advisory-content">
      <div class="column">
        <p class="eyebrow">Working together</p>
        <h2 id="advisory-title">Board &amp; advisory work</h2>
        <p>I’m most interested in privately held companies where software is critical to the business and the next decision is an expensive one.</p>
        <a class="text-link" href="/about/">More about me ${icon('right')}</a>
      </div>
      <div class="roles">
        <section>
          <h3>For boards</h3>
          <p>What would justify another year of funding? I’d help directors question the assumptions behind a technology budget and agree on the risks and results management should report each quarter.</p>
          ${bioLink}
        </section>
        <section>
          <h3>For CEOs</h3>
          <p>When a critical project keeps slipping, a fractional CTO can work alongside your team. I’d start with a 30-day review, agree on what to keep or cut, and put a named owner and a deadline on each priority for the next 90 days.</p>
          <a class="text-link" href="#contact">Discuss a project ${icon('down')}</a>
        </section>
      </div>
    </div>
  </section>
  <section class="wrap selected" aria-labelledby="selected-title">
    <div class="section-head">
      <h2 id="selected-title">Writing &amp; media</h2>
      <a class="text-link" href="/writing/">View all ${icon('right')}</a>
    </div>
    <ul class="entries">${[writing[2], media[0], writing[4], media[2]].map(item).join('')}</ul>
  </section>`
};

export const about = {
  path: '/about/', title: 'About Steven Zgaljic | CTO at Jahnel Group',
  description: 'From building websites to leading technology at Jahnel Group. Steven’s work on AI education, engineering teams and software investment.',
  html: `<article class="wrap story">
    <aside class="photo">
      <img src="/assets/images/steven-zgaljic.jpg" width="450" height="450" alt="Steven Zgaljic">
      <div class="meta">Steven Zgaljic <span>·</span> New York</div>
    </aside>
    <div>
      <p class="eyebrow">About me</p>
      <h1>I still build software<span>.</span></h1>
      <div class="prose">
        <p>My mom once took me to Barnes &amp; Noble and told me I could pick out any book I wanted. I went home with a giant one about HTML.</p>
        <p>I could type something, hit refresh, and see a thing I’d just made. <a href="${writing[0].url}">That’s how I got started</a>. I still like being close enough to the work to try an idea myself.</p>
        <h2>Leading through growth</h2>
        <p>I was CTO of <a href="https://www.jahnelgroup.com/">Jahnel Group</a> in 2018, when we were <a href="${media[3].url}">about 50 people</a>. Today our team spans <a href="https://www.jahnelgroup.com/team">five countries</a>, and the firm has delivered more than 500 projects across 35+ industries.</p>
        <p>One of the things I think about as a CTO is how to make the knowledge of a handful of people useful to everyone else. When engineers started experimenting with AI, it was easy to find someone who could give a great demo. The harder question was how to give everyone a chance to practice.</p>
        <p>I launched <strong>Learn AI</strong> at Jahnel Group so people across the company could build and demonstrate practical skills through a series of certifications. I’m particularly interested in <a href="${writing[3].url}">the skeptics on a team</a>. They’re often the ones who can tell you exactly where an idea might break.</p>
        <h2>What I bring to a decision</h2>
        <p>When a team asks for a rewrite, I want to understand what the current system is costing the business. Is a customer waiting? Is there a market we can’t enter? Could one small change buy us another year? The answers can change what I’d recommend spending.</p>
      </div>
      <div class="actions"><a class="button" href="/#advisory">Advisory work ${icon('right')}</a>${bioLink}</div>
    </div>
  </article>`
};

export const archive = {
  path:'/writing/', title:'Writing & media | Steven Zgaljic',
  description:'Board memos, published essays, podcasts and video conversations about AI, leadership, technology costs and strategy.',
  html: `<section class="wrap archive">
    <p class="eyebrow">Steven Zgaljic</p><h1>Writing &amp; media<span>.</span></h1>
    <div class="filters" role="group" aria-label="Filter by type" data-filters hidden>
      <button value="all">All</button><button value="memos">Board memos</button>
      <button value="essays">Essays</button><button value="media">Media</button>
    </div>
    <ul class="entries">${[...memos, ...writing, ...media].sort((a,b) => b.date.localeCompare(a.date)).map(item).join('')}</ul>
  </section>`
};

export function memoPage(memo) {
  return {
    path:memoPath(memo), title:memo.title + ' | Steven Zgaljic', description:memo.summary, memo,
    html: `<article class="memo">
      <header class="wrap memo-cover">
        <div>
          <p class="eyebrow">Board memo</p>
          <h1>${escape(memo.title)}</h1>
          <div class="meta">Steven Zgaljic <span>·</span> <time datetime="${memo.date}">${dateLabel(memo.date)}</time> <span>·</span> ${memo.minutes} min read</div>
        </div>
        <img class="art" src="/assets/images/${memo.artwork}" alt="" width="1536" height="1024">
      </header>
      <div class="prose wrap">
        ${readFileSync('content/' + memo.slug + '.html','utf8')}
        <div class="after"><a class="text-link" href="/writing/">${icon('back')} All writing &amp; media</a></div>
      </div>
    </article>`
  };
}

function basic(path, title, description, body) {
  return { path, title: title + ' | Steven Zgaljic', description, noindex:true,
    html: `<section class="wrap basic"><h1>${title}</h1><div class="prose">${body}</div></section>` };
}
export const privacy = basic('/privacy/', 'Privacy', 'Privacy on stevenzgaljic.com.', `
  <p>This site serves static pages and fonts through GitHub Pages. It uses no advertising trackers or analytics cookies. The example calculator runs in your browser and sends no values to a server.</p>
  <p>GitHub processes web requests to provide hosting. Read <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a> for details. If you follow an external link, including a link to <a href="${linkedIn}">LinkedIn</a>, that site’s privacy practices apply.</p>`);

export const terms = basic('/terms/', 'Terms of Service', 'Terms of use for stevenzgaljic.com.', `
  <p>By accessing or using this website, you agree to the following terms.</p>
  <h2>Use of content</h2><p>The content on this website is for informational purposes only. You may not reproduce, distribute, or modify any content without permission.</p>
  <h2>Disclaimer</h2><p>This website is provided “as is” without warranties of any kind.</p>
  <h2>Links to other websites</h2><p>This website may contain links to third-party websites. These links are provided for your convenience only and do not imply endorsement.</p>
  <h2>Governing law</h2><p>These terms are governed by the laws of New York, US.</p>`);

export const missing = basic('/404.html', 'Page not found', 'Page not found.', `
  <p>This address may have changed.</p><a href="/" class="button">Back to the homepage ${icon('right')}</a>`);
