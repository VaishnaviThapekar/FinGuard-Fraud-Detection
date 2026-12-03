import React, { useState } from 'react';

// 10. SIMULATED PROVIDER OAUTH PORTALS
// ==========================================
export default function MockOAuthPage({ provider }: { provider: string }) {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('••••••••');
  const [screen, setScreen] = useState<'username' | 'password'>('username');
  const [oauthError, setOauthError] = useState('');
  
  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setOauthError('');
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const cleanEmail = emailInput.trim();
    
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setOauthError("Couldn't find your account or invalid email format! Please enter a valid email address (e.g., analyst@finguard.com).");
      return;
    }
    
    if (provider.toLowerCase() === 'google' && screen === 'username') {
      setScreen('password');
      return;
    }
    
    // Complete login: set simulated state and close window
    localStorage.setItem('finguard_oauth_completed', 'true');
    localStorage.setItem('finguard_oauth_email', cleanEmail);
    window.close();
  };

  if (provider.toLowerCase() === 'google') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-slate-800 font-sans">
        <div className="w-full max-w-[450px] border border-slate-200 rounded-lg p-10 space-y-6 shadow-sm">
          <div className="flex justify-center mb-2">
            <svg className="h-8" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-normal text-slate-900">Sign in</h2>
            <p className="text-sm text-slate-600">to continue to <span className="font-semibold text-indigo-600">FinGuard AI</span></p>
          </div>

          {oauthError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded font-medium text-center">
              {oauthError}
            </div>
          )}

          <form onSubmit={handleNext} className="space-y-6 pt-4">
            {screen === 'username' ? (
              <div className="space-y-1">
                <input 
                  type="text" 
                  value={emailInput}
                  onChange={e => { setEmailInput(e.target.value); setOauthError(''); }}
                  placeholder="Email or phone"
                  required
                  autoFocus
                  className="w-full border border-slate-300 rounded px-3 py-3.5 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                />
                <div className="text-xs text-blue-600 font-medium pt-1 hover:underline cursor-pointer">Forgot email?</div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="text-sm text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full inline-block border border-slate-200 mb-2">
                  👤 {emailInput}
                </div>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoFocus
                  className="w-full border border-slate-300 rounded px-3 py-3.5 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                />
                <div className="text-xs text-blue-600 font-medium pt-1 hover:underline cursor-pointer">Forgot password?</div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4">
              <span className="text-xs text-blue-600 font-medium hover:underline cursor-pointer">Create account</span>
              <button 
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-6 py-2.5 rounded transition-colors"
              >
                {screen === 'username' ? 'Next' : 'Sign In'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (provider.toLowerCase() === 'github') {
    return (
      <div className="min-h-screen bg-[#0d1117] flex flex-col items-center justify-center p-6 text-slate-300 font-sans">
        <div className="w-full max-w-[340px] space-y-6">
          <div className="flex justify-center">
            <svg className="h-12 w-12 text-white fill-current" viewBox="0 0 16 16">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-light text-center text-white">Sign in to GitHub</h2>

          {oauthError && (
            <div className="p-3 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs rounded-md font-medium text-center">
              {oauthError}
            </div>
          )}

          <form onSubmit={handleNext} className="bg-[#161b22] border border-[#21262d] rounded-md p-5 space-y-4 shadow-md">
            <div className="space-y-1">
              <label className="block text-xs text-slate-300">Username or email address</label>
              <input 
                type="text" 
                value={emailInput}
                onChange={e => { setEmailInput(e.target.value); setOauthError(''); }}
                placeholder="git_analyst@finguard.com"
                required
                autoFocus
                className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-all"
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="block text-xs text-slate-300">Password</label>
                <span className="text-[10px] text-[#58a6ff] hover:underline cursor-pointer">Forgot password?</span>
              </div>
              <input 
                type="password" 
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                required
                className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] transition-all"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-semibold py-2 rounded-md transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="border border-[#30363d] rounded-md p-4 text-xs text-center">
            New to GitHub? <span className="text-[#58a6ff] hover:underline cursor-pointer">Create an account</span>.
          </div>
        </div>
      </div>
    );
  }

  // Microsoft
  return (
    <div className="min-h-screen bg-[#f2f2f2] flex flex-col items-center justify-center p-6 text-slate-800 font-sans">
      <div className="w-full max-w-[440px] bg-white border border-slate-300 rounded p-11 space-y-6 shadow-md relative">
        <div className="flex items-center space-x-2">
          <div className="grid grid-cols-2 gap-0.5 w-6 h-6">
            <div className="w-2.5 h-2.5 bg-[#f25022]" />
            <div className="w-2.5 h-2.5 bg-[#7fba00]" />
            <div className="w-2.5 h-2.5 bg-[#00a4ef]" />
            <div className="w-2.5 h-2.5 bg-[#ffb900]" />
          </div>
          <span className="text-sm font-semibold text-slate-500 font-sans tracking-wide">Microsoft</span>
        </div>

        <h2 className="text-2xl font-semibold text-slate-900 mt-2">Sign in</h2>

        {oauthError && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded font-medium text-center">
            {oauthError}
          </div>
        )}

        <form onSubmit={handleNext} className="space-y-4 pt-2">
          <input 
            type="text" 
            value={emailInput}
            onChange={e => { setEmailInput(e.target.value); setOauthError(''); }}
            placeholder="Email, phone, or Skype"
            required
            autoFocus
            className="w-full border-b border-slate-500 py-1.5 text-sm focus:outline-none focus:border-[#00a4ef] transition-all placeholder:text-slate-400"
          />
          <div className="text-xs text-slate-600">
            No account? <span className="text-[#00a4ef] hover:underline cursor-pointer">Create one!</span>
          </div>
          <div className="text-xs text-[#00a4ef] hover:underline cursor-pointer">
            Can’t access your account?
          </div>

          <div className="flex justify-end space-x-3 pt-6">
            <button 
              type="button" 
              onClick={() => window.close()}
              className="bg-[#cccccc] hover:bg-[#bbbbbb] text-slate-800 text-xs px-6 py-2 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-[#0067b8] hover:bg-[#005da6] text-white text-xs px-6 py-2 transition-colors font-semibold"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 11. LIVE INTERACTIVE FRAUD SIMULATOR STUDIO
// ==========================================
