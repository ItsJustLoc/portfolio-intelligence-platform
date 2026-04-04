"use client";
import { Position } from '@/types';

export default function HoldingsTable({ positions }: { positions: Position[] }) {
  return (
    <div className="bg-finance-card border border-finance-border rounded-xl overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-900/50 text-slate-400 border-b border-finance-border">
          <tr>
            <th className="px-6 py-3 font-medium">Asset</th>
            <th className="px-6 py-3 font-medium">Quantity</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-finance-border">
          {positions.map((pos, idx) => (
            <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4 font-bold">{pos.ticker}</td>
              <td className="px-6 py-4 text-slate-300">{pos.shares}</td>
            </tr>
          ))}
          {positions.length === 0 && (
            <tr>
              <td colSpan={2} className="px-6 py-8 text-center text-slate-500 italic">
                No holdings added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}