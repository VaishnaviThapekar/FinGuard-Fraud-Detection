import { useState, useEffect, useRef } from 'react';
import {
  Shield,
  BrainCircuit,
  Sparkles,
  Search,
  ShieldCheck,
  Globe,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Sun,
  Moon,
  Zap,
  Award,
  CheckCircle2
} from 'lucide-react';
import { ParticleBackground } from '../shared/UiPrimitives';

interface LandingPageProps {
  onStartDemo: () => void;
  onLoginDirect?: () => void;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
}

export default function LandingPage({ onStartDemo, onLoginDirect, theme, setTheme }: LandingPageProps) {
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({});

  // Real-time metric fluctuation simulation
  const [anomalyValue, setAnomalyValue] = useState(0.0984);
  const [liveTriggersCount, setLiveTriggersCount] = useState(14029);

  useEffect(() => {
    const metricInterval = setInterval(() => {
      setAnomalyValue(prev => {
        const diff = (Math.random() - 0.5) * 0.006;
        return Math.max(0.005, Math.min(0.25, Number((prev + diff).toFixed(4))));
      });
      setLiveTriggersCount(prev => prev + (Math.random() > 0.45 ? 1 : 0));
    }, 1500);
    return () => clearInterval(metricInterval);
  }, []);

  const toggleFaq = (idx: number) => {
    setFaqOpen(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 relative overflow-x-hidden ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#0B0D10] text-[#F8FAFC]'
    }`}>
      {/* Dynamic Grid Background with Floating Blur Nodes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-90">
        <div className="absolute top-1/4 left-1/10 w-[480px] h-[480px] bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/10 w-[600px] h-[600px] bg-cyan-400/18 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[420px] h-[420px] bg-purple-500/20 rounded-full blur-3xl" />
      </div>

      <ParticleBackground theme={theme} />

      {/* Global CSS light theme overrides */}
      {theme === 'light' && (
        <style dangerouslySetInnerHTML={{__html: `
          body, html, .min-h-screen { 
            background-color: #f8fafc !important; 
            background-image: radial-gradient(rgba(99, 102, 241, 0.04) 1.5px, transparent 1.5px) !important; 
            background-size: 24px 24px !important; 
            color: #0f172a !important; 
          }
          .glass-panel { 
            background: rgba(255, 255, 255, 0.85) !important; 
            backdrop-filter: blur(16px) !important;
            border-color: rgba(99, 102, 241, 0.08) !important; 
            color: #1e293b !important; 
            box-shadow: 0 20px 40px -15px rgba(99, 102, 241, 0.08) !important;
          }
          .glass-card { 
            background: #ffffff !important; 
            border-color: rgba(99, 102, 241, 0.08) !important; 
            color: #334155 !important; 
            box-shadow: 0 8px 30px -4px rgba(99, 102, 241, 0.04) !important;
          }
          .text-slate-300 { color: #475569 !important; }
          .text-slate-400 { color: #475569 !important; }
          .text-slate-500 { color: #64748b !important; }
          .text-white { color: #0f172a !important; }
          .border-white\\/5 { border-color: rgba(99, 102, 241, 0.08) !important; }
          .border-white\\/10 { border-color: rgba(99, 102, 241, 0.12) !important; }
          .bg-slate-950 { background: #f1f5f9 !important; }
          .bg-slate-950\\/20 { background: rgba(241, 245, 249, 0.6) !important; }
          .bg-slate-950\\/40 { background: rgba(241, 245, 249, 0.9) !important; }
          .bg-slate-900 { background: #ffffff !important; border-color: rgba(99, 102, 241, 0.08) !important; }
          .bg-slate-900\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
          .bg-slate-900\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
          .bg-\\[\\#13161A\\] { background: #f1f5f9 !important; }
          .bg-\\[\\#13161A\\]\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
          .bg-\\[\\#13161A\\]\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
          .text-indigo-400 { color: #4f46e5 !important; }
          .text-cyan-400 { color: #0891b2 !important; }
          .text-emerald-400 { color: #16a34a !important; }
          .text-rose-400 { color: #dc2626 !important; }
          .text-rose-300 { color: #b91c1c !important; }
        `}} />
      )}

      {/* 1. HEADER / NAVIGATION */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b py-3.5 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ${
        theme === 'light' 
          ? 'bg-white/85 border-slate-200/80 shadow-sm' 
          : 'bg-[#0B0D14]/85 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
      }`}>
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-[#12141d] border border-[#6366f1]/40 rounded-xl shadow-[0_0_12px_rgba(99,102,241,0.35)] flex items-center justify-center">
            <Shield className="h-5 w-5 text-[#6366f1] drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]" strokeWidth={2.2} />
          </div>
          <span className="text-base md:text-lg font-extrabold tracking-widest uppercase font-mono bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">FinGuard AI</span>
        </div>

        <div className="flex items-center space-x-5">
          <a href="#features" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">Features</a>
          <a href="#architecture" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">Architecture</a>
          <a href="#faq" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">FAQ</a>

          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-xl border transition-all hover:scale-105 ${
              theme === 'light' ? 'bg-slate-200 border-slate-300 hover:bg-slate-300' : 'bg-slate-900 border-white/10 hover:bg-slate-800 hover:border-cyan-500/30'
            }`}
            title="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4 text-slate-800" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>

          <button 
            onClick={onLoginDirect || onStartDemo}
            className="px-4 py-2 bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Sign In / Login
          </button>

          <button 
            onClick={onStartDemo}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all cursor-pointer"
          >
            Live Demo Console
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
        <div className="space-y-7">
          <div className={`inline-flex items-center space-x-2.5 px-4.5 py-2 rounded-full text-xs font-bold font-mono tracking-widest uppercase border ${
            theme === 'light'
              ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm'
              : 'bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 border-cyan-400/35 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md'
          }`}>
            <Sparkles className={`h-4 w-4 animate-pulse ${theme === 'light' ? 'text-indigo-600' : 'text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]'}`} />
            <span>Multi-Agent Fraud Network v2.0</span>
          </div>

          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.04] ${
            theme === 'light' ? 'text-slate-900' : 'text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]'
          }`}>
            Collaborative AI for{" "}
            <span className={`bg-clip-text text-transparent ${
              theme === 'light' 
                ? 'bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 font-black' 
                : 'bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)]'
            }`}>
              Enterprise
            </span>{" "}
            Banking Protection
          </h1>

          <p className={`text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-xl ${
            theme === 'light' ? 'text-slate-700' : 'text-slate-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]'
          }`}>
            Secure your financial pipelines with multi-agent <span className={theme === 'light' ? 'text-indigo-600 font-bold underline decoration-indigo-400/50 underline-offset-4' : 'text-cyan-300 font-semibold underline decoration-cyan-400/40 underline-offset-4'}>LangGraph workflows</span>, unsupervised <span className={theme === 'light' ? 'text-purple-700 font-bold underline decoration-purple-400/50 underline-offset-4' : 'text-purple-300 font-semibold underline decoration-purple-400/40 underline-offset-4'}>Autoencoder anomaly detection</span>, and transparent <span className={theme === 'light' ? 'text-emerald-700 font-bold underline decoration-emerald-400/50 underline-offset-4' : 'text-emerald-300 font-semibold underline decoration-emerald-400/40 underline-offset-4'}>Shapley attribution scoring</span>.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 items-center">
            <button 
              onClick={onStartDemo}
              className="px-7 py-4 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs md:text-sm font-extrabold shadow-[0_10px_30px_rgba(6,182,212,0.35)] flex items-center space-x-2.5 hover:scale-[1.04] hover:shadow-[0_15px_40px_rgba(6,182,212,0.5)] transition-all duration-300 border border-cyan-300/30"
            >
              <span>Launch Console</span>
              <ArrowRight className="h-4.5 w-4.5 text-cyan-200" />
            </button>

            <a 
              href="#architecture"
              className={`px-6 py-4 border rounded-2xl text-xs md:text-sm font-bold flex items-center space-x-2 transition-all hover:scale-[1.03] ${
                theme === 'light' 
                  ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100 shadow-sm' 
                  : 'bg-[#13161A]/80 border-cyan-500/20 text-slate-200 hover:bg-[#1B1F24] hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10'
              }`}
            >
              <BookOpen className={`h-4 w-4 ${theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'}`} />
              <span>Developer Specs</span>
            </a>
          </div>

          {/* Quick Highlight Stats Pill Bar */}
          <div className={`pt-4 flex flex-wrap items-center gap-6 border-t text-xs font-mono ${
            theme === 'light' ? 'border-slate-200 text-slate-700' : 'border-white/10 text-slate-300'
          }`}>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>99.42%</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>ROC-AUC Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>&lt; 15ms</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Inference Speed</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Zero-Trust</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Security Architecture</span>
            </div>
          </div>
        </div>

        {/* Floating Perspective Visual Widget */}
        <div className="relative flex items-center justify-center p-2 lg:p-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-500/20 rounded-3xl blur-3xl animate-pulse" />
          <div className={`w-full max-w-md md:max-w-xl border rounded-3xl p-7 md:p-8 relative overflow-hidden transition-all duration-500 ${
            theme === 'light' 
              ? 'bg-white/95 border-indigo-200 shadow-xl text-slate-800' 
              : 'glass-card border-cyan-500/30 border-t-2 border-t-cyan-400/60 shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-slate-100 hover:border-cyan-400/60'
          }`}>
            {/* Background Ambient Glow */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-2xl pointer-events-none ${
              theme === 'light' ? 'bg-amber-300/30' : 'bg-amber-500/15'
            }`} />
            <div className={`absolute -bottom-24 -left-24 w-48 h-48 rounded-full blur-2xl pointer-events-none ${
              theme === 'light' ? 'bg-cyan-300/30' : 'bg-cyan-500/15'
            }`} />

            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${
              theme === 'light' ? 'border-slate-200' : 'border-white/10'
            }`}>
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`h-2 w-2 rounded-full animate-ping ${theme === 'light' ? 'bg-indigo-600' : 'bg-cyan-400'}`} />
                  <span className={`text-xs md:text-sm font-extrabold uppercase tracking-widest font-mono ${
                    theme === 'light' ? 'text-indigo-700' : 'text-cyan-400'
                  }`}>Live Attributions</span>
                </div>
                <p className={`text-xs font-mono font-semibold mt-1 ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                  Eval ID: <span className={theme === 'light' ? 'text-indigo-600 font-bold' : 'text-cyan-300'}>tx_{liveTriggersCount}</span>
                </p>
              </div>
              <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 border animate-pulse ${
                theme === 'light'
                  ? 'bg-amber-100 text-amber-800 border-amber-300 shadow-sm'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-500/20'
              }`}>
                <span className={`h-2 w-2 rounded-full inline-block animate-ping ${theme === 'light' ? 'bg-amber-600' : 'bg-amber-400'}`} />
                <span>HIGH RISK FLAG</span>
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs md:text-sm">
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>TX_AMOUNT</span>
                  <span className={theme === 'light' ? 'text-purple-700 font-bold' : 'text-purple-400 font-bold drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]'}>+0.82 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full w-[82%] shadow-sm shadow-purple-500/50" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>COUNTRY_MATCH</span>
                  <span className={theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-400 font-bold drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]'}>+0.54 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full w-[54%] shadow-sm shadow-amber-500/50" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-300'}>DEVICE_VELOCITY</span>
                  <span className={theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400 font-medium'}>0.00 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-slate-400 rounded-full w-[2%]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>IP_REPUTATION</span>
                  <span className={theme === 'light' ? 'text-emerald-700 font-bold' : 'text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]'}>-0.21 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full w-[21%] shadow-sm shadow-emerald-500/50" />
                </div>
              </div>
            </div>

            {/* Enhanced Sparkline simulation graph */}
            <div className={`mt-6 rounded-xl p-3.5 border shadow-inner ${
              theme === 'light' ? 'bg-slate-100/90 border-slate-200' : 'bg-[#0B0D10]/50 border-white/10'
            }`}>
              <div className={`flex justify-between text-[11px] font-mono mb-2 font-semibold ${
                theme === 'light' ? 'text-slate-600' : 'text-slate-400'
              }`}>
                <span>Anomaly Reconstruction Vector</span>
                <span className={theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-400'}>Peak Signal #8</span>
              </div>
              <div className="h-16 flex items-end space-x-2">
                {[30, 45, 38, 70, 52, 60, 85, 95, 75, 88].map((val, idx) => (
                  <div 
                    key={idx} 
                    className={`flex-1 rounded-t-md transition-all duration-500 ${
                      idx === 7 
                        ? 'bg-gradient-to-t from-amber-500 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] scale-105' 
                        : 'bg-gradient-to-t from-indigo-500/50 to-cyan-400/90 hover:from-indigo-600 hover:to-cyan-400'
                    }`} 
                    style={{ height: `${val}%` }} 
                  />
                ))}
              </div>
            </div>

            <div className={`mt-5 pt-4 border-t flex justify-between items-center text-xs md:text-sm ${
              theme === 'light' ? 'border-slate-200' : 'border-white/10'
            }`}>
              <span className={`font-mono font-semibold ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Autoencoder Loss:</span>
              <span className={`px-3 py-1 rounded-lg font-extrabold font-mono border ${
                theme === 'light' 
                  ? 'bg-amber-100 border-amber-300 text-amber-800 shadow-sm' 
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-md shadow-amber-500/20'
              }`}>
                {anomalyValue}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ENTERPRISE TRUST & COMPLIANCE BADGES (VERTICAL CARDS: BIG ICON ABOVE, NAME BELOW) */}
      <section className={`py-14 border-y px-6 md:px-12 transition-colors ${
        theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0D14]/90 border-cyan-500/20'
      }`}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
              theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'
            }`}>
              🛡️ ENTERPRISE COMPLIANCE & SECURITY BOUNDARIES
            </span>
            <h2 className={`text-2xl md:text-3xl font-black ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Audited & Certified Banking Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "SOC2 TYPE II", sub: "Audited Enterprise Security", icon: ShieldCheck, color: "cyan" },
              { title: "PCI-DSS LEVEL 1", sub: "Payment Data Protection", icon: CheckCircle2, color: "emerald" },
              { title: "ISO/IEC 27001", sub: "Global Governance Standard", icon: Award, color: "indigo" },
              { title: "GDPR & CCPA", sub: "Data Privacy Compliance", icon: Globe, color: "purple" },
            ].map((badge, idx) => {
              const BadgeIcon = badge.icon;
              return (
                <div key={idx} className={`p-6 rounded-2xl border text-center space-y-4 flex flex-col items-center justify-center transition-all hover:-translate-y-1 ${
                  theme === 'light' 
                    ? 'bg-white border-slate-200 shadow-md hover:shadow-xl text-slate-800' 
                    : 'bg-[#121624] border-white/10 shadow-xl hover:border-cyan-400/50 text-white'
                }`}>
                  <div className={`p-3.5 rounded-2xl border flex items-center justify-center ${
                    badge.color === 'cyan' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' :
                    badge.color === 'emerald' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                    badge.color === 'indigo' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                  }`}>
                    <BadgeIcon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold font-mono tracking-wider">{badge.title}</h3>
                    <p className={`text-[11px] font-medium mt-1 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>{badge.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL-TIME SYSTEM TELEMETRY BANNER (HORIZONTAL 4-COLUMN CARDS) */}
      <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className={`p-6 md:p-8 rounded-3xl border shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 font-mono text-center transition-colors ${
          theme === 'light' 
            ? 'bg-white border-indigo-100 shadow-xl text-slate-800' 
            : 'bg-gradient-to-r from-[#0E1322] via-[#12172A] to-[#18122B] border-cyan-500/30 text-white shadow-2xl'
        }`}>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>SYSTEM STATUS</span>
            <span className="text-sm md:text-base font-black text-emerald-500 flex items-center justify-center space-x-2 mt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>99.999% Operational</span>
            </span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>MODEL LATENCY (p99)</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-cyan-600' : 'text-cyan-300'}`}>11.4ms</span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>INGRESS STREAM RATE</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-indigo-600' : 'text-indigo-300'}`}>48,200 tx/sec</span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>AUTOENCODER CLUSTERS</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-purple-600' : 'text-purple-300'}`}>128 Active Nodes</span>
          </div>
        </div>
      </section>

      {/* TRUSTED FINANCIAL INSTITUTIONS TICKER */}
      <section className={`py-12 border-b px-6 md:px-12 text-center transition-colors ${
        theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-[#0B0D14]/90 border-white/10'
      }`}>
        <span className={`text-xs font-mono uppercase tracking-widest block mb-8 font-extrabold flex items-center justify-center space-x-2 ${
          theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'
        }`}>
          <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
          <span>TRUSTED BY LEADING FINANCIAL INSTITUTIONS & FINTECH ECOSYSTEMS</span>
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {[
            { name: "HORIZON BANK CORP", icon: ShieldCheck },
            { name: "APEX RESERVE", icon: Award },
            { name: "GLOBAL VAULT SYSTEMS", icon: Globe },
            { name: "CRYPTOLEDGERS INC", icon: Zap },
            { name: "CAPITAL SECURITY GROUP", icon: Shield },
          ].map((bank, bidx) => {
            const BankIcon = bank.icon;
            return (
              <div key={bidx} className={`p-4 border rounded-2xl font-mono text-xs font-black flex items-center justify-center space-x-2.5 shadow-sm transition-all hover:scale-105 ${
                theme === 'light' 
                  ? 'bg-white border-slate-300 text-slate-800 hover:border-indigo-500' 
                  : 'bg-[#131622]/90 border-white/10 text-slate-200 hover:border-cyan-400'
              }`}>
                <BankIcon className="h-4.5 w-4.5 text-indigo-500" />
                <span className="tracking-wide">{bank.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUCT INTRODUCING VIDEO / SCREENSHOT WRAPPER */}
      <section className={`py-24 border-y px-6 ${
        theme === 'light' ? 'bg-slate-100/60 border-slate-200' : 'bg-slate-950/40 border-white/10'
      }`}>
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/25 px-4 py-1.5 rounded-full text-xs text-indigo-400 font-mono tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-cyan-400" />
            <span>Interactive Demo Visualization</span>
          </div>

          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Real-Time <span className="bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Telemetry & Model Analytics</span>
          </h2>
          <p className={`text-sm md:text-base max-w-lg mx-auto leading-relaxed ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-300'
          }`}>
            Watch real-time transaction streams flow through API Gateways, Kafka queues, and FastAPI Shapley attribution inference engines.
          </p>
        </div>

        <AnalyticsVideoPlayer theme={theme} />
      </section>

      {/* 4. FEATURES GRID */}
      <section id="features" className="py-32 px-6 md:px-12 max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/25 px-4 py-1.5 rounded-full text-xs text-cyan-400 font-mono tracking-wider uppercase">
            <Shield className="h-3.5 w-3.5 animate-pulse" />
            <span>Enterprise Core Controls</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Advanced <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Fraud Detection Engine</span>
          </h2>
          <p className={`text-sm md:text-base leading-relaxed ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-300'
          }`}>
            Low-latency sub-15ms AI inference engineered for high-throughput banking networks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Collaborative Agents", desc: "LangGraph state network routers orchestrating Fraud, Compliance, and Advisory nodes.", icon: BrainCircuit, tag: "v2.4 Active", color: "from-indigo-500 to-cyan-400" },
            { title: "Reconstruction Scoring", desc: "Unsupervised deep Autoencoder models calculating reconstruction loss frontiers.", icon: Shield, tag: "Sub-15ms", color: "from-cyan-400 to-emerald-400" },
            { title: "Explainable Attributions", desc: "Local Shapley Attributions justifying transaction risk flags to compliance teams.", icon: Sparkles, tag: "Auto-calibrated", color: "from-purple-500 to-indigo-400" },
            { title: "Hybrid Indexing", desc: "Fused semantic vector queries with sparse keyword indices on Qdrant database.", icon: Search, tag: "Live Stream", color: "from-emerald-400 to-cyan-400" }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className={`border rounded-3xl p-7 space-y-5 transition-all duration-300 group hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden ${
                  theme === 'light' 
                    ? 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-indigo-500/10' 
                    : 'glass-card border-white/10 border-t-2 border-t-cyan-400/50 hover:border-cyan-400/80 hover:shadow-[0_15px_35px_rgba(6,182,212,0.15)]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className={`h-13 w-13 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md ${
                    theme === 'light'
                      ? 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                      : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                    theme === 'light' ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-white/5 border-white/10 text-cyan-300'
                  }`}>
                    {feat.tag}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className={`text-base font-bold tracking-tight ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}>{feat.title}</h3>
                  <p className={`text-xs leading-relaxed ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-300'
                  }`}>{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. ARCHITECTURE DIAGRAM SECTION */}
      <section id="architecture" className={`py-32 border-y px-6 md:px-12 ${
        theme === 'light' ? 'bg-slate-100/60 border-slate-200' : 'bg-slate-950/40 border-white/10'
      }`}>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${
              theme === 'light' ? 'text-slate-900' : 'text-white'
            }`}>
              System Topography & <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Architecture</span>
            </h2>
            <p className={`text-sm md:text-base leading-relaxed ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}>
              Distributed microservices communicating asynchronously via Kafka event streams and PostgreSQL database clusters.
            </p>
          </div>

          {/* Animated Architecture visual mockup */}
          <div className={`border rounded-3xl p-8 max-w-4xl mx-auto overflow-hidden shadow-2xl ${
            theme === 'light' ? 'bg-white border-slate-200' : 'glass-panel border-cyan-500/30'
          }`}>
            
            {/* Animated SVG Flows */}
            <svg className="w-full h-24 mb-8 hidden md:block" viewBox="0 0 800 100">
              <defs>
                <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                </linearGradient>
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -40;
                    }
                  }
                  .flow-line {
                    animation: dash 2.5s linear infinite;
                  }
                `}} />
              </defs>
              
              {/* Nodes Path */}
              <path 
                d="M 90,50 L 250,50 M 350,50 L 500,50 M 600,50 L 710,50" 
                stroke={theme === 'light' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(6, 182, 212, 0.2)'} 
                strokeWidth="3" 
                strokeLinecap="round"
              />
              <path 
                d="M 90,50 L 250,50 M 350,50 L 500,50 M 600,50 L 710,50" 
                stroke="url(#flowGrad)" 
                strokeWidth="3" 
                strokeLinecap="round"
                strokeDasharray="10, 15" 
                className="flow-line" 
              />
              
              {/* Text indicator steps */}
              <circle cx="90" cy="50" r="8" fill="#6366f1" className="animate-pulse" />
              <circle cx="300" cy="50" r="8" fill="#06b6d4" />
              <circle cx="550" cy="50" r="8" fill="#10b981" />
              <circle cx="710" cy="50" r="8" fill="#ec4899" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center font-mono text-xs">
              
              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-indigo-400 block uppercase font-bold">1. Ingress Gateway</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Spring Gateway</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Rate Limit & Auth checks</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-cyan-400 block uppercase font-bold">2. Event Broker</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Apache Kafka</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Stream processing queue</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-emerald-400 block uppercase font-bold">3. Inference Model</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>FastAPI Predictor</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Shapley score attribution</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-pink-400 block uppercase font-bold">4. Vector DB</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Qdrant Cloud</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Semantic search caching</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY STACK */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12 text-center">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Engineered with State-of-the-Art Tech Stack</h2>
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {[
            { name: "React 18", color: "hover:text-[#61dafb] hover:border-[#61dafb]/20" },
            { name: "Vite", color: "hover:text-[#646cff] hover:border-[#646cff]/20" },
            { name: "Spring Boot 3", color: "hover:text-[#6db33f] hover:border-[#6db33f]/20" },
            { name: "FastAPI", color: "hover:text-[#059669] hover:border-[#059669]/20" },
            { name: "Apache Kafka", color: "hover:text-[#ffffff] hover:border-[#ffffff]/20" },
            { name: "Qdrant DB", color: "hover:text-[#d97706] hover:border-[#d97706]/20" },
            { name: "OpenTelemetry", color: "hover:text-[#3b82f6] hover:border-[#3b82f6]/20" },
            { name: "MLflow", color: "hover:text-[#ec4899] hover:border-[#ec4899]/20" }
          ].map((tech, idx) => (
            <span 
              key={idx} 
              className={`text-xs font-bold text-slate-400 font-mono tracking-wider px-4 py-2 border border-white/5 rounded-full bg-slate-900/40 cursor-default transition-all duration-300 ${tech.color}`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Enterprise Testimonials</h2>
          <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">Read reviews from compliance analysts and engineering leads.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            { quote: "FinGuard AI SHAP attributions saved our compliance team hundreds of hours. We finally understand why transaction models flag specific anomalies.", author: "Sarah Jenkins", role: "Risk Coordinator, Horizon Bank" },
            { quote: "The LangGraph multi-agent architecture is robust. Routing network cases from gateway ingress to Qdrant semantic indexes runs sub-40ms.", author: "Marcus Vance", role: "Lead Systems Architect, CryptoLedgers Inc" }
          ].map((test, idx) => (
            <div key={idx} className="glass-card border border-white/5 rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:border-indigo-500/20 transition-all duration-300">
              <p className="text-xs md:text-sm italic text-slate-300 font-light leading-relaxed">"{test.quote}"</p>
              <div className="font-mono text-xs flex items-center space-x-3">
                <div className="h-9 w-9 bg-indigo-500/10 rounded-full flex items-center justify-center text-xs font-bold text-indigo-400">
                  {test.author.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-white text-xs">{test.author}</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL COMPARISON MATRIX SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest">TECHNICAL COMPARISON</span>
          <h2 className="text-3xl md:text-5xl font-black text-white">Next-Gen Deep Learning vs Legacy Rule Engines</h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">Traditional static rules generate high false positives. FinGuard AI combines unsupervised Autoencoders with SHAP attributions.</p>
        </div>

        <div className="overflow-x-auto glass-card border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
          <table className="w-full text-left border-collapse font-mono text-xs md:text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-4 px-6">Capability / Metric</th>
                <th className="py-4 px-6 text-slate-500">Legacy Static Rule Engines</th>
                <th className="py-4 px-6 text-cyan-400 font-bold bg-cyan-500/10 rounded-t-xl">FinGuard AI Platform</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              <tr>
                <td className="py-4 px-6 font-bold text-white">False Positive Rate</td>
                <td className="py-4 px-6 text-rose-400 font-bold">High (35% - 45%)</td>
                <td className="py-4 px-6 text-emerald-400 font-bold bg-cyan-500/5">Ultra-Low (&lt; 0.8%)</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Zero-Day Anomaly Detection</td>
                <td className="py-4 px-6 text-slate-500">❌ Fails on unseen attack vectors</td>
                <td className="py-4 px-6 text-cyan-300 font-bold bg-cyan-500/5">✅ Unsupervised Autoencoders</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Explainability & SHAP Attributions</td>
                <td className="py-4 px-6 text-slate-500">❌ Opaque "Black-Box" alerts</td>
                <td className="py-4 px-6 text-indigo-300 font-bold bg-cyan-500/5">✅ Transparent Feature Weights</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Multi-Hop Laundering Graphing</td>
                <td className="py-4 px-6 text-slate-500">❌ Single-transaction limits</td>
                <td className="py-4 px-6 text-purple-300 font-bold bg-cyan-500/5">✅ Graph Ring & Mule Detection</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-32 bg-slate-950/20 border-y border-white/5 px-6 md:px-12">
        <div className="max-w-3xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Frequently Asked Queries</h2>
            <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">Everything you need to know about the FinGuard AI pipelines.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "How accurate is the hybrid XGBoost + Autoencoder model?", a: "The Autoencoder model flags structural outliers with over 91% recall. XGBoost adds a precision layer filtering down common false positives before secondary analyst review." },
              { q: "What is the pipeline latency margin for vector similarity runs?", a: "Qdrant searches achieve sub-10ms query evaluations by caching indices and performing hybrid sparse-dense keyword fusion." },
              { q: "Can we configure additional nodes inside the LangGraph workflow?", a: "Yes, developers can register custom state endpoints and declare routing directives inside FastAPI agent schemas." }
            ].map((faq, idx) => (
              <div key={idx} className="glass-card border border-white/5 rounded-2xl p-6 space-y-4 transition-all">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center text-xs md:text-sm font-bold text-white uppercase tracking-wider text-left focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className={`h-4 w-4 text-slate-500 transform transition-transform duration-300 ${faqOpen[idx] ? 'rotate-180 text-indigo-400' : ''}`} />
                </button>
                {faqOpen[idx] && (
                  <p className="text-xs text-slate-400 font-light leading-relaxed pt-3 border-t border-white/5 transition-all">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="border-t border-white/5 py-12 px-6 md:px-12 text-center text-slate-500 text-[10px] font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <Shield className="h-4 w-4 text-indigo-500" />
<span className="text-slate-400">© 2026 FinGuard AI Research. All rights reserved.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#architecture" className="hover:text-indigo-400">Architecture</a>
            <a href="#faq" className="hover:text-indigo-400">FAQ</a>
            <a href="#contact" className="hover:text-indigo-400">Compliance Boundary</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// 9. INTERACTIVE DEMO ANALYTICS VIDEO COMPONENT
// ==========================================
function AnalyticsVideoPlayer({ theme }: { theme: 'dark' | 'light' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let frame = 0;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 450;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const nodes = [
      { x: width * 0.18, y: height * 0.5, label: "Spring API Gateway" },
      { x: width * 0.42, y: height * 0.28, label: "Kafka Event Stream" },
      { x: width * 0.42, y: height * 0.72, label: "FastAPI ML Pipeline" },
      { x: width * 0.78, y: height * 0.5, label: "Qdrant Vector Engine" },
    ];

    const particles: { x: number; y: number; targetIdx: number; progress: number; speed: number; color: string }[] = [];

    const animate = () => {
      ctx.fillStyle = theme === 'light' ? '#ffffff' : '#0B0D10';
      ctx.fillRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connections
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.25)' : 'rgba(6, 182, 212, 0.35)';
      ctx.lineWidth = 2;
      
      // Upper path
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      ctx.lineTo(nodes[1].x, nodes[1].y);
      ctx.lineTo(nodes[3].x, nodes[3].y);
      ctx.stroke();

      // Lower path
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      ctx.lineTo(nodes[2].x, nodes[2].y);
      ctx.lineTo(nodes[3].x, nodes[3].y);
      ctx.stroke();

      if (isPlaying) {
        // Spawn active data packet particles when playing
        if (Math.random() < 0.2) {
          const pathChoice = Math.random() > 0.5 ? 1 : 2;
          particles.push({
            x: nodes[0].x,
            y: nodes[0].y,
            targetIdx: pathChoice,
            progress: 0,
            speed: 0.015 + Math.random() * 0.01,
            color: pathChoice === 1 ? '#38bdf8' : '#a855f7'
          });
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.progress += p.speed;

          if (p.progress <= 1) {
            const startNode = nodes[0];
            const endNode = nodes[p.targetIdx];
            p.x = startNode.x + (endNode.x - startNode.x) * p.progress;
            p.y = startNode.y + (endNode.y - startNode.y) * p.progress;
          } else if (p.progress <= 2) {
            const startNode = nodes[p.targetIdx];
            const endNode = nodes[3];
            const p2 = p.progress - 1;
            p.x = startNode.x + (endNode.x - startNode.x) * p2;
            p.y = startNode.y + (endNode.y - startNode.y) * p2;
          } else {
            particles.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.fill();
        }
      }

      // Draw nodes
      nodes.forEach((n, idx) => {
        const pulse = Math.sin(frame * 0.06 + idx) * 2.5;
        
        ctx.beginPath();
        ctx.arc(n.x, n.y, 8 + pulse, 0, Math.PI * 2);
        ctx.fillStyle = idx === 3 
          ? 'rgba(34, 197, 94, 0.25)' 
          : 'rgba(6, 182, 212, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = idx === 3 ? '#22c55e' : '#06b6d4';
        ctx.fill();

        ctx.font = '600 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        
        ctx.strokeStyle = theme === 'light' ? '#ffffff' : '#0B0D10';
        ctx.lineWidth = 3;
        ctx.strokeText(n.label, n.x, n.y - 15);

        ctx.fillStyle = theme === 'light' ? '#1e293b' : '#f1f5f9';
        ctx.fillText(n.label, n.x, n.y - 15);
      });

      // Telemetry Console Panel Overlay
      const panelX = 15;
      const panelY = height - 55;
      const panelW = 240;
      const panelH = 40;

      ctx.fillStyle = theme === 'light' ? 'rgba(241, 245, 249, 0.95)' : 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1;
      ctx.fillRect(panelX, panelY, panelW, panelH);
      ctx.strokeRect(panelX, panelY, panelW, panelH);

      ctx.font = '700 9px monospace';
      ctx.fillStyle = isPlaying ? '#10b981' : '#f59e0b';
      ctx.textAlign = 'left';
      ctx.fillText(isPlaying ? "📡 ACTIVE REAL-TIME TELEMETRY STREAM" : "⏸ SIMULATION PAUSED (CLICK PLAY)", panelX + 10, panelY + 16);
      
      ctx.fillStyle = theme === 'light' ? '#475569' : '#94a3b8';
      ctx.font = '500 9px monospace';
      ctx.fillText(`Frame Index: ${frame} | Latency: 12ms`, panelX + 10, panelY + 28);

      frame++;
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, theme]);

  return (
    <div className={`max-w-4xl mx-auto border rounded-3xl overflow-hidden aspect-video shadow-2xl relative group transition-all duration-300 ${
      theme === 'light' 
        ? 'bg-white border-indigo-200 shadow-xl' 
        : 'bg-[#0B0D10] border-cyan-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:border-cyan-400/60'
    }`}>
      {/* Background Canvas (Always Active) */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {!isPlaying && (
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent flex flex-col items-center justify-center p-6 backdrop-blur-[2px] transition-all">
          <button 
            onClick={() => setIsPlaying(true)}
            className="h-20 w-20 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_40px_rgba(6,182,212,0.5)] cursor-pointer z-10 border-2 border-white/30 animate-bounce"
            title="Play active simulation video"
          >
            <svg className="h-8 w-8 ml-1 fill-white drop-shadow-md" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>

          <div className="mt-4 text-center space-y-1 z-10">
            <span className="text-xs md:text-sm font-extrabold text-white font-mono tracking-widest block uppercase drop-shadow-md">
              ▶ STREAM LIVE ANALYTICS ARCHITECTURE SIMULATION
            </span>
            <p className="text-xs text-cyan-300 font-mono">Click to watch real-time data packets flow through Kafka & FastAPI ML inference</p>
          </div>
        </div>
      )}

      {isPlaying && (
        <button 
          onClick={() => setIsPlaying(false)}
          className={`absolute top-4 right-4 border rounded-xl px-4 py-2 text-xs font-mono transition-colors shadow-md z-20 ${
            theme === 'light'
              ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
              : 'bg-[#13161A]/90 hover:bg-[#1B1F24] text-slate-200 border-white/10'
          }`}
        >
          ⏸ Pause Stream
        </button>
      )}
    </div>
  );
}

// ==========================================
