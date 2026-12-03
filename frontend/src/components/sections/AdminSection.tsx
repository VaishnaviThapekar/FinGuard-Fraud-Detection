import { useState } from 'react';
import {
  FileCheck2,
  UserCheck
} from 'lucide-react';

// 6. ADMIN / SYSTEM AUDIT LEDGER & NATURAL-LANGUAGE PDF GENERATOR
export default function AdminSection() {
  const [queue, setQueue] = useState([
    { id: "kyc_sarah", name: "Sarah Jenkins", doc: "Driving License", uploaded: "2 hours ago" }
  ]);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);

  const approve = (id: string) => {
    setQueue(prev => prev.filter(q => q.id !== id));
  };

  const generateReport = () => {
    setPdfGenerating(true);
    setTimeout(() => {
      setPdfGenerating(false);
      setPdfReady(true);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Approvals and Report Generation */}
      <div className="glass-card rounded-2xl p-6 lg:col-span-2 border border-white/5 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Pending Document Approvals</h3>
          {queue.length === 0 ? (
            <p className="text-xs text-slate-500 italic font-light">All verification queues are empty.</p>
          ) : (
            <div className="space-y-3">
              {queue.map(q => (
                <div key={q.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#13161A]/40 border border-white/5 rounded-xl">
                  <div>
                    <p className="text-xs font-bold text-white">{q.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{q.id} • {q.doc} • Uploaded {q.uploaded}</p>
                  </div>
                  <div className="flex items-center space-x-2 mt-3 md:mt-0">
                    <button 
                      onClick={() => approve(q.id)}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Natural Language Report Generation */}
        <div className="pt-6 border-t border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Natural-Language Report Generation</h3>
          <p className="text-xs text-slate-400 font-light">
            Trigger an automated compliance summary detailing transaction baseline anomalies and SHAP audit records.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={generateReport}
              disabled={pdfGenerating}
              className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center space-x-2"
            >
              <FileCheck2 className="h-4 w-4" />
              <span>{pdfGenerating ? "Compiling PDF Ledger..." : "Create Fraud Report"}</span>
            </button>
            
            {pdfReady && (
              <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-3 py-2 rounded-xl">
                <UserCheck className="h-4 w-4" />
                <span>finguard_fraud_report.pdf Ready for Export!</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* System Audit logs */}
      <div className="glass-card rounded-2xl p-6 border border-white/5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">System Audit Ledger</h3>
        <div className="space-y-3 max-h-72 overflow-y-auto">
          {[
            { time: "19:24:02", tag: "GATEWAY", msg: "Enforced rate-limiting check on auth-service", status: "success" },
            { time: "19:20:10", tag: "FRAUD-ML", msg: "XGBoost scoring completed for transaction tx_993", status: "warning" }
          ].map((audit, idx) => (
            <div key={idx} className="p-2.5 bg-slate-950/40 border border-slate-900 rounded-xl text-[10px]">
              <div className="flex justify-between font-mono text-[9px] text-slate-500 mb-1">
                <span>{audit.time} • [{audit.tag}]</span>
                <span className={`font-bold ${
                  audit.status === 'success' ? 'text-emerald-400' : 'text-amber-400'
                }`}>{audit.status.toUpperCase()}</span>
              </div>
              <p className="text-slate-300">{audit.msg}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ==========================================
