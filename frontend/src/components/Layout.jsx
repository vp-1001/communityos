import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Cpu, ClipboardList, Brain, Shield, Activity } from 'lucide-react';

export default function Layout({ children }) {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'AI Command Center', path: '/command-center', icon: Cpu },
    { name: 'Citizen Reports', path: '/reports', icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-[#0b1220] text-[#e2e8f0] flex flex-col font-sans">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-800/80 bg-slate-950/90 px-4 backdrop-blur md:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[15px] font-semibold tracking-wide text-white">CommunityOS AI</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Decision Intelligence Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 md:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            SEC-4 ONLINE
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1.5">
            <div className="rounded-full bg-sky-500 p-1.5 text-xs font-semibold text-white">OP</div>
            <div className="hidden text-left md:block">
              <p className="text-[11px] font-medium text-white">Operator 01</p>
              <p className="text-[9px] text-slate-500">Console Administrator</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden w-64 flex-col border-r border-slate-800/80 bg-slate-950/80 lg:flex">
          <div className="flex items-center gap-2 border-b border-slate-800/80 px-4 py-4">
            <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
              <Activity className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Mission Control</p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-slate-500">Secure operations</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-sky-400/20 bg-sky-400/10 text-white shadow-[0_10px_25px_rgba(14,116,144,0.15)]'
                      : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-200'
                  }`
                }
              >
                <item.icon className="h-4.5 w-4.5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-slate-800/80 bg-slate-950/70 p-3">
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Shield className="h-3.5 w-3.5 text-slate-500" />
              <span>GCP Secure Operations</span>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(30,41,59,0.32),_transparent_38%)]">
          {children}
        </main>
      </div>
    </div>
  );
}
