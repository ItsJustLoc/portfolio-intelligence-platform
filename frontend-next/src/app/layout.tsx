import type { Metadata } from 'next';
import './global.css';

export const metadata: Metadata = {
  title: 'Portfolio Intelligence Platform',
  description: 'FinTech hackathon project',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-finance-bg text-slate-100">
        <nav className="h-16 border-b border-finance-border bg-finance-card/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Portfolio Intel
          </h1>
          <div className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="/setup" className="hover:text-slate-200 transition-colors">Setup</a>
            <a href="/dashboard" className="hover:text-slate-200 transition-colors">Dashboard</a>
          </div>
        </nav>
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}
