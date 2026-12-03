import { useState } from 'react';
import {
  FileCheck2,
  Download,
  FileSpreadsheet,
  Award
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function AuditReportingHubSection({ triggerToast }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [selectedTxId, setSelectedTxId] = useState('tx_993');

  const downloadCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Transaction_ID,Source,Destination,Amount,Risk_Score,Status\n"
      + "tx_993,Cayman Islands,SG_VAULT_01,$8500.00,91%,CRITICAL\n"
      + "tx_992,Switzerland,CH_CORP_04,$1200.00,56%,EVALUATING\n"
      + "tx_991,New York USA,US_FED_B3,$240500.00,14%,CLEARED\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finguard_audit_ledger_2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Downloaded CSV Audit Ledger!", "success");
  };

  const generateCertificate = () => {
    triggerToast(`Generated Official Compliance Verification Certificate for ${selectedTxId}!`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <FileSpreadsheet className="h-6 w-6 text-cyan-400" />
            <span>Executive Export & Audit Reporting Hub</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Export downloadable CSV ledgers, PDF executive digests, and cryptographic compliance certificates.</p>
        </div>

        <button onClick={downloadCSV} className="px-5 py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-2xl text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-cyan-500/20 cursor-pointer">
          <Download className="h-4 w-4" />
          <span>Export CSV Ledger</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SpotlightCard className="p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <Award className="h-4 w-4 text-cyan-400" />
            <span>Official Compliance Certificate Generator</span>
          </h3>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300">Select Flagged Transaction ID</label>
            <select value={selectedTxId} onChange={e => setSelectedTxId(e.target.value)} className="w-full bg-[#13161A] border border-white/10 text-xs font-bold text-slate-200 rounded-xl p-3 focus:outline-none">
              <option value="tx_993">tx_993 - Cayman Islands ($8,500.00 / Risk: 91%)</option>
              <option value="tx_992">tx_992 - Switzerland ($1,200.00 / Risk: 56%)</option>
              <option value="tx_991">tx_991 - New York ($240,500.00 / Risk: 14%)</option>
            </select>

            <div className="p-4 bg-slate-950/80 border border-white/10 rounded-2xl space-y-2 font-mono text-xs text-slate-300">
              <p className="text-cyan-400 font-bold">📜 CERTIFICATE METADATA</p>
              <p>Issuer: FinGuard Enterprise AI Engine v2.4</p>
              <p>Cryptographic Signature: <span className="text-slate-400">FG-SHA256-99A8F7...</span></p>
              <p>Audit Status: VERIFIED & COMPLIANT</p>
            </div>

            <button onClick={generateCertificate} className="w-full py-3 bg-slate-900 border border-cyan-500/40 hover:bg-slate-800 text-cyan-300 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer">
              <Award className="h-4 w-4 text-cyan-400" />
              <span>Generate Printable Certificate</span>
            </button>
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <Download className="h-4 w-4 text-cyan-400" />
            <span>Executive Audit Digest</span>
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            Generate an executive summary report compiling all Autoencoder classification scores, SHAP attributions, and anomaly clusters for board compliance reviews.
          </p>

          <button onClick={downloadCSV} className="w-full py-3 bg-slate-900 border border-white/10 hover:border-cyan-400/40 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer">
            <FileCheck2 className="h-4 w-4 text-cyan-400" />
            <span>Download Audit Digest (CSV)</span>
          </button>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 14. VISUAL CUSTOM RULE BUILDER & WEBHOOKS
// ==========================================
