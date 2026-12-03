import { useState } from 'react';
import {
  Send,
  Upload,
  Mic
} from 'lucide-react';

// 3. AI CHATBOT & RAG PANEL
export default function AssistantSection() {
  const [messages, setMessages] = useState<any[]>([
    { role: 'system', content: 'Welcome to FinGuard AI. I am your LangGraph banking assistant. Ask me questions regarding transaction flags, compliance forms, or portfolio projections.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    const userMsg = { role: 'user', content: inputValue };
    const query = inputValue;
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/v1/llm/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });
      if (res.ok) {
        const data = await res.json();
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        return;
      }
    } catch {
      // Backend offline, fallback gracefully
    }

    setTimeout(() => {
      setIsTyping(false);
      let response = "Based on our vector databases: ";
      if (query.toLowerCase().includes("fraud") || query.toLowerCase().includes("flag")) {
        response += "The transaction US1234567890 was flagged because the SHAP score reached 91% (Attribution weights: Location +38%, Size +21%).";
      } else if (query.toLowerCase().includes("tax") || query.toLowerCase().includes("gst")) {
        response += "Pursuant to IRS Section 162, business banking transaction fees qualify as tax-deductible operational outlays.";
      } else {
        response += "We recommend routing 25% of redundant savings into treasury yields (4.55% APY Savings Vault) to optimize liquidity cash flows.";
      }
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    }, 800);
  };

  const handleFileDrop = async (e: any) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFiles(prev => [...prev, file.name]);
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', 'BANKING_POLICY');
        await fetch('/api/v1/rag/upload', {
          method: 'POST',
          body: formData
        });
      } catch {
        // Local simulation fallback
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-220px)]">
      
      {/* RAG Knowledge Bank Panel */}
      <div className="glass-card rounded-2xl p-6 lg:col-span-1 border border-white/5 flex flex-col justify-between h-full">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">RAG Knowledge Base</h3>
          <p className="text-xs text-slate-400 mb-6 font-light leading-relaxed">Drag regulatory guidelines or bank statement documents to index in Qdrant.</p>
          
          <label className="border border-dashed border-slate-800 hover:border-indigo-500/40 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors mb-6 bg-[#0B0D10]/40">
            <Upload className="h-6 w-6 text-slate-500 mb-2" />
            <span className="text-xs text-slate-300 font-semibold">Drop PDF/DOCX</span>
            <span className="text-[10px] text-slate-600 mt-1">Max 10MB</span>
            <input type="file" onChange={handleFileDrop} className="hidden" />
          </label>

          <div className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">Indexed Files</h4>
            {files.length === 0 ? (
              <p className="text-xs text-slate-600 italic font-light">No documents uploaded yet.</p>
            ) : (
              files.map((f, idx) => (
                <div key={idx} className="flex justify-between items-center p-2.5 bg-slate-950/50 border border-slate-900 rounded-xl text-xs">
                  <span className="truncate max-w-[120px] text-slate-300 font-mono">{f}</span>
                  <span className="text-[9px] text-cyan-400 font-mono bg-cyan-500/10 px-1.5 py-0.5 rounded">100%</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
          <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
            <strong>RAG Mode:</strong> Vector + Keyword Hybrid Search. Similarity score fused with BM25 rankings.
          </p>
        </div>
      </div>

      {/* Conversation Window */}
      <div className="glass-card rounded-2xl p-6 lg:col-span-3 border border-white/5 flex flex-col justify-between h-full overflow-hidden">
        
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-indigo-500 text-white rounded-br-none shadow-md shadow-indigo-500/10' 
                  : m.role === 'system'
                  ? 'bg-slate-900/60 border border-slate-900 text-indigo-300 font-mono'
                  : 'bg-slate-900 border border-slate-900 text-slate-200 rounded-bl-none'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-900 border border-slate-900 text-slate-400 rounded-2xl rounded-bl-none px-4 py-3 text-xs flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>

        {/* Chat input controls */}
        <div className="flex items-center space-x-3 pt-3 border-t border-white/5">
          <button className="p-3 bg-[#13161A] border border-white/5 rounded-xl text-slate-400 hover:text-indigo-400 transition-colors">
            <Mic className="h-4 w-4" />
          </button>
          <input 
            type="text" 
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Query transaction anomaly reasons, Form 8300 tax guidelines, or GST..."
            className="flex-1 bg-[#13161A]/80 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
          />
          <button 
            onClick={handleSend}
            className="p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition-colors shadow-lg shadow-indigo-500/10"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
