"use client";
import { useState, useEffect } from 'react';
import PortfolioForm from '@/components/PortfolioForm';
import HoldingsTable from '@/components/HoldingsTable';
import { Position } from '@/types';
import Link from 'next/link';

export default function SetupPage() {
  const [positions, setPositions] = useState<Position[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('user_portfolio');
    if (saved) setPositions(JSON.parse(saved));
  }, []);

  const addPosition = (ticker: string, shares: number) => {
    const updated = [...positions, { ticker, shares }];
    setPositions(updated);
    localStorage.setItem('user_portfolio', JSON.stringify(updated));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Build Your Portfolio</h1>
        <p className="text-slate-400 text-sm">Add your holdings to generate a custom intelligence briefing</p>
      </div>

      <PortfolioForm onAdd={addPosition} />
      <HoldingsTable positions={positions} />

      <div className="flex justify-end">
        <Link 
          href="/dashboard"
          className="bg-emerald-500 hover:bg-emerald-600 px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
        >
          Generate Intelligence Hub
        </Link>
      </div>
    </div>
  );
}