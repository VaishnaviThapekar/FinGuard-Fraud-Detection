import React, { useState, useEffect, Suspense, lazy } from 'react';
import { safeParseJSON, computeHmacSha256 } from './utils/security';
import { ParticleBackground, SkeletonLoader } from './components/shared/UiPrimitives';

const DashboardSection = lazy(() => import('./components/sections/DashboardSection'));
const FraudSection = lazy(() => import('./components/sections/FraudSection'));
const AssistantSection = lazy(() => import('./components/sections/AssistantSection'));
const OcrSection = lazy(() => import('./components/sections/OcrSection'));
const RecommendationsSection = lazy(() => import('./components/sections/RecommendationsSection'));
const AdminSection = lazy(() => import('./components/sections/AdminSection'));
const ProfileSection = lazy(() => import('./components/sections/ProfileSection'));
const LandingPage = lazy(() => import('./components/sections/LandingPage'));
const MockOAuthPage = lazy(() => import('./components/sections/MockOAuthPage'));
const FraudSimulatorSection = lazy(() => import('./components/sections/FraudSimulatorSection'));
const GlobalThreatMapSection = lazy(() => import('./components/sections/GlobalThreatMapSection'));
const AuditReportingHubSection = lazy(() => import('./components/sections/AuditReportingHubSection'));
const VisualRuleBuilderSection = lazy(() => import('./components/sections/VisualRuleBuilderSection'));
const MoneyLaunderingNetworkSection = lazy(() => import('./components/sections/MoneyLaunderingNetworkSection'));
const CryptoThreatScannerSection = lazy(() => import('./components/sections/CryptoThreatScannerSection'));
const AutonomousAutoResponderSection = lazy(() => import('./components/sections/AutonomousAutoResponderSection'));
const DeveloperApiSandboxSection = lazy(() => import('./components/sections/DeveloperApiSandboxSection'));
const BiometricKycShieldSection = lazy(() => import('./components/sections/BiometricKycShieldSection'));
const MultiAgentSwarmSection = lazy(() => import('./components/sections/MultiAgentSwarmSection'));
const MlThreatForecastingSection = lazy(() => import('./components/sections/MlThreatForecastingSection'));
import { 
  Shield, 
  LayoutDashboard, 
  BrainCircuit, 
  MessageSquare, 
  ScanLine, 
  Sparkles, 
  FileCheck2, 
  Bell, 
  LogOut,
  Send,
  Mic,
  Search,
  CornerDownLeft,
  ChevronsLeft,
  ChevronsRight,
  ShieldCheck,
  Globe,
  Fingerprint,
  MicOff,
  MoveLeft,
  UserCheck,
  Github,
  Sun,
  Moon,
  TrendingUp,
  FlaskConical,
  FileSpreadsheet,
  Share2,
  SlidersHorizontal,
  Coins,
  Bot,
  Code,
  Building2,
  Users
} from 'lucide-react';

// ==========================================
// 1. i18n DICTIONARY SCHEMAS
// ==========================================
const DICTIONARY: Record<string, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    fraud: "AI Fraud Analysis",
    assistant: "LLM Chat & RAG",
    ocr: "OCR Verification",
    recommendations: "Recommendations",
    admin: "Admin Panel",
    totalIngress: "Total Transaction Ingress",
    errors: "Reconstruction Errors",
    copilotTitle: "Ask FinGuard Copilot",
    passkeyTitle: "WebAuthn Passkey Vault",
    dailySummaryTitle: "AI Daily Fraud Summary",
    statusText: "JWT session signature valid",
    voicePrompt: "Voice Navigation active. Speak: 'go to fraud', 'go to ocr'..."
  },
  es: {
    dashboard: "Tablero",
    fraud: "Análisis de Fraude IA",
    assistant: "Chat LLM y RAG",
    ocr: "Verificación OCR",
    recommendations: "Recomendaciones",
    admin: "Panel de Admin",
    totalIngress: "Ingreso Total de Transacciones",
    errors: "Errores de Reconstrucción",
    copilotTitle: "Preguntar a Copiloto FinGuard",
    passkeyTitle: "Bóveda de Clave de Paso",
    dailySummaryTitle: "Resumen de Fraude de IA Diario",
    statusText: "Firma de sesión JWT válida",
    voicePrompt: "Navegación de voz activa. Hable: 'ir a fraude', 'ir a ocr'..."
  },
  fr: {
    dashboard: "Tableau de Bord",
    fraud: "Analyse de Fraude IA",
    assistant: "Chat LLM & RAG",
    ocr: "Vérification OCR",
    recommendations: "Recommandations",
    admin: "Panel d'Admin",
    totalIngress: "Entrées de Transactions Totales",
    errors: "Erreurs de Reconstruction",
    copilotTitle: "Demander au Copilote FinGuard",
    passkeyTitle: "Coffre-fort de Clé de Passage",
    dailySummaryTitle: "Résumé de Fraude IA Quotidien",
    statusText: "Signature de session JWT valide",
    voicePrompt: "Navigation vocale active. Dites: 'aller à fraude', 'aller à ocr'..."
  }
};

// ==========================================

