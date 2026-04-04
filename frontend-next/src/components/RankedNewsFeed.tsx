"use client";
import { Newspaper } from 'lucide-react';

const TIER_CONFIG = {
  1: { label: 'Direct Impact', color: 'text-emerald-400', border: 'border-emerald-500/50' },
  2: { label: 'Correlated', color: 'text-blue-400', border: 'border-blue-500/50' },
  3: { label: 'Sector News', color: 'text-amber-400', border: 'border-amber-500/50' },
  4: { label: 'Macro', color: 'text-slate-400', border: 'border-slate-700' },
};

export default function RankedNewsFeed({ news }: { news: any[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-slate-400 mb-2">
        <Newspaper size={18} />
        <h3 className="text-xs font-bold uppercase tracking-widest">Ranked Intelligence Feed</h3>
      </div>
      
      {news.map((item) => {
        const config = TIER_CONFIG[item.tier as keyof typeof TIER_CONFIG];
        return (
          <div 
            key={item.id} 
            className={`bg-finance-card border-l-4 ${config.border} p-4 rounded-r-xl transition-all hover:translate-x-1`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${config.color}`}>
                {config.label} • {item.ticker}
              </span>
              <span className="text-[10px] text-slate-500">{item.timestamp}</span>
            </div>
            <h4 className="text-sm font-semibold text-slate-200 leading-snug">
              {item.headline}
            </h4>
          </div>
        );
      })}
    </div>
  );
}