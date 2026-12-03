import { useState } from 'react';
import {
  TrendingUp
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function MlThreatForecastingSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [timeHorizon, setTimeHorizon] = useState<number>(24);
  const [isMitigated, setIsMitigated] = useState<boolean>(false);
  const [activeSpikeDetail, setActiveSpikeDetail] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-cyan-400" />
            <span>Time-Series Machine Learning Threat Forecasting</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Predictive LSTM neural network projecting fraud velocity spikes and confidence bounds over 24-72 hours.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Mitigation Simulation Toggle */}
          <button
            onClick={() => {
              setIsMitigated(!isMitigated);
              triggerToast(isMitigated ? "Mitigation disabled: Showing raw unmitigated threat projection." : "Mitigation active: Threat curve flattened by -68%!", isMitigated ? 'info' : 'success');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              isMitigated 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-lg shadow-emerald-500/20' 
                : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white'
            }`}
          >
            {isMitigated ? '🛡️ Mitigation Active (Curve Flattened)' : '⚡ Simulate AI Mitigation'}
          </button>

          {/* Time Horizon Selector */}
          <div className="flex space-x-1.5 bg-slate-900 border border-white/10 p-1.5 rounded-xl text-xs font-mono">
            {[24, 48, 72].map(hours => (
              <button
                key={hours}
                onClick={() => {
                  setTimeHorizon(hours);
                  triggerToast(`Switched threat forecast horizon to +${hours} Hours`, 'info');
                }}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  timeHorizon === hours ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                +{hours}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Projected Peak Ingress Stream</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white font-mono">{isMitigated ? '15,400' : '48,200'}</span>
            <span className={`text-xs font-bold font-mono ${isMitigated ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isMitigated ? '-68% Mitigated' : '+34% Spike'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">{isMitigated ? 'Adaptive AI rate-limiting successfully flattened incoming surge.' : 'Expected peak traffic at 03:00 UTC during Asian market open.'}</p>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Projected Fraud Outflow</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white font-mono">{isMitigated ? '$120K' : '$1.42M'}</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">{isMitigated ? 'Protected' : 'Quarantined'}</span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">Auto-responder rules active for high-value wire channels.</p>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">LSTM Model Confidence</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-cyan-400 font-mono">95.4%</span>
            <span className="text-xs font-bold text-cyan-300 font-mono">Upper Bound</span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">Trained on 1.2M historical transaction cycles.</p>
        </SpotlightCard>
      </div>

      {/* Visual Time-Series Forecast Graphic */}
      <SpotlightCard className="p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <span className="text-xs font-mono font-bold text-white">PREDICTIVE ATTACK VELOCITY CURVE (+{timeHorizon} HOURS)</span>
          <span className={`text-xs font-mono font-bold ${isMitigated ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>
            {isMitigated ? 'STATUS: MITIGATED SAFE BASELINE' : 'STATUS: CRITICAL ANOMALY PROJECTED'}
          </span>
        </div>

        {/* SVG Time-Series Curve */}
        <div className="relative h-56 bg-slate-950 border border-white/10 rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
          <svg className="absolute inset-0 w-full h-full p-4" preserveAspectRatio="none" viewBox="0 0 500 150">
            {/* Shading */}
            <path 
              d={isMitigated ? "M0,120 Q125,115 250,118 T500,122 L500,150 L0,150 Z" : "M0,100 Q125,20 250,70 T500,30 L500,150 L0,150 Z"} 
              fill={isMitigated ? "rgba(34,197,94,0.08)" : "rgba(6,182,212,0.08)"} 
            />
            {/* Main Forecast Line */}
            <path 
              d={isMitigated ? "M0,120 Q125,115 250,118 T500,122" : "M0,110 Q125,35 250,85 T500,45"} 
              fill="none" 
              stroke={isMitigated ? "#22c55e" : "#06b6d4"} 
              strokeWidth="3" 
            />
            {/* Projected Spike Point */}
            {!isMitigated && (
              <g 
                onClick={() => setActiveSpikeDetail('Projected Carding Botnet Surge: 48,200 req/sec from residential IP proxy cluster')}
                className="cursor-pointer"
              >
                <circle cx="250" cy="85" r="8" fill="#f43f5e" className="animate-ping" />
                <circle cx="250" cy="85" r="5" fill="#f43f5e" />
              </g>
            )}
          </svg>

          <div className="relative z-10 flex justify-between text-[10px] font-mono text-slate-500">
            <span>NOW</span>
            <span>+{timeHorizon/2}h {isMitigated ? '(Rate-Limited)' : '(Targeted Botnet Surge)'}</span>
            <span>+{timeHorizon}h</span>
          </div>

          {activeSpikeDetail && (
            <div className="relative z-10 p-2.5 bg-black/80 border border-cyan-400 text-cyan-300 text-xs font-mono rounded-xl flex justify-between items-center">
              <span>🔍 {activeSpikeDetail}</span>
              <button onClick={() => setActiveSpikeDetail(null)} className="text-slate-400 hover:text-white font-bold ml-2">✕</button>
            </div>
          )}

          <div className="relative z-10 p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs font-mono text-rose-300 flex justify-between items-center">
            <span>🚨 PREDICTIVE ALERT: {isMitigated ? 'Surge prevented via automated rate-limiting.' : `Potential Botnet Carding Sweep projected at +${timeHorizon/2}h.`}</span>
            <button
              onClick={() => {
                setIsMitigated(true);
                triggerToast('Pre-emptively increased firewall rate-limits by +25%! Curve flattened.', 'success');
              }}
              className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold text-[10px] transition-all cursor-pointer"
            >
              Pre-emptively Rate-Limit
            </button>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
