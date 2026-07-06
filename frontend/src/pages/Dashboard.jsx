import React from 'react';
import MapPlaceholder from '../components/MapPlaceholder';
import AIAssistant from '../components/AIAssistant';
import IncidentsFeed from '../components/IncidentsFeed';
import { getAIRecommendationOfTheDay } from '../services/aiService';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  BrainCircuit,
  Building2,
  CarFront,
  CheckCircle2,
  CloudSun,
  Cpu,
  DatabaseZap,
  Droplets,
  Gauge,
  Globe2,
  HeartPulse,
  Microscope,
  Network,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Waves,
  Zap,
} from 'lucide-react';

export default function Dashboard() {
  const recommendation = getAIRecommendationOfTheDay();

  const kpiCards = [
    {
      title: 'Overall Risk',
      value: '95%',
      status: 'Critical',
      description: 'Citywide threat posture elevated across healthcare and transit systems.',
      icon: ShieldAlert,
      tone: 'from-rose-500/20 to-rose-400/5 border-rose-500/25 text-rose-300',
      badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    },
    {
      title: 'Hospital Occupancy',
      value: '92%',
      status: 'Critical',
      description: 'ER surge pressure remains near saturation following recent incidents.',
      icon: HeartPulse,
      tone: 'from-amber-500/20 to-amber-400/5 border-amber-500/25 text-amber-300',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    },
    {
      title: 'Traffic Severity',
      value: 'High',
      status: 'Elevated',
      description: 'Signal timing and routing interventions remain active across critical corridors.',
      icon: CarFront,
      tone: 'from-yellow-500/20 to-yellow-400/5 border-yellow-500/25 text-yellow-300',
      badge: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
    },
    {
      title: 'Air Quality',
      value: 'AQI 178',
      status: 'Watch',
      description: 'Industrial zone emissions are under sustained monitoring and mitigation.',
      icon: CloudSun,
      tone: 'from-violet-500/20 to-violet-400/5 border-violet-500/25 text-violet-300',
      badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    },
  ];

  const decisionFactors = [
    'Hospital Occupancy > 90%',
    'Multi-Vehicle Collision',
    'Heavy Traffic',
    'Poor Air Quality',
  ];

  const dataSources = [
    { label: 'Hospital API', icon: HeartPulse },
    { label: 'Traffic Cameras', icon: CarFront },
    { label: 'Air Quality Sensors', icon: CloudSun },
    { label: 'Emergency Dispatch', icon: BellRing },
    { label: 'Weather API', icon: Waves },
    { label: 'Citizen Reports', icon: Network },
  ];

  const architectureFlow = [
    { title: 'Hospital Data', icon: HeartPulse },
    { title: 'Traffic Data', icon: CarFront },
    { title: 'Air Quality', icon: CloudSun },
    { title: 'Citizen Reports', icon: Network },
    { title: 'Google Cloud Storage', icon: DatabaseZap },
    { title: 'BigQuery', icon: DatabaseZap },
    { title: 'NVIDIA RAPIDS GPU Analytics', icon: Cpu },
    { title: 'Gemini AI', icon: Sparkles },
    { title: 'CommunityOS AI Dashboard', icon: BrainCircuit },
  ];

  const techBadges = [
    { label: 'Google Cloud Storage', icon: DatabaseZap },
    { label: 'BigQuery', icon: DatabaseZap },
    { label: 'Gemini 2.5 Flash', icon: Sparkles },
    { label: 'NVIDIA RAPIDS', icon: Cpu },
    { label: 'React', icon: Activity },
    { label: 'FastAPI', icon: Zap },
    { label: 'TailwindCSS', icon: Gauge },
  ];

  const impactMetrics = [
    { title: 'Emergency Response', value: '+28%', detail: 'Improved dispatch coverage', icon: ArrowUpRight },
    { title: 'Decision Time', value: '45 min → 8 sec', detail: 'Accelerated triage workflow', icon: TrendingUp },
    { title: 'Hospital Overload', value: '-17%', detail: 'Relief achieved through diversion', icon: ArrowDown },
    { title: 'Population Protected', value: '50,000+', detail: 'Residents covered in demo scenario', icon: ShieldCheck },
  ];

  return (
    <div className="animate-slide-up space-y-6 p-4 md:p-6 lg:p-8">
      <section className="relative overflow-hidden rounded-[28px] border border-slate-800/80 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 shadow-[0_24px_70px_rgba(2,6,23,0.45)] md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.22),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(129,140,248,0.16),_transparent_28%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-300">
              <BrainCircuit className="h-3.5 w-3.5" />
              Executive Command Intelligence
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">CommunityOS AI</h1>
              <p className="mt-3 text-lg font-medium text-sky-200 md:text-xl">AI Decision Intelligence Platform for Smart Cities</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                Transforming fragmented city data into real-time actionable decisions using Google Cloud, Gemini AI, and GPU-accelerated analytics.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-200">Live fusion: 6 data streams</div>
              <div className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">Secure multi-agency operations</div>
            </div>
          </div>

          <div className="rounded-[22px] border border-slate-700/70 bg-slate-900/70 p-5 shadow-2xl backdrop-blur">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">Decision Readiness</p>
                <p className="mt-2 text-xl font-semibold text-white">Mission Control</p>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-2.5 text-emerald-200">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-sky-200/80">Confidence</p>
                  <p className="mt-2 text-3xl font-semibold text-white">95%</p>
                </div>
                <div className="rounded-2xl border border-sky-400/20 bg-slate-950/70 p-3">
                  <Gauge className="h-5 w-5 text-sky-300" />
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-amber-200">Priority</p>
                <p className="mt-1 text-lg font-semibold text-white">Critical</p>
              </div>
              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-violet-200">Ops Window</p>
                <p className="mt-1 text-lg font-semibold text-white">Immediate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`group rounded-[22px] border bg-gradient-to-br p-5 shadow-[0_18px_45px_rgba(2,6,23,0.28)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(2,6,23,0.32)] ${card.tone}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">{card.title}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{card.value}</p>
                </div>
                <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-2.5 text-slate-200">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <p className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] ${card.badge}`}>{card.status}</p>
                <span className="text-sm text-slate-400">Live</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{card.description}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 p-2.5 text-sky-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">Decision Factors</p>
                <p className="text-sm text-slate-400">Immediate signals driving operator action</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {decisionFactors.map((factor) => (
                <li key={factor} className="flex items-center gap-3 rounded-2xl border border-slate-800/70 bg-slate-950/70 px-3 py-3 text-sm text-slate-300">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-emerald-200">AI Confidence</p>
                  <p className="mt-1 text-2xl font-semibold text-white">95%</p>
                </div>
                <div className="rounded-2xl border border-emerald-400/20 bg-slate-950/70 p-2.5 text-emerald-200">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-2.5 text-emerald-300">
                <Network className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">Connected Data Sources</p>
                <p className="text-sm text-slate-400">Operationally online and synchronizing</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {dataSources.map((source) => {
                const Icon = source.icon;
                return (
                  <div key={source.label} className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-950/70 px-3 py-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-2 text-slate-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-slate-200">{source.label}</span>
                    </div>
                    <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-2.5 text-violet-300">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">Architecture</p>
                <p className="text-sm text-slate-400">Reference flow from sensor input to decision orchestration</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {architectureFlow.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <div key={stage.title} className="flex items-center gap-3">
                    <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-3 text-slate-200">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-slate-800/70 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-200">
                      {stage.title}
                    </div>
                    {index < architectureFlow.length - 1 && <ArrowDown className="h-4 w-4 shrink-0 text-slate-500" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-2.5 text-cyan-300">
                <Microscope className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">Powered By</p>
                <p className="text-sm text-slate-400">Enterprise-grade stack for rapid decision support</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {techBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.label} className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-2 text-sm text-slate-200">
                    <Icon className="h-4 w-4 text-sky-300" />
                    {badge.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-2 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
          <MapPlaceholder />
        </div>
        <div className="overflow-hidden rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-2 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
          <AIAssistant />
        </div>
      </section>

      <section className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-white">Impact Metrics</p>
            <p className="text-sm text-slate-400">Illustrative demo metrics.</p>
          </div>
          <div className="rounded-full border border-slate-700/70 bg-slate-950/70 px-3 py-1 text-sm text-slate-400">Enterprise-grade outcomes</div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {impactMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.title} className="rounded-[20px] border border-slate-800/70 bg-slate-950/70 p-4 transition-all duration-200 hover:border-slate-600/70 hover:bg-slate-900/80">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-300">{metric.title}</p>
                  <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-2 text-sky-300">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-4 text-2xl font-semibold text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-400">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="rounded-[24px] border border-slate-800/80 bg-slate-900/70 p-2 shadow-[0_20px_55px_rgba(2,6,23,0.26)]">
        <IncidentsFeed />
      </div>
    </div>
  );
}
