export interface Position {
  ticker: string;
  shares: number;
}

export interface IntelligenceData {
  totalValue: number;
  dayChange: number;
  explanation: string;
  news: Array<{
    id: string;
    ticker: string;
    headline: string;
    tier: 1 | 2 | 3 | 4;
    sentiment: 'positive' | 'negative' | 'neutral';
  }>;
}