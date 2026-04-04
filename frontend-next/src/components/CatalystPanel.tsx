"use client";
import { Calendar } from 'lucide-react';

export default function CatalystPanel({ events }: { events: any[] }) {
  return (
    <div className="bg-finance-card border border-finance-border rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6 text-emerald-400">
        <Calendar size={20} />
        <h2 className="font-bold">Catalyst Timeline</h2>
      </div>
      
      <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-1 before:w-px before:bg-slate-800">
        {events.map((event, idx) => (
          <div key={idx} className="relative pl-6">
            <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            <div className="text-[10px] text-slate-500 font-mono mb-1">{event.date}</div>
            <div className="text-sm font-bold text-slate-200">{event.event}</div>
            <div className="text-[11px] text-amber-400/80 mt-1 uppercase tracking-tight">
              Impact: {event.impact_relevance}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}