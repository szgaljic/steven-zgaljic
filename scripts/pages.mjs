import {writing, feature, postBySlug} from './posts.mjs';
import {media, recognition} from '../content/publications.mjs';
import {icon, escape, bioLink, linkedIn, portrait, origin} from './layout.mjs';

const dateLabel = date => date.length === 4 ? date : new Date(date).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});
function item(entry) {
  const category = entry.type === 'Essay' ? 'essays' : 'media';
  const local = category === 'essays';
  return `<li data-type="${category}">
  <a href="${escape(entry.url)}"${local ? '' : ' target="_blank" rel="noopener"'}>
    <span class="kind">${entry.type}</span>
    <span class="item-text">
      <span class="item-title">${escape(entry.title)}</span>
      <span class="meta">${escape(local ? entry.topic : entry.source)} <span>·</span> <time datetime="${entry.date}">${dateLabel(entry.date)}</time>${local ? ` <span>·</span> ${entry.minutes} min read` : ''}</span>
    </span>
    ${icon(local ? 'right' : 'ne')}
  </a></li>`;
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

  <aside class="recognition wrap" aria-labelledby="recognition-title">
    <h2 class="caption" id="recognition-title">Jahnel Group <span>recognition</span></h2>
    ${recognition.map(award => `<a href="${escape(award.url)}" target="_blank" rel="noopener">
      <span class="award-name">${escape(award.title)} ${icon('ne')}</span>
      <span class="award-detail">${escape(award.detail)}</span>
    </a>`).join('')}
  </aside>

  <section class="feature wrap" aria-labelledby="featured">
    <div class="feature-copy">
      <p class="eyebrow">Featured essay</p>
      <h2 id="featured"><a href="${feature.url}">${escape(feature.headline)}</a></h2>
      <p>${escape(feature.description)}</p>
      <div class="actions">
        <a class="text-link" href="${feature.url}">Read the essay ${icon('right')}</a>
        <time class="read-time" datetime="${feature.date}">${dateLabel(feature.date)}</time>
      </div>
    </div>
    <img class="art" src="${feature.artwork}" width="1536" height="1024" alt="" loading="lazy">
  </section>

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
          <div class="resources">${bioLink}<a class="text-link" href="/tools/ai-pilot/">AI pilot calculator ${icon('right')}</a></div>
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
    <ul class="entries">${[...writing.filter(a=>a!==feature).slice(0,2), ...media.slice(0,2)].map(item).join('')}</ul>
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
        <p>I could type something, hit refresh, and see a thing I’d just made. <a href="${postBySlug('whats-your-origin-story').url}">That’s how I got started</a>. I still like being close enough to the work to try an idea myself.</p>
        <h2>Leading through growth</h2>
        <p>I’m CTO at <a href="https://www.jahnelgroup.com/">Jahnel Group</a>, a software company based in Schenectady, New York. Our team spans <a href="https://www.jahnelgroup.com/team">five countries</a>. We’ve delivered 525+ projects across 35+ industries.</p>
        <p>We made the <a href="${recognition[0].url}">Inc. 5000 seven years in a row</a>. The Albany Business Review has named us one of its <a href="${recognition[1].url}">Best Places to Work</a>. In 2026, the Times Union recognized us as a Top Workplace for the tenth time and gave us its <a href="${recognition[2].url}">New Ideas award</a>.</p>
        <p>One of the things I think about as a CTO is how to make the knowledge of a handful of people useful to everyone else. When engineers started experimenting with AI, it was easy to find someone who could give a great demo. The harder question was how to give everyone a chance to practice.</p>
        <p>I launched <strong>Learn AI</strong> at Jahnel Group so people across the company could build and demonstrate practical skills through a series of certifications. I’m particularly interested in <a href="${postBySlug('from-skeptic-to-advocate').url}">the skeptics on a team</a>. They’re often the ones who can tell you exactly where an idea might break.</p>
        <h2>What I bring to a decision</h2>
        <p>When a team asks for a rewrite, I want to understand what the current system is costing the business. Is a customer waiting? Is there a market we can’t enter? Could one small change buy us another year? The answers can change what I’d recommend spending.</p>
      </div>
      <div class="actions"><a class="button" href="/#advisory">Advisory work ${icon('right')}</a>${bioLink}</div>
    </div>
  </article>`
};

export const archive = {
  path:'/writing/', title:'Writing & media | Steven Zgaljic',
  description:'Published essays by Steven Zgaljic and AWS Partner Network videos on AI, engineering leadership and the cost of maintaining software.',
  html: `<section class="wrap archive">
    <p class="eyebrow">Steven Zgaljic</p><h1>Writing &amp; media<span>.</span></h1>
    <div class="filters" role="group" aria-label="Filter by type" data-filters hidden>
      <button value="all">All</button>
      <button value="essays">Essays</button><button value="media">Videos</button>
    </div>
    <ul class="entries">${[...writing, ...media].sort((a,b) => b.date.localeCompare(a.date)).map(item).join('')}</ul>
  </section>`
};

export function articlePage(post) {
  const permalink = origin + post.url;
  const encoded = encodeURIComponent(permalink);
  const more = writing.filter(a=>a!==post).sort((a,b)=>
    Number(b.topic===post.topic) - Number(a.topic===post.topic)).slice(0,2);
  const contents = post.headings.length > 1 ? `<nav aria-label="In this essay" class="toc">
    <p class="caption">In this essay</p>
    ${post.headings.map(h=>`<a href="#${h.id}">${escape(h.title)}</a>`).join('')}
  </nav>` : '';
  return {
    path: post.url, post, title: post.title + ' | Steven Zgaljic', description:post.description,
    html: `<article class="wrap essay">
      <header class="essay-header">
        <div>
          <a class="text-link to-archive" href="/writing/">${icon('back')} Writing &amp; media</a>
          <p class="eyebrow">${escape(post.topic)}</p>
          <h1>${escape(post.title)}</h1>
          <div class="byline">
            <a href="/about/" rel="author">Steven Zgaljic</a>
            <time datetime="${post.date}">${dateLabel(post.date)}</time>
            <span>${post.minutes} min read</span>
          </div>
        </div>
        <img class="art" src="${post.artwork}" width="627" height="418" alt="" fetchpriority="high">
      </header>
      <div class="reading">
        <aside class="essay-side" aria-label="Article tools">
          ${contents}
          <div class="sharing">
            <p class="caption">Share</p>
            <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encoded}" aria-label="Share on LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn ${icon('ne')}</a>
            <a href="https://twitter.com/intent/tweet?text=${escape(encodeURIComponent(post.title))}&amp;url=${encoded}" aria-label="Share on X" target="_blank" rel="noopener noreferrer">X ${icon('ne')}</a>
            <button type="button" data-copy-url="${permalink}" hidden>Copy link</button>
            <span role="status" aria-live="polite"></span>
          </div>
        </aside>
        <div class="prose essay-body">
          ${post.body}
          ${post.originalPublisher ? `<p class="original-note">First published by ${escape(post.originalPublisher)} on ${dateLabel(post.date)}.${post.updated && post.updated!==post.date ? ' Updated ' + dateLabel(post.updated) + '.' : ''}</p>` : ''}
        </div>
      </div>
    </article>
    ${more.length ? `<section class="wrap further" aria-label="More essays">
      <div class="section-head"><h2>More essays</h2><a class="text-link" href="/writing/">View all ${icon('right')}</a></div>
      <ul class="entries">${more.map(item).join('')}</ul>
    </section>` : ''}`
  };
}

export const calculator = {
  path: '/tools/ai-pilot/', title: 'AI pilot calculator | Steven Zgaljic',
  description: 'Compare the monthly cost of an AI pilot with the value of the time your team can put to use.',
  html: `<section class="wrap basic">
    <p class="eyebrow">Board &amp; advisory work</p>
    <h1>AI pilot calculator<span>.</span></h1>
    <div class="prose">
      <p>How much does each hour saved need to be worth for an AI pilot to pay for itself? Enter your monthly estimates, including time spent checking and correcting the output.</p>
      <figure class="calculator" data-calculator>
        <figcaption class="eyebrow">Monthly estimates</figcaption>
        <label>Cost of the pilot ($)<input type="number" min="0" step="any" inputmode="decimal" id="cost" required></label>
        <label>Hours saved after review<input type="number" min="0" step="any" inputmode="decimal" id="saved" required></label>
        <div class="control">
          <label for="share">Share of hours put to use</label>
          <output id="percent" for="share">50%</output>
        </div>
        <input id="share" type="range" min="0" max="100" step="5" value="50" aria-describedby="cost-note">
        <div class="results" aria-live="polite" aria-atomic="true">
          <div><span id="hours">—</span>Hours used per month</div>
          <div><span id="rate">—</span>Break-even value per hour</div>
        </div>
        <small id="cost-note">Monthly cost divided by hours put to use. Include a share of setup costs if you need to recover them. Your entries stay in this browser.</small>
        <noscript>Enable JavaScript to calculate the results automatically.</noscript>
      </figure>
      <a class="text-link" href="/#advisory">${icon('back')} Board &amp; advisory work</a>
    </div>
  </section>`
};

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
