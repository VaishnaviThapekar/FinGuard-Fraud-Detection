// 5. RECOMMENDATIONS VAULT
export default function RecommendationsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { title: "Treasury Yield", rate: "4.55% APY", desc: "Premium treasury yield savings vault with instant liquidity overrides.", type: "Yield" },
        { title: "AI Stock Tracker", rate: "Balanced Portfolio", desc: "Automated bond and equity allocations mapped to monthly limits.", type: "Asset" }
      ].map((rec, idx) => (
        <div key={idx} className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-52 relative overflow-hidden group">
          <div>
            <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/5 px-2.5 py-1 border border-indigo-500/10 rounded-full">{rec.type}</span>
            <h3 className="text-base font-bold text-white mt-4">{rec.title}</h3>
            <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">{rec.desc}</p>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-4">
            <span className="text-xs text-cyan-400 font-bold font-mono">{rec.rate}</span>
            <button className="text-[10px] text-white bg-indigo-500 hover:bg-indigo-600 px-3 py-1.5 rounded-lg transition-colors font-semibold">Activate</button>
          </div>
        </div>
      ))}
    </div>
  );
}
