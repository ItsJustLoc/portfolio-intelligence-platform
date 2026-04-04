"use client";
import { Zap } from 'lucide-react';

interface IntelligenceBriefingProps {
  headline: string;
  body: string;
}

export default function IntelligenceBriefing({ headline, body }: IntelligenceBriefingProps) {
  return (
    <div className="bg-blue-900/10 border border-blue-500/30 rounded-2xl p-6 shadow-lg shadow-blue-500/5">
      <div className="flex items-center gap-3 mb-4 text-blue-400">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Zap size={20} fill="currentColor" />
        </div>
        <h2 className="text-lg font-bold tracking-tight">{headline}</h2>
      </div>
      <p className="text-slate-300 leading-relaxed text-sm md:text-base">
        {body}
      </p>
    </div>
  );
}