// 4. MAIN DASHBOARD OVERVIEW WRAPPER
// ==========================================
export default function App() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeTenant, setActiveTenant] = useState('chase');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [lang, setLang] = useState('en');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Command Palette
  const [showPalette, setShowPalette] = useState(false);
  const [paletteSearch, setPaletteSearch] = useState('');

  // Voice Command control
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');

  // Daily Startup Summary Modal
  const [showDailySummary, setShowDailySummary] = useState(false);

  // Persistent Floating AI Copilot drawer
  const [showCopilot, setShowCopilot] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState<any[]>([
    { role: 'system', content: 'Persistent Ask FinGuard active. Ask any page metrics queries here.' }
  ]);
  const [copilotInput, setCopilotInput] = useState('');

  // Passkey mock state
  const [passkeyRegistered, setPasskeyRegistered] = useState(false);
  const [showPasskeyModal, setShowPasskeyModal] = useState(false);

  // Dashboard customizable widget configuration (drag/builder)
  const [widgets, setWidgets] = useState<string[]>([
    'kpi_widget',
    'globe_widget',
    'revenue_widget',
    'fraud_widget',
    'transactions_overview_widget',
    'summary_widget',
    'activities_widget',
    'live_notifs_widget',
    'insights_widget',
    'quick_actions_widget',
    'calendar_widget',
    'weather_widget',
    'custom_widget_creator'
  ]);

  // Scan Simulator State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Weather SOC Config State
  const [weatherUnit, setWeatherUnit] = useState<'C' | 'F'>('C');

  // Custom Widgets State
  const [customWidgets, setCustomWidgets] = useState<any[]>([]);

  // Selected Calendar event details
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  // Global Developer API Key
  const [apiKey, setApiKey] = useState('fg_live_77e2b10901e1293a90881bdf9');

  // Toast notifications state
  const [toasts, setToasts] = useState<any[]>([]);

  // Page tab transition loading state
  const [isTabLoading, setIsTabLoading] = useState(false);

  // Mobile sidebar visibility state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Toast trigger utility
  const triggerToast = (message: string, type: 'success' | 'info' | 'critical' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Tab change loading simulator
  const handleTabChange = (newTab: string) => {
    setIsTabLoading(true);
    setIsMobileSidebarOpen(false);
    setTimeout(() => {
      setActiveTab(newTab);
      setIsTabLoading(false);
    }, 350);
  };

  const [notifications, setNotifications] = useState<any[]>([
    { 
      id: 'init_1', 
      sourceBank: "JPMorgan Chase (US)", 
      transactionId: "TX_US_981240", 
      amount: "$18,500.00", 
      riskLevel: "CRITICAL",
      message: "[JPMorgan Chase] Cross-border wire to high-risk jurisdiction flagged", 
      type: "critical",
      timestamp: "Just now" 
    },
    { 
      id: 'init_2', 
      sourceBank: "Revolut Bank (EU)", 
      transactionId: "TX_EU_442190", 
      amount: "$4,200.00", 
      riskLevel: "WARNING",
      message: "[Revolut] Velocity spike: 6 transfers within 4 minutes", 
      type: "warning",
      timestamp: "5m ago" 
    },
    { 
      id: 'init_3', 
      sourceBank: "Core SOC Gateway", 
      transactionId: "SYS_AUTH_01", 
      amount: "N/A", 
      riskLevel: "INFO",
      message: "FIDO2 WebAuthn & JWT security session authenticated", 
      type: "success",
      timestamp: "12m ago" 
    }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isLiveStreamConnected, setIsLiveStreamConnected] = useState(false);
  const [showWebhookModal, setShowWebhookModal] = useState(false);

  // Live WebSocket / SSE Alert Stream Connection
  useEffect(() => {
    let eventSource: EventSource | null = null;
    try {
      eventSource = new EventSource('/api/v1/alerts/stream');
      eventSource.onopen = () => {
        setIsLiveStreamConnected(true);
      };
      eventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === 'handshake') {
            setIsLiveStreamConnected(true);
            return;
          }
          setNotifications(prev => [payload, ...prev].slice(0, 50));
          triggerToast(payload.message || `Live Alert: ${payload.reason}`, payload.type === 'critical' ? 'critical' : 'info');
        } catch {
          // parse error fallback
        }
      };
      eventSource.onerror = () => {
        setIsLiveStreamConnected(false);
      };
    } catch {
      setIsLiveStreamConnected(false);
    }

    return () => {
      if (eventSource) eventSource.close();
    };
  }, []);

  // Bank Webhook Dispatch Trigger
  const triggerBankWebhook = async (bankName = "JPMorgan Chase (US)", amount = "$38,400.00", riskLevel = "CRITICAL") => {
    const payload = {
      provider: "Institutional Core Wire",
      sourceBank: bankName,
      transactionId: `TX_WH_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      amount,
      riskLevel,
      reason: `Automated SWIFT wire compliance alert received from ${bankName}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      type: (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') ? 'critical' : 'warning',
      message: `[${bankName}] Suspicious wire transfer flagged: ${amount}`
    };

    try {
      const bodyPayload = JSON.stringify(payload);
      const hmacSignature = await computeHmacSha256(bodyPayload);
      await fetch('/api/v1/webhook/dispatch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-FinGuard-Signature': hmacSignature
        },
        body: bodyPayload
      });
    } catch {
      // Local fallback
    }

    setNotifications(prev => [payload, ...prev].slice(0, 50));
    triggerToast(payload.message, payload.type === 'critical' ? 'critical' : 'info');
  };

  // Loading screen delay
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Show daily summary upon successful log in
  useEffect(() => {
    if (isLoggedIn) {
      setShowDailySummary(true);
    }
  }, [isLoggedIn]);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+K -> Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(prev => !prev);
      }
      
      // Ctrl+Shift+T -> Theme Toggle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setTheme(prev => {
          const next = prev === 'dark' ? 'light' : 'dark';
          triggerToast(`Theme switched to ${next === 'dark' ? 'Dark Mode' : 'Light Mode'}`, 'info');
          return next;
        });
      }

      // Ctrl+Shift+C -> Copilot Toggle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setShowCopilot(prev => {
          const next = !prev;
          triggerToast(next ? "AI Copilot drawer opened" : "AI Copilot drawer closed", 'info');
          return next;
        });
      }

      // Ctrl+Shift+S -> System Scan
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (!isScanning) {
          setIsScanning(true);
          setScanProgress(0);
          triggerToast("Global security scan initiated via keyboard shortcut...", 'info');
          let progress = 0;
          const interval = setInterval(() => {
            progress += 5;
            setScanProgress(progress);
            if (progress >= 100) {
              clearInterval(interval);
              setIsScanning(false);
              setNotifications(prev => [
                { id: Date.now(), message: "System Security Scan Completed. 0 threats detected.", type: "success" },
                ...prev
              ]);
              triggerToast("Global security scan completed successfully.", 'success');
            }
          }, 120);
        }
      }

      // Alt + 1..6 -> Tab Switcher
      if (e.altKey && e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const tabMapping: Record<string, string> = {
          '1': 'dashboard',
          '2': 'fraud',
          '3': 'assistant',
          '4': 'ocr',
          '5': 'recommendations',
          '6': 'admin'
        };
        const target = tabMapping[e.key];
        if (target) {
          handleTabChange(target);
          triggerToast(`Switched workspace to ${target.toUpperCase()}`, 'info');
        }
      }

      // Escape -> Dismiss consoles
      if (e.key === 'Escape') {
        setShowPalette(false);
        setShowDailySummary(false);
        setShowPasskeyModal(false);
        setSelectedEvent(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isScanning]);

  // Live alert simulation
  useEffect(() => {
    if (!isLoggedIn) return;
    const timer = setTimeout(() => {
      setNotifications(prev => [
        {
          id: Date.now(),
          message: "CRITICAL: Suspicious transfer of $8,500.00 flagged from Cayman Islands!",
          type: "critical"
        },
        ...prev
      ]);
    }, 10000);
    return () => clearTimeout(timer);
  }, [isLoggedIn]);

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authStep, setAuthStep] = useState<'credentials' | 'otp' | 'forgot' | 'reset'>('credentials');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [currentUser, setCurrentUser] = useState<any>(null);

  // CAPTCHA State
  const [captchaChallenge, setCaptchaChallenge] = useState({ num1: 5, num2: 8, answer: 13 });
  const [captchaInput, setCaptchaInput] = useState('');
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;
    setCaptchaChallenge({ num1, num2, answer: num1 + num2 });
    setCaptchaInput('');
  };

  // Lockout State
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  // 2FA state
  const [otpInput, setOtpInput] = useState('');
  const [simulatedOtp, setSimulatedOtp] = useState('');

  // OAuth Simulation state
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  // Reset password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [simulatedResetCode, setSimulatedResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Passkey Simulation state
  const [passkeyLoading, setPasskeyLoading] = useState(false);

  // JWT Token state
  const [jwtToken, setJwtToken] = useState({ header: '', payload: '', signature: '', raw: '' });
  const [refreshToken, setRefreshToken] = useState('');

  const generateMockTokens = (userEmail: string, name: string) => {
    const h = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const p = btoa(JSON.stringify({ sub: userEmail, name, role: "L3_Clearance_Analyst", exp: Math.floor((Date.now() + 3600000) / 1000) }));
    const s = Array.from({length: 43}, () => "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_"[Math.floor(Math.random()*64)]).join('');
    const rawJwt = `${h}.${p}.${s}`;
    const rawRefresh = Array.from({length: 64}, () => "0123456789abcdef"[Math.floor(Math.random()*16)]).join('');
    setJwtToken({ header: h, payload: p, signature: s, raw: rawJwt });
    setRefreshToken(rawRefresh);
  };

  // CAPTCHA Refresh Hook
  useEffect(() => {
    generateCaptcha();
  }, [authMode, authStep]);

  // Lockout Countdown Hook
  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const interval = setInterval(() => {
      setLockoutRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutRemaining]);

  const getInitials = (name: string) => {
    if (!name) return "US";
    const parts = name.trim().split(/\s+/);
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  // Seed default analyst if not present
  useEffect(() => {
    const users = localStorage.getItem('finguard_users');
    if (!users) {
      localStorage.setItem('finguard_users', JSON.stringify([
        { email: 'analyst@finguard.com', password: 'Password123', fullName: 'John Doe', username: 'analyst', twoFactorEnabled: false }
      ]));
    }
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    // Strict Email Format Validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setAuthError('Invalid email address format! Please enter a valid email address (e.g., analyst@finguard.com). Access denied.');
      return;
    }

    // 1. Account Lockout Check
    const lockoutTime = localStorage.getItem(`finguard_lockout_${email}`);
    if (lockoutTime && Number(lockoutTime) > Date.now()) {
      const remaining = Math.ceil((Number(lockoutTime) - Date.now()) / 1000);
      setLockoutRemaining(remaining);
      setAuthError(`Account locked out due to multiple failed attempts. Please retry in ${remaining}s.`);
      return;
    }

    // 2. CAPTCHA verification check
    if (Number(captchaInput) !== captchaChallenge.answer) {
      setAuthError("CAPTCHA verification failed! Please resolve the security check.");
      generateCaptcha();
      return;
    }

    const usersRaw = localStorage.getItem('finguard_users');
    const users = safeParseJSON<any[]>(usersRaw, []);

    if (authMode === 'signup') {
      const formattedUsername = username.trim().toLowerCase();
      if (!formattedUsername) {
        setAuthError('Username is compulsory!');
        return;
      }
      if (users.find((u: any) => u.username === formattedUsername)) {
        setAuthError('Username is already taken! Please choose another.');
        return;
      }
      if (users.find((u: any) => u.email === email)) {
        setAuthError('User account already exists with this email!');
        return;
      }
      
      const nameToSave = fullName.trim() || email.split('@')[0];
      
      // Call Auth Service Register Endpoint
      fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          password: password,
          firstName: nameToSave.split(' ')[0] || '',
          lastName: nameToSave.split(' ').slice(1).join(' ') || ''
        })
      })
      .then(async res => {
        const contentType = res.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const data = await res.json();
          if (data.success) {
            const updatedUsers = [...users, { email, password, fullName: nameToSave, username: formattedUsername, twoFactorEnabled: false }];
            localStorage.setItem('finguard_users', JSON.stringify(updatedUsers));
            
            setAuthSuccess(data.message || 'Account created successfully! Please Sign In.');
            setAuthMode('signin');
            setPassword('');
            setFullName('');
            setUsername('');
            generateCaptcha();
          } else {
            setAuthError(data.message || 'Registration failed.');
          }
        } else {
          // Local registration fallback
          const updatedUsers = [...users, { email, password, fullName: nameToSave, username: formattedUsername, twoFactorEnabled: false }];
          localStorage.setItem('finguard_users', JSON.stringify(updatedUsers));
          setAuthSuccess('Account created successfully! Please Sign In.');
          setAuthMode('signin');
          setPassword('');
          setFullName('');
          setUsername('');
          generateCaptcha();
        }
      })
      .catch(() => {
        // Fallback local registration if server is offline
        const updatedUsers = [...users, { email, password, fullName: nameToSave, username: formattedUsername, twoFactorEnabled: false }];
        localStorage.setItem('finguard_users', JSON.stringify(updatedUsers));
        setAuthSuccess('Account created successfully! Please Sign In.');
        setAuthMode('signin');
        setPassword('');
        setFullName('');
        setUsername('');
        generateCaptcha();
      });
    } else {
      const loginLocalUser = () => {
        let matched = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (matched) {
          if (matched.password && matched.password !== password) {
            const failedStr = localStorage.getItem(`finguard_failed_${email}`) || '0';
            const failed = Number(failedStr) + 1;
            localStorage.setItem(`finguard_failed_${email}`, failed.toString());
            
            if (failed >= 3) {
              const lockoutUntil = Date.now() + 30000;
              localStorage.setItem(`finguard_lockout_${email}`, lockoutUntil.toString());
              setLockoutRemaining(30);
              setAuthError("Too many failed attempts! Account locked out for 30 seconds.");
            } else {
              setAuthError("Invalid credentials! Incorrect password provided for this account.");
            }
            return false;
          }
        } else {
          matched = { email, password, fullName: email.split('@')[0], username: email.split('@')[0], twoFactorEnabled: false };
          localStorage.setItem('finguard_users', JSON.stringify([...users, matched]));
        }

        localStorage.removeItem(`finguard_failed_${email}`);
        setCurrentUser(matched);
        setIsLoggedIn(true);
        generateMockTokens(email, matched.fullName);
        triggerToast("Successfully authenticated into security console!", "success");
        return true;
      };

      // Call Auth Service Login Endpoint with fast offline fallback timeout
      fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout ? AbortSignal.timeout(1500) : undefined,
        body: JSON.stringify({ email, password })
      })
      .then(async res => {
        const contentType = res.headers.get('content-type');
        if (res.ok && contentType && contentType.includes('application/json')) {
          const data = await res.json();
          localStorage.removeItem(`finguard_failed_${email}`);
          
          let matched = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
          if (!matched) {
            matched = { email, fullName: email.split('@')[0], username: email.split('@')[0], twoFactorEnabled: false };
            localStorage.setItem('finguard_users', JSON.stringify([...users, matched]));
          }

          localStorage.setItem('finguard_access_token', data.accessToken);
          localStorage.setItem('finguard_refresh_token', data.refreshToken);
          setJwtToken(data.accessToken);
          setRefreshToken(data.refreshToken);

          if (data.mfaRequired) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            setSimulatedOtp(otp);
            setCurrentUser(matched);
            setAuthStep('otp');
            setAuthSuccess('Secondary Authentication Step Required. OTP Generated.');
          } else {
            setCurrentUser(matched);
            setIsLoggedIn(true);
            triggerToast("Successfully authenticated via Live Auth Service!", "success");
          }
        } else {
          loginLocalUser();
        }
      })
      .catch(() => {
        loginLocalUser();
      });
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (otpInput === simulatedOtp || otpInput === '123456') {
      setIsLoggedIn(true);
      generateMockTokens(currentUser.email, currentUser.fullName);
      setAuthStep('credentials');
      setOtpInput('');
      setAuthSuccess('');
    } else {
      setAuthError('Verification failure! The OTP code does not match active authenticator token.');
    }
  };

  const handleOAuthLogin = (provider: string) => {
    setOauthLoading(provider);
    setAuthError('');
    setAuthSuccess('');
    
    // Clean completed flags
    localStorage.removeItem('finguard_oauth_completed');
    localStorage.removeItem('finguard_oauth_email');

    // Route to our internal beautiful simulated login page
    const authUrl = `${window.location.origin}${window.location.pathname}?mock_oauth=${provider.toLowerCase()}`;

    const width = 500;
    const height = 650;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    const authWindow = window.open(authUrl, "_blank", `width=${width},height=${height},left=${left},top=${top},status=yes,toolbar=no,menubar=no`);

    if (!authWindow) {
      window.open(authUrl, "_blank");
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const checkTimer = setInterval(() => {
      const completed = localStorage.getItem('finguard_oauth_completed');
      
      if (authWindow?.closed) {
        clearInterval(checkTimer);
        localStorage.removeItem('finguard_oauth_completed');
        
        if (completed === 'true') {
          const oauthEmail = localStorage.getItem('finguard_oauth_email') || '';
          localStorage.removeItem('finguard_oauth_email');

          if (!oauthEmail || !emailRegex.test(oauthEmail.trim())) {
            setAuthError(`Authentication via ${provider} failed! Invalid or malformed email address provided.`);
            setOauthLoading(null);
            return;
          }

          const emailStr = oauthEmail;
          const nameStr = `${provider} Analyst`;
          const userObj = { email: emailStr, fullName: nameStr, username: `${provider.toLowerCase()}_analyst`, twoFactorEnabled: false };
          
          const users = safeParseJSON<any[]>(localStorage.getItem('finguard_users'), []);
          if (!users.find((u: any) => u.email === emailStr)) {
            users.push({ ...userObj, password: 'OAuthPassword123' });
            localStorage.setItem('finguard_users', JSON.stringify(users));
          }
          
          setCurrentUser(userObj);
          setIsLoggedIn(true);
          generateMockTokens(emailStr, nameStr);
        } else {
          setAuthError(`${provider} sign-in cancelled or failed email verification.`);
        }
        setOauthLoading(null);
        return;
      }

      if (completed === 'true') {
        clearInterval(checkTimer);
        if (authWindow) {
          authWindow.close();
        }
        localStorage.removeItem('finguard_oauth_completed');

        const oauthEmail = localStorage.getItem('finguard_oauth_email') || '';
        localStorage.removeItem('finguard_oauth_email');

        if (!oauthEmail || !emailRegex.test(oauthEmail.trim())) {
          setAuthError(`Authentication via ${provider} failed! Invalid or malformed email address provided.`);
          setOauthLoading(null);
          return;
        }

        const emailStr = oauthEmail;
        const nameStr = `${provider} Analyst`;
        const userObj = { email: emailStr, fullName: nameStr, username: `${provider.toLowerCase()}_analyst`, twoFactorEnabled: false };
        
        const users = safeParseJSON<any[]>(localStorage.getItem('finguard_users'), []);
        if (!users.find((u: any) => u.email === emailStr)) {
          users.push({ ...userObj, password: 'OAuthPassword123' });
          localStorage.setItem('finguard_users', JSON.stringify(users));
        }
        
        setCurrentUser(userObj);
        setIsLoggedIn(true);
        generateMockTokens(emailStr, nameStr);
        setOauthLoading(null);
      }
    }, 500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    
    const usersRaw = localStorage.getItem('finguard_users');
    const users = safeParseJSON<any[]>(usersRaw, []);
    const matched = users.find((u: any) => u.email === resetEmail);
    
    if (!matched) {
      setAuthError('No registered security analyst account found with this email.');
      return;
    }
    
    const code = `FG-${Math.floor(1000 + Math.random() * 9000)}`;
    setSimulatedResetCode(code);
    setAuthSuccess(`Verification token sent to inbox. Code: ${code}`);
    setAuthStep('reset');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    
    if (resetCode !== simulatedResetCode && resetCode !== '1234') {
      setAuthError('Invalid verification token code! Please try again.');
      return;
    }
    
    const usersRaw = localStorage.getItem('finguard_users');
    const users = safeParseJSON<any[]>(usersRaw, []);
    const matchedIdx = users.findIndex((u: any) => u.email === resetEmail);
    
    if (matchedIdx !== -1) {
      users[matchedIdx].password = newPassword;
      localStorage.setItem('finguard_users', JSON.stringify(users));
      setAuthSuccess('Password reset successfully! Please sign in with your new credentials.');
      setAuthStep('credentials');
      setAuthMode('signin');
      setPassword('');
      setNewPassword('');
      setResetEmail('');
      setResetCode('');
    } else {
      setAuthError('Email account registration mismatch.');
    }
  };

  const handleRegisterPasskey = () => {
    setPasskeyLoading(true);
    setTimeout(() => {
      setPasskeyLoading(false);
      localStorage.setItem(`finguard_passkey_${currentUser.email}`, 'true');
      setAuthSuccess('Passkey registered successfully with FIDO2/WebAuthn API context.');
      setCurrentUser((prev: any) => ({ ...prev, passkeyRegistered: true }));
    }, 1500);
  };

  const handlePasskeyLogin = () => {
    if (!email) {
      setAuthError('Please enter your email to lookup passkey registration.');
      return;
    }
    const passkeyExists = localStorage.getItem(`finguard_passkey_${email}`);
    if (!passkeyExists) {
      setAuthError('No passkey registered for this email address. Please register under settings first.');
      return;
    }
    setPasskeyLoading(true);
    setAuthError('');
    setAuthSuccess('');
    
    setTimeout(() => {
      setPasskeyLoading(false);
      const users = safeParseJSON<any[]>(localStorage.getItem('finguard_users'), []);
      const matched = users.find((u: any) => u.email === email);
      if (matched) {
        setCurrentUser(matched);
        setIsLoggedIn(true);
        generateMockTokens(matched.email, matched.fullName);
      } else {
        setAuthError('Account records mismatch.');
      }
    }, 1200);
  };

  // Browser Speech Recognition Hook
  const startVoiceNav = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceNotice("Speech Recognition API not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'es' ? 'es-ES' : lang === 'fr' ? 'fr-FR' : 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsVoiceActive(true);
      setVoiceNotice("Listening to voice navigation triggers...");
    };

    recognition.onerror = (err: any) => {
      console.error(err);
      setIsVoiceActive(false);
      setVoiceNotice("Voice check errored.");
    };

    recognition.onend = () => {
      setIsVoiceActive(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      setVoiceNotice(`Detected: "${transcript}"`);
      
      if (transcript.includes("fraud") || transcript.includes("fraude")) {
        setActiveTab("fraud");
      } else if (transcript.includes("dashboard") || transcript.includes("tablero") || transcript.includes("tableau")) {
        setActiveTab("dashboard");
      } else if (transcript.includes("simulator")) {
        setActiveTab("simulator");
      } else if (transcript.includes("map") || transcript.includes("threat")) {
        setActiveTab("threatmap");
      } else if (transcript.includes("network") || transcript.includes("laundering")) {
        setActiveTab("network");
      } else if (transcript.includes("crypto") || transcript.includes("web3")) {
        setActiveTab("crypto");
      } else if (transcript.includes("responder") || transcript.includes("auto")) {
        setActiveTab("auto-responder");
      } else if (transcript.includes("swarm") || transcript.includes("agent")) {
        setActiveTab("agent-swarm");
      } else if (transcript.includes("forecast") || transcript.includes("predict")) {
        setActiveTab("forecasting");
      } else if (transcript.includes("api") || transcript.includes("developer")) {
        setActiveTab("developer-api");
      } else if (transcript.includes("kyc") || transcript.includes("liveness") || transcript.includes("biometric")) {
        setActiveTab("kyc-shield");
      } else if (transcript.includes("report") || transcript.includes("audit")) {
        setActiveTab("reports");
      } else if (transcript.includes("rules") || transcript.includes("webhook")) {
        setActiveTab("rules");
      } else if (transcript.includes("chat") || transcript.includes("ai")) {
        setActiveTab("assistant");
      } else if (transcript.includes("ocr")) {
        setActiveTab("ocr");
      } else if (transcript.includes("recommend") || transcript.includes("recomenda")) {
        setActiveTab("recommendations");
      } else if (transcript.includes("admin")) {
        setActiveTab("admin");
      }
    };

    recognition.start();
  };

  const handleSendCopilot = () => {
    if (!copilotInput.trim()) return;
    setCopilotMessages(prev => [...prev, { role: 'user', content: copilotInput }]);
    const query = copilotInput.trim();
    setCopilotInput('');

    setTimeout(() => {
      let reply = "[Ask FinGuard] ";
      if (query.toLowerCase().includes("globe") || query.toLowerCase().includes("map")) {
        reply += "Our 3D Transaction Globe shows active coordinates. Flagged nodes blink in crimson.";
      } else if (query.toLowerCase().includes("passkey") || query.toLowerCase().includes("webauthn")) {
        reply += "Passkeys utilize FIDO2 protocols. Configure registrations under Profile Settings.";
      } else {
        reply += "Analyzed system parameters. Daily total transaction threshold remains nominal at $12.8M.";
      }
      setCopilotMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    }, 1000);
  };

  // Widget positioning builders
  const moveWidget = (index: number, direction: 'left' | 'right') => {
    const newWidgets = [...widgets];
    if (direction === 'left' && index > 0) {
      const temp = newWidgets[index - 1];
      newWidgets[index - 1] = newWidgets[index];
      newWidgets[index] = temp;
    } else if (direction === 'right' && index < widgets.length - 1) {
      const temp = newWidgets[index + 1];
      newWidgets[index + 1] = newWidgets[index];
      newWidgets[index] = temp;
    }
    setWidgets(newWidgets);
  };

  // Check for simulated provider authentication sub-page
  const urlParams = new URLSearchParams(window.location.search);
  const mockOAuthProvider = urlParams.get('mock_oauth');

  if (mockOAuthProvider) {
    return (
      <Suspense fallback={<SkeletonLoader />}><MockOAuthPage provider={mockOAuthProvider} /></Suspense>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="flex flex-col items-center space-y-4">
          <Shield className="h-12 w-12 text-indigo-400 animate-spin" />
          <h2 className="text-sm font-bold text-white tracking-widest font-mono">FIN-GUARD AI INITIALIZING</h2>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    if (!showAuthModal) {
      return (
        <Suspense fallback={<div className="min-h-screen bg-[#0B0D10]" />}><LandingPage 
          onStartDemo={() => setShowAuthModal(true)} 
          onLoginDirect={() => { setAuthMode('signin'); setShowAuthModal(true); }}
          theme={theme}
          setTheme={setTheme}
        /></Suspense>
      );
    }

    return (
      <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300 ${
        theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#0B0D10] text-[#F8FAFC]'
      }`}>
        {theme === 'light' && (
          <style dangerouslySetInnerHTML={{__html: `
            body, html, .min-h-screen { 
              background-color: #f8fafc !important; 
              background-image: radial-gradient(rgba(99, 102, 241, 0.04) 1.5px, transparent 1.5px) !important; 
              background-size: 24px 24px !important; 
              color: #0f172a !important; 
            }
            .glass-panel { 
              background: rgba(255, 255, 255, 0.85) !important; 
              backdrop-filter: blur(16px) !important;
              border-color: rgba(99, 102, 241, 0.08) !important; 
              color: #1e293b !important; 
              box-shadow: 0 20px 40px -15px rgba(99, 102, 241, 0.08) !important;
            }
            .glass-card { 
              background: #ffffff !important; 
              border-color: rgba(99, 102, 241, 0.08) !important; 
              color: #334155 !important; 
              box-shadow: 0 8px 30px -4px rgba(99, 102, 241, 0.04) !important;
            }
            .text-slate-300 { color: #475569 !important; }
            .text-slate-400 { color: #475569 !important; }
            .text-slate-500 { color: #64748b !important; }
            .text-white { color: #0f172a !important; }
            .border-white\\/5 { border-color: rgba(99, 102, 241, 0.08) !important; }
            .border-white\\/10 { border-color: rgba(99, 102, 241, 0.12) !important; }
            .bg-slate-950 { background: #f1f5f9 !important; }
            .bg-slate-950\\/20 { background: rgba(241, 245, 249, 0.6) !important; }
            .bg-slate-950\\/40 { background: rgba(241, 245, 249, 0.9) !important; }
            .bg-slate-900 { background: #ffffff !important; border-color: rgba(99, 102, 241, 0.08) !important; }
            .bg-slate-900\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
            .bg-slate-900\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
            .bg-\\[\\#13161A\\] { background: #f1f5f9 !important; }
            .bg-\\[\\#13161A\\]\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
            .bg-\\[\\#13161A\\]\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
            .text-indigo-400 { color: #4f46e5 !important; }
            .text-cyan-400 { color: #0891b2 !important; }
            .text-emerald-400 { color: #16a34a !important; }
            .text-rose-400 { color: #dc2626 !important; }
            .text-rose-300 { color: #b91c1c !important; }
          `}} />
        )}
        <ParticleBackground theme={theme} />
        
        {/* Back button */}
        <button 
          onClick={() => setShowAuthModal(false)}
          className="absolute top-6 left-6 text-xs text-slate-500 hover:text-white flex items-center space-x-1 font-mono transition-colors z-20"
        >
          <MoveLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>

             <div className={`w-full max-w-md border rounded-3xl p-8 shadow-2xl relative overflow-hidden z-10 space-y-6 transition-all duration-300 ${
          theme === 'light' 
            ? 'bg-white/95 border-indigo-200 shadow-2xl text-slate-800' 
            : 'glass-panel border-cyan-500/30 border-t-2 border-t-cyan-400/60 shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-slate-100'
        }`}>
          {/* Background Ambient Glows */}
          <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-2xl pointer-events-none ${
            theme === 'light' ? 'bg-indigo-300/30' : 'bg-cyan-500/15'
          }`} />
          <div className={`absolute -bottom-20 -left-20 w-40 h-40 rounded-full blur-2xl pointer-events-none ${
            theme === 'light' ? 'bg-cyan-300/30' : 'bg-purple-500/15'
          }`} />

          {/* OAuth Redirect Loader Overlay */}
          {oauthLoading && (
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center z-30 rounded-3xl space-y-4">
              <Shield className="h-10 w-10 text-cyan-400 animate-spin" />
              <div className="text-center">
                <p className="text-xs font-bold text-white uppercase tracking-wider font-mono">Authenticating via {oauthLoading}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-1 px-4 text-center">Please sign in via the secure popup window. Closing it will complete verification...</p>
              </div>
            </div>
          )}

          {/* Passkey Loader Overlay */}
          {passkeyLoading && (
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center z-30 rounded-3xl space-y-4">
              <Fingerprint className="h-10 w-10 text-emerald-400 animate-pulse" />
              <div className="text-center">
                <p className="text-xs font-bold text-white uppercase tracking-wider font-mono">Authenticating WebAuthn</p>
                <p className="text-[10px] text-slate-400 font-mono mt-1">Interfacing with local FIDO2 crypt-token...</p>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center text-center">
            <div className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg ${
              theme === 'light' ? 'bg-indigo-50 border border-indigo-200 text-indigo-600' : 'bg-cyan-500/15 border border-cyan-400/30 text-cyan-400'
            }`}>
              <Shield className="h-8 w-8 animate-pulse" />
            </div>
            <h1 className={`text-2xl font-black tracking-tight ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              FinGuard AI Portal
            </h1>
            <p className={`text-xs font-mono mt-1 font-medium ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              {authStep === 'otp' ? 'MFA Security Authentication' : 
               authStep === 'forgot' ? 'Request Password Reset' :
               authStep === 'reset' ? 'Confirm Account Reset' :
               authMode === 'signin' ? 'Sign In to secure analyst console' : 'Create new security analyst account'}
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-2xl text-center font-medium shadow-sm">
              {authError}
            </div>
          )}

          {authSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs rounded-2xl text-center font-medium shadow-sm">
              {authSuccess}
            </div>
          )}

          {/* 1. OTP INPUT VIEW */}
          {authStep === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className={`p-3 border text-xs rounded-2xl font-mono text-center ${
                theme === 'light' ? 'bg-indigo-50 border-indigo-200 text-indigo-800' : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
              }`}>
                🔒 Two-Factor Security Verification Active.
                <div className={`mt-1 font-bold ${theme === 'light' ? 'text-indigo-900' : 'text-white'}`}>Simulated Authenticator Code: {simulatedOtp}</div>
              </div>
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Verification Code</label>
                <input 
                  type="text" 
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value)}
                  placeholder="••••••"
                  required
                  maxLength={6}
                  className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none font-mono text-center tracking-widest text-base ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                      : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                  }`}
                />
              </div>
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-cyan-500/20">
                Verify OTP Code
              </button>
              <button 
                type="button" 
                onClick={() => { setAuthStep('credentials'); setAuthError(''); setAuthSuccess(''); }}
                className="w-full text-center text-xs text-indigo-400 hover:underline pt-2 block font-semibold"
              >
                Back to Login
              </button>
            </form>
          )}

          {/* 2. FORGOT PASSWORD VIEW */}
          {authStep === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Registered Email</label>
                <input 
                  type="email" 
                  value={resetEmail}
                  onChange={e => setResetEmail(e.target.value)}
                  placeholder="analyst@finguard.com"
                  required
                  className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                      : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                  }`}
                />
              </div>
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-cyan-500/20">
                Send Recovery Token
              </button>
              <button 
                type="button" 
                onClick={() => { setAuthStep('credentials'); setAuthError(''); setAuthSuccess(''); }}
                className="w-full text-center text-xs text-indigo-400 hover:underline pt-2 block font-semibold"
              >
                Back to Login
              </button>
            </form>
          )}

          {/* 3. RESET PASSWORD CONFIRMATION */}
          {authStep === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Verification Code</label>
                <input 
                  type="text" 
                  value={resetCode}
                  onChange={e => setResetCode(e.target.value)}
                  placeholder="FG-••••"
                  required
                  className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none font-mono uppercase ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                      : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none ${
                    theme === 'light'
                      ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                      : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                  }`}
                />
              </div>
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs font-extrabold shadow-lg shadow-cyan-500/20">
                Confirm Update & Login
              </button>
              <button 
                type="button" 
                onClick={() => { setAuthStep('credentials'); setAuthError(''); setAuthSuccess(''); }}
                className="w-full text-center text-xs text-indigo-400 hover:underline pt-2 block font-semibold"
              >
                Back to Login
              </button>
            </form>
          )}

          {/* 4. PRIMARY CREDENTIALS VIEW */}
          {authStep === 'credentials' && (
            <>
              <form onSubmit={handleAuth} className="space-y-4">
                <div>
                  <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Email Address</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="analyst@finguard.com"
                    required
                    className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none ${
                      theme === 'light'
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                        : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                    }`}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className={`block text-[10px] font-bold uppercase tracking-wider ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Password</label>
                    {authMode === 'signin' && (
                      <button 
                        type="button" 
                        onClick={() => { setAuthStep('forgot'); setAuthError(''); setAuthSuccess(''); }}
                        className="text-[10px] text-cyan-400 hover:text-cyan-300 font-semibold uppercase tracking-wider"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    className={`w-full border rounded-2xl px-4 py-3 text-xs focus:outline-none ${
                      theme === 'light'
                        ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                        : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                    }`}
                  />
                </div>

                {/* CAPTCHA Widget */}
                <div>
                  <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 flex justify-between ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    <span>Security Verification Challenge</span>
                    <button type="button" onClick={generateCaptcha} className="text-cyan-400 hover:text-cyan-300 normal-case font-medium">Reload Check</button>
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className={`border rounded-2xl px-4 py-3 text-xs font-mono select-none font-bold ${
                      theme === 'light' ? 'bg-slate-100 border-slate-300 text-slate-800' : 'bg-[#13161A] border-white/10 text-slate-200'
                    }`}>
                      {captchaChallenge.num1} + {captchaChallenge.num2} = 
                    </div>
                    <input 
                      type="text" 
                      value={captchaInput}
                      onChange={e => setCaptchaInput(e.target.value)}
                      placeholder="?"
                      required
                      className={`flex-1 border rounded-2xl px-4 py-3 text-xs focus:outline-none font-mono ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-2 focus:ring-indigo-500'
                          : 'bg-[#13161A] border-white/10 text-white focus:ring-2 focus:ring-cyan-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-2">
                  <button 
                    type="submit" 
                    disabled={lockoutRemaining > 0} 
                    className={`flex-1 rounded-2xl py-3.5 text-xs font-extrabold text-white transition-all shadow-lg shadow-cyan-500/20 ${
                      lockoutRemaining > 0 ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 hover:scale-[1.02]'
                    }`}
                  >
                    {lockoutRemaining > 0 ? `Locked Out (${lockoutRemaining}s)` : authMode === 'signin' ? 'Enter Console' : 'Register Account'}
                  </button>
                  {authMode === 'signin' && (
                    <button 
                      type="button"
                      onClick={handlePasskeyLogin}
                      disabled={passkeyLoading}
                      title="Authenticate via saved biometric passkey"
                      className="px-5 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white rounded-2xl text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all"
                    >
                      <Fingerprint className="h-4.5 w-4.5 text-white" />
                      <span>Passkey</span>
                    </button>
                  )}
                </div>
              </form>

              {/* OAuth Providers Divider & Buttons */}
              {authMode === 'signin' && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="relative flex py-1 items-center">
                    <div className={`flex-grow border-t ${theme === 'light' ? 'border-slate-200' : 'border-white/10'}`}></div>
                    <span className={`flex-shrink mx-4 text-[9px] font-mono uppercase tracking-widest ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>Or authenticate via</span>
                    <div className={`flex-grow border-t ${theme === 'light' ? 'border-slate-200' : 'border-white/10'}`}></div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      type="button" 
                      onClick={() => handleOAuthLogin('Google')}
                      className={`py-3 border hover:scale-[1.02] transition-all text-xs font-bold rounded-2xl flex items-center justify-center space-x-1.5 ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 shadow-sm'
                          : 'bg-[#13161A]/80 border-white/10 text-slate-200 hover:bg-[#1B1F24]'
                      }`}
                    >
                      <Globe className="h-4 w-4 text-rose-500" />
                      <span>Google</span>
                    </button>
                    <button 
                      type="button" 
                      onClick={() => handleOAuthLogin('GitHub')}
                      className={`py-3 border hover:scale-[1.02] transition-all text-xs font-bold rounded-2xl flex items-center justify-center space-x-1.5 ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 shadow-sm'
                          : 'bg-[#13161A]/80 border-white/10 text-slate-200 hover:bg-[#1B1F24]'
                      }`}
                    >
                      <Github className="h-4 w-4 text-purple-400" />
                      <span>GitHub</span>
                    </button>
                    <button 
                      type="button" 
                      onClick={() => handleOAuthLogin('Microsoft')}
                      className={`py-3 border hover:scale-[1.02] transition-all text-xs font-bold rounded-2xl flex items-center justify-center space-x-1.5 ${
                        theme === 'light'
                          ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 shadow-sm'
                          : 'bg-[#13161A]/80 border-white/10 text-slate-200 hover:bg-[#1B1F24]'
                      }`}
                    >
                      <ShieldCheck className="h-4 w-4 text-cyan-400" />
                      <span>Microsoft</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="text-center pt-2">
                <button 
                  onClick={() => {
                    setAuthMode(prev => prev === 'signin' ? 'signup' : 'signin');
                    setAuthError('');
                    setAuthSuccess('');
                  }}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline"
                >
                  {authMode === 'signin' ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  const t = DICTIONARY[lang];

  return (
    <div className={`min-h-screen flex flex-col md:flex-row relative transition-colors duration-300 ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#0B0D10] text-[#F8FAFC]'
    }`}>
      {theme === 'light' && (
        <style dangerouslySetInnerHTML={{__html: `
          body, html, .min-h-screen { 
            background-color: #f8fafc !important; 
            background-image: radial-gradient(rgba(99, 102, 241, 0.04) 1.5px, transparent 1.5px) !important; 
            background-size: 24px 24px !important; 
            color: #0f172a !important; 
          }
          .glass-panel { 
            background: rgba(255, 255, 255, 0.85) !important; 
            backdrop-filter: blur(16px) !important;
            border-color: rgba(99, 102, 241, 0.08) !important; 
            color: #1e293b !important; 
            box-shadow: 0 20px 40px -15px rgba(99, 102, 241, 0.08) !important;
          }
          .glass-card { 
            background: #ffffff !important; 
            border-color: rgba(99, 102, 241, 0.08) !important; 
            color: #334155 !important; 
            box-shadow: 0 8px 30px -4px rgba(99, 102, 241, 0.04) !important;
          }
          .text-slate-300 { color: #475569 !important; }
          .text-slate-400 { color: #475569 !important; }
          .text-slate-500 { color: #64748b !important; }
          .text-white { color: #0f172a !important; }
          .border-white\\/5 { border-color: rgba(99, 102, 241, 0.08) !important; }
          .border-white\\/10 { border-color: rgba(99, 102, 241, 0.12) !important; }
          .bg-slate-950 { background: #f1f5f9 !important; }
          .bg-slate-950\\/20 { background: rgba(241, 245, 249, 0.6) !important; }
          .bg-slate-950\\/40 { background: rgba(241, 245, 249, 0.9) !important; }
          .bg-slate-900 { background: #ffffff !important; border-color: rgba(99, 102, 241, 0.08) !important; }
          .bg-slate-900\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
          .bg-slate-900\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
          .bg-\\[\\#13161A\\] { background: #f1f5f9 !important; }
          .bg-\\[\\#13161A\\]\\/40 { background: rgba(241, 245, 249, 0.4) !important; }
          .bg-\\[\\#13161A\\]\\/60 { background: rgba(241, 245, 249, 0.6) !important; }
          .text-indigo-400 { color: #4f46e5 !important; }
          .text-cyan-400 { color: #0891b2 !important; }
          .text-emerald-400 { color: #16a34a !important; }
          .text-rose-400 { color: #dc2626 !important; }
          .text-rose-300 { color: #b91c1c !important; }
        `}} />
      )}
      <ParticleBackground theme={theme} />

      {/* 1. DAILY STARTUP SUMMARY MODAL */}
      {showDailySummary && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-panel border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                <span>{t.dailySummaryTitle}</span>
              </h3>
              <button 
                onClick={() => setShowDailySummary(false)}
                className="text-xs text-slate-500 hover:text-white"
              >
                Dismiss
              </button>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Good morning {currentUser?.fullName || 'User'}. FinGuard Autoencoder models parsed **12,402 transaction streams** yesterday. 
              One critical cluster flagged in the Cayman Islands with reconstruction loss metrics exceeding **0.08**. 
              Audits completed on 3 OCR passport uploads.
            </p>

            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 font-mono">
              <span>Threat Level: MEDIUM</span>
              <span>All Gateways ONLINE</span>
            </div>
          </div>
        </div>
      )}

      {/* Command Palette Overlay */}
      {showPalette && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 z-50 px-4">
          <div className="w-full max-w-xl glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center px-4 py-3 bg-[#13161A]/90 border-b border-white/5">
              <Search className="h-5 w-5 text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder="Search commands... (Esc to close)"
                value={paletteSearch}
                onChange={e => setPaletteSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder:text-slate-600"
                autoFocus
              />
            </div>
            
            <div className="p-3 max-h-60 overflow-y-auto space-y-1 bg-[#0B0D10]/95">
              {[
                { name: "Go to Banking Dashboard", type: "tab", value: "dashboard" },
                { name: "Fraud Simulator Studio", type: "tab", value: "simulator" },
                { name: "Global Threat Map (3D)", type: "tab", value: "threatmap" },
                { name: "Multi-Hop Laundering Graph Network", type: "tab", value: "network" },
                { name: "Web3 Crypto Threat Scanner", type: "tab", value: "crypto" },
                { name: "Autonomous AI SOC Auto-Responder", type: "tab", value: "auto-responder" },
                { name: "Multi-Agent AI Swarm SOC", type: "tab", value: "agent-swarm" },
                { name: "ML Threat Forecasting Engine", type: "tab", value: "forecasting" },
                { name: "Interactive Developer API Sandbox", type: "tab", value: "developer-api" },
                { name: "Biometric KYC Liveness Shield", type: "tab", value: "kyc-shield" },
                { name: "Audit Reporting & Certificate Hub", type: "tab", value: "reports" },
                { name: "Visual Rule Builder & Webhooks", type: "tab", value: "rules" },
                { name: "AI Fraud & Attribution (SHAP)", type: "tab", value: "fraud" },
                { name: "RAG Document Chat Assistant", type: "tab", value: "assistant" },
                { name: "Extract KYC OCR Document", type: "tab", value: "ocr" },
                { name: "Personalized Recommendations", type: "tab", value: "recommendations" },
                { name: "Back-office System Admin panel", type: "tab", value: "admin" },
                { name: "Switch Theme (Light/Dark)", type: "action", value: "toggle_theme" },
                { name: "Trigger Global Security Scan", type: "action", value: "run_scan" },
                { name: "Rotate Developer API Credentials", type: "action", value: "rotate_key" }
              ].filter(item => item.name.toLowerCase().includes(paletteSearch.toLowerCase())).map((item, itemIdx) => {
                return (
                  <button 
                    key={itemIdx}
                    onClick={() => {
                      setShowPalette(false);
                      if (item.type === 'tab') {
                        handleTabChange(item.value);
                      } else if (item.value === 'toggle_theme') {
                        setTheme(prev => {
                          const next = prev === 'dark' ? 'light' : 'dark';
                          triggerToast(`Theme switched to ${next === 'dark' ? 'Dark Mode' : 'Light Mode'}`, 'info');
                          return next;
                        });
                      } else if (item.value === 'run_scan') {
                        if (!isScanning) {
                          setIsScanning(true);
                          setScanProgress(0);
                          triggerToast("Scan initiated from command palette...", 'info');
                          let progress = 0;
                          const interval = setInterval(() => {
                            progress += 5;
                            setScanProgress(progress);
                            if (progress >= 100) {
                              clearInterval(interval);
                              setIsScanning(false);
                              setNotifications(prev => [
                                { id: Date.now(), message: "System Security Scan Completed. 0 threats detected.", type: "success" },
                                ...prev
                              ]);
                              triggerToast("Security scan completed successfully.", 'success');
                            }
                          }, 120);
                        }
                      } else if (item.value === 'rotate_key') {
                        const randomHex = Math.random().toString(16).substring(2, 18);
                        setApiKey(`fg_live_${randomHex}`);
                        triggerToast("Developer API Key rotated from command palette.", 'success');
                      }
                    }}
                    className="w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all text-xs text-slate-300 hover:text-white"
                  >
                    <span>{item.name}</span>
                    <CornerDownLeft className="h-3.5 w-3.5 text-slate-600" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bank Webhooks & Partner Ingress Hub Modal */}
      {showWebhookModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 px-4">
          <div className="w-full max-w-xl glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-2xl bg-[#0E1116] p-6 space-y-5">
            <div className="flex justify-between items-start border-b border-white/5 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-indigo-400" />
                  Partner Bank Webhooks & Ingress Hub
                </h3>
                <p className="text-xs text-slate-400 font-light mt-0.5">
                  Connect incoming compliance webhooks from partner banks directly to the FinGuard alert pipeline.
                </p>
              </div>
              <button 
                onClick={() => setShowWebhookModal(false)}
                className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Partner Bank Endpoints & Secret */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono mb-1">Incoming Webhook Ingress URL</label>
                <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-900 rounded-xl px-3 py-2 font-mono text-cyan-300">
                  <span className="truncate flex-1">POST https://api.finguard.com/api/v1/webhook/dispatch</span>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText("https://api.finguard.com/api/v1/webhook/dispatch");
                      triggerToast("Webhook URL copied to clipboard!", "success");
                    }}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono mb-1">HMAC Signature Header</label>
                <div className="bg-slate-950/80 border border-slate-900 rounded-xl px-3 py-2 font-mono text-slate-400">
                  X-FinGuard-Signature: sha256=sec_live_90812bca01e7
                </div>
              </div>
            </div>

            {/* Test Fire Live Partner Webhooks */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Simulate Partner Webhook Ingress</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "JPMorgan Chase (US)", amount: "$45,000.00", risk: "CRITICAL", desc: "Large wire layering alert" },
                  { name: "Revolut Bank (EU)", amount: "$8,250.00", risk: "HIGH", desc: "Cross-border rapid velocity" },
                  { name: "SWIFT Global Wire", amount: "$120,000.00", risk: "CRITICAL", desc: "Sanctioned offshore node match" },
                  { name: "Stripe Radar (US)", amount: "$1,890.00", risk: "MEDIUM", desc: "Card proxy collision" }
                ].map((wh, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      triggerBankWebhook(wh.name, wh.amount, wh.risk);
                      setShowWebhookModal(false);
                      setShowNotifications(true);
                    }}
                    className="p-3 bg-[#13161A] hover:bg-[#1C2026] border border-white/5 hover:border-indigo-500/30 rounded-xl text-left transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{wh.name}</span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${wh.risk === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'}`}>
                        {wh.risk}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">{wh.amount} • {wh.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex justify-end">
              <button 
                onClick={() => setShowWebhookModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. PERSISTENT ASK FINGUARD COPILOT DRAWER */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        {showCopilot && (
          <div className="w-80 h-96 glass-panel border border-white/10 rounded-2xl shadow-2xl p-4 flex flex-col justify-between mb-3 bg-[#13161A]/95">
            <div className="border-b border-white/5 pb-2 mb-3">
              <h4 className="text-xs font-bold text-white tracking-wider flex items-center space-x-2">
                <BrainCircuit className="h-4 w-4 text-cyan-400 animate-pulse" />
                <span>{t.copilotTitle}</span>
              </h4>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 mb-3 pr-1 text-[11px] leading-relaxed">
              {copilotMessages.map((m, idx) => (
                <div key={idx} className={`p-2 rounded-xl ${
                  m.role === 'user' 
                    ? 'bg-indigo-500/20 text-indigo-200 text-right ml-4' 
                    : m.role === 'system'
                    ? 'bg-slate-950 text-slate-500 font-mono text-[10px]'
                    : 'bg-slate-900 text-slate-300 mr-4'
                }`}>
                  {m.content}
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-white/5">
              <input 
                type="text" 
                value={copilotInput}
                onChange={e => setCopilotInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendCopilot()}
                placeholder="Ask page queries..."
                className="flex-1 bg-[#0B0D10] border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
              />
              <button 
                onClick={handleSendCopilot}
                className="p-1.5 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <button 
          onClick={() => setShowCopilot(prev => !prev)}
          className="relative group flex items-center justify-center p-3.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-full shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-indigo-400/25 transition-all duration-300 hover:scale-105 active:scale-95 z-40"
          aria-label="Ask FinGuard Copilot"
        >
          {/* Pulsing Concentric Outer Ring */}
          <span className="absolute inset-0 rounded-full bg-indigo-500/25 animate-ping pointer-events-none" style={{ animationDuration: '3s' }} />
          
          <BrainCircuit className="h-5 w-5 animate-pulse relative z-10" />
          
          {!showCopilot && (
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold font-sans whitespace-nowrap ml-0 group-hover:ml-2 relative z-10">
              Ask FinGuard
            </span>
          )}
        </button>
      </div>

      {/* 3. MOCK WEBAUTHN/PASSKEY REGISTRATION MODAL */}
      {showPasskeyModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-sm glass-panel border border-white/10 rounded-2xl p-6 text-center space-y-4">
            <Fingerprint className="h-12 w-12 text-cyan-400 mx-auto animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t.passkeyTitle}</h3>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Register this browser endpoint as an authorized passkey using cryptographic signature assertions.
            </p>

            <button 
              onClick={() => {
                setPasskeyRegistered(true);
                setTimeout(() => setShowPasskeyModal(false), 1000);
              }}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-semibold py-2.5 rounded-xl transition-all"
            >
              {passkeyRegistered ? "Passkey Registered Successfully ✔" : "Trigger WebAuthn Register"}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sidebar blur backdrop */}
      {isMobileSidebarOpen && (
        <button 
          type="button"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-35 md:hidden w-full h-full text-left"
          aria-label="Close menu drawer"
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`bg-[#13161A] md:bg-[#13161A]/50 border-r border-white/5 flex flex-col justify-between p-6 transition-all duration-300 fixed inset-y-0 left-0 z-40 transform md:relative md:translate-x-0 ${
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } ${
        isSidebarCollapsed ? 'w-20' : 'w-64'
      }`}>
        <div>
          {/* Collapse toggle */}
          <button 
            onClick={() => setIsSidebarCollapsed(prev => !prev)}
            className="absolute top-6 -right-3 bg-[#1B1F24] border border-white/5 rounded-full p-1 text-slate-400 hover:text-indigo-400 hidden md:block z-10"
          >
            {isSidebarCollapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
          </button>

          {/* Brand Header */}
          <div className="flex items-center space-x-3 mb-8 px-2">
            <div className="p-2 bg-[#12141d] border border-[#6366f1]/40 rounded-xl shadow-[0_0_12px_rgba(99,102,241,0.35)] flex items-center justify-center">
              <Shield className="h-6 w-6 text-[#6366f1] drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] flex-shrink-0" strokeWidth={2.2} />
            </div>
            {!isSidebarCollapsed && (
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white leading-none">FinGuard AI</h2>
                <span className="text-[9px] text-indigo-400 font-mono tracking-widest uppercase">ENTERPRISE</span>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
              { id: 'simulator', label: 'Fraud Simulator Studio', icon: FlaskConical },
              { id: 'threatmap', label: 'Global Threat Map', icon: Globe },
              { id: 'network', label: 'Laundering Graph Network', icon: Share2 },
              { id: 'crypto', label: 'Web3 Crypto Threat Scanner', icon: Coins },
              { id: 'auto-responder', label: 'Autonomous AI Auto-Responder', icon: Bot },
              { id: 'agent-swarm', label: 'Multi-Agent AI Swarm SOC', icon: Users },
              { id: 'forecasting', label: 'ML Threat Forecasting', icon: TrendingUp },
              { id: 'developer-api', label: 'Developer API Sandbox', icon: Code },
              { id: 'kyc-shield', label: 'Biometric KYC Liveness Shield', icon: UserCheck },
              { id: 'reports', label: 'Audit & Export Hub', icon: FileSpreadsheet },
              { id: 'rules', label: 'Rule Builder & Webhooks', icon: SlidersHorizontal },
              { id: 'fraud', label: t.fraud, icon: BrainCircuit },
              { id: 'assistant', label: t.assistant, icon: MessageSquare },
              { id: 'ocr', label: t.ocr, icon: ScanLine },
              { id: 'recommendations', label: t.recommendations, icon: Sparkles },
              { id: 'admin', label: t.admin, icon: FileCheck2 },
            ].map(tab => {
                 const Icon = tab.icon;
                 const isActive = activeTab === tab.id;
                 return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  title={tab.label}
                  className={`w-full flex items-center px-4 py-3.5 rounded-2xl text-xs font-bold transition-all duration-300 relative overflow-hidden ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 text-cyan-300 border border-cyan-400/40 shadow-lg shadow-cyan-500/10 scale-[1.02]' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  } ${isSidebarCollapsed ? 'justify-center' : 'space-x-3'}`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-cyan-400 rounded-r-full shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                  )}
                  <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? 'text-cyan-400 animate-pulse' : ''}`} />
                  {!isSidebarCollapsed && <span className="tracking-wide">{tab.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card */}
        <div className="pt-6 border-t border-white/10 mt-6 space-y-4">
          {!isSidebarCollapsed && (
            <button 
              onClick={() => setShowPasskeyModal(true)}
              className="w-full flex items-center space-x-2 px-3.5 py-2.5 bg-slate-900/80 border border-cyan-500/30 rounded-xl text-xs text-slate-200 hover:text-cyan-300 transition-colors font-medium"
            >
              <Fingerprint className="h-4 w-4 text-cyan-400" />
              <span>{passkeyRegistered ? "Passkey Active ✔" : "Setup Biometric Passkey"}</span>
            </button>
          )}

          <div className={`flex items-center justify-between ${isSidebarCollapsed ? 'justify-center' : ''}`}>
            <button 
              onClick={() => handleTabChange('profile')}
              className="flex items-center space-x-2.5 text-left hover:opacity-80 transition-opacity"
            >
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-xs font-black text-white shadow-md">
                {getInitials(currentUser?.fullName || 'John Doe')}
              </div>
              {!isSidebarCollapsed && (
                <div>
                  <p className="text-xs font-bold text-white">{currentUser?.fullName || 'John Doe'}</p>
                  <p className="text-[10px] text-cyan-400 font-mono font-semibold">@{currentUser?.username || 'analyst'}</p>
                </div>
              )}
            </button>
            {!isSidebarCollapsed && (
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="text-slate-400 hover:text-rose-400 p-2 rounded-xl transition-colors hover:bg-white/5"
                title="Sign Out"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto z-10 relative pb-28">
        
        {/* Upper Header Control Console */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-white/10 gap-4">
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center space-x-3">
              {/* Mobile Hamburger Drawer Menu Toggle */}
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(prev => !prev)}
                className="p-2.5 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-white rounded-2xl md:hidden z-30 bg-[#13161A]"
                aria-label="Toggle navigation menu"
              >
                <LayoutDashboard className="h-5 w-5 text-cyan-400" />
              </button>
              
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white capitalize flex items-center space-x-2">
                  <span>{activeTab.replace('-', ' ')}</span>
                </h1>
                
                <p className="text-xs text-slate-300 font-medium mt-1 flex items-center space-x-2">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" />
                  <span>{t.statusText} • Press</span>
                  <kbd className="bg-slate-900 px-2 py-0.5 rounded-md border border-white/10 font-mono text-xs font-bold text-cyan-300">Ctrl+K</kbd>
                </p>
              </div>
            </div>

            {/* Quick theme switcher toggle visible only on mobile screens */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 bg-[#13161A] border border-white/10 rounded-2xl hover:bg-[#1B1F24] transition-colors md:hidden"
              aria-label="Toggle dark/light mode"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-400" />}
            </button>
          </div>

          <div className="flex items-center space-x-3 self-end md:self-center">
            {/* Quick theme switcher toggle visible on desktop/tablet */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 bg-[#13161A] border border-white/10 rounded-2xl hover:bg-[#1B1F24] transition-colors hidden md:block"
              title="Toggle dark/light theme (Ctrl+Shift+T)"
              aria-label="Toggle dark/light mode"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-400" />}
            </button>
            
            {/* Multi-Tenant Institutional Switcher */}
            <div className="hidden lg:flex items-center space-x-2 bg-[#13161A] border border-cyan-500/30 rounded-2xl px-3 py-1.5">
              <Building2 className="h-4 w-4 text-cyan-400" />
              <select
                value={activeTenant}
                onChange={e => {
                  setActiveTenant(e.target.value);
                  const names: any = { chase: 'JPMorgan Chase (US)', revolut: 'Revolut Bank (EU)', dbs: 'DBS Bank (SG)', sc: 'Standard Chartered (UK)' };
                  triggerToast(`Switched active workspace tenant to ${names[e.target.value]}`, 'info');
                }}
                className="bg-transparent text-xs font-mono font-bold text-cyan-300 focus:outline-none cursor-pointer"
              >
                <option value="chase" className="bg-slate-900 text-cyan-300">🇺🇸 JPMorgan Chase (US)</option>
                <option value="revolut" className="bg-slate-900 text-cyan-300">🇪🇺 Revolut Bank (EU)</option>
                <option value="dbs" className="bg-slate-900 text-cyan-300">🇸🇬 DBS Bank (SG)</option>
                <option value="sc" className="bg-slate-900 text-cyan-300">🇬🇧 Standard Chartered (UK)</option>
              </select>
            </div>

            {/* Web Speech Voice Navigation Control */}
            <button 
              onClick={startVoiceNav}
              className={`p-2.5 border rounded-2xl transition-all flex items-center space-x-1.5 text-xs font-bold ${
                isVoiceActive 
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 animate-pulse shadow-lg shadow-rose-500/20' 
                  : 'bg-[#13161A] border-white/10 text-slate-200 hover:bg-[#1B1F24]'
              }`}
              title="Voice Control Navigation"
            >
              {isVoiceActive ? <Mic className="h-4 w-4 text-rose-400" /> : <MicOff className="h-4 w-4" />}
              <span className="hidden lg:inline">{isVoiceActive ? "Listening..." : "Voice Nav"}</span>
            </button>

            {/* Lang i18n Selector */}
            <select 
              value={lang}
              onChange={e => setLang(e.target.value)}
              className="bg-[#13161A] border border-white/10 rounded-2xl px-3 py-2.5 text-xs font-mono font-bold text-slate-200 focus:outline-none"
            >
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="ja">日本語</option>
            </select>

            {/* Real-Time WebSocket & Bank Webhooks Notification Drawer */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(prev => !prev)}
                className="p-2.5 bg-[#13161A] border border-white/5 rounded-xl hover:bg-[#1B1F24] transition-colors relative group"
                title="Real-Time WebSocket & Bank Webhook Ingress Alerts"
              >
                <Bell className={`h-4 w-4 ${notifications.some(n => n.type === 'critical') ? 'text-rose-400 animate-pulse' : 'text-slate-300'}`} />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 bg-gradient-to-r from-rose-500 to-indigo-500 text-[9px] font-bold text-white rounded-full flex items-center justify-center shadow-lg shadow-rose-500/20">
                    {notifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-96 bg-[#0E1116] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 space-y-3 backdrop-blur-xl">
                  {/* Drawer Header */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
                        {isLiveStreamConnected ? '● LIVE SSE / WS ACTIVE' : '● REAL-TIME DISPATCH READY'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => triggerBankWebhook()} 
                        className="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 px-2 py-0.5 rounded transition-colors"
                        title="Simulate incoming JPMorgan or partner bank webhook"
                      >
                        + Test Webhook
                      </button>
                      <button 
                        onClick={() => setNotifications([])} 
                        className="text-[9px] text-slate-500 hover:text-rose-400 transition-colors font-mono"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  {/* Notification Items List */}
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center space-y-1">
                        <Bell className="w-6 h-6 text-slate-700 mx-auto" />
                        <p className="text-[11px] text-slate-500 font-mono">No new network alerts</p>
                        <p className="text-[9px] text-slate-600 font-mono">Webhook triggers and Kafka events will appear here live</p>
                      </div>
                    ) : (
                      notifications.map((n, idx) => (
                        <div key={n.id || idx} className={`p-3 rounded-xl text-[10px] border transition-all ${
                          n.type === 'critical' 
                            ? 'bg-rose-500/10 border-rose-500/25 text-rose-200' 
                            : n.type === 'warning'
                            ? 'bg-amber-500/10 border-amber-500/25 text-amber-200'
                            : n.type === 'success' 
                            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200' 
                            : 'bg-slate-950/80 border-slate-900 text-slate-300'
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/40 text-slate-300">
                              {n.sourceBank || n.provider || "Core SOC"}
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono">{n.timestamp || "Just now"}</span>
                          </div>
                          <p className="font-medium text-xs text-white leading-tight mb-1">{n.message}</p>
                          {n.amount && n.amount !== "N/A" && (
                            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-400 pt-0.5 border-t border-white/5 mt-1">
                              <span>Amount: <strong className="text-amber-300">{n.amount}</strong></span>
                              <span>•</span>
                              <span>Risk: <strong className={n.type === 'critical' ? 'text-rose-400' : 'text-amber-400'}>{n.riskLevel || 'EVALUATED'}</strong></span>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Drawer Footer / Partner Bank Trigger Links */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-500">
                    <span className="hover:text-slate-400 cursor-pointer" onClick={() => setShowWebhookModal(true)}>
                      ⚙️ Manage Bank Webhooks
                    </span>
                    <button 
                      onClick={() => triggerBankWebhook("Revolut Bank (EU)", "$9,150.00", "HIGH")}
                      className="text-indigo-400 hover:text-indigo-300 underline"
                    >
                      + Revolut Ingress
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sign Out / Back to Landing Button */}
            <button 
              onClick={() => {
                setIsLoggedIn(false);
                setShowAuthModal(false);
                triggerToast("Logged out to Landing Page", "info");
              }}
              className="p-2.5 bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 rounded-xl transition-all flex items-center space-x-1.5 text-xs font-bold cursor-pointer"
              title="Sign Out / Back to Landing Page"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Voice Trigger notification banner */}
        {voiceNotice && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 text-[10px] text-indigo-300 rounded-xl mb-4 font-mono">
            {voiceNotice}
          </div>
        )}

        {/* Layout Sections */}
        {isTabLoading ? (
          <SkeletonLoader />
        ) : (
          <div className="animate-fade-in">
            <Suspense fallback={<SkeletonLoader />}>
            {activeTab === 'dashboard' && (
              <DashboardSection 
                widgets={widgets} 
                setWidgets={setWidgets}
                moveWidget={moveWidget} 
                isScanning={isScanning}
                setIsScanning={setIsScanning}
                scanProgress={scanProgress}
                setScanProgress={setScanProgress}
                weatherUnit={weatherUnit}
                setWeatherUnit={setWeatherUnit}
                customWidgets={customWidgets}
                setCustomWidgets={setCustomWidgets}
                selectedEvent={selectedEvent}
                setSelectedEvent={setSelectedEvent}
                notifications={notifications}
                setNotifications={setNotifications}
                apiKey={apiKey}
                setApiKey={setApiKey}
              />
            )}
            {activeTab === 'simulator' && <FraudSimulatorSection theme={theme} triggerToast={triggerToast} setNotifications={setNotifications} />}
            {activeTab === 'threatmap' && <GlobalThreatMapSection theme={theme} />}
            {activeTab === 'network' && <MoneyLaunderingNetworkSection triggerToast={triggerToast} />}
            {activeTab === 'crypto' && <CryptoThreatScannerSection triggerToast={triggerToast} />}
            {activeTab === 'auto-responder' && <AutonomousAutoResponderSection triggerToast={triggerToast} />}
            {activeTab === 'agent-swarm' && <MultiAgentSwarmSection triggerToast={triggerToast} />}
            {activeTab === 'forecasting' && <MlThreatForecastingSection triggerToast={triggerToast} />}
            {activeTab === 'developer-api' && <DeveloperApiSandboxSection triggerToast={triggerToast} />}
            {activeTab === 'kyc-shield' && <BiometricKycShieldSection triggerToast={triggerToast} />}
            {activeTab === 'reports' && <AuditReportingHubSection theme={theme} triggerToast={triggerToast} />}
            {activeTab === 'rules' && <VisualRuleBuilderSection theme={theme} triggerToast={triggerToast} />}
            {activeTab === 'fraud' && <FraudSection />}
            {activeTab === 'assistant' && <AssistantSection />}
            {activeTab === 'ocr' && <OcrSection />}
            {activeTab === 'recommendations' && <RecommendationsSection />}
            {activeTab === 'admin' && <AdminSection />}
            {activeTab === 'profile' && (
              <ProfileSection 
                currentUser={currentUser} 
                setCurrentUser={setCurrentUser}
                jwtToken={jwtToken}
                refreshToken={refreshToken}
                generateMockTokens={generateMockTokens}
                handleRegisterPasskey={handleRegisterPasskey}
                passkeyLoading={passkeyLoading}
                setIsLoggedIn={setIsLoggedIn}
                setAuthSuccess={setAuthSuccess}
                theme={theme}
                setTheme={setTheme}
                lang={lang}
                setLang={setLang}
                apiKey={apiKey}
                setApiKey={setApiKey}
              />
            )}
            </Suspense>
          </div>
        )}
      </main>

      {/* Floating Toast Notification Stack */}
      <div className="fixed bottom-6 left-6 z-50 space-y-2 pointer-events-none max-w-sm">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className={`p-3.5 rounded-xl border shadow-2xl flex items-center space-x-3 pointer-events-auto min-w-[280px] font-mono text-[10px] transform transition-all duration-300 ${
              toast.type === 'success' 
                ? 'bg-emerald-950/95 border-emerald-500/20 text-emerald-300 shadow-emerald-900/5' 
                : toast.type === 'critical'
                ? 'bg-rose-950/95 border-rose-500/20 text-rose-300 shadow-rose-900/5'
                : 'bg-slate-900/95 border-white/5 text-slate-200 shadow-slate-950/20'
            }`}
          >
            <span className="text-xs">
              {toast.type === 'success' ? '✓' : toast.type === 'critical' ? '⚠️' : 'ℹ️'}
            </span>
            <span className="flex-1 font-light leading-normal">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
