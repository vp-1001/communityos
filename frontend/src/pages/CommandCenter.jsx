import React, { useState } from 'react';
import { getAIRecommendations } from '../services/aiService';
import { ShieldCheck, XCircle, Play, CheckCircle2, FileText, Activity } from 'lucide-react';

export default function CommandCenter() {
  const [recommendations, setRecommendations] = useState(
    getAIRecommendations().map(rec => ({ ...rec, status: 'Pending' }))
  );
  
  const [executionLog, setExecutionLog] = useState([
    { timestamp: '14:25:01', event: 'AI Core initiated scan for anomaly correlation.', status: 'System' },
    { timestamp: '14:26:12', event: 'Detected ER bed availability threshold breach (92% occupancy).', status: 'Warning' }
  ]);

  const handleAction = (id, actionType) => {
    setRecommendations(prev =>
      prev.map(rec => {
        if (rec.id === id) {
          // Log the action
          const time = new Date().toLocaleTimeString();
          const logMsg = actionType === 'Approved' 
            ? `APPROVED: Dispatching automated directive for ${rec.assignedDepartment}.` 
            : `REJECTED: Operator overrode recommended actions for ${rec.assignedDepartment}.`;
          
          setExecutionLog(log => [
            { timestamp: time, event: logMsg, status: actionType },
            ...log
          ]);
          
          return { ...rec, status: actionType };
        }
        return rec;
      })
    );
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'High': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    }
  };

  return (
    <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 animate-slide-up">
      
      {/* Left Columns: Recommendations Board */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center space-x-2 border-b border-[#303136] pb-3">
          <Activity className="h-5 w-5 text-[#1a73e8]" />
          <div>
            <h1 className="text-lg font-bold text-white leading-none">Decision Intel Command Center</h1>
            <p className="text-xs text-gray-400 mt-1">Review, authorize, or decline AI-generated community mitigation directives.</p>
          </div>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div 
              key={rec.id} 
              className={`console-card p-4 bg-[#1e1e1e] border transition-all duration-150 ${
                rec.status === 'Approved' 
                  ? 'border-emerald-500/50 bg-[#1e2320]' 
                  : rec.status === 'Rejected' 
                  ? 'border-rose-500/30 opacity-60' 
                  : 'border-[#303136] hover:border-gray-600'
              }`}
            >
              {/* Header Info */}
              <div className="flex items-start justify-between border-b border-[#303136]/65 pb-2.5 mb-3 text-xs">
                <div className="flex items-center space-x-2.5">
                  <span className={`px-2 py-0.5 rounded border text-[10px] uppercase font-semibold font-mono ${getPriorityColor(rec.priority)}`}>
                    {rec.priority}
                  </span>
                  <span className="text-gray-400 font-mono">Confidence: <b className="text-white">{(rec.confidence * 100).toFixed(0)}%</b></span>
                </div>
                
                {/* Department Info */}
                <span className="text-[10px] text-gray-400 font-mono bg-[#141517] px-2 py-0.5 rounded border border-[#303136]">
                  {rec.assignedDepartment}
                </span>
              </div>

              {/* Body Content */}
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-gray-500 block text-[9px] uppercase font-mono">Executive Summary</span>
                  <p className="text-gray-200 leading-relaxed font-medium">{rec.executiveSummary}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div>
                    <span className="text-[#db4437] block text-[9px] uppercase font-mono font-semibold">Detected Core Risks</span>
                    <p className="text-gray-400 leading-relaxed">{rec.detectedRisks}</p>
                  </div>
                  <div>
                    <span className="text-[#1a73e8] block text-[9px] uppercase font-mono font-semibold">Recommended Mitigation Actions</span>
                    <p className="text-gray-300 leading-relaxed font-medium">{rec.recommendedActions}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-[#303136]/65 flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-500">ID: {rec.id}</span>
                
                <div className="flex items-center space-x-2">
                  {rec.status === 'Pending' ? (
                    <>
                      <button
                        onClick={() => handleAction(rec.id, 'Rejected')}
                        className="flex items-center space-x-1 px-3 py-1 rounded border border-[#3c4043] hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/30 text-xs text-gray-400 cursor-pointer transition"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Decline Action</span>
                      </button>
                      <button
                        onClick={() => handleAction(rec.id, 'Approved')}
                        className="flex items-center space-x-1 px-3 py-1 rounded bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold cursor-pointer transition"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Authorize Dispatch</span>
                      </button>
                    </>
                  ) : (
                    <div className="flex items-center space-x-1.5 text-xs font-mono">
                      {rec.status === 'Approved' ? (
                        <span className="text-emerald-400 flex items-center bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Authorized & Deployed
                        </span>
                      ) : (
                        <span className="text-rose-400 flex items-center bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 font-semibold">
                          <XCircle className="h-3.5 w-3.5 mr-1" /> Directives Cancelled
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Execution Audit Trail Log */}
      <div className="lg:col-span-4 space-y-4">
        <div className="console-card h-full bg-[#1e1e1e] border border-[#303136] flex flex-col min-h-[450px]">
          <div className="flex items-center space-x-2 border-b border-[#303136] px-4 py-3 bg-[#1c1d20]">
            <FileText className="h-4 w-4 text-[#1a73e8]" />
            <span className="text-[12px] font-bold text-white tracking-wide">Mitigation Audit Dispatch Trail</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-[11px] leading-relaxed">
            {executionLog.map((log, idx) => (
              <div key={idx} className="border-b border-[#303136]/30 pb-2">
                <div className="flex items-center justify-between text-gray-500 text-[10px] mb-0.5">
                  <span>{log.timestamp}</span>
                  <span className={`text-[9px] uppercase font-bold px-1 rounded ${
                    log.status === 'Approved' ? 'text-emerald-400 bg-emerald-500/10' :
                    log.status === 'Rejected' ? 'text-rose-400 bg-rose-500/10' :
                    log.status === 'Warning' ? 'text-amber-400 bg-amber-500/10' : 'text-gray-400 bg-[#282a2d]'
                  }`}>
                    {log.status}
                  </span>
                </div>
                <p className="text-gray-300">{log.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}
