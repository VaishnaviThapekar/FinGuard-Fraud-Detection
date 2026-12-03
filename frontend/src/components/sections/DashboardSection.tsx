import React, { useState } from 'react';
import {
  Sparkles,
  FileCheck2,
  Bell,
  Globe,
  MoveLeft,
  MoveRight,
  Calendar,
  Cloud,
  Play,
  RefreshCw,
  Plus,
  TrendingUp,
  AlertTriangle,
  Clock,
  Terminal,
  Lightbulb
} from 'lucide-react';
import { GlobalTransactionGlobe, LiveWaveformMeter, SpotlightCard, AnimatedCounter } from '../shared/UiPrimitives';

// 1. DYNAMIC DRAG-BUILDER DASHBOARD SECTION
interface DashboardSectionProps {
  widgets: string[];
  setWidgets: React.Dispatch<React.SetStateAction<string[]>>;
  moveWidget: (idx: number, dir: 'left' | 'right') => void;
  isScanning: boolean;
  setIsScanning: React.Dispatch<React.SetStateAction<boolean>>;
  scanProgress: number;
  setScanProgress: React.Dispatch<React.SetStateAction<number>>;
  weatherUnit: 'C' | 'F';
  setWeatherUnit: React.Dispatch<React.SetStateAction<'C' | 'F'>>;
  customWidgets: any[];
  setCustomWidgets: React.Dispatch<React.SetStateAction<any[]>>;
  selectedEvent: string | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<string | null>>;
  notifications: any[];
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>;
  apiKey: string;
  setApiKey: React.Dispatch<React.SetStateAction<string>>;
}

