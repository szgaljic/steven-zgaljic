// Newest first within each collection. The first memo is featured on the homepage.
export const memos = [
  {
    slug: "where-did-the-hours-go",
    title: "Your AI pilot saved 500 hours. Where did they go?",
    summary: "An invoice takes ten fewer minutes to process. Before expanding the pilot, I’d want to see what changed for the people who do the work.",
    date: "2026-12-26",
    minutes: 2,
    artwork: "pilot-hours.webp",
  }
];

export const writing = [
  ["What’s your origin story?", "2025-07-17", "https://insights.jahnelgroup.com/whats-your-origin-story"],
  ["Proactive Communication: A Sign of Professional Growth", "2025-07-09", "https://insights.jahnelgroup.com/proactive-communication-a-sign-of-professional-growth"],
  ["Hiring in the Age of AI: What Really Matters?", "2025-06-24", "https://insights.jahnelgroup.com/hiring-in-the-age-of-ai-what-really-matters"],
  ["From Skeptic to Advocate: Navigating the AI Landscape in Engineering", "2025-06-11", "https://insights.jahnelgroup.com/from-skeptic-to-advocate-navigating-the-ai-landscape-in-engineering"],
  ["Software Is a Depreciating Asset: Why Your Software Is Never “Done”", "2024-11-22", "https://insights.jahnelgroup.com/software-is-a-depreciating-asset-why-your-software-is-never-done"],
  ["Adapting to Change: A C-Suite Guide to Building Resilient Teams", "2024-11-22", "https://insights.jahnelgroup.com/adapting-to-change-a-c-suite-guide-to-building-resilient-teams"]
].map(([title, date, url]) => ({ title, date, url, source: "Jahnel Group", type: "Essay" }));

export const media = [
  {
    title: "Harnessing AI for Health Insights",
    date: "2025-04-01", type: "Podcast", source: "The CTO Podcast",
    url: "https://www.ctopod.com/p/steven-zgaljic-jahnel-group-cto-harnessing"
  },
  {
    title: "AI and machine learning on AWS",
    date: "2023", type: "Video", source: "AWS Partner Network TV",
    url: "https://pages.awscloud.com/apn-tv-1018.html"
  },
  {
    title: "AWS Well-Architected Review",
    date: "2023", type: "Video", source: "AWS Partner Network TV",
    url: "https://pages.awscloud.com/apn-tv-1014.html?trk=apn-tv-carousel"
  },
  {
    title: "Top Workplaces: Jahnel Group",
    date: "2018-04-15", type: "Press", source: "Times Union",
    url: "https://www.timesunion.com/local/article/2nd-Place-Small-Employer-Jahnel-Group-Inc-12826172.php"
  }
];
