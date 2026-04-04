import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LayoutDashboard, PlusCircle } from 'lucide-react';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <nav className="h-16 border-b border-finance-border bg-finance-bg/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Portfolio Intel
            </h1>
            <div className="flex gap-6 text-sm font-medium text-slate-400">
              <a href="/" className="flex items-center gap-2 text-blue-400"><LayoutDashboard size={16}/> Dashboard</a>
              <a href="#" className="flex items-center gap-2 hover:text-slate-200 transition-colors"><PlusCircle size={16}/> Manage Holdings</a>
            </div>
          </div>
          <div className="text-xs text-slate-500 font-mono">FINHACK_2026_V1.0</div>
        </nav>

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}