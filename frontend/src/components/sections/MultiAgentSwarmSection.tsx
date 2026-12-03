import { useState } from 'react';
import {
  Zap,
  Users
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function MultiAgentSwarmSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [swarmLogs, setSwarmLogs] = useState<any[]>([
    { agent: 'Agent Alpha (Security)', color: 'text-indigo-400', msg: 'Flagged wire transfer #INC-9041 ($180,000 to Cayman Islands). IP velocity: 14 req/sec.', time: '10:14:02' },
    { agent: 'Agent Beta (Crypto/Mixer)', color: 'text-cyan-400', msg: 'Cross-referencing destination wallet 0x71a... Match found in Tornado Cash mixer pool.', time: '10:14:03' },
    { agent: 'Agent Gamma (Legal/Compliance)', color: 'text-purple-400', msg: 'OFAC Sanctions match verified under 31 CFR 501. Immediate wire freeze mandated.', time: '10:14:04' },
    { agent: 'SWARM CONSENSUS', color: 'text-emerald-400 font-bold', msg: 'UNANIMOUS VOTE (3/3): Quarantine Account ACC_SHELL_99 & Broadcast Slack Alert.', time: '10:14:05' },
  ]);

  const handleRunSwarm = () => {
    setIsInvestigating(true);
    triggerToast('Activating 3-Agent AI Swarm Consensus Protocol...', 'info');

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Alpha (Security)', color: 'text-indigo-400', msg: 'New anomaly detected: High-frequency API payload tampering from IP 185.220.101.4.', time: new Date().toLocaleTimeString() }
      ]);
    }, 1000);

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Beta (Crypto/Mixer)', color: 'text-cyan-400', msg: 'Analyzed smart contract bytecode. Reentrancy vulnerability exploit vector flagged.', time: new Date().toLocaleTimeString() }
      ]);
    }, 2000);

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Gamma (Legal/Compliance)', color: 'text-purple-400', msg: 'Dispatched automated FinCEN Suspicious Activity Report (SAR-8041).', time: new Date().toLocaleTimeString() },
        { agent: 'SWARM CONSENSUS', color: 'text-emerald-400 font-bold', msg: 'UNANIMOUS CONSENSUS REACHED: Blocked Ingress & Executed Auto-Freeze.', time: new Date().toLocaleTimeString() }
      ]);
      setIsInvestigating(false);
      triggerToast('SWARM CONSENSUS EXECUTED: All 3 AI agents reached 100% agreement!', 'success');
    }, 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Users className="h-6 w-6 text-cyan-400" />
            <span>Multi-Agent Autonomous AI SOC Swarm</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">3 Specialized AI Agents collaborating in real-time to reach unanimous consensus on critical security threats.</p>
        </div>

        <button
          onClick={handleRunSwarm}
          disabled={isInvestigating}
          className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-indigo-500/25 cursor-pointer disabled:opacity-50 transition-all"
        >
          <Zap className={`h-4 w-4 ${isInvestigating ? 'animate-spin' : ''}`} />
          <span>{isInvestigating ? 'Agents Collaborating...' : 'Trigger Live Swarm Consensus Debate'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent 1: Security */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-indigo-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-extrabold font-mono text-sm">
              α
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Alpha</h3>
              <p className="text-[10px] text-indigo-300">Security & Payload Auditor</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Analyzes transaction velocity, IP reputation scores, and high-frequency API payload tampering.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 98.4%</span>
          </div>
        </SpotlightCard>

        {/* Agent 2: Crypto */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-cyan-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center font-extrabold font-mono text-sm">
              β
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Beta</h3>
              <p className="text-[10px] text-cyan-300">Blockchain & Mixer Specialist</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Traces multi-hop wallet transfers, Tornado Cash mixer deposits, and smart contract bytecode bugs.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 99.1%</span>
          </div>
        </SpotlightCard>

        {/* Agent 3: Legal */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-purple-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center font-extrabold font-mono text-sm">
              γ
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Gamma</h3>
              <p className="text-[10px] text-purple-300">Legal & Regulatory Officer</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Evaluates OFAC Sanctions, FinCEN SAR compliance, FATF Travel Rule, and GDPR Article 22 mandates.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 99.8%</span>
          </div>
        </SpotlightCard>

        {/* Live Swarm Discussion Terminal */}
        <SpotlightCard className="p-6 lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Live Agent-to-Agent Consensus Chatter</h3>
            </div>
            <span className="text-xs font-mono text-cyan-300 font-bold">PROTOCOLS: UNANIMOUS (3/3)</span>
          </div>

          <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl font-mono text-xs space-y-2 max-h-64 overflow-y-auto">
            {swarmLogs.map((log, idx) => (
              <div key={idx} className="flex space-x-3 text-[11px]">
                <span className="text-slate-500 flex-shrink-0">[{log.time}]</span>
                <span className={`font-bold flex-shrink-0 ${log.color}`}>{log.agent}:</span>
                <span className="text-slate-300">{log.msg}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 21. TIME-SERIES ML THREAT FORECASTING
// ==========================================
