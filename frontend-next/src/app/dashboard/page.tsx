"use client";
import IntelligenceBriefing from '@/components/IntelligenceBriefing';
import RankedNewsFeed from '@/components/RankedNewsFeed';
import CatalystPanel from '@/components/CatalystPanel';
import { MOCK_DASHBOARD_DATA } from '@/mocks/data';

export default function DashboardPage() {
  // Post-Hackathon Tip: Later, we will replace this with an async fetch!
  const data = MOCK_DASHBOARD_DATA;

  return (
    <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-8 py-8">
      {/* Left Sidebar: Holdings & Stats (Build this next!) */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        <div className="h-48 bg-finance-card border border-finance-border rounded-2xl animate-pulse" />
      </div>

      {/* Center: Intelligence Core */}
      <div className="col-span-12 lg:col-span-6 space-y-8">
        <IntelligenceBriefing 
          headline={data.explanation.title} 
          body={data.explanation.text} 
        />
        <RankedNewsFeed news={data.news_feed} />
      </div>

      {/* Right: Risk & Events */}
      <div className="col-span-12 lg:col-span-3">
        <CatalystPanel events={data.upcoming_events} />
      </div>
    </div>
  );
}