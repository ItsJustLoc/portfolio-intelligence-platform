"use client";
import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

interface PortfolioFormProps {
  onAdd: (ticker: string, shares: number) => void;
}

export default function PortfolioForm({ onAdd }: PortfolioFormProps) {
  const [ticker, setTicker] = useState('');
  const [shares, setShares] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker || !shares) return;
    onAdd(ticker.toUpperCase(), parseFloat(shares));
    setTicker('');
    setShares('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 bg-finance-card p-4 rounded-xl border border-finance-border">
      <input 
        type="text" 
        placeholder="Ticker (e.g. NVDA)" 
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        className="flex-1 bg-slate-900 border border-finance-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-finance-accent"
      />
      <input 
        type="number" 
        placeholder="Shares" 
        value={shares}
        onChange={(e) => setShares(e.target.value)}
        className="w-24 bg-slate-900 border border-finance-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-finance-accent"
      />
      <button type="submit" className="bg-finance-accent hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors">
        <PlusCircle size={20} />
      </button>
    </form>
  );
}