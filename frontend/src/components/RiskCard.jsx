import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function RiskCard({ title, value, status, description, color }) {
  // Determine indicators based on status color
  const statusConfig = {
    green: {
      border: 'border-l-4 border-l-emerald-500 border-t border-r border-b border-[#303136]',
      bg: 'bg-[#1e1e1e]',
      badge: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
      icon: CheckCircle2
    },
    yellow: {
      border: 'border-l-4 border-l-amber-500 border-t border-r border-b border-[#303136]',
      bg: 'bg-[#1e1e1e]',
      badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
      icon: AlertTriangle
    },
    red: {
      border: 'border-l-4 border-l-rose-500 border-t border-r border-b border-[#303136]',
      bg: 'bg-[#1e1e1e]',
      badge: 'bg-rose-500/10 text-rose-400 border border-rose-500/30',
      icon: AlertCircle
    }
  };

  const currentStatus = statusConfig[color] || statusConfig.green;
  const StatusIcon = currentStatus.icon;

  return (
    <div className={`p-4 rounded-lg flex flex-col justify-between transition-all duration-150 hover:bg-[#232428] ${currentStatus.border} ${currentStatus.bg}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1.5 font-mono">{value}</h3>
        </div>
        <span className={`flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider ${currentStatus.badge}`}>
          <StatusIcon className="h-3 w-3 mr-0.5" />
          {status}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-3 border-t border-[#303136] pt-2">
        {description}
      </p>
    </div>
  );
}
