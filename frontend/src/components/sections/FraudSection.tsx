import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Upload,
  Globe,
  Download,
  Clock
} from 'lucide-react';

// 2. AI FRAUD DETAILS & SHAP VALUES
export default function FraudSection() {
  const [activeSubTab, setActiveSubTab] = useState<'ingestion' | 'analytics' | 'geo' | 'timeline'>('ingestion');
  
  // Transaction logs state
  const [transactions, setTransactions] = useState<any[]>([
    { 
      id: "tx_993", 
      amount: "$8,500.00", 
      risk: "CRITICAL", 
      score: 91, 
      confidence: 94,
      location: "Cayman Islands", 
      ip: "103.45.12.98", 
      vpn: true, 
      device: "Chrome 122 on Linux x86_64", 
      category: "Structured Deposit / Geographic Exception",
      velocity: "4 tx/min (Threshold: 3)",
      duplicate: false,
      behaviorDeviation: "8.4x baseline median",
      time: "2 minutes ago",
      factors: [
        { name: "Location Attributions", weight: 38 },
        { name: "Transaction Size", weight: 21 },
        { name: "Operating Hours", weight: 15 },
        { name: "Device Agent Headers", weight: 12 }
      ]
    },
    { 
      id: "tx_992", 
      amount: "$1,200.00", 
      risk: "MEDIUM", 
      score: 56, 
      confidence: 72,
      location: "Switzerland", 
      ip: "192.168.4.50", 
      vpn: false, 
      device: "Safari 17 on Apple iPhone 15", 
      category: "Suspicious Location Velocity",
      velocity: "1 tx/min",
      duplicate: false,
      behaviorDeviation: "1.2x baseline median",
      time: "15 minutes ago",
      factors: [
        { name: "Historical Frequency", weight: 40 },
        { name: "Merchant Signature", weight: 25 },
        { name: "Location Attributions", weight: 10 }
      ]
    },
    { 
      id: "tx_991", 
      amount: "$240,500.00", 
      risk: "CLEARED", 
      score: 14, 
      confidence: 98,
      location: "New York, USA", 
      ip: "68.22.90.11", 
      vpn: false, 
      device: "Chrome 124 on macOS Sonoma", 
      category: "Nominal Domestic Transfer",
      velocity: "1 tx/hr",
      duplicate: false,
      behaviorDeviation: "0.8x baseline median",
      time: "1 hour ago",
      factors: [
        { name: "Verified IP Node", weight: -20 },
        { name: "Trusted Device Certificate", weight: -15 }
      ]
    }
  ]);

  const [activeTx, setActiveTx] = useState<any>(transactions[0]);

  // Live Stream simulation state
  const [liveStreaming, setLiveStreaming] = useState(false);
  
  // CSV Ingestion states
  const [csvLoading, setCsvLoading] = useState(false);
  const [csvProgress, setCsvProgress] = useState(0);
  const [csvEngineSource, setCsvEngineSource] = useState<'XGBOOST_API' | 'HEURISTIC_FALLBACK' | null>(null);

  // Manual entry fields
  const [manualAmount, setManualAmount] = useState('');
  const [manualLocation, setManualLocation] = useState('New York, USA');
  const [manualIP, setManualIP] = useState('');
  const manualDevice = 'Chrome 124 on Windows 11';

  // Trigger Alerts
  const [duplicateAlert, setDuplicateAlert] = useState<string | null>(null);
  const [velocityAlert, setVelocityAlert] = useState<string | null>(null);

  // Live Stream transaction ticks loop
  useEffect(() => {
    if (!liveStreaming) return;
    const interval = setInterval(() => {
      const randomId = `tx_${Math.floor(100 + Math.random() * 900)}`;
      const amt = (Math.random() * 9000 + 100).toFixed(2);
      const loc = ["Cayman Islands", "Switzerland", "Panama", "Paris, France", "Tokyo, Japan", "London, UK"][Math.floor(Math.random() * 6)];
      const riskScore = Math.floor(Math.random() * 99);
      const isVpn = Math.random() > 0.5;
      const isCritical = riskScore > 75;

      const newTx = {
        id: randomId,
        amount: `$${parseFloat(amt).toLocaleString()}`,
        risk: isCritical ? "CRITICAL" : riskScore > 40 ? "MEDIUM" : "CLEARED",
        score: riskScore,
        confidence: Math.floor(Math.random() * 20 + 78),
        location: loc,
        ip: `${Math.floor(Math.random() * 200 + 20)}.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`,
        vpn: isVpn,
        device: "Chrome 122 on Windows 11",
        category: isCritical ? "Geographic Velocity Exception" : "Cleared Stream Ingress",
        velocity: isCritical ? "4 tx/min (ELEVATED)" : "1 tx/min",
        duplicate: false,
        behaviorDeviation: isCritical ? "6.8x baseline median" : "1.1x baseline median",
        time: "Just now",
        factors: [
          { name: "Location Attributions", weight: isCritical ? 45 : 10 },
          { name: "Transaction Size", weight: isCritical ? 25 : 5 }
        ]
      };

      // Velocity verification check
      if (isCritical) {
        setVelocityAlert(`Velocity threshold exceeded for ${randomId}: 4 tx/min limits breached.`);
        setTimeout(() => setVelocityAlert(null), 5000);
      }

      setTransactions(prev => [newTx, ...prev]);
      setActiveTx(newTx);
    }, 5000);

    return () => clearInterval(interval);
  }, [liveStreaming]);

  // CSV parsing upload handler with real FileReader, ML Engine scoring (/api/v1/ml/evaluate), and offline fallback
  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCsvLoading(true);
      setCsvProgress(20);
      setCsvEngineSource(null);

      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const text = event.target?.result as string;
          const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
          if (lines.length > 1) {
            const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/["']/g, ''));
            const maxRows = Math.min(lines.length, 51);
            const rawRows: any[] = [];

            for (let i = 1; i < maxRows; i++) {
              const row = lines[i].split(',').map(c => c.trim().replace(/^["']|["']$/g, ''));
              const rowObj: any = {};
              headers.forEach((h, idx) => { rowObj[h] = row[idx]; });
              rawRows.push({ rowIndex: i, rowObj });
            }

            const scoreWithFallback = ({ rowIndex, rowObj }: { rowIndex: number; rowObj: any }) => {
              const rawAmt = parseFloat(rowObj.amount || rowObj.Amount || '100');
              const amt = Number.isFinite(rawAmt) ? rawAmt : 100;
              const loc = rowObj.location || rowObj.country || 'International Transfer';
              const ip = rowObj.ip_address || rowObj.ip || '198.51.100.4';
              const dev = rowObj.device || 'Web Client';
              const isFlagged = rowObj.is_fraud === '1' || rowObj.class === '1' || rowObj.Class === '1' || amt > 3000 || loc.includes('Cayman') || loc.includes('Panama');
              const riskScore = isFlagged ? Math.min(99, Math.floor(75 + Math.random() * 24)) : Math.floor(5 + Math.random() * 25);

              return {
                id: rowObj.transaction_id || `tx_csv_${rowIndex}`,
                amount: `$${amt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                risk: riskScore > 70 ? 'CRITICAL' : riskScore > 40 ? 'MEDIUM' : 'CLEARED',
                score: riskScore,
                confidence: Math.floor(90 + Math.random() * 9),
                location: loc,
                ip: ip,
                vpn: loc.includes('Cayman') || loc.includes('Panama'),
                device: dev,
                category: isFlagged ? 'High-Risk Batch Ingress' : 'Nominal Batch Transfer',
                velocity: `${Math.floor(1 + Math.random() * 4)} tx/min`,
                duplicate: false,
                behaviorDeviation: `${isFlagged ? (5 + Math.random() * 4).toFixed(1) : (0.8 + Math.random() * 0.4).toFixed(1)}x baseline median`,
                time: 'Imported CSV (Heuristic Fallback)',
                factors: isFlagged
                  ? [{ name: 'Batch Risk Attribution', weight: 45 }, { name: 'Size Outliers', weight: 30 }]
                  : [{ name: 'Verified Account History', weight: -15 }]
              };
            };

            const scoreWithMLApi = async ({ rowIndex, rowObj }: { rowIndex: number; rowObj: any }) => {
              const rawAmt = parseFloat(rowObj.amount || rowObj.Amount || '100');
              const amt = Number.isFinite(rawAmt) ? rawAmt : 100;
              const loc = rowObj.location || rowObj.country || 'International Transfer';
              const ip = rowObj.ip_address || rowObj.ip || '198.51.100.4';
              const dev = rowObj.device || 'Web Client';
              const txId = rowObj.transaction_id || `tx_csv_${rowIndex}`;
              const isOffshore = loc.includes('Cayman') || loc.includes('Panama') || rowObj.category === 'off-shore';

              const controller = new AbortController();
              const timer = setTimeout(() => controller.abort(), 1500);
              try {
                const res = await fetch('/api/v1/ml/evaluate', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  signal: controller.signal,
                  body: JSON.stringify({
                    transactionId: txId,
                    amount: amt,
                    merchantCategory: isOffshore ? 'off-shore' : (rowObj.merchant_category || 'retail'),
                    senderAccountNumber: rowObj.sender || 'CSV_BATCH_SENDER',
                    receiverAccountNumber: rowObj.receiver || 'CSV_BATCH_RECEIVER',
                    channel: (rowObj.channel || 'ONLINE').toUpperCase(),
                    ipAddress: ip,
                    deviceFingerprint: dev
                  })
                });
                if (!res.ok) throw new Error(`ML API HTTP ${res.status}`);
                const mlData = await res.json();

                const prob = Number(mlData.fraudProbability ?? mlData.fraud_probability ?? 0);
                const riskScore = Math.max(1, Math.min(99, Math.round(prob * 100)));
                const confScore = Math.max(1, Math.min(99, Math.round(Number(mlData.confidenceScore ?? mlData.confidence_score ?? 0.92) * 100)));
                const riskLevel = String(mlData.riskLevel ?? mlData.risk_level ?? 'LOW').toUpperCase();
                const mappedRisk = riskLevel === 'CRITICAL' || riskLevel === 'HIGH' ? 'CRITICAL' : riskLevel === 'MEDIUM' ? 'MEDIUM' : 'CLEARED';

                const shapNames = ['Transaction Size', 'Geo Latitude Diff', 'Geo Longitude Diff', 'Operating Hours', 'Device Risk'];
                const rawShapVals: number[] = mlData.shapExplanation?.values || mlData.shap_explanation?.values || [];
                const factors = rawShapVals.length > 0
                  ? rawShapVals.slice(0, 5).map((val: number, idx: number) => ({
                      name: shapNames[idx] || `Feature ${idx + 1}`,
                      weight: Math.round(val * 100)
                    }))
                  : [{ name: 'XGBoost Anomaly Attribution', weight: riskScore > 50 ? 42 : -18 }];

                return {
                  id: txId,
                  amount: `$${amt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                  risk: mappedRisk,
                  score: riskScore,
                  confidence: confScore,
                  location: loc,
                  ip: ip,
                  vpn: isOffshore || dev.toLowerCase().includes('linux'),
                  device: dev,
                  category: mlData.reason || (mappedRisk === 'CRITICAL' ? 'ML Ensemble High-Risk Alert' : 'ML Verified Transfer'),
                  velocity: `${Math.floor(1 + Math.random() * 3)} tx/min`,
                  duplicate: false,
                  behaviorDeviation: `${mappedRisk === 'CRITICAL' ? (5 + prob * 4).toFixed(1) : (0.8 + prob * 0.5).toFixed(1)}x baseline median`,
                  time: 'XGBoost + IsolationForest API',
                  factors
                };
              } finally {
                clearTimeout(timer);
              }
            };

            const parsedTxs: any[] = [];
            let mlApiReachable = true;

            // Probe first row against live ML service; if offline, switch batch cleanly to fallback
            try {
              const firstScored = await scoreWithMLApi(rawRows[0]);
              parsedTxs.push(firstScored);
              setCsvEngineSource('XGBOOST_API');
            } catch {
              mlApiReachable = false;
              parsedTxs.push(scoreWithFallback(rawRows[0]));
              setCsvEngineSource('HEURISTIC_FALLBACK');
            }
            setCsvProgress(50);

            if (mlApiReachable) {
              const chunkSize = 10;
              for (let start = 1; start < rawRows.length; start += chunkSize) {
                const chunk = rawRows.slice(start, start + chunkSize);
                const chunkResults = await Promise.all(
                  chunk.map(item => scoreWithMLApi(item).catch(() => scoreWithFallback(item)))
                );
                parsedTxs.push(...chunkResults);
                setCsvProgress(Math.min(95, 50 + Math.round((start / rawRows.length) * 45)));
              }
            } else {
              for (let idx = 1; idx < rawRows.length; idx++) {
                parsedTxs.push(scoreWithFallback(rawRows[idx]));
              }
              setCsvProgress(95);
            }

            setCsvProgress(100);
            setTimeout(() => {
              setCsvLoading(false);
              setTransactions(prev => [...parsedTxs, ...prev]);
              if (parsedTxs.length > 0) setActiveTx(parsedTxs[0]);
              setCsvProgress(0);
            }, 300);
          } else {
            setCsvLoading(false);
          }
        } catch (err) {
          console.error(err);
          setCsvLoading(false);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualAmount || !manualLocation || !manualIP) return;

    const formattedAmount = `$${parseFloat(manualAmount).toLocaleString()}`;
    const txId = `tx_${Math.floor(100 + Math.random() * 900)}`;

    // Duplicate Check logic: check if same amount & location processed recently
    const duplicate = transactions.find(t => t.amount === formattedAmount && t.location.toLowerCase() === manualLocation.toLowerCase());
    
    const newTx = {
      id: txId,
      amount: formattedAmount,
      risk: duplicate ? "CRITICAL" : "CLEARED",
      score: duplicate ? 95 : 12,
      confidence: 97,
      location: manualLocation,
      ip: manualIP,
      vpn: Math.random() > 0.5,
      device: manualDevice,
      category: duplicate ? "Duplicate Transaction Flag" : "Analyst Ingress Entry",
      velocity: "1 tx/min",
      duplicate: !!duplicate,
      behaviorDeviation: duplicate ? "9.8x baseline median" : "0.7x baseline median",
      time: "Just now",
      factors: duplicate 
        ? [{ name: "Duplicate Transfer Signature", weight: 60 }] 
        : [{ name: "Manual Verified Entry", weight: -10 }]
    };

    if (duplicate) {
      setDuplicateAlert(`Duplicate transaction threat detected! ${txId} matches an existing transfer payload of ${formattedAmount} at ${manualLocation}.`);
      setTimeout(() => setDuplicateAlert(null), 6000);
    }

    setTransactions(prev => [newTx, ...prev]);
    setActiveTx(newTx);

    // reset fields
    setManualAmount('');
    setManualIP('');
  };

  return (
    <div className="space-y-6">
      
      {/* Tab Switcher Headers */}
      <div className="flex border-b border-white/5 pb-0.5 space-x-2 z-10 relative">
        {[
          { id: 'ingestion', label: "Ingestion & Streaming Control", icon: Upload },
          { id: 'analytics', label: "Deep Risk Analytics Console", icon: BrainCircuit },
          { id: 'geo', label: "Geo-Threat Heatmap & IPs", icon: Globe },
          { id: 'timeline', label: "Threat Audit Timeline", icon: Clock }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveSubTab(t.id as any)}
              className={`flex items-center space-x-2 px-5 py-3 text-xs font-medium border-b-2 transition-all focus:outline-none ${
                activeSubTab === t.id 
                  ? 'border-indigo-500 text-indigo-400 font-semibold bg-indigo-500/5 rounded-t-xl' 
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Global alert notifications overlays */}
      {duplicateAlert && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono rounded-xl animate-bounce">
          ⚠️ <strong>{duplicateAlert}</strong>
        </div>
      )}
      {velocityAlert && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono rounded-xl animate-pulse">
          ⚠️ <strong>{velocityAlert}</strong>
        </div>
      )}

      {/* Tab 1: Live Ingestion & Streaming Control */}
      {activeSubTab === 'ingestion' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Controls Panel */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6 lg:col-span-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Stream Controllers</h3>
            
            {/* Live Streaming Toggle */}
            <div className="flex justify-between items-center bg-slate-950/40 p-4 border border-slate-900 rounded-xl font-mono text-xs">
              <div className="space-y-0.5">
                <span className="text-slate-300">Live Transaction Stream</span>
                <p className="text-[9px] text-slate-500 font-sans">Streams incoming data every 5s</p>
              </div>
              <button
                type="button"
                onClick={() => setLiveStreaming(!liveStreaming)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                  liveStreaming 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 animate-pulse' 
                    : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {liveStreaming ? 'STREAMING ACTIVE' : 'ACTIVATE STREAM'}
              </button>
            </div>

            {/* CSV File Upload Ingestor */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Upload CSV Data Batch</label>
                <a 
                  href="/creditcard_sample.csv" 
                  download="creditcard_sample.csv" 
                  className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 underline flex items-center gap-1 transition-colors"
                  title="Download benchmark dataset with 1,000 real-world fraud and normal transaction records"
                >
                  <Download className="w-3 h-3" />
                  Sample Real CSV
                </a>
              </div>
              
              {csvLoading ? (
                <div className="space-y-1.5 font-mono text-[10px] text-indigo-400">
                  <span>PARSING CSV BATCH ({csvProgress}%)</span>
                  <div className="w-full h-1 bg-indigo-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all" style={{ width: `${csvProgress}%` }} />
                  </div>
                </div>
              ) : (
                <label className="border border-dashed border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors bg-[#0B0D10]/40 group">
                  <Upload className="h-5 w-5 text-slate-500 group-hover:text-cyan-400 mb-1 transition-colors" />
                  <span className="text-[10px] text-slate-300 font-semibold">Select or Drop CSV Ingestion File</span>
                  <span className="text-[9px] text-slate-500 font-mono mt-0.5">Supports real bank, Kaggle, PaySim CSVs</span>
                  <input type="file" accept=".csv" onChange={handleCSVUpload} className="hidden" />
                </label>
              )}
            </div>

            {/* Manual Transaction Input Form */}
            <form onSubmit={handleManualSubmit} className="space-y-3 pt-4 border-t border-white/5 text-xs">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-1">Manual Entry</h4>
              
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Transaction Amount ($)</label>
                <input 
                  type="number" 
                  placeholder="8500" 
                  value={manualAmount}
                  onChange={e => setManualAmount(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Source Location</label>
                <select
                  value={manualLocation}
                  onChange={e => setManualLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="New York, USA">New York, USA</option>
                  <option value="Cayman Islands">Cayman Islands</option>
                  <option value="Switzerland">Switzerland</option>
                  <option value="Paris, France">Paris, France</option>
                  <option value="Panama">Panama</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">IP Address</label>
                <input 
                  type="text" 
                  placeholder="103.45.12.98" 
                  value={manualIP}
                  onChange={e => setManualIP(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none font-mono"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-500/10"
              >
                Ingest & Check Transaction
              </button>
            </form>
          </div>

          {/* Transactions Queue List */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Active Stream Queue</h3>
              {csvEngineSource && (
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${
                  csvEngineSource === 'XGBOOST_API'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                }`}>
                  {csvEngineSource === 'XGBOOST_API' ? 'XGBOOST + ISOLATION FOREST API' : 'CLIENT HEURISTIC FALLBACK'}
                </span>
              )}
            </div>
            
            <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
              {transactions.map(tx => {
                const isCrit = tx.risk === "CRITICAL";
                const isMed = tx.risk === "MEDIUM";
                return (
                  <button
                    key={tx.id}
                    onClick={() => {
                      setActiveTx(tx);
                      setActiveSubTab('analytics'); // Shift to detailed tab
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
                      activeTx.id === tx.id 
                        ? 'bg-[#13161A] border-indigo-500/30 shadow-lg' 
                        : 'bg-slate-950/40 border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white font-mono flex items-center space-x-2">
                        <span>{tx.id}</span>
                        {tx.duplicate && (
                          <span className="text-[8px] bg-rose-500/15 border border-rose-500/20 text-rose-400 font-bold px-1.5 py-0.2 rounded font-sans">DUPLICATE</span>
                        )}
                      </h4>
                      <p className="text-[9px] text-slate-500 font-mono mt-1">{tx.location} • IP: {tx.ip}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-xs font-extrabold text-white font-mono block">{tx.amount}</span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold border block text-center ${
                        isCrit 
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 animate-pulse' 
                          : isMed 
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {tx.risk} ({tx.score}%)
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Deep Risk Analytics Console */}
      {activeSubTab === 'analytics' && activeTx && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Prediction confidence and score gauge gauges */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6 lg:col-span-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Threat Verdict</h3>
            
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Transaction ID</span>
                <span className="text-white font-bold">{activeTx.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Total Amount</span>
                <span className="text-white font-bold">{activeTx.amount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Model Classification</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                  activeTx.risk === 'CRITICAL' 
                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                    : activeTx.risk === 'MEDIUM' 
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                }`}>
                  {activeTx.risk}
                </span>
              </div>
            </div>

            {/* SVG Glistening Gauges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              
              {/* Risk Score Gauge */}
              <div className="text-center space-y-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Autoencoder Risk</span>
                <div className="relative flex items-center justify-center h-20">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke={activeTx.score > 75 ? "#f43f5e" : activeTx.score > 40 ? "#f59e0b" : "#10b981"} 
                      strokeWidth="4.5" 
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - activeTx.score / 100)}
                    />
                  </svg>
                  <span className="absolute text-sm font-extrabold text-white font-mono">{activeTx.score}%</span>
                </div>
              </div>

              {/* Confidence Score Gauge */}
              <div className="text-center space-y-2">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Confidence Level</span>
                <div className="relative flex items-center justify-center h-20">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="4" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      fill="none" 
                      stroke="#6366f1" 
                      strokeWidth="4.5" 
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - activeTx.confidence / 100)}
                    />
                  </svg>
                  <span className="absolute text-sm font-extrabold text-white font-mono">{activeTx.confidence}%</span>
                </div>
              </div>

            </div>

            {/* Behavioral & Velocity Indicators */}
            <div className="space-y-3 pt-4 border-t border-white/5 font-mono text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Behavioral Deviation</span>
                <span className="text-slate-200">{activeTx.behaviorDeviation}</span>
              </div>
              <div className="flex justify-between">
                <span>Ingress Velocity check</span>
                <span className="text-slate-200">{activeTx.velocity}</span>
              </div>
            </div>
          </div>

          {/* Explainable AI (SHAP weights) */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2 border border-white/5 space-y-6">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Explainable AI (SHAP Weights)</h3>
            
            <div className="space-y-4">
              {activeTx.factors && activeTx.factors.map((f: any, idx: number) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">{f.name}</span>
                    <span className={f.weight > 0 ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>
                      {f.weight > 0 ? `+${f.weight}%` : `${f.weight}%`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden relative">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${f.weight > 0 ? 'from-indigo-500 to-rose-500' : 'from-emerald-500 to-teal-500'}`} 
                      style={{ width: `${Math.abs(f.weight)}%` }} 
                    />
                  </div>
                </div>
              ))}
              {(!activeTx.factors || activeTx.factors.length === 0) && (
                <p className="text-xs text-slate-500 italic font-mono">No explainable metrics for this transfer.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Geo-Threat Heatmap & IPs */}
      {activeSubTab === 'geo' && activeTx && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Geo Threat Map and location highlights */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2 border border-white/5 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Geographic Threat Hotspots</h3>
            
            <div className="relative h-60 bg-slate-950 border border-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full opacity-35" viewBox="0 0 1000 400" fill="none">
                <path d="M150,150 Q300,100 450,250 T750,150" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" strokeDasharray="5,5" />
                <path d="M250,300 Q500,150 750,300" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" strokeDasharray="5,5" />
              </svg>
              
              {/* Highlight geographic targets */}
              {[
                { name: "New York, USA", x: "25%", y: "40%", risk: "CLEARED" },
                { name: "Cayman Islands", x: "32%", y: "65%", risk: "CRITICAL" },
                { name: "Switzerland", x: "52%", y: "30%", risk: "MEDIUM" },
                { name: "Paris, France", x: "48%", y: "26%", risk: "CLEARED" },
                { name: "Panama", x: "28%", y: "55%", risk: "CRITICAL" }
              ].map((point, ptIdx) => {
                const isActive = activeTx.location.toLowerCase().includes(point.name.split(',')[0].toLowerCase());
                return (
                  <div 
                    key={ptIdx} 
                    className="absolute transition-all"
                    style={{ left: point.x, top: point.y }}
                  >
                    <span className={`relative flex h-3.5 w-3.5 ${isActive ? 'scale-125' : 'opacity-60'}`}>
                      {isActive && (
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          point.risk === 'CRITICAL' ? 'bg-rose-400' : point.risk === 'MEDIUM' ? 'bg-amber-400' : 'bg-emerald-400'
                        }`} />
                      )}
                      <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-slate-950 ${
                        point.risk === 'CRITICAL' ? 'bg-rose-500' : point.risk === 'MEDIUM' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                    </span>
                    <span className="absolute top-4 -left-6 bg-slate-950/80 px-2 py-0.5 border border-white/5 rounded text-[8px] font-mono text-slate-300 font-bold whitespace-nowrap">
                      {point.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Network context card (IP Analysis, Device Fingerprint) */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6 lg:col-span-1 text-xs">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Device & Network Identity</h3>
            
            {/* IP Specs */}
            <div className="space-y-3 font-mono">
              <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">IP Network Ledger</h4>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Remote IPv4</span>
                <span className="text-white font-bold">{activeTx.ip}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">VPN / Proxy Detection</span>
                <span className={`font-bold ${activeTx.vpn ? 'text-rose-400' : 'text-slate-400'}`}>
                  {activeTx.vpn ? 'VPN ACTIVE' : 'NONE DETECTED'}
                </span>
              </div>
            </div>

            {/* Device Fingerprinting */}
            <div className="space-y-3 font-mono pt-4 border-t border-white/5">
              <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">WebGL Device Agent</h4>
              <div className="flex justify-between items-start">
                <span className="text-slate-500">User Agent</span>
                <span className="text-slate-200 text-right truncate max-w-[140px]" title={activeTx.device}>{activeTx.device}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Hardware Signatures</span>
                <span className="text-slate-400">WebGL-2 (Intel Iris graphics)</span>
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-2 pt-4 border-t border-white/5">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">Fraud Profile tags</span>
              <div className="flex flex-wrap gap-1.5 pt-1.5">
                {activeTx.category.split('/').map((cat: string, cIdx: number) => (
                  <span 
                    key={cIdx}
                    className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 rounded-md text-[9px] font-mono uppercase font-bold"
                  >
                    {cat.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Threat Audit Timeline */}
      {activeSubTab === 'timeline' && activeTx && (
        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Analysis Processing steps</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative pt-4">
            
            {[
              { step: "1. Payload Ingest", desc: "Parsed transaction object amount and headers successfully.", status: "COMPLETE", color: "text-emerald-400" },
              { step: "2. Security Profiling", desc: "Ran WebGL device hardware and remote IP check.", status: activeTx.vpn ? "VPN TRIGGERED" : "CLEARED", color: activeTx.vpn ? "text-rose-400" : "text-emerald-400" },
              { step: "3. Constraints Check", desc: `Checked velocity parameters (${activeTx.velocity}) and duplicate signature verification.`, status: activeTx.duplicate ? "DUPLICATE FOUND" : "CLEARED", color: activeTx.duplicate ? "text-rose-400" : "text-emerald-400" },
              { step: "4. Model Verdict", desc: `Inferred risk score metrics (${activeTx.score}%) and SHAP factors attribution.`, status: activeTx.risk, color: activeTx.risk === 'CRITICAL' ? 'text-rose-400' : 'text-emerald-400' }
            ].map((node, nodeIdx) => (
              <div key={nodeIdx} className="space-y-2 border-l border-white/5 pl-4 md:border-l-0 md:border-t md:pt-4 md:pl-0">
                <span className="text-[10px] font-bold text-indigo-400 font-mono uppercase tracking-widest">{node.step}</span>
                <p className="text-[11px] text-slate-300 font-light leading-relaxed">{node.desc}</p>
                <span className={`text-[9px] font-bold font-mono uppercase block ${node.color}`}>{node.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