export default function DashboardSection({
  widgets,
  setWidgets,
  moveWidget,
  isScanning,
  setIsScanning,
  scanProgress,
  setScanProgress,
  weatherUnit,
  setWeatherUnit,
  customWidgets,
  setCustomWidgets,
  selectedEvent,
  setSelectedEvent,
  notifications,
  setNotifications,
  apiKey,
  setApiKey
}: DashboardSectionProps) {

  // Custom widget creation fields
  const [newWidgetName, setNewWidgetName] = useState('');
  const [newWidgetType, setNewWidgetType] = useState<'counter' | 'text'>('counter');
  const [newWidgetVal, setNewWidgetVal] = useState('');

  // Revenue hover state
  const [hoveredRevMonth, setHoveredRevMonth] = useState<number | null>(null);

  // Calendar static highlight dates mapping
  const calendarEvents: Record<number, string> = {
    4: "SOC Shift Rotation Audit (10:00 AM)",
    12: "Automated Autoencoder retraining (02:00 AM)",
    19: "Compliance Verification Review (04:00 PM)",
    25: "Vulnerability Scanning run (11:00 AM)"
  };

  const handleStartScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        setNotifications(prev => [
          { id: Date.now(), message: "System Security Scan Completed. 0 active zero-day elements detected.", type: "success" },
          ...prev
        ]);
      }
    }, 120);
  };

  const rollAPIKeyFromDashboard = () => {
    const randomHex = Math.random().toString(16).substring(2, 18);
    setApiKey(`fg_live_${randomHex}`);
    setNotifications(prev => [
      { id: Date.now(), message: `Developer Key rolled successfully: fg_live_${randomHex.substring(0,6)}...`, type: "success" },
      ...prev
    ]);
  };

  const injectMockTransaction = () => {
    const txId = `tx_${Math.floor(100 + Math.random() * 900)}`;
    const amt = (Math.random() * 15000 + 500).toFixed(2);
    const country = ["Cayman Islands", "Switzerland", "Panama", "Luxembourg", "Singapore"][Math.floor(Math.random() * 5)];
    const score = Math.floor(Math.random() * 40 + 60);

    setNotifications(prev => [
      { 
        id: Date.now(), 
        message: `CRITICAL FLAG: ${txId} of $${parseFloat(amt).toLocaleString()} from ${country} flagged. Risk Score: ${score}%`, 
        type: score > 80 ? "critical" : "info" 
      },
      ...prev
    ]);
  };

  const handleCreateCustomWidget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWidgetName.trim() || !newWidgetVal.trim()) return;

    const newId = `custom_${Date.now()}`;
    const customObj = {
      id: newId,
      title: newWidgetName.trim(),
      type: newWidgetType,
      val: newWidgetVal.trim()
    };

    setCustomWidgets(prev => [...prev, customObj]);
    setWidgets(prev => [...prev, newId]);

    // reset fields
    setNewWidgetName('');
    setNewWidgetVal('');
  };

  const removeWidget = (id: string) => {
    setWidgets(prev => prev.filter(w => w !== id));
    setCustomWidgets(prev => prev.filter(cw => cw.id !== id));
  };

  const renderWidget = (id: string, index: number) => {
    const builderControls = (
      <div className="flex items-center space-x-1.5 z-10">
        <button 
          type="button"
          onClick={() => moveWidget(index, 'left')} 
          className="p-1.5 bg-slate-900 border border-white/5 hover:border-indigo-500/20 text-slate-400 hover:text-white rounded-lg transition-all"
          title="Move Left / Up"
        >
          <MoveLeft className="h-3 w-3" />
        </button>
        <button 
          type="button"
          onClick={() => moveWidget(index, 'right')} 
          className="p-1.5 bg-slate-900 border border-white/5 hover:border-indigo-500/20 text-slate-400 hover:text-white rounded-lg transition-all"
          title="Move Right / Down"
        >
          <MoveRight className="h-3 w-3" />
        </button>
      </div>
    );

    switch (id) {
      case 'kpi_widget':
        return (
          <SpotlightCard key={id} className="p-6 md:col-span-2 lg:col-span-3 space-y-6 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Key Performance Indicators</span>
                </h3>
                <p className="text-[9px] text-slate-500">Live operational and threat metrics</p>
              </div>
              {builderControls}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Total Ingress Inflow", val: 12840290, prefix: "$", suffix: "", trend: "+18.4%", positive: true },
                { title: "Anomaly Signals Flagged", val: 14029, prefix: "", suffix: "", trend: "ELEVATED", positive: false },
                { title: "SOC Core Pipeline Latency", val: 12, prefix: "", suffix: " ms", trend: "NOMINAL", positive: true },
                { title: "Active Cleared Analysts", val: 165, prefix: "", suffix: " Online", trend: "Stable", positive: true }
              ].map((kpi, kIdx) => (
                <div key={kIdx} className="bg-slate-950/40 p-4 border border-slate-900 rounded-xl relative overflow-hidden flex flex-col justify-between h-24">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">{kpi.title}</span>
                  <div className="flex justify-between items-baseline mt-2">
                    <span className="text-2xl font-black text-white font-mono leading-none">
                      <AnimatedCounter value={kpi.val} prefix={kpi.prefix} suffix={kpi.suffix} />
                    </span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${
                      kpi.positive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' : 'bg-rose-500/10 text-rose-400 border border-rose-500/25'
                    }`}>
                      {kpi.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'globe_widget':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <Globe className="h-3.5 w-3.5 text-cyan-400" />
                  <span>3D Transaction Globe</span>
                </h3>
                <p className="text-[9px] text-slate-500">Live global streams</p>
              </div>
              {builderControls}
            </div>
            
            <GlobalTransactionGlobe />
          </SpotlightCard>
        );

      case 'revenue_widget':
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const revData = [8.4, 9.1, 8.8, 10.2, 9.5, 11.4, 10.8, 12.1, 11.5, 12.8, 12.2, 13.5];
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px] lg:col-span-2">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Revenue & Ingress Growth</span>
                </h3>
                <p className="text-[9px] text-slate-500">Monthly ingress volume tracking ($ Millions)</p>
              </div>
              {builderControls}
            </div>

            <div className="flex-1 relative flex items-center justify-center min-h-[160px] pt-4">
              <svg className="w-full h-40" viewBox="0 0 500 160">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
                  </linearGradient>
                </defs>
                {/* Gridlines */}
                {[0, 1, 2, 3].map(gridIdx => (
                  <line 
                    key={gridIdx} 
                    x1="0" 
                    y1={40 * gridIdx + 10} 
                    x2="500" 
                    y2={40 * gridIdx + 10} 
                    stroke="rgba(255,255,255,0.03)" 
                    strokeWidth="1" 
                  />
                ))}
                
                {/* SVG Line / Path */}
                <path
                  d={`M ${revData.map((val, idx) => `${(idx * 41.5) + 20}, ${150 - (val * 8)}`).join(' L ')}`}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                
                {/* Area Fill */}
                <path
                  d={`M 20, 150 L ${revData.map((val, idx) => `${(idx * 41.5) + 20}, ${150 - (val * 8)}`).join(' L ')} L 476.5, 150 Z`}
                  fill="url(#areaGrad)"
                />

                {/* Nodes */}
                {revData.map((val, idx) => {
                  const cx = (idx * 41.5) + 20;
                  const cy = 150 - (val * 8);
                  return (
                    <g key={idx}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={hoveredRevMonth === idx ? "5" : "3.5"}
                        fill={hoveredRevMonth === idx ? "#06b6d4" : "#6366f1"}
                        className="transition-all cursor-pointer"
                        onMouseEnter={() => setHoveredRevMonth(idx)}
                        onMouseLeave={() => setHoveredRevMonth(null)}
                      />
                      {hoveredRevMonth === idx && (
                        <foreignObject x={cx - 30} y={cy - 35} width="60" height="25">
                          <div className="bg-slate-950/90 text-white border border-indigo-500/30 text-[8px] font-mono py-0.5 rounded text-center shadow-lg">
                            ${val}M
                          </div>
                        </foreignObject>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-slate-500 px-1 border-t border-white/5 pt-2">
              {months.map((m, mIdx) => (
                <span key={mIdx}>{m}</span>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'fraud_widget':
        const fraudWeeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"];
        const riskVals = [45, 60, 52, 75, 91, 55, 68, 85, 78, 95];
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                  <span>Fraud Index & Threshold</span>
                </h3>
                <p className="text-[9px] text-slate-500">Autoencoder reconstruction risk analysis</p>
              </div>
              {builderControls}
            </div>

            <div className="flex-1 relative flex items-center justify-center min-h-[160px] pt-4">
              <svg className="w-full h-40" viewBox="0 0 250 160">
                <defs>
                  <linearGradient id="fraudArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0"/>
                  </linearGradient>
                </defs>
                {/* Threshold line */}
                <line x1="0" y1="50" x2="250" y2="50" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4,4" />
                <text x="5" y="45" fill="#06b6d4" className="text-[7px] font-mono">THRESHOLD (80%)</text>
                
                {/* Area and Line */}
                <path
                  d={`M 15, 150 L ${riskVals.map((val, idx) => `${(idx * 24) + 15}, ${150 - (val * 1.2)}`).join(' L ')}`}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <path
                  d={`M 15, 150 L ${riskVals.map((val, idx) => `${(idx * 24) + 15}, ${150 - (val * 1.2)}`).join(' L ')} L 231, 150 Z`}
                  fill="url(#fraudArea)"
                />

                {/* Nodes with animate alert on critical */}
                {riskVals.map((val, idx) => {
                  const cx = (idx * 24) + 15;
                  const cy = 150 - (val * 1.2);
                  const isCritical = val >= 80;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={isCritical ? "4" : "2.5"}
                      fill={isCritical ? "#f43f5e" : "#fda4af"}
                      className={isCritical ? "animate-pulse" : ""}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-slate-500 px-1 border-t border-white/5 pt-2">
              {fraudWeeks.map(w => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'transactions_overview_widget':
        return (
          <SpotlightCard key={id} className="p-6 md:col-span-2 lg:col-span-3 flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Terminal className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Transaction Overview Log</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Live operational ledger logs</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block">
                  <LiveWaveformMeter bars={16} color="cyan" />
                </div>
                {builderControls}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm font-mono text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-400 uppercase text-xs font-extrabold tracking-wider">
                    <th className="py-3 px-2">Transaction ID</th>
                    <th className="py-3 px-2">Source Location</th>
                    <th className="py-3 px-2">Destination</th>
                    <th className="py-3 px-2 text-right">Amount</th>
                    <th className="py-3 px-2 text-right">Risk Score</th>
                    <th className="py-3 px-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {[
                    { id: "tx_993", src: "Cayman Islands", dst: "SG_VAULT_01", amt: "$8,500.00", risk: 91, status: "CRITICAL" },
                    { id: "tx_992", src: "Switzerland", dst: "CH_CORP_04", amt: "$1,200.00", risk: 56, status: "EVALUATING" },
                    { id: "tx_991", src: "New York, USA", dst: "US_FED_B3", amt: "$240,500.00", risk: 14, status: "CLEARED" }
                  ].map(tx => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 px-2 font-bold text-white text-sm">{tx.id}</td>
                      <td className="py-3.5 px-2 text-slate-200 font-medium">{tx.src}</td>
                      <td className="py-3.5 px-2 text-slate-300 font-mono">{tx.dst}</td>
                      <td className="py-3.5 px-2 text-right font-extrabold text-white text-sm">{tx.amt}</td>
                      <td className="py-3.5 px-2 text-right font-extrabold text-white text-sm">{tx.risk}%</td>
                      <td className="py-3.5 px-2 text-center">
                        <span className={`px-3 py-1 rounded-lg text-xs font-extrabold border shadow-sm ${
                          tx.status === 'CRITICAL' 
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                            : tx.status === 'EVALUATING'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SpotlightCard>
        );

      case 'summary_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <FileCheck2 className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Compliance Summary</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Monthly audit evaluations</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-4">
              {[
                { title: "KYC Onboarding approvals", percent: 98 },
                { title: "Cayman Islands Outflow scale", percent: 5 },
                { title: "Autoencoder classification score", percent: 99 }
              ].map((prog, pIdx) => (
                <div key={pIdx} className="space-y-1.5">
                  <div className="flex justify-between text-xs md:text-sm font-mono font-semibold">
                    <span className="text-slate-200">{prog.title}</span>
                    <span className="font-extrabold text-white">{prog.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500 shadow-sm" 
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'activities_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Clock className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Recent Analyst Activities</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Operational security audits</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-3.5 max-h-[180px] overflow-y-auto pr-1">
              {[
                { action: "Admin credentials check", desc: "Verifying credentials and logs clearance parameters.", time: "12m ago" },
                { action: "Token signature refresh", desc: "JWT crypt-signature rotated from profile controls.", time: "1h ago" },
                { action: "Compliance scan run", desc: "Checked Cayman Islands node integrity constraints.", time: "3h ago" }
              ].map((act, aIdx) => (
                <div key={aIdx} className="flex justify-between items-start text-xs font-mono border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="font-bold text-white text-xs md:text-sm">{act.action}</p>
                    <p className="text-xs text-slate-300 font-sans">{act.desc}</p>
                  </div>
                  <span className="text-xs text-cyan-400 font-bold ml-2 whitespace-nowrap">{act.time}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'live_notifs_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Bell className="h-4.5 w-4.5 text-rose-400" />
                  <span>Live Threat Alert Console</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Streaming critical anomalies</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="hidden sm:block">
                  <LiveWaveformMeter bars={10} color="rose" />
                </div>
                {builderControls}
              </div>
            </div>

            <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1 font-mono text-xs">
              {notifications.map(n => (
                <div key={n.id} className={`p-2.5 rounded-xl border flex items-center justify-between font-semibold ${
                  n.type === 'critical' 
                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-300' 
                    : n.type === 'success' 
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' 
                    : 'bg-slate-900/80 border-slate-700 text-slate-200'
                }`}>
                  <span className="truncate max-w-[200px] text-xs md:text-sm">{n.message}</span>
                  <span className="text-xs font-bold text-rose-400 animate-pulse ml-2">LIVE</span>
                </div>
              ))}
              {notifications.length === 0 && (
                <p className="text-xs text-slate-400 italic py-6 text-center font-medium">No active threats detected.</p>
              )}
            </div>
          </SpotlightCard>
        );

      case 'insights_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Lightbulb className="h-4.5 w-4.5 text-amber-400" />
                  <span>AI Cluster Insights</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Automated risk recommendations</p>
              </div>
              {builderControls}
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-2.5">
              <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest block font-mono">RECOMMENDED ACTION</span>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-medium">
                Anomalous requests detected on developmental API endpoint logs. We advise rolling the active <strong className="text-white">API live secret key</strong> under profile settings.
              </p>
              <div className="text-xs text-slate-300 font-mono font-semibold pt-1">
                Cluster Risk Index: <span className="font-extrabold text-rose-400">8.4x normal</span>
              </div>
            </div>
          </SpotlightCard>
        );

      case 'quick_actions_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Play className="h-4.5 w-4.5 text-emerald-400" />
                  <span>Analyst Quick Operations</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Run manual audit protocols</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-3">
              {isScanning ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-cyan-300 font-bold">
                    <span>SECURITY SCANNING ACTIVE...</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300" style={{ width: `${scanProgress}%` }} />
                  </div>
                </div>
              ) : (
                <button 
                  type="button"
                  onClick={handleStartScan}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs md:text-sm font-extrabold transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Trigger Security Scan</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button 
                  type="button"
                  onClick={rollAPIKeyFromDashboard}
                  className="py-2.5 bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Roll API Key</span>
                </button>
                <button 
                  type="button"
                  onClick={injectMockTransaction}
                  className="py-2.5 bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5 text-rose-400" />
                  <span>Mock Threat</span>
                </button>
              </div>

              <div className="text-xs font-mono text-slate-400 text-center uppercase tracking-widest pt-1 font-semibold">
                Active Key: <span className="text-cyan-300">{apiKey.substring(0, 14)}...</span>
              </div>
            </div>
          </SpotlightCard>
        );

      case 'calendar_widget':
        const days = Array.from({ length: 30 }, (_, i) => i + 1);
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Calendar className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Operations Calendar</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Security event scheduler</p>
              </div>
              {builderControls}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-slate-400 font-extrabold mb-2">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, dIdx) => (
                <span key={dIdx}>{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map(d => {
                const hasEvent = !!calendarEvents[d];
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      if (hasEvent) {
                        setSelectedEvent(calendarEvents[d]);
                      } else {
                        setSelectedEvent(null);
                      }
                    }}
                    className={`h-7 w-7 rounded-lg text-[9px] font-mono flex items-center justify-center transition-all ${
                      hasEvent 
                        ? 'bg-indigo-500 font-extrabold text-white border border-indigo-400 shadow-md shadow-indigo-500/20' 
                        : 'bg-slate-950/40 border border-transparent text-slate-400 hover:border-slate-800'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            {selectedEvent ? (
              <div className="mt-3 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[9px] text-indigo-300 font-mono text-center truncate">
                📅 {selectedEvent}
              </div>
            ) : (
              <div className="mt-3 p-2 bg-slate-950/60 border border-slate-900 rounded-xl text-[9px] text-slate-500 font-mono text-center">
                Click highlight date to check event
              </div>
            )}
          </SpotlightCard>
        );

      case 'weather_widget':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Cloud className="h-3.5 w-3.5 text-cyan-400" />
                  <span>SOC Location Weather</span>
                </h3>
                <p className="text-[9px] text-slate-500">Security Operations Center environment</p>
              </div>
              {builderControls}
            </div>

            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center">
                  <Cloud className="h-7 w-7 text-indigo-400 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">New York, USA</h4>
                  <p className="text-[9px] text-slate-500 uppercase font-mono">SOC Headquarters</p>
                </div>
              </div>
              <div className="text-right">
                <h3 className="text-3xl font-black text-white font-mono leading-none">
                  {weatherUnit === 'C' ? '19°C' : '66°F'}
                </h3>
                <button 
                  type="button"
                  onClick={() => setWeatherUnit(weatherUnit === 'C' ? 'F' : 'C')}
                  className="text-[8px] font-bold text-indigo-400 hover:text-indigo-300 underline font-mono tracking-widest uppercase mt-1.5"
                >
                  Switch to °{weatherUnit === 'C' ? 'F' : 'C'}
                </button>
              </div>
            </div>

            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-3 text-[9px] font-mono text-slate-400 leading-normal">
              🌧 Humidity: 72% • Wind: 8km/h. Environment is optimal for high-capacity hardware operation.
            </div>
          </SpotlightCard>
        );

      case 'custom_widget_creator':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Plus className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Custom Widget Creator</span>
                </h3>
                <p className="text-[9px] text-slate-500">Inject custom analyst note widgets</p>
              </div>
              {builderControls}
            </div>

            <form onSubmit={handleCreateCustomWidget} className="space-y-2 text-xs">
              <input 
                type="text" 
                placeholder="Widget Name (e.g. Server Latency)" 
                value={newWidgetName}
                onChange={e => setNewWidgetName(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-slate-300 focus:outline-none"
              />
              
              <div className="flex gap-2">
                <select 
                  value={newWidgetType}
                  onChange={e => setNewWidgetType(e.target.value as any)}
                  className="bg-slate-950 border border-slate-900 rounded-lg px-2 py-1.5 text-[10px] text-slate-400 focus:outline-none"
                >
                  <option value="counter">Counter</option>
                  <option value="text">Text Note</option>
                </select>
                
                <input 
                  type="text" 
                  placeholder={newWidgetType === 'counter' ? "Number (e.g. 842)" : "Message/Note"}
                  value={newWidgetVal}
                  onChange={e => setNewWidgetVal(e.target.value)}
                  required
                  className="flex-grow bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-slate-300 focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-[10px] font-bold transition-all shadow-md shadow-indigo-500/10"
              >
                Create Custom Widget
              </button>
            </form>
          </SpotlightCard>
        );

      default:
        // Check if it is a custom widget entry
        const custom = customWidgets.find(cw => cw.id === id);
        if (custom) {
          return (
            <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                    <span>{custom.title}</span>
                  </h3>
                  <p className="text-[9px] text-slate-500 font-mono">Custom Analyst Widget</p>
                </div>
                
                <div className="flex items-center space-x-1.5 z-10">
                  <button onClick={() => moveWidget(index, 'left')} className="p-1 hover:bg-slate-800 rounded"><MoveLeft className="h-3 w-3" /></button>
                  <button onClick={() => moveWidget(index, 'right')} className="p-1 hover:bg-slate-800 rounded"><MoveRight className="h-3 w-3" /></button>
                  <button 
                    type="button"
                    onClick={() => removeWidget(id)}
                    className="p-1 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-300 hover:text-rose-200 rounded text-[9px] font-mono"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center flex-1 flex flex-col justify-center items-center">
                {custom.type === 'counter' ? (
                  <h2 className="text-4xl font-extrabold text-white font-mono leading-none">
                    <AnimatedCounter value={Number(custom.val) || 0} />
                  </h2>
                ) : (
                  <p className="text-xs text-slate-300 font-light leading-relaxed">{custom.val}</p>
                )}
              </div>
            </SpotlightCard>
          );
        }
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {widgets.map((w, idx) => renderWidget(w, idx))}
    </div>
  );
}
