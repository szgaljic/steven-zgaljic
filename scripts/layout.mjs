export const origin = 'https://stevenzgaljic.com';
export const linkedIn = 'https://www.linkedin.com/in/steven-zgaljic-92340770/';
export const pdf = '/assets/steven-zgaljic-board-bio.pdf';
export const portrait = '/assets/images/steven-new-york.webp';
export const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const paths = {
  ne: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12h18m-7-7 7 7-7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  back: 'M21 12H3m7-7-7 7 7 7',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M5 19 19 5',
  up: 'M12 21V3m-7 7 7-7 7 7'
};
export function icon(name) {
  return `<svg class="i i-${name}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
export const bioLink = `<a class="text-link" href="${pdf}" download>Download bio <span class="sr-only">(PDF)</span>${icon('download')}</a>`;
const monogram = `<a class="monogram" href="/" aria-label="Steven Zgaljic, home">SZ<span>.</span></a>`;
const profile = {
  '@type': 'Person', '@id': origin + '/#steven', name: 'Steven Zgaljic', url: origin + '/',
  image: origin + '/assets/images/steven-zgaljic.jpg', jobTitle: 'Chief Technology Officer',
  worksFor: {'@type':'Organization', name:'Jahnel Group', url:'https://www.jahnelgroup.com/'},
  sameAs: [linkedIn, 'https://github.com/szgaljic'],
  knowsAbout:['Software engineering','AI adoption','Technology strategy','Engineering leadership']
};

function header(path) {
  const links = [['About','/about/'], ['Advisory','/#advisory'], ['Writing & media','/writing/']];
  const menu = links.map(([label, href]) =>
    `<a href="${href}"${path === href || (href === '/writing/' && path.startsWith(href)) ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('\n');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="mast wrap">
  ${monogram}
  <nav class="desktop" aria-label="Main">${menu}</nav>
  <a class="connect" href="#contact">Get in touch ${icon('down')}</a>
  <details class="mobile">
    <summary aria-label="Navigation menu">${icon('menu')}${icon('close')}</summary>
    <nav aria-label="Mobile">${menu}<a href="#contact">Get in touch</a></nav>
  </details>
</header>`;
}

function footer() {
  return `<footer id="contact" class="footer">
  <div class="wrap">
    <div class="contact">
      <div>
        <p class="eyebrow">Get in touch</p>
        <h2>What’s on your mind?</h2>
        <p>For a board introduction, a fractional CTO conversation or a speaking invitation, reach me directly on LinkedIn.</p>
      </div>
      <a class="button light" href="${linkedIn}" target="_blank" rel="noopener">Connect on LinkedIn ${icon('ne')}</a>
    </div>
    <div class="colophon">
      <span>© ${new Date().getUTCFullYear()} Steven Zgaljic</span>
      <a href="/privacy/">Privacy</a>
      <a href="/terms/">Terms</a>
      <a href="/index.xml">RSS</a>
      <a href="https://github.com/szgaljic" target="_blank" rel="noopener">GitHub ${icon('ne')}</a>
      <a href="#top">Back to top ${icon('up')}</a>
    </div>
  </div>
</footer>`;
}

export function layout({path, title, description, html, noindex, post}) {
  const url = origin + path;
  const image = origin + (post?.card || portrait);
  const imageAlt = post ? post.title + ' by Steven Zgaljic' : 'Steven Zgaljic and the New York skyline';
  const socialTitle = post?.title || title;
  const graph = [profile];
  if (post) {
    const author = {'@id':profile['@id']};
    graph.push({
      '@type':'BlogPosting', '@id':url+'#article', mainEntityOfPage:url, url, headline:post.title,
      description, articleSection:post.topic, wordCount:post.words, inLanguage:'en-US',
      datePublished:post.date, dateModified:post.updated || post.date, author, publisher:author,
      image:[image, origin+post.artwork], isAccessibleForFree:true
    }, {
      '@type':'BreadcrumbList',
      itemListElement:[['Home','/'],['Writing & media','/writing/'],[post.title,path]]
        .map(([name,link],i)=>({'@type':'ListItem',position:i+1,name,item:origin+link}))
    });
  }
  if (path === '/about/') graph.push({'@type':'ProfilePage', url, mainEntity:{'@id':profile['@id']}});
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#ffffff">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
  <meta property="og:site_name" content="Steven Zgaljic">
  <meta property="og:title" content="${escape(socialTitle)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:type" content="${post ? 'article' : 'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${escape(imageAlt)}">
  ${post ? `<meta name="author" content="Steven Zgaljic">
  <link rel="author" href="${origin}/about/">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="article:published_time" content="${post.date}">
  <meta property="article:modified_time" content="${post.updated || post.date}">
  <meta property="article:section" content="${escape(post.topic)}">
  <meta property="article:author" content="${origin}/about/">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(socialTitle)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${escape(imageAlt)}">
  <link rel="alternate" type="application/rss+xml" title="Steven Zgaljic · Writing" href="/index.xml">
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/Fraunces_400Regular.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>
  <script src="/assets/site.js" defer></script>
</head>
<body>
  ${header(path)}
  <main id="main">${html}</main>
  ${footer()}
</body>
</html>`;
}
