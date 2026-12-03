import React, { useState } from 'react';
import {
  BrainCircuit,
  Download,
  FlaskConical,
  Zap,
  SlidersHorizontal
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function FraudSimulatorSection({ triggerToast, setNotifications }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void; setNotifications: React.Dispatch<React.SetStateAction<any[]>> }) {
  const [amount, setAmount] = useState(48500);
  const [country, setCountry] = useState('Cayman Islands');
  const [channel, setChannel] = useState('Mobile App');
  const [velocity, setVelocity] = useState(24);
  const [ipReputation, setIpReputation] = useState(78);
  const [result, setResult] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const evaluateRisk = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      let risk = 10;
      if (country === 'Cayman Islands' || country === 'Switzerland') risk += 35;
      if (amount > 20000) risk += 25;
      if (velocity > 15) risk += 20;
      if (ipReputation > 50) risk += 15;
      risk = Math.min(Math.max(risk, 5), 99);

      const isFraud = risk > 70;
      const resData = {
        riskScore: risk,
        status: isFraud ? 'CRITICAL' : risk > 40 ? 'EVALUATING' : 'CLEARED',
        lossScore: (risk * 0.0012).toFixed(4),
        shapFactors: [
          { name: `Country: ${country}`, impact: country === 'Cayman Islands' ? '+35%' : '+10%' },
          { name: `Transaction Amount: $${amount.toLocaleString()}`, impact: amount > 20000 ? '+25%' : '+5%' },
          { name: `Velocity: ${velocity} req/min`, impact: velocity > 15 ? '+20%' : '+4%' },
          { name: `IP Risk Index: ${ipReputation}%`, impact: ipReputation > 50 ? '+15%' : '+2%' },
        ]
      };

      setResult(resData);
      setIsEvaluating(false);

      if (isFraud) {
        triggerToast(`CRITICAL RISK FLAGGED! Score: ${risk}% ($${amount.toLocaleString()} from ${country})`, 'critical');
        setNotifications((prev: any[]) => [
          { id: Date.now().toString(), message: `SIMULATED THREAT: $${amount.toLocaleString()} from ${country} (${risk}% Risk)`, type: 'critical' },
          ...prev
        ]);
      } else {
        triggerToast(`Evaluation Complete: Transaction cleared with ${risk}% Risk Score.`, 'success');
      }
    }, 450);
  };

  const runPreset = (presetName: string) => {
    if (presetName === 'carding') {
      setAmount(120);
      setCountry('Russia');
      setChannel('Web Portal');
      setVelocity(88);
      setIpReputation(92);
    } else if (presetName === 'laundering') {
      setAmount(240000);
      setCountry('Cayman Islands');
      setChannel('SWIFT Wire');
      setVelocity(18);
      setIpReputation(65);
    } else {
      setAmount(8500);
      setCountry('Nigeria');
      setChannel('Crypto Gateway');
      setVelocity(45);
      setIpReputation(85);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <FlaskConical className="h-6 w-6 text-cyan-400" />
            <span>Live Interactive Fraud Simulator Studio</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Construct custom transactions and test XGBoost model risk attributions in real-time.</p>
        </div>

        <div className="flex items-center space-x-2">
          <button onClick={() => runPreset('carding')} className="px-3 py-2 bg-slate-900 border border-white/10 hover:border-cyan-400 text-xs font-bold text-cyan-300 rounded-xl">⚡ Carding Surge</button>
          <button onClick={() => runPreset('laundering')} className="px-3 py-2 bg-slate-900 border border-white/10 hover:border-amber-400 text-xs font-bold text-amber-300 rounded-xl">🌊 Offshore Laundering</button>
          <button onClick={() => runPreset('stuffing')} className="px-3 py-2 bg-slate-900 border border-white/10 hover:border-rose-400 text-xs font-bold text-rose-300 rounded-xl">🤖 Bot Blitz</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Sandbox */}
        <SpotlightCard className="p-6 lg:col-span-2 space-y-5">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
            <span>Transaction Feature Parameters</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Transaction Amount: <span className="text-cyan-400 font-mono">${amount.toLocaleString()}</span></label>
              <input type="range" min={10} max={500000} step={500} value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Device Velocity: <span className="text-cyan-400 font-mono">{velocity} req/min</span></label>
              <input type="range" min={1} max={100} value={velocity} onChange={e => setVelocity(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Origin Country</label>
              <select value={country} onChange={e => setCountry(e.target.value)} className="w-full bg-[#13161A] border border-white/10 text-xs font-bold text-slate-200 rounded-xl p-3 focus:outline-none">
                <option value="Cayman Islands">Cayman Islands (High Risk)</option>
                <option value="Switzerland">Switzerland (Offshore Vault)</option>
                <option value="United States">United States (Domestic)</option>
                <option value="Singapore">Singapore (Financial Hub)</option>
                <option value="Russia">Russia (High Anomaly)</option>
                <option value="Nigeria">Nigeria (High Risk)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Payment Channel</label>
              <select value={channel} onChange={e => setChannel(e.target.value)} className="w-full bg-[#13161A] border border-white/10 text-xs font-bold text-slate-200 rounded-xl p-3 focus:outline-none">
                <option value="Mobile App">Mobile App</option>
                <option value="Web Portal">Web Portal</option>
                <option value="SWIFT Wire">SWIFT Wire Transfer</option>
                <option value="Crypto Gateway">Crypto Gateway</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">IP Reputation Anomaly Index: <span className="text-rose-400 font-mono">{ipReputation}%</span></label>
            <input type="range" min={0} max={100} value={ipReputation} onChange={e => setIpReputation(Number(e.target.value))} className="w-full accent-rose-400" />
          </div>

          <button onClick={evaluateRisk} disabled={isEvaluating} className="w-full py-4 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs md:text-sm font-black shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 transition-all cursor-pointer">
            <Zap className="h-4 w-4" />
            <span>{isEvaluating ? "Calculating Model Risk..." : "Evaluate Risk & SHAP Attributions"}</span>
          </button>
        </SpotlightCard>

        {/* Live Evaluation Results */}
        <SpotlightCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <BrainCircuit className="h-4 w-4 text-cyan-400" />
              <span>Model Risk Output</span>
            </h3>

            {result ? (
              <div className="space-y-4">
                <div className="text-center p-4 bg-slate-900/80 border border-white/10 rounded-2xl">
                  <span className="text-xs text-slate-400 font-bold block uppercase tracking-widest">XGBoost Risk Score</span>
                  <span className={`text-4xl font-black font-mono block mt-1 ${result.riskScore > 70 ? 'text-rose-400 animate-pulse' : result.riskScore > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {result.riskScore}%
                  </span>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-extrabold border ${
                    result.status === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>{result.status}</span>
                </div>

                {/* Interactive SHAP Waterfall Chart Visualizer */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-mono">SHAP Waterfall Decision Path</span>
                  <div className="space-y-1.5 font-mono text-[11px] bg-slate-950/80 p-3 rounded-xl border border-white/5">
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Baseline Population Risk:</span>
                      <span className="font-bold text-slate-300">12.0%</span>
                    </div>
                    <div className="flex justify-between items-center text-rose-300">
                      <span>+ Amount Weight (${amount.toLocaleString()}):</span>
                      <span className="font-bold">+{Math.min(45, Math.round(amount / 8000))}.0%</span>
                    </div>
                    <div className="flex justify-between items-center text-rose-300">
                      <span>+ Geo Flag ({country}):</span>
                      <span className="font-bold">+{country.includes('Cayman') || country.includes('Nigeria') ? 28 : 8}.0%</span>
                    </div>
                    <div className="flex justify-between items-center text-rose-300">
                      <span>+ Velocity Surge ({velocity} req/m):</span>
                      <span className="font-bold">+{Math.min(30, Math.round(velocity * 0.4))}.0%</span>
                    </div>
                    <div className="flex justify-between items-center text-emerald-400">
                      <span>- Device Authentication Factor:</span>
                      <span className="font-bold">-6.5%</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-white/10 font-bold text-white">
                      <span>= Calculated Risk Metric:</span>
                      <span className={result.riskScore > 70 ? 'text-rose-400' : 'text-emerald-400'}>{result.riskScore}%</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const reportData = {
                        audit_id: `SIM-${Date.now()}`,
                        timestamp: new Date().toISOString(),
                        model: "XGBoost-v4.2 + PyTorch Autoencoder",
                        inputs: { amount, velocity, country, channel, ipReputation },
                        output: result,
                        sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
                      };
                      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `finguard-simulation-audit-${Date.now()}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      triggerToast("Downloaded Simulation Audit Report (JSON)!", "success");
                    }}
                    className="w-full mt-2 py-2 bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-200 hover:text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Download Simulation Audit Report</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 space-y-2">
                <FlaskConical className="h-10 w-10 mx-auto text-slate-600 animate-bounce" />
                <p className="text-xs font-medium">Adjust transaction parameters and click "Evaluate Risk" to generate model outputs.</p>
              </div>
            )}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 12. INTERACTIVE GLOBAL THREAT MAP VISUALIZER
// ==========================================
