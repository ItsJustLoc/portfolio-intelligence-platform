export const MOCK_DASHBOARD_DATA = {
  explanation: {
    title: "Your Portfolio is Tech-Heavy",
    text: "You hold significant positions in NVDA and AAPL, making your portfolio sensitive to semiconductor and consumer tech trends. NVDA's recent earnings beat drove a 6% rally — this likely boosted your portfolio value this week.",
  },
  news_feed: [
    {
      id: 1,
      headline: "NVIDIA beats earnings, raises guidance — stock up 6%",
      ticker: "NVDA",
      tier: 1,
      timestamp: "2h ago",
    },
    {
      id: 2,
      headline: "Apple plans new AI chip for 2026 iPhone lineup",
      ticker: "AAPL",
      tier: 1,
      timestamp: "4h ago",
    },
    {
      id: 3,
      headline: "Microsoft Azure revenue grows 33% year-over-year",
      ticker: "MSFT",
      tier: 2,
      timestamp: "6h ago",
    },
    {
      id: 4,
      headline: "Bitcoin consolidates near $85k ahead of next halving",
      ticker: "BTC",
      tier: 3,
      timestamp: "8h ago",
    },
    {
      id: 5,
      headline: "Fed signals two rate cuts possible in 2026",
      ticker: "MACRO",
      tier: 4,
      timestamp: "10h ago",
    },
  ],
  upcoming_events: [
    { date: "Apr 23", event: "NVDA Earnings Call", impact_relevance: "HIGH" },
    { date: "May 7",  event: "Fed Rate Decision",  impact_relevance: "MEDIUM" },
    { date: "Jun 9",  event: "AAPL WWDC Keynote",  impact_relevance: "MEDIUM" },
  ],
};
