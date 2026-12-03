import { useState } from 'react';
import {
  ShieldCheck,
  Globe
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function GlobalThreatMapSection({ theme: _theme }: { theme?: string }) {
  const [selectedHub, setSelectedHub] = useState<string | null>('Cayman Islands');

  const hubs = [
    { name: 'New York, USA', x: 240, y: 160, volume: '$42.8M', threat: '1.2x Normal', status: 'CLEARED' },
    { name: 'London, UK', x: 440, y: 130, volume: '$18.4M', threat: '2.1x Normal', status: 'EVALUATING' },
    { name: 'Zurich, Switzerland', x: 480, y: 140, volume: '$34.2M', threat: '4.8x Normal', status: 'EVALUATING' },
    { name: 'Cayman Islands', x: 260, y: 220, volume: '$85.0M', threat: '8.4x CRITICAL', status: 'CRITICAL' },
    { name: 'Singapore', x: 740, y: 250, volume: '$29.1M', threat: '1.5x Normal', status: 'CLEARED' },
    { name: 'Tokyo, Japan', x: 810, y: 180, volume: '$15.6M', threat: '0.9x Normal', status: 'CLEARED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Globe className="h-6 w-6 text-cyan-400" />
            <span>Interactive Global Threat Map Visualizer</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Real-time wire transfer telemetry visualizer across major international financial hubs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SpotlightCard className="p-6 lg:col-span-2 relative min-h-[420px] flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950 pointer-events-none" />

          {/* SVG Map Canvas */}
          <div className="relative z-10 w-full h-[340px]">
            <svg className="w-full h-full" viewBox="0 0 900 400">
              {/* World outline dots grid */}
              {Array.from({ length: 40 }).map((_, i) => (
                <circle key={i} cx={(i * 22) + 20} cy={100 + Math.sin(i * 0.4) * 80} r="1.5" fill="#334155" opacity="0.4" />
              ))}

              {/* Wire transfer flow curves */}
              <path d="M 260 220 Q 370 140 480 140" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
              <path d="M 240 160 Q 340 120 440 130" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 480 140 Q 610 180 740 250" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Hub Nodes */}
              {hubs.map((h, idx) => (
                <g key={idx} onClick={() => setSelectedHub(h.name)} className="cursor-pointer group">
                  <circle cx={h.x} cy={h.y} r={h.status === 'CRITICAL' ? '12' : '8'} fill={h.status === 'CRITICAL' ? 'rgba(244,63,94,0.3)' : 'rgba(56,189,248,0.25)'} className="animate-ping" />
                  <circle cx={h.x} cy={h.y} r="6" fill={h.status === 'CRITICAL' ? '#f43f5e' : '#38bdf8'} />
                  <text x={h.x} y={h.y - 14} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" className="font-mono shadow-sm">{h.name}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="relative z-10 flex justify-between items-center text-xs font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>📡 ACTIVE WIRE TELEMETRY: ONLINE</span>
            <span className="text-cyan-400 font-bold">SWIFT NET MESH: ACTIVE</span>
          </div>
        </SpotlightCard>

        {/* Hub Detail Panel */}
        <SpotlightCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>Node Telemetry Inspector</span>
            </h3>

            {selectedHub ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl space-y-2">
                  <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block font-mono">{selectedHub}</span>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs text-slate-300">24h Ingress Volume:</span>
                    <span className="text-sm font-extrabold text-white font-mono">{hubs.find(h => h.name === selectedHub)?.volume}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Threat Index:</span>
                    <span className="text-xs font-bold text-rose-400 font-mono">{hubs.find(h => h.name === selectedHub)?.threat}</span>
                  </div>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <span className="text-xs font-bold text-slate-300 block uppercase">Active Ingress Wire Logs</span>
                  <div className="p-3 bg-slate-950/80 border border-white/5 rounded-xl text-slate-300 space-y-1">
                    <p className="text-rose-300 font-bold">⚠️ CRITICAL: Outflow scale &gt; 0.08</p>
                    <p className="text-[10px] text-slate-400">Target Vault: SG_VAULT_01</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic py-8 text-center">Click any node on the globe to inspect wire telemetry.</p>
            )}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 13. EXECUTIVE EXPORT & AUDIT REPORTING HUB
// ==========================================
