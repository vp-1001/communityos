import React, { useState } from 'react';
import { AlertCircle, Check } from 'lucide-react';

export default function IncidentsFeed() {
  const [incidents, setIncidents] = useState([
    {
      id: 'inc-101',
      category: 'Hospital Emergency',
      severity: 'Critical',
      location: 'Metropolitan Hospital ER (Sector 7)',
      status: 'Reported',
      time: '14:24',
    },
    {
      id: 'inc-102',
      category: 'Flooding Outbreak',
      severity: 'High',
      location: '12th St Subway Underpass (Ward 4)',
      status: 'Reported',
      time: '14:15',
    },
    {
      id: 'inc-103',
      category: 'Traffic Blockage',
      severity: 'Medium',
      location: 'Northbound Main St Corridor (Sector 4)',
      status: 'Acknowledged',
      time: '13:58',
    },
    {
      id: 'inc-104',
      category: 'Air Pollution spike',
      severity: 'Medium',
      location: 'Industrial Zone West Boundary',
      status: 'Acknowledged',
      time: '13:20',
    },
  ]);

  const handleAcknowledge = (id) => {
    setIncidents((prev) => prev.map((inc) => (inc.id === id ? { ...inc, status: 'Acknowledged' } : inc)));
  };

  const handleResolve = (id) => {
    setIncidents((prev) => prev.map((inc) => (inc.id === id ? { ...inc, status: 'Resolved' } : inc)));
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'Critical':
        return <span className="rounded-full border border-rose-500/20 bg-rose-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-300">Critical</span>;
      case 'High':
        return <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">High</span>;
      default:
        return <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">Medium</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Reported':
        return <span className="font-medium text-rose-300">● Reported</span>;
      case 'Acknowledged':
        return <span className="font-medium text-amber-300">● Active</span>;
      case 'Resolved':
        return <span className="font-medium text-emerald-300 line-through">● Resolved</span>;
      default:
        return <span className="font-medium text-slate-400">● Pending</span>;
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-[20px] border border-slate-800/80 bg-slate-900/70">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-rose-400" />
          <span className="text-[12px] font-semibold tracking-[0.2em] text-white">Recent Incident Dispatch Feed</span>
        </div>
        <span className="rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.24em] text-slate-400">
          {incidents.filter((i) => i.status !== 'Resolved').length} Active Dispatch Alert(s)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-800/80 bg-slate-950/70 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Incident Class</th>
              <th className="px-4 py-3">Location Reference</th>
              <th className="px-4 py-3">Operational Status</th>
              <th className="px-4 py-3 text-right">Console Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-sm">
            {incidents.map((incident) => (
              <tr key={incident.id} className={`transition-colors duration-150 hover:bg-slate-800/50 ${incident.status === 'Resolved' ? 'opacity-60' : ''}`}>
                <td className="px-4 py-3 font-mono text-slate-500">{incident.time}</td>
                <td className="px-4 py-3">{getSeverityBadge(incident.severity)}</td>
                <td className={`px-4 py-3 font-medium ${incident.status === 'Resolved' ? 'text-slate-500 line-through' : 'text-white'}`}>{incident.category}</td>
                <td className="px-4 py-3 font-mono text-[11px] text-slate-300">{incident.location}</td>
                <td className="px-4 py-3 font-mono text-[11px]">{getStatusBadge(incident.status)}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {incident.status === 'Reported' && (
                      <button onClick={() => handleAcknowledge(incident.id)} className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[10px] font-medium text-amber-300 transition hover:bg-amber-500 hover:text-slate-950">
                        Acknowledge
                      </button>
                    )}
                    {incident.status !== 'Resolved' && (
                      <button onClick={() => handleResolve(incident.id)} className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300 transition hover:bg-emerald-500 hover:text-slate-950">
                        Resolve
                      </button>
                    )}
                    {incident.status === 'Resolved' && (
                      <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-300">
                        <Check className="h-3.5 w-3.5" /> Complete
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
