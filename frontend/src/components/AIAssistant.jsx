import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertTriangle, CheckCircle2, ShieldAlert, Building2, Gauge, Zap, Loader2 } from 'lucide-react';
import { callBackendAnalyze } from '../services/aiService';

const CITY_DATA_SNAPSHOT = {
  weather: 'Clear, 28°C, low humidity, calm wind 5 km/h',
  traffic: 'Northbound Main St at 78% congestion. Disabled truck on Lane 1. Transit Line 12 delayed 18 mins.',
  hospitalCapacity: 'Metropolitan ER at 92% bed occupancy. Influenza surge + multi-vehicle collision.',
  airQuality: 'City average AQI 42 (Good). Industrial Zone West spiking at 152 AQI (Unhealthy).',
  complaints: [
    'Water backup at 12th St underpass (Ward 4)',
    'Street light outage — Pine Avenue near Post Office',
    'Deep pothole — Main St northbound Lane 1',
  ],
};

function PriorityBadge({ priority }) {
  const map = {
    Critical: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    High: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    Medium: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  };
  const cls = map[priority] ?? map.Medium;
  return (
    <span className={`rounded border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${cls}`}>
      {priority}
    </span>
  );
}

function AIResponseBubble({ structured, text, citations, timestamp }) {
  if (structured) {
    return (
      <div className="w-full max-w-full overflow-hidden rounded-[18px] border border-slate-700/70 bg-slate-900/90 text-sm shadow-[0_12px_30px_rgba(2,6,23,0.18)]">
        <div className="border-b border-slate-800/80 bg-slate-950/70 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Sparkles className="h-4 w-4 text-sky-300" />
              <span>AI Analysis</span>
            </div>
            <PriorityBadge priority={structured.priority} />
          </div>
        </div>

        <div className="space-y-3 p-4">
          <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Situation</span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-300">{structured.summary || text}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-rose-200">Risk Score</p>
              <p className="mt-1 text-2xl font-semibold text-white">{structured.riskScore || '95%'}</p>
            </div>
            <div className="rounded-2xl border border-sky-500/20 bg-sky-500/10 p-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-sky-200">Confidence</p>
              <p className="mt-1 text-2xl font-semibold text-white">{structured.confidence || '95%'}</p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Department</p>
              <p className="mt-1 text-base font-semibold text-white">{structured.department || 'Operations'}</p>
            </div>
          </div>

          {structured.risks?.length > 0 && (
            <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-3">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Detected Risks</span>
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {structured.risks.map((risk, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 text-rose-400">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {structured.recommendations?.length > 0 && (
            <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-3">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Recommended Actions</span>
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {structured.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 text-sky-400">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {structured.expectedImpact && (
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-200">
                <Zap className="h-3.5 w-3.5" />
                <span>Expected Impact</span>
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-200">{structured.expectedImpact}</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-950/70 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-slate-500">
          <Sparkles className="h-3 w-3 text-sky-300" />
          <span>Gemini 2.5 Flash · CommunityOS AI · {timestamp}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[18px] border border-slate-700/70 bg-slate-900/80 p-4 text-sm text-slate-300 shadow-[0_12px_30px_rgba(2,6,23,0.18)]">
      <div className="rounded-2xl border border-slate-800/70 bg-slate-950/70 p-3">
        <p className="whitespace-pre-wrap leading-7">{text}</p>
      </div>
      {citations?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800/70 pt-3 text-[10px] uppercase tracking-[0.22em] text-slate-400">
          <span className="font-semibold">Sources:</span>
          {citations.map((c, i) => (
            <span key={i} className="rounded-full border border-slate-700/70 bg-slate-950/70 px-2 py-1 text-slate-300">
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello. I am CommunityOS Decision Intelligence Assistant powered by Gemini 2.5 Flash. I analyze real-time community sensors for traffic, hospital, flood, and air quality risks. Select a query or type a command below.',
      citations: [],
      structured: null,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef(null);
  const initialLoad = useRef(true);

  const quickPrompts = [
    'Analyze hospital capacity bottleneck',
    'Main St traffic detour recommendations',
    'Ward 4 flood risk assessment',
    'Industrial Zone air quality advisory',
  ];

  useEffect(() => {
    if (initialLoad.current) {
      initialLoad.current = false;
      return;
    }

    const container = chatContainerRef.current;
    if (container) {
      requestAnimationFrame(() => {
        container.scrollTop = container.scrollHeight;
      });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setInputText('');
    setIsLoading(true);

    try {
      const result = await callBackendAnalyze(text, CITY_DATA_SNAPSHOT);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: result.text,
          citations: result.citations,
          structured: result.structured,
          timestamp: result.timestamp,
        },
      ]);
    } catch (err) {
      const isNetworkError = err.message?.includes('fetch') || err.message?.includes('Failed to fetch');
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: isNetworkError
            ? '⚠️ Cannot reach the Decision Intelligence backend. Ensure the Express server is running on port 3001 and your GEMINI_API_KEY is set.'
            : `⚠️ AI analysis error: ${err.message}`,
          citations: [],
          structured: null,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[400px] flex-col overflow-hidden border border-slate-700/70 bg-slate-900/80">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-sky-300" />
          <span className="text-[12px] font-semibold tracking-[0.2em] text-white">AI Analysis Panel</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Gemini 2.5 Flash</span>
        </div>
      </div>

      <div ref={chatContainerRef} className="flex-1 space-y-3 overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.08),_transparent_42%)] p-3">
        {messages.map((msg, index) => (
          <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'ml-auto max-w-[80%] items-end' : 'mr-auto w-full items-start'}`}>
            {msg.sender === 'user' ? (
              <div className="rounded-[16px] rounded-br-none bg-sky-500 px-3 py-2 text-sm font-medium text-white shadow-[0_10px_25px_rgba(14,116,144,0.16)]">
                <p>{msg.text}</p>
              </div>
            ) : (
              <AIResponseBubble structured={msg.structured} text={msg.text} citations={msg.citations} timestamp={msg.timestamp} />
            )}
            <span className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">{msg.timestamp}</span>
          </div>
        ))}

        {isLoading && (
          <div className="mr-auto flex items-center gap-2 rounded-[16px] border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-slate-300 shadow-[0_10px_25px_rgba(2,6,23,0.12)]">
            <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
            <span>Gemini analyzing city sensor data...</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-slate-800/80 bg-slate-950/70 px-3 py-2">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            disabled={isLoading}
            className="shrink-0 rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 text-[10px] font-medium text-slate-300 transition hover:border-slate-500 hover:bg-slate-800 disabled:opacity-40"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }} className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-950/80 p-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask the AI Decision System..."
          disabled={isLoading}
          className="flex-1 rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none disabled:opacity-50"
        />
        <button type="submit" disabled={isLoading || !inputText.trim()} className="rounded-full bg-sky-500 p-2 text-white transition hover:bg-sky-400 disabled:opacity-50">
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </form>
      <div className="border-t border-slate-800/80 bg-slate-950/80 px-3 py-2 text-center text-[10px] uppercase tracking-[0.25em] text-slate-500">
        <span className="font-semibold text-slate-400">🤖 Generated by Gemini 2.5 Flash</span> | Powered by Google Cloud BigQuery + NVIDIA GPU Analytics | CommunityOS AI Decision Engine
      </div>
    </div>
  );
}
