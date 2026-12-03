import React, { useState } from 'react';
import {
  Upload,
  Sun,
  Moon,
  User,
  Key,
  History,
  Download,
  Image
} from 'lucide-react';
import { safeParseJSON } from '../../utils/security';

// 7. USER PROFILE CENTER
// ==========================================
interface ProfileSectionProps {
  currentUser: any;
  setCurrentUser: React.Dispatch<React.SetStateAction<any>>;
  jwtToken: { header: string; payload: string; signature: string; raw: string };
  refreshToken: string;
  generateMockTokens: (email: string, name: string) => void;
  handleRegisterPasskey: () => void;
  passkeyLoading: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  setAuthSuccess: React.Dispatch<React.SetStateAction<string>>;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  lang: string;
  setLang: (l: string) => void;
  apiKey: string;
  setApiKey: React.Dispatch<React.SetStateAction<string>>;
}

export default function ProfileSection({ 
  currentUser, 
  setCurrentUser, 
  jwtToken, 
  refreshToken, 
  generateMockTokens, 
  handleRegisterPasskey, 
  passkeyLoading,
  setIsLoggedIn,
  setAuthSuccess,
  theme,
  setTheme,
  lang,
  setLang,
  apiKey,
  setApiKey
}: ProfileSectionProps) {
  const [profileTab, setProfileTab] = useState<'general' | 'security' | 'preferences'>('general');
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);

  // Cover image preset selector
  const [coverPreset, setCoverPreset] = useState<string>(() => {
    return localStorage.getItem(`finguard_cover_${currentUser?.email}`) || 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-500';
  });

  // Profile picture base64 state
  const [profilePic, setProfilePic] = useState<string>(() => {
    return localStorage.getItem(`finguard_avatar_${currentUser?.email}`) || '';
  });

  // Personal details form state
  const [fullNameInput, setFullNameInput] = useState(currentUser?.fullName || '');
  const [usernameInput, setUsernameInput] = useState(currentUser?.username || '');
  const [emailInput, setEmailInput] = useState(currentUser?.email || '');
  const [phoneInput, setPhoneInput] = useState(() => {
    return localStorage.getItem(`finguard_phone_${currentUser?.email}`) || '+1 (555) 902-8329';
  });
  const [jobTitleInput, setJobTitleInput] = useState(() => {
    return localStorage.getItem(`finguard_title_${currentUser?.email}`) || 'L3 Security Systems Analyst';
  });

  // Address state
  const [streetInput, setStreetInput] = useState(() => {
    return localStorage.getItem(`finguard_street_${currentUser?.email}`) || '100 Security Parkway, Suite 500';
  });
  const [cityInput, setCityInput] = useState(() => {
    return localStorage.getItem(`finguard_city_${currentUser?.email}`) || 'New York';
  });
  const [stateInput, setStateInput] = useState(() => {
    return localStorage.getItem(`finguard_state_${currentUser?.email}`) || 'NY';
  });
  const [zipInput, setZipInput] = useState(() => {
    return localStorage.getItem(`finguard_zip_${currentUser?.email}`) || '10001';
  });

  // Save General profile feedback
  const [saveSuccess, setSaveSuccess] = useState('');

  // Notification preferences
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSecurity, setNotifSecurity] = useState(true);
  const [notifSlack, setNotifSlack] = useState(false);

  // Connected accounts state
  const [connectedProviders, setConnectedProviders] = useState(() => {
    const defaultVal = { google: currentUser?.email?.includes('google'), github: currentUser?.email?.includes('github'), microsoft: currentUser?.email?.includes('microsoft') };
    const saved = localStorage.getItem(`finguard_connected_${currentUser?.email}`);
    return safeParseJSON(saved, defaultVal);
  });

  // Dynamic Sessions List state
  const [sessions, setSessions] = useState([
    { id: 'sess_1', device: "Chrome 122 on Windows 11", location: "New York, USA", ip: "192.168.1.50", status: "Active Session" },
    { id: 'sess_2', device: "Safari 17 on Apple iPhone 15", location: "Paris, France", ip: "172.56.21.90", status: "Revoke Session" }
  ]);

  // Activity Timeline list
  const [timeline, setTimeline] = useState<any[]>([
    { id: 1, action: "Session Key rotated", desc: "API live access credentials regenerated", time: "10 minutes ago" },
    { id: 2, action: "Account profile synced", desc: "MFA settings checked and verified L3 L-Clearance security credentials", time: "2 hours ago" },
    { id: 3, action: "Primary authorization completed", desc: "Success verification token session login", time: "3 hours ago" }
  ]);

  const revokeSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    addTimelineEvent("Session Revoked", "Active device session connection terminated manually.");
  };

  const addTimelineEvent = (action: string, desc: string) => {
    setTimeline(prev => [
      { id: Date.now(), action, desc, time: "Just now" },
      ...prev
    ]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm(
      "WARNING: This will permanently delete your analyst profile and auth credentials. Are you sure you want to proceed?"
    );
    if (!confirmDelete) return;

    let users = safeParseJSON<any[]>(localStorage.getItem('finguard_users'), []);
    users = users.filter((u: any) => u.email !== currentUser.email);
    localStorage.setItem('finguard_users', JSON.stringify(users));

    // Clear local storage data
    localStorage.removeItem(`finguard_passkey_${currentUser.email}`);
    localStorage.removeItem(`finguard_avatar_${currentUser.email}`);
    localStorage.removeItem(`finguard_cover_${currentUser.email}`);
    localStorage.removeItem(`finguard_phone_${currentUser.email}`);
    localStorage.removeItem(`finguard_title_${currentUser.email}`);
    localStorage.removeItem(`finguard_street_${currentUser.email}`);
    localStorage.removeItem(`finguard_city_${currentUser.email}`);
    localStorage.removeItem(`finguard_state_${currentUser.email}`);
    localStorage.removeItem(`finguard_zip_${currentUser.email}`);

    setAuthSuccess("Your analyst account was deleted successfully from the security records database.");
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // Avatar Upload Picker handler
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          const base64Img = uploadEvent.target.result as string;
          setProfilePic(base64Img);
          localStorage.setItem(`finguard_avatar_${currentUser?.email}`, base64Img);
          addTimelineEvent("Profile picture updated", "New custom base64 analyst avatar saved.");
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Preset cover image updates
  const updateCoverPreset = (preset: string) => {
    setCoverPreset(preset);
    localStorage.setItem(`finguard_cover_${currentUser?.email}`, preset);
    addTimelineEvent("Cover preset changed", "Security console header visuals modified.");
  };

  // Toggle connection providers
  const toggleProvider = (providerName: 'google' | 'github' | 'microsoft') => {
    setConnectedProviders((prev: any) => {
      const updated = { ...prev, [providerName]: !prev[providerName] };
      localStorage.setItem(`finguard_connected_${currentUser?.email}`, JSON.stringify(updated));
      addTimelineEvent(
        `${providerName.charAt(0).toUpperCase() + providerName.slice(1)} provider status updated`,
        `Account binding link changed to ${updated[providerName] ? 'connected' : 'disconnected'}.`
      );
      return updated;
    });
  };

  // Save General profile form fields
  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess('');

    // Update global user details
    const updatedUser = { 
      ...currentUser, 
      fullName: fullNameInput.trim(),
      username: usernameInput.trim().toLowerCase()
    };
    setCurrentUser(updatedUser);

    // Save to users database
    const usersRaw = localStorage.getItem('finguard_users');
    const users = safeParseJSON<any[]>(usersRaw, []);
    const idx = users.findIndex((u: any) => u.email === currentUser.email);
    if (idx !== -1) {
      users[idx].fullName = fullNameInput.trim();
      users[idx].username = usernameInput.trim().toLowerCase();
      localStorage.setItem('finguard_users', JSON.stringify(users));
    }

    // Save other details fields
    localStorage.setItem(`finguard_phone_${currentUser?.email}`, phoneInput);
    localStorage.setItem(`finguard_title_${currentUser?.email}`, jobTitleInput);
    localStorage.setItem(`finguard_street_${currentUser?.email}`, streetInput);
    localStorage.setItem(`finguard_city_${currentUser?.email}`, cityInput);
    localStorage.setItem(`finguard_state_${currentUser?.email}`, stateInput);
    localStorage.setItem(`finguard_zip_${currentUser?.email}`, zipInput);

    setSaveSuccess('General details updated successfully!');
    addTimelineEvent("Personal records updated", "Analyst profile specifications and address fields saved.");
    setTimeout(() => setSaveSuccess(''), 3000);
  };

  // Export profile package JSON
  const downloadProfileJSON = () => {
    const profileData = {
      account: {
        fullName: fullNameInput,
        username: usernameInput,
        email: emailInput,
        phone: phoneInput,
        jobTitle: jobTitleInput
      },
      address: {
        street: streetInput,
        city: cityInput,
        state: stateInput,
        zip: zipInput
      },
      security: {
        twoFactorEnabled: currentUser?.twoFactorEnabled || false,
        passkeyRegistered: localStorage.getItem(`finguard_passkey_${currentUser?.email}`) === 'true',
        clearanceLevel: "L3 SYSTEM ACCESS",
        jwtPayload: jwtToken
      },
      preferences: {
        theme,
        language: lang,
        notifications: {
          email: notifEmail,
          security: notifSecurity,
          slack: notifSlack
        }
      }
    };

    const blob = new Blob([JSON.stringify(profileData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `finguard_profile_${usernameInput || 'analyst'}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addTimelineEvent("Export completed", "Profile security package downloaded as JSON format.");
  };

  const generateNewKey = () => {
    const randomHex = Math.random().toString(16).substring(2, 18);
    setApiKey(`fg_live_${randomHex}`);
    setCopied(false);
    addTimelineEvent("API live key rolled", "Regenerated secret token metrics.");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggle2FA = () => {
    const enabled = !currentUser.twoFactorEnabled;
    setCurrentUser((prev: any) => ({ ...prev, twoFactorEnabled: enabled }));
    
    // Persist to mock DB
    const usersRaw = localStorage.getItem('finguard_users');
    const users = safeParseJSON<any[]>(usersRaw, []);
    const idx = users.findIndex((u: any) => u.email === currentUser.email);
    if (idx !== -1) {
      users[idx].twoFactorEnabled = enabled;
      localStorage.setItem('finguard_users', JSON.stringify(users));
    }
    addTimelineEvent("2FA Toggle", `Multi-Factor authentication turned ${enabled ? 'ON' : 'OFF'}.`);
  };

  // Check if passkey is registered in local storage
  const isPasskeyRegistered = localStorage.getItem(`finguard_passkey_${currentUser?.email}`) === 'true';

  // Decode JWT payload simulation
  let decodedPayload: any = null;
  try {
    if (jwtToken.payload) {
      decodedPayload = JSON.parse(atob(jwtToken.payload));
    }
  } catch (err) {
    console.error("JWT Decode error: ", err);
  }

  // Get initials for profile picture fallback
  const getInitials = (name: string) => {
    if (!name) return "US";
    const parts = name.trim().split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6">
      
      {/* Cover Image & Profile Picture Header */}
      <div className="glass-card rounded-2xl overflow-hidden border border-white/5 relative">
        {/* Cover presets header block */}
        <div className={`h-40 relative transition-all duration-300 ${coverPreset}`}>
          {/* Cover presets selector */}
          <div className="absolute top-4 right-4 flex space-x-2 bg-slate-950/40 backdrop-blur-md px-3 py-2 rounded-xl border border-white/5 z-10 text-[9px] font-mono text-white">
            <span className="text-slate-400 mr-2 flex items-center"><Image className="h-3 w-3 mr-1" /> Header Theme:</span>
            {[
              { id: 'indigo-cyan', class: 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-500' },
              { id: 'purple-rose', class: 'bg-gradient-to-r from-purple-700 via-pink-600 to-rose-500' },
              { id: 'emerald-teal', class: 'bg-gradient-to-r from-emerald-600 via-teal-700 to-indigo-500' }
            ].map(p => (
              <button 
                key={p.id}
                onClick={() => updateCoverPreset(p.class)}
                className={`w-3.5 h-3.5 rounded-full border border-white/20 transition-transform hover:scale-125 ${p.class}`}
                title={`Theme preset ${p.id}`}
              />
            ))}
          </div>
        </div>

        {/* Profile Avatar bar */}
        <div className="px-6 pb-6 pt-14 relative flex flex-col md:flex-row md:items-end justify-between border-t border-white/5">
          
          {/* Floating avatar block */}
          <div className="absolute -top-12 left-6 flex items-end space-x-4">
            <div className="h-24 w-24 rounded-full border-4 border-[#0B0D10] bg-[#13161A] overflow-hidden flex items-center justify-center relative group">
              {profilePic ? (
                <img src={profilePic} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-2xl font-bold text-indigo-400 uppercase font-mono">{getInitials(fullNameInput)}</span>
              )}
              {/* Photo upload trigger */}
              <label className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-opacity text-[8px] font-bold text-white uppercase tracking-wider">
                <Upload className="h-4 w-4 text-indigo-400 mb-1" />
                <span>Upload</span>
                <input type="file" onChange={handleAvatarChange} className="hidden" accept="image/*" />
              </label>
            </div>
            
            <div className="mb-2">
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center space-x-1.5">
                <span>{fullNameInput || 'John Doe'}</span>
                <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full uppercase">
                  L3 ANALYST
                </span>
              </h3>
              <p className="text-xs text-indigo-400 font-mono mt-0.5">@{usernameInput || 'analyst'}</p>
            </div>
          </div>

          <div className="mt-4 md:mt-0 flex space-x-3 self-end">
            <button 
              onClick={downloadProfileJSON}
              className="px-4 py-2 bg-slate-900 border border-white/5 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-slate-400" />
              <span>Export Identity Profile</span>
            </button>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-300 hover:text-rose-200 rounded-xl text-xs font-semibold transition-colors"
            >
              Logout
            </button>
          </div>

        </div>
      </div>

      {/* Internal Tabs Switcher */}
      <div className="flex border-b border-white/5 pb-0.5 space-x-2 z-10 relative">
        {[
          { id: 'general', label: "Identity & General Details", icon: User },
          { id: 'security', label: "Security & API Console", icon: Key },
          { id: 'preferences', label: "Preferences & Audit Timeline", icon: History }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setProfileTab(t.id as any)}
              className={`flex items-center space-x-2 px-5 py-3 text-xs font-medium border-b-2 transition-all focus:outline-none ${
                profileTab === t.id 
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

      {/* Identity & Address Tab Details */}
      {profileTab === 'general' && (
        <form onSubmit={handleSaveDetails} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* General Fields */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-5 lg:col-span-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Analyst Details</h3>
            
            {saveSuccess && (
              <p className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold font-mono">{saveSuccess}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  value={fullNameInput}
                  onChange={e => setFullNameInput(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Username</label>
                <input 
                  type="text" 
                  value={usernameInput}
                  onChange={e => setUsernameInput(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                  required
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Contact Phone</label>
                <input 
                  type="text" 
                  value={phoneInput}
                  onChange={e => setPhoneInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Duty Title Badge</label>
                <input 
                  type="text" 
                  value={jobTitleInput}
                  onChange={e => setJobTitleInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
            
            <div className="flex justify-end pt-2">
              <button 
                type="submit" 
                className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-colors shadow-lg shadow-indigo-500/25"
              >
                Save Details Change
              </button>
            </div>
          </div>

          {/* Address Fields */}
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-5 lg:col-span-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Duty Address Location</h3>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Street Address</label>
                <input 
                  type="text" 
                  value={streetInput}
                  onChange={e => setStreetInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">City</label>
                <input 
                  type="text" 
                  value={cityInput}
                  onChange={e => setCityInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">State</label>
                  <input 
                    type="text" 
                    value={stateInput}
                    onChange={e => setStateInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Zip Code</label>
                  <input 
                    type="text" 
                    value={zipInput}
                    onChange={e => setZipInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

        </form>
      )}

      {/* Security settings, API Keys and Connected Accounts */}
      {profileTab === 'security' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Security Settings panel */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Security controls</h3>
              
              <div className="space-y-4 text-xs">
                {/* 2FA Toggle */}
                <div className="flex justify-between items-center font-mono">
                  <span className="text-slate-500">MFA Verification</span>
                  <button 
                    onClick={toggle2FA}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                      currentUser?.twoFactorEnabled 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {currentUser?.twoFactorEnabled ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
                
                {/* Passkey Setup Section */}
                <div className="flex justify-between items-center font-mono">
                  <span className="text-slate-500">FIDO2 Passkeys</span>
                  {isPasskeyRegistered || currentUser?.passkeyRegistered ? (
                    <span className="text-emerald-400 font-semibold text-[10px] flex items-center space-x-1">
                      <span>REGISTERED</span>
                      <span>✔</span>
                    </span>
                  ) : (
                    <button 
                      type="button"
                      onClick={handleRegisterPasskey}
                      disabled={passkeyLoading}
                      className="px-2.5 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-[9px] font-bold transition-all"
                    >
                      {passkeyLoading ? 'REGISTERING...' : 'REGISTER'}
                    </button>
                  )}
              </div>

              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Security Clearance</span>
                <span className="text-cyan-400 font-semibold">L3 SYSTEM ACCESS</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Auth Signature Algorithm</span>
                <span className="text-slate-400">HMAC-SHA256</span>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="pt-4 border-t border-red-500/10 space-y-3">
              <h4 className="text-[10px] font-bold text-rose-400 uppercase tracking-widest font-mono">Danger Zone</h4>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="w-full bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-300 hover:text-rose-200 text-xs font-bold py-2.5 rounded-xl transition-all"
              >
                Delete Analyst Account
              </button>
            </div>
          </div>

          {/* Developer API Key Console & Connected Accounts */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2 border border-white/5 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Developer API Console */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Developer API Secret Key</h3>
                
                <div className="space-y-2">
                  <input 
                    type={showKey ? "text" : "password"} 
                    value={apiKey} 
                    readOnly 
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs text-slate-300 font-mono focus:outline-none"
                  />
                  <div className="flex space-x-2">
                    <button 
                      type="button"
                      onClick={() => setShowKey(prev => !prev)}
                      className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-xs text-slate-300 transition-colors font-semibold"
                    >
                      {showKey ? "Hide" : "Show"}
                    </button>
                    <button 
                      type="button"
                      onClick={copyToClipboard}
                      className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-xs text-white transition-colors font-bold"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={generateNewKey}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline font-semibold mt-1"
                >
                  Roll & Generate New API Key
                </button>
              </div>

              {/* Connected Accounts */}
              <div className="space-y-4 border-l border-white/5 pl-0 md:pl-6">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Connected Accounts</h3>
                <p className="text-[10px] text-slate-500 leading-normal">Bind external single-sign-on providers directly to your analyst credentials profile.</p>

                <div className="space-y-2 text-xs">
                  {[
                    { id: 'google', name: 'Google Workspace' },
                    { id: 'github', name: 'GitHub Developer' },
                    { id: 'microsoft', name: 'Microsoft Azure ActiveDirectory' }
                  ].map(prov => {
                    const isConnected = (connectedProviders as any)[prov.id];
                    return (
                      <div key={prov.id} className="flex justify-between items-center p-2.5 bg-slate-950/40 border border-slate-900 rounded-xl font-mono">
                        <span className="text-slate-400">{prov.name}</span>
                        <button 
                          type="button"
                          onClick={() => toggleProvider(prov.id as any)}
                          className={`px-2.5 py-1 rounded-lg text-[9px] font-bold border transition-colors ${
                            isConnected 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                              : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {isConnected ? 'CONNECTED' : 'CONNECT'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Active sessions tracking */}
            <div className="pt-6 border-t border-white/5 space-y-3">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Active Session Logs</h4>
              <div className="space-y-2">
                {sessions.map((sess) => (
                  <div key={sess.id} className="flex justify-between items-center p-3 bg-slate-950/40 border border-slate-900 rounded-xl text-xs font-mono">
                    <div>
                      <p className="font-semibold text-slate-200">{sess.device}</p>
                      <p className="text-[10px] text-slate-500">{sess.location} • IP: {sess.ip}</p>
                    </div>
                    {sess.status === "Active Session" ? (
                      <span className="text-[10px] font-bold text-emerald-400">
                        {sess.status}
                      </span>
                    ) : (
                      <button 
                        type="button"
                        onClick={() => revokeSession(sess.id)}
                        className="text-[10px] font-bold text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
                {sessions.length === 0 && (
                  <p className="text-xs text-slate-500 italic font-mono">No active external session connections.</p>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Cryptographic JWT and Refresh Token Console */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Cryptographic JWT Token Analyzer</h3>
              <p className="text-xs text-slate-400 font-light mt-1">Real-time inspection of active crypt-claims and payload segments.</p>
            </div>
            <button 
              type="button"
              onClick={() => generateMockTokens(currentUser?.email, currentUser?.fullName)}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center space-x-1.5"
            >
              <span>Rotate & Refresh JWT</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Decoded claims */}
            <div className="space-y-4 bg-slate-950/40 border border-slate-900 rounded-xl p-5">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5 pb-2">Decoded Claims Payload</h4>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">subject (sub)</span>
                  <span className="text-slate-200">{decodedPayload?.sub || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">name</span>
                  <span className="text-slate-200">{decodedPayload?.name || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">role claim</span>
                  <span className="text-indigo-400 font-bold">{decodedPayload?.role || 'L3_Clearance_Analyst'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">expires (exp)</span>
                  <span className="text-slate-300">{decodedPayload?.exp ? new Date(decodedPayload.exp * 1000).toLocaleString() : 'N/A'}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/5 space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Refresh Token Value</span>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 font-mono text-[10px] text-cyan-400 break-all select-all">
                  {refreshToken}
                </div>
              </div>
            </div>

            {/* Raw encoded token */}
            <div className="space-y-4 bg-slate-950/40 border border-slate-900 rounded-xl p-5">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-white/5 pb-2">Raw Base64 Encoded Token</h4>
              <div className="font-mono text-[9px] break-all select-all leading-relaxed p-3 bg-slate-950 rounded-lg border border-slate-900">
                <span className="text-rose-400">{jwtToken.header}</span>
                <span className="text-white">.</span>
                <span className="text-cyan-400">{jwtToken.payload}</span>
                <span className="text-white">.</span>
                <span className="text-indigo-400">{jwtToken.signature}</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-500">
                <span className="w-2 h-2 rounded-full bg-rose-400 inline-block"></span> <span>Header</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block"></span> <span>Payload</span>
                <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block"></span> <span>Signature</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  )}

  {/* Preferences Tab, Theme, Language, Notifications & Audit Logs */}
  {profileTab === 'preferences' && (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
      
      {/* Preferences configuration */}
      <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6 lg:col-span-1">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Preferences</h3>
        
        {/* Theme Preferences */}
        <div className="space-y-3">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Theme Preferences</label>
          <div className="grid grid-cols-2 gap-3 text-center">
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`py-3 rounded-xl border font-bold flex flex-col items-center justify-center space-y-1 ${
                theme === 'dark' 
                  ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                  : 'border-white/5 text-slate-400 hover:text-white bg-[#13161A]/40'
              }`}
            >
              <Moon className="h-4 w-4 mb-1" />
              <span>Dark Mode</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`py-3 rounded-xl border font-bold flex flex-col items-center justify-center space-y-1 ${
                theme === 'light' 
                  ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                  : 'border-white/5 text-slate-400 hover:text-white bg-[#13161A]/40'
              }`}
            >
              <Sun className="h-4 w-4 mb-1" />
              <span>Light Mode</span>
            </button>
          </div>
        </div>

        {/* Language Preferences */}
        <div className="space-y-2.5">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Language Preference</label>
          <select
            value={lang}
            onChange={e => setLang(e.target.value)}
            className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none"
          >
            <option value="en">English (EN)</option>
            <option value="es">Español (ES)</option>
            <option value="fr">Français (FR)</option>
          </select>
        </div>

        {/* Notification settings */}
        <div className="space-y-4 pt-4 border-t border-white/5">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Notification settings</label>
          
          {[
            { label: 'Security Email Digests', state: notifEmail, set: setNotifEmail },
            { label: 'Push Anomaly Alerts', state: notifSecurity, set: setNotifSecurity },
            { label: 'Slack Webhook Stream Logs', state: notifSlack, set: setNotifSlack }
          ].map((notif, idx) => (
            <div key={idx} className="flex justify-between items-center font-mono">
              <span className="text-slate-400">{notif.label}</span>
              <button
                type="button"
                onClick={() => {
                  notif.set(!notif.state);
                  addTimelineEvent("Notification Preferences Modified", `${notif.label} toggled to ${!notif.state ? 'enabled' : 'disabled'}.`);
                }}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 flex items-center ${
                  notif.state ? 'bg-indigo-500' : 'bg-slate-800'
                }`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notif.state ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Activity Timeline logs */}
      <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-5 lg:col-span-2">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Analyst Activity Timeline</h3>
        
        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
          {timeline.map(event => (
            <div key={event.id} className="relative pl-6 border-l border-white/10 pb-4 last:pb-0">
              {/* Timeline dot */}
              <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-indigo-500 rounded-full border-2 border-[#0B0D10]" />
              <div className="flex justify-between items-baseline mb-1">
                <p className="font-semibold text-white">{event.action}</p>
                <span className="text-[9px] text-slate-500 font-mono">{event.time}</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">{event.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )}

</div>
);
}
