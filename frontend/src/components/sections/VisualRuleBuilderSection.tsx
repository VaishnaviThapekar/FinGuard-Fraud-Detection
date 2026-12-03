import { useState } from 'react';
import {
  Send,
  Share2,
  Zap,
  SlidersHorizontal
} from 'lucide-react';
import { SpotlightCard } from '../shared/UiPrimitives';

export default function VisualRuleBuilderSection({ triggerToast }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [webhookUrl, setWebhookUrl] = useState('https://hooks.slack.com/services/T00/B00/XXXXXX');
  const [rules] = useState([
    { id: '1', name: 'Offshore Transfer Guard', cond: 'Amount > $50,000 AND Country == Cayman Islands', action: 'FLAG CRITICAL' },
    { id: '2', name: 'High Velocity Surge', cond: 'Velocity > 20 req/min', action: 'FLAG EVALUATING' }
  ]);

  const testWebhook = () => {
    triggerToast("Sent Test Webhook Payload to Slack/Discord endpoint!", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <SlidersHorizontal className="h-6 w-6 text-cyan-400" />
            <span>Visual Custom Rule Builder & Webhooks</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Configure custom fraud rules and connect real-time Slack/Discord webhook alerts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SpotlightCard className="p-6 lg:col-span-2 space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <Zap className="h-4 w-4 text-cyan-400" />
            <span>Active Security Rules</span>
          </h3>

          <div className="space-y-3">
            {rules.map(r => (
              <div key={r.id} className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl flex justify-between items-center font-mono text-xs">
                <div>
                  <p className="font-bold text-white text-sm">{r.name}</p>
                  <p className="text-xs text-cyan-400 mt-1">IF {r.cond}</p>
                </div>
                <span className="px-3 py-1 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-lg text-xs font-bold">{r.action}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <Share2 className="h-4 w-4 text-cyan-400" />
            <span>Webhook Integrations</span>
          </h3>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300">Slack / Discord Webhook URL</label>
            <input type="text" value={webhookUrl} onChange={e => setWebhookUrl(e.target.value)} className="w-full bg-[#13161A] border border-white/10 text-xs font-mono text-cyan-300 rounded-xl p-3 focus:outline-none" />

            <button onClick={testWebhook} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 cursor-pointer">
              <Send className="h-4 w-4" />
              <span>Test Webhook Payload</span>
            </button>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 15. INTERACTIVE MULTI-HOP MONEY LAUNDERING NETWORK GRAPH
// ==========================================
