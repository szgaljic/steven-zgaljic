// Use the original publisher's byline, URL and publication date for the archive and feed.
export const feature = {
  title: 'Software Is a Depreciating Asset: Why Your Software Is Never “Done”',
  headline: 'Software Is a Depreciating Asset',
  date: '2024-11-22',
  url: 'https://insights.jahnelgroup.com/software-is-a-depreciating-asset-why-your-software-is-never-done',
  source: 'Jahnel Group',
  type: 'Essay'
};

export const writing = [
  ["What’s your origin story?", "2025-07-17", "https://insights.jahnelgroup.com/whats-your-origin-story"],
  ["Proactive Communication: A Sign of Professional Growth", "2025-07-09", "https://insights.jahnelgroup.com/proactive-communication-a-sign-of-professional-growth"],
  ["Hiring in the Age of AI: What Really Matters?", "2025-06-24", "https://insights.jahnelgroup.com/hiring-in-the-age-of-ai-what-really-matters"],
  ["From Skeptic to Advocate: Navigating the AI Landscape in Engineering", "2025-06-11", "https://insights.jahnelgroup.com/from-skeptic-to-advocate-navigating-the-ai-landscape-in-engineering"],
  ["Adapting to Change: A C-Suite Guide to Building Resilient Teams", "2024-11-22", "https://insights.jahnelgroup.com/adapting-to-change-a-c-suite-guide-to-building-resilient-teams"]
].map(([title, date, url]) => ({ title, date, url, source: "Jahnel Group", type: "Essay" }));
writing.push(feature);
writing.sort((a,b) => b.date.localeCompare(a.date));

export const media = [
  {
    title: "AI and machine learning on AWS",
    date: "2023", type: "Video", source: "AWS Partner Network TV",
    url: "https://pages.awscloud.com/apn-tv-1018.html"
  },
  {
    title: "AWS Well-Architected Review",
    date: "2023", type: "Video", source: "AWS Partner Network TV",
    url: "https://pages.awscloud.com/apn-tv-1014.html?trk=apn-tv-carousel"
  }
];

export const recognition = [
  { title: 'Inc. 5000', detail: '7 consecutive years · 2017–2023', url: 'https://www.inc.com/profile/jahnel-group' },
  { title: 'Best Places to Work', detail: 'Albany Business Review', url: 'https://www.jahnelgroup.com/careers' },
  { title: 'Top Workplaces', detail: '10-time honoree · Times Union', url: 'https://www.timesunion.com/project/2026-top-workplaces/#:~:text=Jahnel%20Group' }
];
