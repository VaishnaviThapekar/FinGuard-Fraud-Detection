import React, { useState, useEffect, useRef } from 'react';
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
  Upload,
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
  MoveRight,
  UserCheck,
  ArrowRight,
  Github,
  BookOpen,
  HelpCircle,
  Sun,
  Moon,
  User,
  Key,
  History,
  Download,
  Image,
  Calendar,
  Cloud,
  Play,
  RefreshCw,
  Plus,
  TrendingUp,
  AlertTriangle,
  Clock,
  Terminal,
  Lightbulb,
  FlaskConical,
  FileSpreadsheet,
  Share2,
  Zap,
  Award,
  SlidersHorizontal,
  CheckCircle2,
  Coins,
  Wallet,
  Bot,
  Code,
  Camera,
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
// 2. PARTICLE NEURAL NETWORK BACKDROP
// ==========================================
function ParticleBackground({ theme }: { theme?: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: any[] = [];
    const particleCount = 50;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const colors = theme === 'light' 
      ? ['rgba(99, 102, 241, 0.15)', 'rgba(8, 145, 178, 0.15)']
      : ['rgba(56, 189, 248, 0.25)', 'rgba(0, 255, 213, 0.25)', 'rgba(168, 85, 247, 0.22)'];

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      pulseSpeed: number;
      pulseVal: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.8;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.pulseSpeed = 0.015 + Math.random() * 0.02;
        this.pulseVal = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulseVal += this.pulseSpeed;

        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
      }

      draw() {
        const currentSize = this.size + Math.sin(this.pulseVal) * 0.4;
        ctx!.save();
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, Math.max(0.6, currentSize), 0, Math.PI * 2);
        ctx!.fillStyle = this.color;
        ctx!.shadowColor = this.color;
        ctx!.shadowBlur = 3;
        ctx!.fill();
        ctx!.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = theme === 'light' 
              ? `rgba(99, 102, 241, ${0.06 * (1 - dist / 130)})` 
              : `rgba(56, 189, 248, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />;
}

// ==========================================
// 3. 3D ROTATING WIREFRAME TRANSACTIONS GLOBE
// ==========================================
function GlobalTransactionGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let angleY = 0;
    let angleX = 0.2;

    // Distribute points on sphere
    const points: { x: number; y: number; z: number; isFlagged: boolean }[] = [];
    const count = 80;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        isFlagged: i % 15 === 0 // 1 in 15 is flagged
      });
    }

    const drawGlobe = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = Math.min(canvas.width, canvas.height) * 0.4;

      // Draw grid ring outlines
      ctx.strokeStyle = "rgba(59, 130, 246, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * (i / 3), 0, Math.PI * 2);
        ctx.stroke();
      }

      angleY += 0.005; // Auto rotate globe

      const projected = points.map(p => {
        // Y Rotation matrix
        let x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY);
        let z1 = p.x * Math.sin(angleY) + p.z * Math.cos(angleY);

        // X Rotation matrix
        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        // Simple perspective scaling
        const scale = 1 / (1 + z2 * 0.4);
        return {
          x: cx + x1 * r * scale,
          y: cy + y2 * r * scale,
          depth: z2,
          isFlagged: p.isFlagged
        };
      });

      // Sort points back to front
      projected.sort((a, b) => b.depth - a.depth);

      // Render points
      projected.forEach(p => {
        const opacity = (1.5 - p.depth) / 2.5; // Depth shading
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isFlagged ? 5 : 2.5, 0, Math.PI * 2);
        
        if (p.isFlagged) {
          ctx.fillStyle = `rgba(239, 68, 68, ${opacity})`;
          // Blinking rings around alerts
          ctx.strokeStyle = `rgba(239, 68, 68, ${opacity * 0.4})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(59, 130, 246, ${opacity * 0.8})`;
        }
        ctx.fill();
      });

      animFrame = requestAnimationFrame(drawGlobe);
    };

    drawGlobe();

    return () => cancelAnimationFrame(animFrame);
  }, []);

  return <canvas ref={canvasRef} width={280} height={280} className="w-full bg-[#13161A]/40 border border-slate-900 rounded-2xl block" />;
}

// Safe JSON parser utility for persistent client storage
function safeParseJSON<T>(str: string | null, fallback: T): T {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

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
      await fetch('/api/v1/webhook/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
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

      // Call Auth Service Login Endpoint
      fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
      <MockOAuthPage provider={mockOAuthProvider} />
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
        <LandingPage 
          onStartDemo={() => setShowAuthModal(true)} 
          onLoginDirect={() => { setAuthMode('signin'); setShowAuthModal(true); }}
          theme={theme}
          setTheme={setTheme}
        />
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

// 1.5. PREMIUM SKELETON LOADER
function SkeletonLoader() {
  return (
    <div className="space-y-6 animate-pulse w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-32 bg-slate-900/60 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
            <div className="h-3 w-1/3 bg-slate-800 rounded" />
            <div className="h-6 w-2/3 bg-slate-800 rounded mt-2" />
            <div className="h-2 w-1/2 bg-slate-800 rounded mt-1" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="h-60 bg-slate-900/60 border border-white/5 rounded-2xl p-5 lg:col-span-2 space-y-3">
          <div className="h-4 w-1/4 bg-slate-800 rounded" />
          <div className="h-32 bg-slate-800/40 rounded-xl" />
          <div className="h-6 bg-slate-800 rounded w-1/2" />
        </div>
        <div className="h-60 bg-slate-900/60 border border-white/5 rounded-2xl p-5 lg:col-span-1 space-y-4">
          <div className="h-4 w-1/3 bg-slate-800 rounded" />
          <div className="h-6 bg-slate-800 rounded" />
          <div className="h-16 bg-slate-800/40 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// 1.55. LIVE ANIMATED WAVEFORM AUDIO SPECTRUM METER
function LiveWaveformMeter({ bars = 14, color = "cyan" }: { bars?: number; color?: "cyan" | "emerald" | "indigo" | "amber" | "rose" }) {
  return (
    <div className="flex items-end space-x-1 h-7 px-2.5 py-1 bg-slate-950/80 border border-white/10 rounded-xl overflow-hidden shadow-inner">
      {Array.from({ length: bars }).map((_, idx) => {
        const heightPercent = 25 + ((idx * 17) % 75);
        return (
          <div
            key={idx}
            className={`w-1 rounded-full transition-all duration-300 animate-pulse ${
              color === 'emerald' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' :
              color === 'indigo' ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]' :
              color === 'amber' ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]' :
              color === 'rose' ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.6)]' : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]'
            }`}
            style={{
              height: `${heightPercent}%`,
              animationDelay: `${(idx % 6) * 0.12}s`,
              animationDuration: `${0.5 + (idx % 4) * 0.25}s`
            }}
          />
        );
      })}
    </div>
  );
}

// 1.6. PREMIUM SPOTLIGHT CARD WITH 3D PERSPECTIVE HOVER TILT
function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6; // 6 deg max pitch tilt
    const rotateY = ((x - centerX) / centerX) * 6;  // 6 deg max roll tilt
    setCoords({ x, y });
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`glass-card rounded-3xl border border-white/10 relative overflow-hidden transition-all duration-300 ${className}`}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1.015, 1.015, 1.015)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: isHovered ? 'transform 0.1s ease-out, box-shadow 0.3s ease' : 'transform 0.5s ease-out, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
        boxShadow: isHovered 
          ? '0 20px 45px -15px rgba(6, 182, 212, 0.25), 0 0 20px rgba(6, 182, 212, 0.15)' 
          : 'none'
      }}
    >
      {isHovered && (
        <div
          className="absolute pointer-events-none transition-opacity duration-300"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 70%)',
            left: `${coords.x - 200}px`,
            top: `${coords.y - 200}px`,
            zIndex: 1
          }}
        />
      )}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

// Animated Counter count-up helper component
function AnimatedCounter({ value, prefix = "", suffix = "", duration = 800 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setDisplayValue(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };
    window.requestAnimationFrame(step);
  }, [value, duration]);

  const isFloat = value % 1 !== 0;
  const formatNum = (val: number) => {
    if (isFloat) {
      return (val / (value / displayValue || 1)).toFixed(2);
    }
    return val.toLocaleString();
  };

  return <span>{prefix}{formatNum(displayValue)}{suffix}</span>;
}

// 1. DYNAMIC DRAG-BUILDER DASHBOARD SECTION
interface DashboardSectionProps {
  widgets: string[];
  setWidgets: React.Dispatch<React.SetStateAction<string[]>>;
  moveWidget: (idx: number, dir: 'left' | 'right') => void;
  isScanning: boolean;
  setIsScanning: React.Dispatch<React.SetStateAction<boolean>>;
  scanProgress: number;
  setScanProgress: React.Dispatch<React.SetStateAction<number>>;
  weatherUnit: 'C' | 'F';
  setWeatherUnit: React.Dispatch<React.SetStateAction<'C' | 'F'>>;
  customWidgets: any[];
  setCustomWidgets: React.Dispatch<React.SetStateAction<any[]>>;
  selectedEvent: string | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<string | null>>;
  notifications: any[];
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>;
  apiKey: string;
  setApiKey: React.Dispatch<React.SetStateAction<string>>;
}

function DashboardSection({
  widgets,
  setWidgets,
  moveWidget,
  isScanning,
  setIsScanning,
  scanProgress,
  setScanProgress,
  weatherUnit,
  setWeatherUnit,
  customWidgets,
  setCustomWidgets,
  selectedEvent,
  setSelectedEvent,
  notifications,
  setNotifications,
  apiKey,
  setApiKey
}: DashboardSectionProps) {

  // Custom widget creation fields
  const [newWidgetName, setNewWidgetName] = useState('');
  const [newWidgetType, setNewWidgetType] = useState<'counter' | 'text'>('counter');
  const [newWidgetVal, setNewWidgetVal] = useState('');

  // Revenue hover state
  const [hoveredRevMonth, setHoveredRevMonth] = useState<number | null>(null);

  // Calendar static highlight dates mapping
  const calendarEvents: Record<number, string> = {
    4: "SOC Shift Rotation Audit (10:00 AM)",
    12: "Automated Autoencoder retraining (02:00 AM)",
    19: "Compliance Verification Review (04:00 PM)",
    25: "Vulnerability Scanning run (11:00 AM)"
  };

  const handleStartScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        setNotifications(prev => [
          { id: Date.now(), message: "System Security Scan Completed. 0 active zero-day elements detected.", type: "success" },
          ...prev
        ]);
      }
    }, 120);
  };

  const rollAPIKeyFromDashboard = () => {
    const randomHex = Math.random().toString(16).substring(2, 18);
    setApiKey(`fg_live_${randomHex}`);
    setNotifications(prev => [
      { id: Date.now(), message: `Developer Key rolled successfully: fg_live_${randomHex.substring(0,6)}...`, type: "success" },
      ...prev
    ]);
  };

  const injectMockTransaction = () => {
    const txId = `tx_${Math.floor(100 + Math.random() * 900)}`;
    const amt = (Math.random() * 15000 + 500).toFixed(2);
    const country = ["Cayman Islands", "Switzerland", "Panama", "Luxembourg", "Singapore"][Math.floor(Math.random() * 5)];
    const score = Math.floor(Math.random() * 40 + 60);

    setNotifications(prev => [
      { 
        id: Date.now(), 
        message: `CRITICAL FLAG: ${txId} of $${parseFloat(amt).toLocaleString()} from ${country} flagged. Risk Score: ${score}%`, 
        type: score > 80 ? "critical" : "info" 
      },
      ...prev
    ]);
  };

  const handleCreateCustomWidget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWidgetName.trim() || !newWidgetVal.trim()) return;

    const newId = `custom_${Date.now()}`;
    const customObj = {
      id: newId,
      title: newWidgetName.trim(),
      type: newWidgetType,
      val: newWidgetVal.trim()
    };

    setCustomWidgets(prev => [...prev, customObj]);
    setWidgets(prev => [...prev, newId]);

    // reset fields
    setNewWidgetName('');
    setNewWidgetVal('');
  };

  const removeWidget = (id: string) => {
    setWidgets(prev => prev.filter(w => w !== id));
    setCustomWidgets(prev => prev.filter(cw => cw.id !== id));
  };

  const renderWidget = (id: string, index: number) => {
    const builderControls = (
      <div className="flex items-center space-x-1.5 z-10">
        <button 
          type="button"
          onClick={() => moveWidget(index, 'left')} 
          className="p-1.5 bg-slate-900 border border-white/5 hover:border-indigo-500/20 text-slate-400 hover:text-white rounded-lg transition-all"
          title="Move Left / Up"
        >
          <MoveLeft className="h-3 w-3" />
        </button>
        <button 
          type="button"
          onClick={() => moveWidget(index, 'right')} 
          className="p-1.5 bg-slate-900 border border-white/5 hover:border-indigo-500/20 text-slate-400 hover:text-white rounded-lg transition-all"
          title="Move Right / Down"
        >
          <MoveRight className="h-3 w-3" />
        </button>
      </div>
    );

    switch (id) {
      case 'kpi_widget':
        return (
          <SpotlightCard key={id} className="p-6 md:col-span-2 lg:col-span-3 space-y-6 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Key Performance Indicators</span>
                </h3>
                <p className="text-[9px] text-slate-500">Live operational and threat metrics</p>
              </div>
              {builderControls}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Total Ingress Inflow", val: 12840290, prefix: "$", suffix: "", trend: "+18.4%", positive: true },
                { title: "Anomaly Signals Flagged", val: 14029, prefix: "", suffix: "", trend: "ELEVATED", positive: false },
                { title: "SOC Core Pipeline Latency", val: 12, prefix: "", suffix: " ms", trend: "NOMINAL", positive: true },
                { title: "Active Cleared Analysts", val: 165, prefix: "", suffix: " Online", trend: "Stable", positive: true }
              ].map((kpi, kIdx) => (
                <div key={kIdx} className="bg-slate-950/40 p-4 border border-slate-900 rounded-xl relative overflow-hidden flex flex-col justify-between h-24">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">{kpi.title}</span>
                  <div className="flex justify-between items-baseline mt-2">
                    <span className="text-2xl font-black text-white font-mono leading-none">
                      <AnimatedCounter value={kpi.val} prefix={kpi.prefix} suffix={kpi.suffix} />
                    </span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${
                      kpi.positive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' : 'bg-rose-500/10 text-rose-400 border border-rose-500/25'
                    }`}>
                      {kpi.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'globe_widget':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <Globe className="h-3.5 w-3.5 text-cyan-400" />
                  <span>3D Transaction Globe</span>
                </h3>
                <p className="text-[9px] text-slate-500">Live global streams</p>
              </div>
              {builderControls}
            </div>
            
            <GlobalTransactionGlobe />
          </SpotlightCard>
        );

      case 'revenue_widget':
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const revData = [8.4, 9.1, 8.8, 10.2, 9.5, 11.4, 10.8, 12.1, 11.5, 12.8, 12.2, 13.5];
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px] lg:col-span-2">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Revenue & Ingress Growth</span>
                </h3>
                <p className="text-[9px] text-slate-500">Monthly ingress volume tracking ($ Millions)</p>
              </div>
              {builderControls}
            </div>

            <div className="flex-1 relative flex items-center justify-center min-h-[160px] pt-4">
              <svg className="w-full h-40" viewBox="0 0 500 160">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
                  </linearGradient>
                </defs>
                {/* Gridlines */}
                {[0, 1, 2, 3].map(gridIdx => (
                  <line 
                    key={gridIdx} 
                    x1="0" 
                    y1={40 * gridIdx + 10} 
                    x2="500" 
                    y2={40 * gridIdx + 10} 
                    stroke="rgba(255,255,255,0.03)" 
                    strokeWidth="1" 
                  />
                ))}
                
                {/* SVG Line / Path */}
                <path
                  d={`M ${revData.map((val, idx) => `${(idx * 41.5) + 20}, ${150 - (val * 8)}`).join(' L ')}`}
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                
                {/* Area Fill */}
                <path
                  d={`M 20, 150 L ${revData.map((val, idx) => `${(idx * 41.5) + 20}, ${150 - (val * 8)}`).join(' L ')} L 476.5, 150 Z`}
                  fill="url(#areaGrad)"
                />

                {/* Nodes */}
                {revData.map((val, idx) => {
                  const cx = (idx * 41.5) + 20;
                  const cy = 150 - (val * 8);
                  return (
                    <g key={idx}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={hoveredRevMonth === idx ? "5" : "3.5"}
                        fill={hoveredRevMonth === idx ? "#06b6d4" : "#6366f1"}
                        className="transition-all cursor-pointer"
                        onMouseEnter={() => setHoveredRevMonth(idx)}
                        onMouseLeave={() => setHoveredRevMonth(null)}
                      />
                      {hoveredRevMonth === idx && (
                        <foreignObject x={cx - 30} y={cy - 35} width="60" height="25">
                          <div className="bg-slate-950/90 text-white border border-indigo-500/30 text-[8px] font-mono py-0.5 rounded text-center shadow-lg">
                            ${val}M
                          </div>
                        </foreignObject>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-slate-500 px-1 border-t border-white/5 pt-2">
              {months.map((m, mIdx) => (
                <span key={mIdx}>{m}</span>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'fraud_widget':
        const fraudWeeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"];
        const riskVals = [45, 60, 52, 75, 91, 55, 68, 85, 78, 95];
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                  <span>Fraud Index & Threshold</span>
                </h3>
                <p className="text-[9px] text-slate-500">Autoencoder reconstruction risk analysis</p>
              </div>
              {builderControls}
            </div>

            <div className="flex-1 relative flex items-center justify-center min-h-[160px] pt-4">
              <svg className="w-full h-40" viewBox="0 0 250 160">
                <defs>
                  <linearGradient id="fraudArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0"/>
                  </linearGradient>
                </defs>
                {/* Threshold line */}
                <line x1="0" y1="50" x2="250" y2="50" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4,4" />
                <text x="5" y="45" fill="#06b6d4" className="text-[7px] font-mono">THRESHOLD (80%)</text>
                
                {/* Area and Line */}
                <path
                  d={`M 15, 150 L ${riskVals.map((val, idx) => `${(idx * 24) + 15}, ${150 - (val * 1.2)}`).join(' L ')}`}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <path
                  d={`M 15, 150 L ${riskVals.map((val, idx) => `${(idx * 24) + 15}, ${150 - (val * 1.2)}`).join(' L ')} L 231, 150 Z`}
                  fill="url(#fraudArea)"
                />

                {/* Nodes with animate alert on critical */}
                {riskVals.map((val, idx) => {
                  const cx = (idx * 24) + 15;
                  const cy = 150 - (val * 1.2);
                  const isCritical = val >= 80;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={isCritical ? "4" : "2.5"}
                      fill={isCritical ? "#f43f5e" : "#fda4af"}
                      className={isCritical ? "animate-pulse" : ""}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-slate-500 px-1 border-t border-white/5 pt-2">
              {fraudWeeks.map(w => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'transactions_overview_widget':
        return (
          <SpotlightCard key={id} className="p-6 md:col-span-2 lg:col-span-3 flex flex-col justify-between min-h-[340px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Terminal className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Transaction Overview Log</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Live operational ledger logs</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block">
                  <LiveWaveformMeter bars={16} color="cyan" />
                </div>
                {builderControls}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm font-mono text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-400 uppercase text-xs font-extrabold tracking-wider">
                    <th className="py-3 px-2">Transaction ID</th>
                    <th className="py-3 px-2">Source Location</th>
                    <th className="py-3 px-2">Destination</th>
                    <th className="py-3 px-2 text-right">Amount</th>
                    <th className="py-3 px-2 text-right">Risk Score</th>
                    <th className="py-3 px-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {[
                    { id: "tx_993", src: "Cayman Islands", dst: "SG_VAULT_01", amt: "$8,500.00", risk: 91, status: "CRITICAL" },
                    { id: "tx_992", src: "Switzerland", dst: "CH_CORP_04", amt: "$1,200.00", risk: 56, status: "EVALUATING" },
                    { id: "tx_991", src: "New York, USA", dst: "US_FED_B3", amt: "$240,500.00", risk: 14, status: "CLEARED" }
                  ].map(tx => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 px-2 font-bold text-white text-sm">{tx.id}</td>
                      <td className="py-3.5 px-2 text-slate-200 font-medium">{tx.src}</td>
                      <td className="py-3.5 px-2 text-slate-300 font-mono">{tx.dst}</td>
                      <td className="py-3.5 px-2 text-right font-extrabold text-white text-sm">{tx.amt}</td>
                      <td className="py-3.5 px-2 text-right font-extrabold text-white text-sm">{tx.risk}%</td>
                      <td className="py-3.5 px-2 text-center">
                        <span className={`px-3 py-1 rounded-lg text-xs font-extrabold border shadow-sm ${
                          tx.status === 'CRITICAL' 
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                            : tx.status === 'EVALUATING'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SpotlightCard>
        );

      case 'summary_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <FileCheck2 className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Compliance Summary</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Monthly audit evaluations</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-4">
              {[
                { title: "KYC Onboarding approvals", percent: 98 },
                { title: "Cayman Islands Outflow scale", percent: 5 },
                { title: "Autoencoder classification score", percent: 99 }
              ].map((prog, pIdx) => (
                <div key={pIdx} className="space-y-1.5">
                  <div className="flex justify-between text-xs md:text-sm font-mono font-semibold">
                    <span className="text-slate-200">{prog.title}</span>
                    <span className="font-extrabold text-white">{prog.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500 shadow-sm" 
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'activities_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Clock className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Recent Analyst Activities</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Operational security audits</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-3.5 max-h-[180px] overflow-y-auto pr-1">
              {[
                { action: "Admin credentials check", desc: "Verifying credentials and logs clearance parameters.", time: "12m ago" },
                { action: "Token signature refresh", desc: "JWT crypt-signature rotated from profile controls.", time: "1h ago" },
                { action: "Compliance scan run", desc: "Checked Cayman Islands node integrity constraints.", time: "3h ago" }
              ].map((act, aIdx) => (
                <div key={aIdx} className="flex justify-between items-start text-xs font-mono border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="font-bold text-white text-xs md:text-sm">{act.action}</p>
                    <p className="text-xs text-slate-300 font-sans">{act.desc}</p>
                  </div>
                  <span className="text-xs text-cyan-400 font-bold ml-2 whitespace-nowrap">{act.time}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        );

      case 'live_notifs_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Bell className="h-4.5 w-4.5 text-rose-400" />
                  <span>Live Threat Alert Console</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Streaming critical anomalies</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="hidden sm:block">
                  <LiveWaveformMeter bars={10} color="rose" />
                </div>
                {builderControls}
              </div>
            </div>

            <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1 font-mono text-xs">
              {notifications.map(n => (
                <div key={n.id} className={`p-2.5 rounded-xl border flex items-center justify-between font-semibold ${
                  n.type === 'critical' 
                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-300' 
                    : n.type === 'success' 
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' 
                    : 'bg-slate-900/80 border-slate-700 text-slate-200'
                }`}>
                  <span className="truncate max-w-[200px] text-xs md:text-sm">{n.message}</span>
                  <span className="text-xs font-bold text-rose-400 animate-pulse ml-2">LIVE</span>
                </div>
              ))}
              {notifications.length === 0 && (
                <p className="text-xs text-slate-400 italic py-6 text-center font-medium">No active threats detected.</p>
              )}
            </div>
          </SpotlightCard>
        );

      case 'insights_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Lightbulb className="h-4.5 w-4.5 text-amber-400" />
                  <span>AI Cluster Insights</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Automated risk recommendations</p>
              </div>
              {builderControls}
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-2.5">
              <span className="text-xs font-extrabold text-amber-300 uppercase tracking-widest block font-mono">RECOMMENDED ACTION</span>
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-medium">
                Anomalous requests detected on developmental API endpoint logs. We advise rolling the active <strong className="text-white">API live secret key</strong> under profile settings.
              </p>
              <div className="text-xs text-slate-300 font-mono font-semibold pt-1">
                Cluster Risk Index: <span className="font-extrabold text-rose-400">8.4x normal</span>
              </div>
            </div>
          </SpotlightCard>
        );

      case 'quick_actions_widget':
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[280px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Play className="h-4.5 w-4.5 text-emerald-400" />
                  <span>Analyst Quick Operations</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Run manual audit protocols</p>
              </div>
              {builderControls}
            </div>

            <div className="space-y-3">
              {isScanning ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-cyan-300 font-bold">
                    <span>SECURITY SCANNING ACTIVE...</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300" style={{ width: `${scanProgress}%` }} />
                  </div>
                </div>
              ) : (
                <button 
                  type="button"
                  onClick={handleStartScan}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs md:text-sm font-extrabold transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Play className="h-4 w-4" />
                  <span>Trigger Security Scan</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button 
                  type="button"
                  onClick={rollAPIKeyFromDashboard}
                  className="py-2.5 bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Roll API Key</span>
                </button>
                <button 
                  type="button"
                  onClick={injectMockTransaction}
                  className="py-2.5 bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5 text-rose-400" />
                  <span>Mock Threat</span>
                </button>
              </div>

              <div className="text-xs font-mono text-slate-400 text-center uppercase tracking-widest pt-1 font-semibold">
                Active Key: <span className="text-cyan-300">{apiKey.substring(0, 14)}...</span>
              </div>
            </div>
          </SpotlightCard>
        );

      case 'calendar_widget':
        const days = Array.from({ length: 30 }, (_, i) => i + 1);
        return (
          <SpotlightCard key={id} className="p-6 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm md:text-base font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Calendar className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Operations Calendar</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">Security event scheduler</p>
              </div>
              {builderControls}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-slate-400 font-extrabold mb-2">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, dIdx) => (
                <span key={dIdx}>{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map(d => {
                const hasEvent = !!calendarEvents[d];
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      if (hasEvent) {
                        setSelectedEvent(calendarEvents[d]);
                      } else {
                        setSelectedEvent(null);
                      }
                    }}
                    className={`h-7 w-7 rounded-lg text-[9px] font-mono flex items-center justify-center transition-all ${
                      hasEvent 
                        ? 'bg-indigo-500 font-extrabold text-white border border-indigo-400 shadow-md shadow-indigo-500/20' 
                        : 'bg-slate-950/40 border border-transparent text-slate-400 hover:border-slate-800'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            {selectedEvent ? (
              <div className="mt-3 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[9px] text-indigo-300 font-mono text-center truncate">
                📅 {selectedEvent}
              </div>
            ) : (
              <div className="mt-3 p-2 bg-slate-950/60 border border-slate-900 rounded-xl text-[9px] text-slate-500 font-mono text-center">
                Click highlight date to check event
              </div>
            )}
          </SpotlightCard>
        );

      case 'weather_widget':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Cloud className="h-3.5 w-3.5 text-cyan-400" />
                  <span>SOC Location Weather</span>
                </h3>
                <p className="text-[9px] text-slate-500">Security Operations Center environment</p>
              </div>
              {builderControls}
            </div>

            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center">
                  <Cloud className="h-7 w-7 text-indigo-400 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">New York, USA</h4>
                  <p className="text-[9px] text-slate-500 uppercase font-mono">SOC Headquarters</p>
                </div>
              </div>
              <div className="text-right">
                <h3 className="text-3xl font-black text-white font-mono leading-none">
                  {weatherUnit === 'C' ? '19°C' : '66°F'}
                </h3>
                <button 
                  type="button"
                  onClick={() => setWeatherUnit(weatherUnit === 'C' ? 'F' : 'C')}
                  className="text-[8px] font-bold text-indigo-400 hover:text-indigo-300 underline font-mono tracking-widest uppercase mt-1.5"
                >
                  Switch to °{weatherUnit === 'C' ? 'F' : 'C'}
                </button>
              </div>
            </div>

            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-3 text-[9px] font-mono text-slate-400 leading-normal">
              🌧 Humidity: 72% • Wind: 8km/h. Environment is optimal for high-capacity hardware operation.
            </div>
          </SpotlightCard>
        );

      case 'custom_widget_creator':
        return (
          <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Plus className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Custom Widget Creator</span>
                </h3>
                <p className="text-[9px] text-slate-500">Inject custom analyst note widgets</p>
              </div>
              {builderControls}
            </div>

            <form onSubmit={handleCreateCustomWidget} className="space-y-2 text-xs">
              <input 
                type="text" 
                placeholder="Widget Name (e.g. Server Latency)" 
                value={newWidgetName}
                onChange={e => setNewWidgetName(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-slate-300 focus:outline-none"
              />
              
              <div className="flex gap-2">
                <select 
                  value={newWidgetType}
                  onChange={e => setNewWidgetType(e.target.value as any)}
                  className="bg-slate-950 border border-slate-900 rounded-lg px-2 py-1.5 text-[10px] text-slate-400 focus:outline-none"
                >
                  <option value="counter">Counter</option>
                  <option value="text">Text Note</option>
                </select>
                
                <input 
                  type="text" 
                  placeholder={newWidgetType === 'counter' ? "Number (e.g. 842)" : "Message/Note"}
                  value={newWidgetVal}
                  onChange={e => setNewWidgetVal(e.target.value)}
                  required
                  className="flex-grow bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-slate-300 focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-[10px] font-bold transition-all shadow-md shadow-indigo-500/10"
              >
                Create Custom Widget
              </button>
            </form>
          </SpotlightCard>
        );

      default:
        // Check if it is a custom widget entry
        const custom = customWidgets.find(cw => cw.id === id);
        if (custom) {
          return (
            <SpotlightCard key={id} className="p-5 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                    <span>{custom.title}</span>
                  </h3>
                  <p className="text-[9px] text-slate-500 font-mono">Custom Analyst Widget</p>
                </div>
                
                <div className="flex items-center space-x-1.5 z-10">
                  <button onClick={() => moveWidget(index, 'left')} className="p-1 hover:bg-slate-800 rounded"><MoveLeft className="h-3 w-3" /></button>
                  <button onClick={() => moveWidget(index, 'right')} className="p-1 hover:bg-slate-800 rounded"><MoveRight className="h-3 w-3" /></button>
                  <button 
                    type="button"
                    onClick={() => removeWidget(id)}
                    className="p-1 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 text-rose-300 hover:text-rose-200 rounded text-[9px] font-mono"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center flex-1 flex flex-col justify-center items-center">
                {custom.type === 'counter' ? (
                  <h2 className="text-4xl font-extrabold text-white font-mono leading-none">
                    <AnimatedCounter value={Number(custom.val) || 0} />
                  </h2>
                ) : (
                  <p className="text-xs text-slate-300 font-light leading-relaxed">{custom.val}</p>
                )}
              </div>
            </SpotlightCard>
          );
        }
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {widgets.map((w, idx) => renderWidget(w, idx))}
    </div>
  );
}

// 2. AI FRAUD DETAILS & SHAP VALUES
function FraudSection() {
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

  // CSV parsing upload handler with real FileReader & column mapping
  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCsvLoading(true);
      setCsvProgress(40);

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const text = event.target?.result as string;
          const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
          if (lines.length > 1) {
            const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/["']/g, ''));
            const parsedTxs: any[] = [];
            
            // Ingest and evaluate records from CSV
            const maxRows = Math.min(lines.length, 51);
            for (let i = 1; i < maxRows; i++) {
              const row = lines[i].split(',').map(c => c.trim().replace(/^["']|["']$/g, ''));
              const rowObj: any = {};
              headers.forEach((h, idx) => { rowObj[h] = row[idx]; });

              const amt = parseFloat(rowObj.amount || rowObj.Amount || '100');
              const loc = rowObj.location || rowObj.country || 'International Transfer';
              const ip = rowObj.ip_address || rowObj.ip || '198.51.100.4';
              const dev = rowObj.device || 'Web Client';
              const isFlagged = rowObj.is_fraud === '1' || rowObj.Class === '1' || amt > 3000 || loc.includes('Cayman') || loc.includes('Panama');
              const riskScore = isFlagged ? Math.min(99, Math.floor(75 + Math.random() * 24)) : Math.floor(5 + Math.random() * 25);

              parsedTxs.push({
                id: rowObj.transaction_id || `tx_csv_${i}`,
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
                time: 'Imported CSV',
                factors: isFlagged
                  ? [{ name: 'Batch Risk Attribution', weight: 45 }, { name: 'Size Outliers', weight: 30 }]
                  : [{ name: 'Verified Account History', weight: -15 }]
              });
            }

            setCsvProgress(100);
            setTimeout(() => {
              setCsvLoading(false);
              setTransactions(prev => [...parsedTxs, ...prev]);
              if (parsedTxs.length > 0) setActiveTx(parsedTxs[0]);
              setCsvProgress(0);
            }, 400);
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
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Active Stream Queue</h3>
            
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

// 3. AI CHATBOT & RAG PANEL
function AssistantSection() {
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

// 4. OCR INGESTION & DOCUMENT EXTRACTION
function OcrSection() {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState<any>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleOcrFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const processOcr = async () => {
    setStatus('loading');

    if (selectedFile) {
      try {
        const formData = new FormData();
        formData.append('file', selectedFile);
        const res = await fetch('/api/v1/ocr/evaluate', {
          method: 'POST',
          body: formData
        });
        if (res.ok) {
          const result = await res.json();
          setStatus('done');
          setData({
            docType: result.docType,
            ...result.extractedFields,
            verification: result.verificationCheck?.nameMatch || "MATCH (Profile names align)",
            integrity: result.verificationCheck?.visualIntegrity || "98% (Normal structural layout borders)"
          });
          return;
        }
      } catch {
        // Fall back to client simulation
      }
    }

    setTimeout(() => {
      setStatus('done');
      setData({
        passportNo: "A98765432",
        name: "JOHN DOE",
        dob: "1988-12-14",
        nationality: "UNITED STATES",
        verification: "MATCH (Profile names align)",
        integrity: "98% (Normal structural layout borders)"
      });
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* OCR Scanner Frame */}
      <div className="glass-card rounded-2xl p-6 border border-white/5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">KYC OCR Document Scanner</h3>
        <p className="text-xs text-slate-400 mb-6 font-light">Scan Passport, Driving License, or Bank Statements to extract fields.</p>
        
        <label className="border border-dashed border-slate-800 hover:border-indigo-500/40 rounded-2xl p-12 flex flex-col items-center justify-center bg-[#0B0D10]/20 mb-6 cursor-pointer transition-colors group">
          <ScanLine className="h-10 w-10 text-indigo-400 group-hover:text-cyan-400 mb-2 transition-colors" />
          <span className="text-xs text-slate-300 font-semibold">{selectedFile ? selectedFile.name : "Select or Drop document image inside frame"}</span>
          <span className="text-[10px] text-slate-600 mt-1">Accepts PNG, JPG, or PDF</span>
          <input type="file" accept="image/*,.pdf" onChange={handleOcrFileSelect} className="hidden" />
        </label>

        <button 
          onClick={processOcr}
          disabled={status === 'loading'}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-indigo-500/10"
        >
          {status === 'loading' ? 'Executing Tesseract OCR Extraction...' : 'Process Document OCR'}
        </button>
      </div>

      {/* OCR Outputs */}
      <div className="glass-card rounded-2xl p-6 border border-white/5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Extracted Fields</h3>
        {status === 'idle' && (
          <p className="text-xs text-slate-500 italic font-light">Ingest a KYC document to display analysis.</p>
        )}
        {status === 'loading' && (
          <div className="space-y-3">
            <div className="h-4 bg-slate-900 rounded animate-pulse" />
            <div className="h-4 bg-slate-900 rounded animate-pulse w-5/6" />
            <div className="h-4 bg-slate-900 rounded animate-pulse w-2/3" />
          </div>
        )}
        {status === 'done' && data && (
          <div className="space-y-4">
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs text-emerald-300 font-mono">
              <span className="font-semibold">Document Type: PASSPORT</span>
              <span className="text-[9px] font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">VERIFIED</span>
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">Parsed Values</h4>
              {[
                { label: "Passport Number", val: data.passportNo },
                { label: "Full Name", val: data.name },
                { label: "Birth Date", val: data.dob },
                { label: "Country", val: data.nationality }
              ].map(f => (
                <div key={f.label} className="flex justify-between items-center text-xs border-b border-white/5 pb-2 font-mono">
                  <span className="text-slate-500">{f.label}</span>
                  <span className="text-slate-300">{f.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

// 5. RECOMMENDATIONS VAULT
function RecommendationsSection() {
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

// 6. ADMIN / SYSTEM AUDIT LEDGER & NATURAL-LANGUAGE PDF GENERATOR
function AdminSection() {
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

function ProfileSection({ 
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

interface LandingPageProps {
  onStartDemo: () => void;
  onLoginDirect?: () => void;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
}

function LandingPage({ onStartDemo, onLoginDirect, theme, setTheme }: LandingPageProps) {
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({});

  // Real-time metric fluctuation simulation
  const [anomalyValue, setAnomalyValue] = useState(0.0984);
  const [liveTriggersCount, setLiveTriggersCount] = useState(14029);

  useEffect(() => {
    const metricInterval = setInterval(() => {
      setAnomalyValue(prev => {
        const diff = (Math.random() - 0.5) * 0.006;
        return Math.max(0.005, Math.min(0.25, Number((prev + diff).toFixed(4))));
      });
      setLiveTriggersCount(prev => prev + (Math.random() > 0.45 ? 1 : 0));
    }, 1500);
    return () => clearInterval(metricInterval);
  }, []);

  const toggleFaq = (idx: number) => {
    setFaqOpen(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 relative overflow-x-hidden ${
      theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#0B0D10] text-[#F8FAFC]'
    }`}>
      {/* Dynamic Grid Background with Floating Blur Nodes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-90">
        <div className="absolute top-1/4 left-1/10 w-[480px] h-[480px] bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/10 w-[600px] h-[600px] bg-cyan-400/18 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[420px] h-[420px] bg-purple-500/20 rounded-full blur-3xl" />
      </div>

      <ParticleBackground theme={theme} />

      {/* Global CSS light theme overrides */}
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

      {/* 1. HEADER / NAVIGATION */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b py-3.5 px-6 md:px-12 flex justify-between items-center transition-all duration-300 ${
        theme === 'light' 
          ? 'bg-white/85 border-slate-200/80 shadow-sm' 
          : 'bg-[#0B0D14]/85 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
      }`}>
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-[#12141d] border border-[#6366f1]/40 rounded-xl shadow-[0_0_12px_rgba(99,102,241,0.35)] flex items-center justify-center">
            <Shield className="h-5 w-5 text-[#6366f1] drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]" strokeWidth={2.2} />
          </div>
          <span className="text-base md:text-lg font-extrabold tracking-widest uppercase font-mono bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">FinGuard AI</span>
        </div>

        <div className="flex items-center space-x-5">
          <a href="#features" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">Features</a>
          <a href="#architecture" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">Architecture</a>
          <a href="#faq" className="text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors hidden md:inline-block tracking-wide">FAQ</a>

          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-xl border transition-all hover:scale-105 ${
              theme === 'light' ? 'bg-slate-200 border-slate-300 hover:bg-slate-300' : 'bg-slate-900 border-white/10 hover:bg-slate-800 hover:border-cyan-500/30'
            }`}
            title="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4 text-slate-800" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>

          <button 
            onClick={onLoginDirect || onStartDemo}
            className="px-4 py-2 bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Sign In / Login
          </button>

          <button 
            onClick={onStartDemo}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all cursor-pointer"
          >
            Live Demo Console
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
        <div className="space-y-7">
          <div className={`inline-flex items-center space-x-2.5 px-4.5 py-2 rounded-full text-xs font-bold font-mono tracking-widest uppercase border ${
            theme === 'light'
              ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm'
              : 'bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 border-cyan-400/35 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md'
          }`}>
            <Sparkles className={`h-4 w-4 animate-pulse ${theme === 'light' ? 'text-indigo-600' : 'text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]'}`} />
            <span>Multi-Agent Fraud Network v2.0</span>
          </div>

          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.04] ${
            theme === 'light' ? 'text-slate-900' : 'text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]'
          }`}>
            Collaborative AI for{" "}
            <span className={`bg-clip-text text-transparent ${
              theme === 'light' 
                ? 'bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-600 font-black' 
                : 'bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-400 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)]'
            }`}>
              Enterprise
            </span>{" "}
            Banking Protection
          </h1>

          <p className={`text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-xl ${
            theme === 'light' ? 'text-slate-700' : 'text-slate-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]'
          }`}>
            Secure your financial pipelines with multi-agent <span className={theme === 'light' ? 'text-indigo-600 font-bold underline decoration-indigo-400/50 underline-offset-4' : 'text-cyan-300 font-semibold underline decoration-cyan-400/40 underline-offset-4'}>LangGraph workflows</span>, unsupervised <span className={theme === 'light' ? 'text-purple-700 font-bold underline decoration-purple-400/50 underline-offset-4' : 'text-purple-300 font-semibold underline decoration-purple-400/40 underline-offset-4'}>Autoencoder anomaly detection</span>, and transparent <span className={theme === 'light' ? 'text-emerald-700 font-bold underline decoration-emerald-400/50 underline-offset-4' : 'text-emerald-300 font-semibold underline decoration-emerald-400/40 underline-offset-4'}>Shapley attribution scoring</span>.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 items-center">
            <button 
              onClick={onStartDemo}
              className="px-7 py-4 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs md:text-sm font-extrabold shadow-[0_10px_30px_rgba(6,182,212,0.35)] flex items-center space-x-2.5 hover:scale-[1.04] hover:shadow-[0_15px_40px_rgba(6,182,212,0.5)] transition-all duration-300 border border-cyan-300/30"
            >
              <span>Launch Console</span>
              <ArrowRight className="h-4.5 w-4.5 text-cyan-200" />
            </button>

            <a 
              href="#architecture"
              className={`px-6 py-4 border rounded-2xl text-xs md:text-sm font-bold flex items-center space-x-2 transition-all hover:scale-[1.03] ${
                theme === 'light' 
                  ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100 shadow-sm' 
                  : 'bg-[#13161A]/80 border-cyan-500/20 text-slate-200 hover:bg-[#1B1F24] hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10'
              }`}
            >
              <BookOpen className={`h-4 w-4 ${theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'}`} />
              <span>Developer Specs</span>
            </a>
          </div>

          {/* Quick Highlight Stats Pill Bar */}
          <div className={`pt-4 flex flex-wrap items-center gap-6 border-t text-xs font-mono ${
            theme === 'light' ? 'border-slate-200 text-slate-700' : 'border-white/10 text-slate-300'
          }`}>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>99.42%</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>ROC-AUC Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>&lt; 15ms</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Inference Speed</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
              <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Zero-Trust</span>
              <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'}>Security Architecture</span>
            </div>
          </div>
        </div>

        {/* Floating Perspective Visual Widget */}
        <div className="relative flex items-center justify-center p-2 lg:p-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-500/20 rounded-3xl blur-3xl animate-pulse" />
          <div className={`w-full max-w-md md:max-w-xl border rounded-3xl p-7 md:p-8 relative overflow-hidden transition-all duration-500 ${
            theme === 'light' 
              ? 'bg-white/95 border-indigo-200 shadow-xl text-slate-800' 
              : 'glass-card border-cyan-500/30 border-t-2 border-t-cyan-400/60 shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-slate-100 hover:border-cyan-400/60'
          }`}>
            {/* Background Ambient Glow */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-2xl pointer-events-none ${
              theme === 'light' ? 'bg-amber-300/30' : 'bg-amber-500/15'
            }`} />
            <div className={`absolute -bottom-24 -left-24 w-48 h-48 rounded-full blur-2xl pointer-events-none ${
              theme === 'light' ? 'bg-cyan-300/30' : 'bg-cyan-500/15'
            }`} />

            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${
              theme === 'light' ? 'border-slate-200' : 'border-white/10'
            }`}>
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`h-2 w-2 rounded-full animate-ping ${theme === 'light' ? 'bg-indigo-600' : 'bg-cyan-400'}`} />
                  <span className={`text-xs md:text-sm font-extrabold uppercase tracking-widest font-mono ${
                    theme === 'light' ? 'text-indigo-700' : 'text-cyan-400'
                  }`}>Live Attributions</span>
                </div>
                <p className={`text-xs font-mono font-semibold mt-1 ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                  Eval ID: <span className={theme === 'light' ? 'text-indigo-600 font-bold' : 'text-cyan-300'}>tx_{liveTriggersCount}</span>
                </p>
              </div>
              <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 border animate-pulse ${
                theme === 'light'
                  ? 'bg-amber-100 text-amber-800 border-amber-300 shadow-sm'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-500/20'
              }`}>
                <span className={`h-2 w-2 rounded-full inline-block animate-ping ${theme === 'light' ? 'bg-amber-600' : 'bg-amber-400'}`} />
                <span>HIGH RISK FLAG</span>
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs md:text-sm">
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>TX_AMOUNT</span>
                  <span className={theme === 'light' ? 'text-purple-700 font-bold' : 'text-purple-400 font-bold drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]'}>+0.82 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full w-[82%] shadow-sm shadow-purple-500/50" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>COUNTRY_MATCH</span>
                  <span className={theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-400 font-bold drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]'}>+0.54 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full w-[54%] shadow-sm shadow-amber-500/50" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-300'}>DEVICE_VELOCITY</span>
                  <span className={theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400 font-medium'}>0.00 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-slate-400 rounded-full w-[2%]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className={theme === 'light' ? 'text-slate-800' : 'text-slate-200'}>IP_REPUTATION</span>
                  <span className={theme === 'light' ? 'text-emerald-700 font-bold' : 'text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]'}>-0.21 attribution</span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'}`}>
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full w-[21%] shadow-sm shadow-emerald-500/50" />
                </div>
              </div>
            </div>

            {/* Enhanced Sparkline simulation graph */}
            <div className={`mt-6 rounded-xl p-3.5 border shadow-inner ${
              theme === 'light' ? 'bg-slate-100/90 border-slate-200' : 'bg-[#0B0D10]/50 border-white/10'
            }`}>
              <div className={`flex justify-between text-[11px] font-mono mb-2 font-semibold ${
                theme === 'light' ? 'text-slate-600' : 'text-slate-400'
              }`}>
                <span>Anomaly Reconstruction Vector</span>
                <span className={theme === 'light' ? 'text-amber-700 font-bold' : 'text-amber-400'}>Peak Signal #8</span>
              </div>
              <div className="h-16 flex items-end space-x-2">
                {[30, 45, 38, 70, 52, 60, 85, 95, 75, 88].map((val, idx) => (
                  <div 
                    key={idx} 
                    className={`flex-1 rounded-t-md transition-all duration-500 ${
                      idx === 7 
                        ? 'bg-gradient-to-t from-amber-500 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] scale-105' 
                        : 'bg-gradient-to-t from-indigo-500/50 to-cyan-400/90 hover:from-indigo-600 hover:to-cyan-400'
                    }`} 
                    style={{ height: `${val}%` }} 
                  />
                ))}
              </div>
            </div>

            <div className={`mt-5 pt-4 border-t flex justify-between items-center text-xs md:text-sm ${
              theme === 'light' ? 'border-slate-200' : 'border-white/10'
            }`}>
              <span className={`font-mono font-semibold ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>Autoencoder Loss:</span>
              <span className={`px-3 py-1 rounded-lg font-extrabold font-mono border ${
                theme === 'light' 
                  ? 'bg-amber-100 border-amber-300 text-amber-800 shadow-sm' 
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-300 shadow-md shadow-amber-500/20'
              }`}>
                {anomalyValue}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ENTERPRISE TRUST & COMPLIANCE BADGES (VERTICAL CARDS: BIG ICON ABOVE, NAME BELOW) */}
      <section className={`py-14 border-y px-6 md:px-12 transition-colors ${
        theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-[#0B0D14]/90 border-cyan-500/20'
      }`}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className={`text-xs font-mono font-extrabold uppercase tracking-widest ${
              theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'
            }`}>
              🛡️ ENTERPRISE COMPLIANCE & SECURITY BOUNDARIES
            </span>
            <h2 className={`text-2xl md:text-3xl font-black ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Audited & Certified Banking Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "SOC2 TYPE II", sub: "Audited Enterprise Security", icon: ShieldCheck, color: "cyan" },
              { title: "PCI-DSS LEVEL 1", sub: "Payment Data Protection", icon: CheckCircle2, color: "emerald" },
              { title: "ISO/IEC 27001", sub: "Global Governance Standard", icon: Award, color: "indigo" },
              { title: "GDPR & CCPA", sub: "Data Privacy Compliance", icon: Globe, color: "purple" },
            ].map((badge, idx) => {
              const BadgeIcon = badge.icon;
              return (
                <div key={idx} className={`p-6 rounded-2xl border text-center space-y-4 flex flex-col items-center justify-center transition-all hover:-translate-y-1 ${
                  theme === 'light' 
                    ? 'bg-white border-slate-200 shadow-md hover:shadow-xl text-slate-800' 
                    : 'bg-[#121624] border-white/10 shadow-xl hover:border-cyan-400/50 text-white'
                }`}>
                  <div className={`p-3.5 rounded-2xl border flex items-center justify-center ${
                    badge.color === 'cyan' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' :
                    badge.color === 'emerald' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                    badge.color === 'indigo' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                  }`}>
                    <BadgeIcon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold font-mono tracking-wider">{badge.title}</h3>
                    <p className={`text-[11px] font-medium mt-1 ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>{badge.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL-TIME SYSTEM TELEMETRY BANNER (HORIZONTAL 4-COLUMN CARDS) */}
      <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className={`p-6 md:p-8 rounded-3xl border shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 font-mono text-center transition-colors ${
          theme === 'light' 
            ? 'bg-white border-indigo-100 shadow-xl text-slate-800' 
            : 'bg-gradient-to-r from-[#0E1322] via-[#12172A] to-[#18122B] border-cyan-500/30 text-white shadow-2xl'
        }`}>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>SYSTEM STATUS</span>
            <span className="text-sm md:text-base font-black text-emerald-500 flex items-center justify-center space-x-2 mt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>99.999% Operational</span>
            </span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>MODEL LATENCY (p99)</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-cyan-600' : 'text-cyan-300'}`}>11.4ms</span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>INGRESS STREAM RATE</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-indigo-600' : 'text-indigo-300'}`}>48,200 tx/sec</span>
          </div>
          <div className={`p-4 rounded-2xl border flex flex-col justify-center items-center space-y-1.5 ${
            theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/60 border-white/5'
          }`}>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>AUTOENCODER CLUSTERS</span>
            <span className={`text-sm md:text-base font-black mt-1 ${theme === 'light' ? 'text-purple-600' : 'text-purple-300'}`}>128 Active Nodes</span>
          </div>
        </div>
      </section>

      {/* TRUSTED FINANCIAL INSTITUTIONS TICKER */}
      <section className={`py-12 border-b px-6 md:px-12 text-center transition-colors ${
        theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-[#0B0D14]/90 border-white/10'
      }`}>
        <span className={`text-xs font-mono uppercase tracking-widest block mb-8 font-extrabold flex items-center justify-center space-x-2 ${
          theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'
        }`}>
          <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
          <span>TRUSTED BY LEADING FINANCIAL INSTITUTIONS & FINTECH ECOSYSTEMS</span>
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {[
            { name: "HORIZON BANK CORP", icon: ShieldCheck },
            { name: "APEX RESERVE", icon: Award },
            { name: "GLOBAL VAULT SYSTEMS", icon: Globe },
            { name: "CRYPTOLEDGERS INC", icon: Zap },
            { name: "CAPITAL SECURITY GROUP", icon: Shield },
          ].map((bank, bidx) => {
            const BankIcon = bank.icon;
            return (
              <div key={bidx} className={`p-4 border rounded-2xl font-mono text-xs font-black flex items-center justify-center space-x-2.5 shadow-sm transition-all hover:scale-105 ${
                theme === 'light' 
                  ? 'bg-white border-slate-300 text-slate-800 hover:border-indigo-500' 
                  : 'bg-[#131622]/90 border-white/10 text-slate-200 hover:border-cyan-400'
              }`}>
                <BankIcon className="h-4.5 w-4.5 text-indigo-500" />
                <span className="tracking-wide">{bank.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUCT INTRODUCING VIDEO / SCREENSHOT WRAPPER */}
      <section className={`py-24 border-y px-6 ${
        theme === 'light' ? 'bg-slate-100/60 border-slate-200' : 'bg-slate-950/40 border-white/10'
      }`}>
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/25 px-4 py-1.5 rounded-full text-xs text-indigo-400 font-mono tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-cyan-400" />
            <span>Interactive Demo Visualization</span>
          </div>

          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Real-Time <span className="bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Telemetry & Model Analytics</span>
          </h2>
          <p className={`text-sm md:text-base max-w-lg mx-auto leading-relaxed ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-300'
          }`}>
            Watch real-time transaction streams flow through API Gateways, Kafka queues, and FastAPI Shapley attribution inference engines.
          </p>
        </div>

        <AnalyticsVideoPlayer theme={theme} />
      </section>

      {/* 4. FEATURES GRID */}
      <section id="features" className="py-32 px-6 md:px-12 max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/25 px-4 py-1.5 rounded-full text-xs text-cyan-400 font-mono tracking-wider uppercase">
            <Shield className="h-3.5 w-3.5 animate-pulse" />
            <span>Enterprise Core Controls</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Advanced <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Fraud Detection Engine</span>
          </h2>
          <p className={`text-sm md:text-base leading-relaxed ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-300'
          }`}>
            Low-latency sub-15ms AI inference engineered for high-throughput banking networks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Collaborative Agents", desc: "LangGraph state network routers orchestrating Fraud, Compliance, and Advisory nodes.", icon: BrainCircuit, tag: "v2.4 Active", color: "from-indigo-500 to-cyan-400" },
            { title: "Reconstruction Scoring", desc: "Unsupervised deep Autoencoder models calculating reconstruction loss frontiers.", icon: Shield, tag: "Sub-15ms", color: "from-cyan-400 to-emerald-400" },
            { title: "Explainable Attributions", desc: "Local Shapley Attributions justifying transaction risk flags to compliance teams.", icon: Sparkles, tag: "Auto-calibrated", color: "from-purple-500 to-indigo-400" },
            { title: "Hybrid Indexing", desc: "Fused semantic vector queries with sparse keyword indices on Qdrant database.", icon: Search, tag: "Live Stream", color: "from-emerald-400 to-cyan-400" }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className={`border rounded-3xl p-7 space-y-5 transition-all duration-300 group hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden ${
                  theme === 'light' 
                    ? 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-indigo-500/10' 
                    : 'glass-card border-white/10 border-t-2 border-t-cyan-400/50 hover:border-cyan-400/80 hover:shadow-[0_15px_35px_rgba(6,182,212,0.15)]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className={`h-13 w-13 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md ${
                    theme === 'light'
                      ? 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                      : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                    theme === 'light' ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-white/5 border-white/10 text-cyan-300'
                  }`}>
                    {feat.tag}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className={`text-base font-bold tracking-tight ${
                    theme === 'light' ? 'text-slate-900' : 'text-white'
                  }`}>{feat.title}</h3>
                  <p className={`text-xs leading-relaxed ${
                    theme === 'light' ? 'text-slate-600' : 'text-slate-300'
                  }`}>{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. ARCHITECTURE DIAGRAM SECTION */}
      <section id="architecture" className={`py-32 border-y px-6 md:px-12 ${
        theme === 'light' ? 'bg-slate-100/60 border-slate-200' : 'bg-slate-950/40 border-white/10'
      }`}>
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${
              theme === 'light' ? 'text-slate-900' : 'text-white'
            }`}>
              System Topography & <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Architecture</span>
            </h2>
            <p className={`text-sm md:text-base leading-relaxed ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}>
              Distributed microservices communicating asynchronously via Kafka event streams and PostgreSQL database clusters.
            </p>
          </div>

          {/* Animated Architecture visual mockup */}
          <div className={`border rounded-3xl p-8 max-w-4xl mx-auto overflow-hidden shadow-2xl ${
            theme === 'light' ? 'bg-white border-slate-200' : 'glass-panel border-cyan-500/30'
          }`}>
            
            {/* Animated SVG Flows */}
            <svg className="w-full h-24 mb-8 hidden md:block" viewBox="0 0 800 100">
              <defs>
                <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                </linearGradient>
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -40;
                    }
                  }
                  .flow-line {
                    animation: dash 2.5s linear infinite;
                  }
                `}} />
              </defs>
              
              {/* Nodes Path */}
              <path 
                d="M 90,50 L 250,50 M 350,50 L 500,50 M 600,50 L 710,50" 
                stroke={theme === 'light' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(6, 182, 212, 0.2)'} 
                strokeWidth="3" 
                strokeLinecap="round"
              />
              <path 
                d="M 90,50 L 250,50 M 350,50 L 500,50 M 600,50 L 710,50" 
                stroke="url(#flowGrad)" 
                strokeWidth="3" 
                strokeLinecap="round"
                strokeDasharray="10, 15" 
                className="flow-line" 
              />
              
              {/* Text indicator steps */}
              <circle cx="90" cy="50" r="8" fill="#6366f1" className="animate-pulse" />
              <circle cx="300" cy="50" r="8" fill="#06b6d4" />
              <circle cx="550" cy="50" r="8" fill="#10b981" />
              <circle cx="710" cy="50" r="8" fill="#ec4899" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center font-mono text-xs">
              
              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-indigo-400 block uppercase font-bold">1. Ingress Gateway</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Spring Gateway</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Rate Limit & Auth checks</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-cyan-400 block uppercase font-bold">2. Event Broker</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Apache Kafka</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Stream processing queue</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-emerald-400 block uppercase font-bold">3. Inference Model</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>FastAPI Predictor</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Shapley score attribution</span>
              </div>

              <div className={`p-5 border rounded-2xl ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-white/10'
              }`}>
                <span className="text-[10px] text-pink-400 block uppercase font-bold">4. Vector DB</span>
                <span className={`font-bold block mt-1.5 text-sm ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Qdrant Cloud</span>
                <span className={`block mt-1 text-[10px] font-sans ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Semantic search caching</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY STACK */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12 text-center">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Engineered with State-of-the-Art Tech Stack</h2>
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {[
            { name: "React 18", color: "hover:text-[#61dafb] hover:border-[#61dafb]/20" },
            { name: "Vite", color: "hover:text-[#646cff] hover:border-[#646cff]/20" },
            { name: "Spring Boot 3", color: "hover:text-[#6db33f] hover:border-[#6db33f]/20" },
            { name: "FastAPI", color: "hover:text-[#059669] hover:border-[#059669]/20" },
            { name: "Apache Kafka", color: "hover:text-[#ffffff] hover:border-[#ffffff]/20" },
            { name: "Qdrant DB", color: "hover:text-[#d97706] hover:border-[#d97706]/20" },
            { name: "OpenTelemetry", color: "hover:text-[#3b82f6] hover:border-[#3b82f6]/20" },
            { name: "MLflow", color: "hover:text-[#ec4899] hover:border-[#ec4899]/20" }
          ].map((tech, idx) => (
            <span 
              key={idx} 
              className={`text-xs font-bold text-slate-400 font-mono tracking-wider px-4 py-2 border border-white/5 rounded-full bg-slate-900/40 cursor-default transition-all duration-300 ${tech.color}`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Enterprise Testimonials</h2>
          <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">Read reviews from compliance analysts and engineering leads.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            { quote: "FinGuard AI SHAP attributions saved our compliance team hundreds of hours. We finally understand why transaction models flag specific anomalies.", author: "Sarah Jenkins", role: "Risk Coordinator, Horizon Bank" },
            { quote: "The LangGraph multi-agent architecture is robust. Routing network cases from gateway ingress to Qdrant semantic indexes runs sub-40ms.", author: "Marcus Vance", role: "Lead Systems Architect, CryptoLedgers Inc" }
          ].map((test, idx) => (
            <div key={idx} className="glass-card border border-white/5 rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:border-indigo-500/20 transition-all duration-300">
              <p className="text-xs md:text-sm italic text-slate-300 font-light leading-relaxed">"{test.quote}"</p>
              <div className="font-mono text-xs flex items-center space-x-3">
                <div className="h-9 w-9 bg-indigo-500/10 rounded-full flex items-center justify-center text-xs font-bold text-indigo-400">
                  {test.author.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-white text-xs">{test.author}</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL COMPARISON MATRIX SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest">TECHNICAL COMPARISON</span>
          <h2 className="text-3xl md:text-5xl font-black text-white">Next-Gen Deep Learning vs Legacy Rule Engines</h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">Traditional static rules generate high false positives. FinGuard AI combines unsupervised Autoencoders with SHAP attributions.</p>
        </div>

        <div className="overflow-x-auto glass-card border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
          <table className="w-full text-left border-collapse font-mono text-xs md:text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-4 px-6">Capability / Metric</th>
                <th className="py-4 px-6 text-slate-500">Legacy Static Rule Engines</th>
                <th className="py-4 px-6 text-cyan-400 font-bold bg-cyan-500/10 rounded-t-xl">FinGuard AI Platform</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              <tr>
                <td className="py-4 px-6 font-bold text-white">False Positive Rate</td>
                <td className="py-4 px-6 text-rose-400 font-bold">High (35% - 45%)</td>
                <td className="py-4 px-6 text-emerald-400 font-bold bg-cyan-500/5">Ultra-Low (&lt; 0.8%)</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Zero-Day Anomaly Detection</td>
                <td className="py-4 px-6 text-slate-500">❌ Fails on unseen attack vectors</td>
                <td className="py-4 px-6 text-cyan-300 font-bold bg-cyan-500/5">✅ Unsupervised Autoencoders</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Explainability & SHAP Attributions</td>
                <td className="py-4 px-6 text-slate-500">❌ Opaque "Black-Box" alerts</td>
                <td className="py-4 px-6 text-indigo-300 font-bold bg-cyan-500/5">✅ Transparent Feature Weights</td>
              </tr>
              <tr>
                <td className="py-4 px-6 font-bold text-white">Multi-Hop Laundering Graphing</td>
                <td className="py-4 px-6 text-slate-500">❌ Single-transaction limits</td>
                <td className="py-4 px-6 text-purple-300 font-bold bg-cyan-500/5">✅ Graph Ring & Mule Detection</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-32 bg-slate-950/20 border-y border-white/5 px-6 md:px-12">
        <div className="max-w-3xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Frequently Asked Queries</h2>
            <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto leading-relaxed">Everything you need to know about the FinGuard AI pipelines.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "How accurate is the hybrid XGBoost + Autoencoder model?", a: "The Autoencoder model flags structural outliers with over 91% recall. XGBoost adds a precision layer filtering down common false positives before secondary analyst review." },
              { q: "What is the pipeline latency margin for vector similarity runs?", a: "Qdrant searches achieve sub-10ms query evaluations by caching indices and performing hybrid sparse-dense keyword fusion." },
              { q: "Can we configure additional nodes inside the LangGraph workflow?", a: "Yes, developers can register custom state endpoints and declare routing directives inside FastAPI agent schemas." }
            ].map((faq, idx) => (
              <div key={idx} className="glass-card border border-white/5 rounded-2xl p-6 space-y-4 transition-all">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center text-xs md:text-sm font-bold text-white uppercase tracking-wider text-left focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className={`h-4 w-4 text-slate-500 transform transition-transform duration-300 ${faqOpen[idx] ? 'rotate-180 text-indigo-400' : ''}`} />
                </button>
                {faqOpen[idx] && (
                  <p className="text-xs text-slate-400 font-light leading-relaxed pt-3 border-t border-white/5 transition-all">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="border-t border-white/5 py-12 px-6 md:px-12 text-center text-slate-500 text-[10px] font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <Shield className="h-4 w-4 text-indigo-500" />
<span className="text-slate-400">© 2026 FinGuard AI Research. All rights reserved.</span>
          </div>
          <div className="flex space-x-4">
            <a href="#architecture" className="hover:text-indigo-400">Architecture</a>
            <a href="#faq" className="hover:text-indigo-400">FAQ</a>
            <a href="#contact" className="hover:text-indigo-400">Compliance Boundary</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// 9. INTERACTIVE DEMO ANALYTICS VIDEO COMPONENT
// ==========================================
function AnalyticsVideoPlayer({ theme }: { theme: 'dark' | 'light' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let frame = 0;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 450;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const nodes = [
      { x: width * 0.18, y: height * 0.5, label: "Spring API Gateway" },
      { x: width * 0.42, y: height * 0.28, label: "Kafka Event Stream" },
      { x: width * 0.42, y: height * 0.72, label: "FastAPI ML Pipeline" },
      { x: width * 0.78, y: height * 0.5, label: "Qdrant Vector Engine" },
    ];

    const particles: { x: number; y: number; targetIdx: number; progress: number; speed: number; color: string }[] = [];

    const animate = () => {
      ctx.fillStyle = theme === 'light' ? '#ffffff' : '#0B0D10';
      ctx.fillRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connections
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.25)' : 'rgba(6, 182, 212, 0.35)';
      ctx.lineWidth = 2;
      
      // Upper path
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      ctx.lineTo(nodes[1].x, nodes[1].y);
      ctx.lineTo(nodes[3].x, nodes[3].y);
      ctx.stroke();

      // Lower path
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      ctx.lineTo(nodes[2].x, nodes[2].y);
      ctx.lineTo(nodes[3].x, nodes[3].y);
      ctx.stroke();

      if (isPlaying) {
        // Spawn active data packet particles when playing
        if (Math.random() < 0.2) {
          const pathChoice = Math.random() > 0.5 ? 1 : 2;
          particles.push({
            x: nodes[0].x,
            y: nodes[0].y,
            targetIdx: pathChoice,
            progress: 0,
            speed: 0.015 + Math.random() * 0.01,
            color: pathChoice === 1 ? '#38bdf8' : '#a855f7'
          });
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.progress += p.speed;

          if (p.progress <= 1) {
            const startNode = nodes[0];
            const endNode = nodes[p.targetIdx];
            p.x = startNode.x + (endNode.x - startNode.x) * p.progress;
            p.y = startNode.y + (endNode.y - startNode.y) * p.progress;
          } else if (p.progress <= 2) {
            const startNode = nodes[p.targetIdx];
            const endNode = nodes[3];
            const p2 = p.progress - 1;
            p.x = startNode.x + (endNode.x - startNode.x) * p2;
            p.y = startNode.y + (endNode.y - startNode.y) * p2;
          } else {
            particles.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.fill();
        }
      }

      // Draw nodes
      nodes.forEach((n, idx) => {
        const pulse = Math.sin(frame * 0.06 + idx) * 2.5;
        
        ctx.beginPath();
        ctx.arc(n.x, n.y, 8 + pulse, 0, Math.PI * 2);
        ctx.fillStyle = idx === 3 
          ? 'rgba(34, 197, 94, 0.25)' 
          : 'rgba(6, 182, 212, 0.25)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = idx === 3 ? '#22c55e' : '#06b6d4';
        ctx.fill();

        ctx.font = '600 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        
        ctx.strokeStyle = theme === 'light' ? '#ffffff' : '#0B0D10';
        ctx.lineWidth = 3;
        ctx.strokeText(n.label, n.x, n.y - 15);

        ctx.fillStyle = theme === 'light' ? '#1e293b' : '#f1f5f9';
        ctx.fillText(n.label, n.x, n.y - 15);
      });

      // Telemetry Console Panel Overlay
      const panelX = 15;
      const panelY = height - 55;
      const panelW = 240;
      const panelH = 40;

      ctx.fillStyle = theme === 'light' ? 'rgba(241, 245, 249, 0.95)' : 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = theme === 'light' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1;
      ctx.fillRect(panelX, panelY, panelW, panelH);
      ctx.strokeRect(panelX, panelY, panelW, panelH);

      ctx.font = '700 9px monospace';
      ctx.fillStyle = isPlaying ? '#10b981' : '#f59e0b';
      ctx.textAlign = 'left';
      ctx.fillText(isPlaying ? "📡 ACTIVE REAL-TIME TELEMETRY STREAM" : "⏸ SIMULATION PAUSED (CLICK PLAY)", panelX + 10, panelY + 16);
      
      ctx.fillStyle = theme === 'light' ? '#475569' : '#94a3b8';
      ctx.font = '500 9px monospace';
      ctx.fillText(`Frame Index: ${frame} | Latency: 12ms`, panelX + 10, panelY + 28);

      frame++;
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, theme]);

  return (
    <div className={`max-w-4xl mx-auto border rounded-3xl overflow-hidden aspect-video shadow-2xl relative group transition-all duration-300 ${
      theme === 'light' 
        ? 'bg-white border-indigo-200 shadow-xl' 
        : 'bg-[#0B0D10] border-cyan-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:border-cyan-400/60'
    }`}>
      {/* Background Canvas (Always Active) */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {!isPlaying && (
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent flex flex-col items-center justify-center p-6 backdrop-blur-[2px] transition-all">
          <button 
            onClick={() => setIsPlaying(true)}
            className="h-20 w-20 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_40px_rgba(6,182,212,0.5)] cursor-pointer z-10 border-2 border-white/30 animate-bounce"
            title="Play active simulation video"
          >
            <svg className="h-8 w-8 ml-1 fill-white drop-shadow-md" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>

          <div className="mt-4 text-center space-y-1 z-10">
            <span className="text-xs md:text-sm font-extrabold text-white font-mono tracking-widest block uppercase drop-shadow-md">
              ▶ STREAM LIVE ANALYTICS ARCHITECTURE SIMULATION
            </span>
            <p className="text-xs text-cyan-300 font-mono">Click to watch real-time data packets flow through Kafka & FastAPI ML inference</p>
          </div>
        </div>
      )}

      {isPlaying && (
        <button 
          onClick={() => setIsPlaying(false)}
          className={`absolute top-4 right-4 border rounded-xl px-4 py-2 text-xs font-mono transition-colors shadow-md z-20 ${
            theme === 'light'
              ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
              : 'bg-[#13161A]/90 hover:bg-[#1B1F24] text-slate-200 border-white/10'
          }`}
        >
          ⏸ Pause Stream
        </button>
      )}
    </div>
  );
}

// ==========================================
// 10. SIMULATED PROVIDER OAUTH PORTALS
// ==========================================
function MockOAuthPage({ provider }: { provider: string }) {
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
function FraudSimulatorSection({ triggerToast, setNotifications }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void; setNotifications: React.Dispatch<React.SetStateAction<any[]>> }) {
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
function GlobalThreatMapSection({ theme: _theme }: { theme?: string }) {
  const [selectedHub, setSelectedHub] = useState<string | null>('Cayman Islands');

  const hubs = [
    { name: 'New York, USA', x: 240, y: 160, volume: '$42.8M', threat: '1.2x Normal', status: 'CLEARED' },
    { name: 'London, UK', x: 440, y: 130, volume: '$18.4M', threat: '2.1x Normal', status: 'EVALUATING' },
    { name: 'Zurich, Switzerland', x: 480, y: 140, volume: '$34.2M', threat: '4.8x Normal', status: 'EVALUATING' },
    { name: 'Cayman Islands', x: 260, y: 220, volume: '$85.0M', threat: '8.4x CRITICAL', status: 'CRITICAL' },
    { name: 'Singapore', x: 740, y: 250, volume: '$29.1M', threat: '1.5x Normal', status: 'CLEARED' },
    { name: 'Tokyo, Japan', x: 810, y: 180, volume: '$15.6M', threat: '0.9x Normal', status: 'CLEARED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Globe className="h-6 w-6 text-cyan-400" />
            <span>Interactive Global Threat Map Visualizer</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Real-time wire transfer telemetry visualizer across major international financial hubs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SpotlightCard className="p-6 lg:col-span-2 relative min-h-[420px] flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950 pointer-events-none" />

          {/* SVG Map Canvas */}
          <div className="relative z-10 w-full h-[340px]">
            <svg className="w-full h-full" viewBox="0 0 900 400">
              {/* World outline dots grid */}
              {Array.from({ length: 40 }).map((_, i) => (
                <circle key={i} cx={(i * 22) + 20} cy={100 + Math.sin(i * 0.4) * 80} r="1.5" fill="#334155" opacity="0.4" />
              ))}

              {/* Wire transfer flow curves */}
              <path d="M 260 220 Q 370 140 480 140" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
              <path d="M 240 160 Q 340 120 440 130" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 480 140 Q 610 180 740 250" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Hub Nodes */}
              {hubs.map((h, idx) => (
                <g key={idx} onClick={() => setSelectedHub(h.name)} className="cursor-pointer group">
                  <circle cx={h.x} cy={h.y} r={h.status === 'CRITICAL' ? '12' : '8'} fill={h.status === 'CRITICAL' ? 'rgba(244,63,94,0.3)' : 'rgba(56,189,248,0.25)'} className="animate-ping" />
                  <circle cx={h.x} cy={h.y} r="6" fill={h.status === 'CRITICAL' ? '#f43f5e' : '#38bdf8'} />
                  <text x={h.x} y={h.y - 14} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" className="font-mono shadow-sm">{h.name}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="relative z-10 flex justify-between items-center text-xs font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>📡 ACTIVE WIRE TELEMETRY: ONLINE</span>
            <span className="text-cyan-400 font-bold">SWIFT NET MESH: ACTIVE</span>
          </div>
        </SpotlightCard>

        {/* Hub Detail Panel */}
        <SpotlightCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>Node Telemetry Inspector</span>
            </h3>

            {selectedHub ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl space-y-2">
                  <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block font-mono">{selectedHub}</span>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs text-slate-300">24h Ingress Volume:</span>
                    <span className="text-sm font-extrabold text-white font-mono">{hubs.find(h => h.name === selectedHub)?.volume}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Threat Index:</span>
                    <span className="text-xs font-bold text-rose-400 font-mono">{hubs.find(h => h.name === selectedHub)?.threat}</span>
                  </div>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <span className="text-xs font-bold text-slate-300 block uppercase">Active Ingress Wire Logs</span>
                  <div className="p-3 bg-slate-950/80 border border-white/5 rounded-xl text-slate-300 space-y-1">
                    <p className="text-rose-300 font-bold">⚠️ CRITICAL: Outflow scale &gt; 0.08</p>
                    <p className="text-[10px] text-slate-400">Target Vault: SG_VAULT_01</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic py-8 text-center">Click any node on the globe to inspect wire telemetry.</p>
            )}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 13. EXECUTIVE EXPORT & AUDIT REPORTING HUB
// ==========================================
function AuditReportingHubSection({ triggerToast }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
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
function VisualRuleBuilderSection({ triggerToast }: { theme?: string; triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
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
function MoneyLaunderingNetworkSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [showRingsOnly, setShowRingsOnly] = useState<boolean>(false);
  const [hopDepth, setHopDepth] = useState<number>(3);

  const nodes = [
    { id: 'acc_01', label: 'ACC_ORIGIN_901', type: 'Origin', name: 'Global Asset Corp (US)', x: 120, y: 180, volume: '$1,850,000', risk: 24, status: 'CLEARED', hops: 0 },
    { id: 'mule_01', label: 'MULE_ACC_402', type: 'Mule', name: 'Individual Mule (CH)', x: 300, y: 100, volume: '$450,000', risk: 78, status: 'EVALUATING', hops: 1 },
    { id: 'mule_02', label: 'MULE_ACC_881', type: 'Mule', name: 'Smurfing Hub (UK)', x: 300, y: 260, volume: '$620,000', risk: 82, status: 'EVALUATING', hops: 1 },
    { id: 'shell_01', label: 'SHELL_CORP_99', type: 'Shell Corp', name: 'Apex Ltd (Cayman)', x: 520, y: 180, volume: '$1,420,000', risk: 96, status: 'CRITICAL', hops: 2 },
    { id: 'vault_01', label: 'OFFSHORE_VAULT_X', type: 'Offshore Vault', name: 'Vault SG-09 (Singapore)', x: 740, y: 120, volume: '$980,000', risk: 88, status: 'CRITICAL', hops: 3 },
    { id: 'ring_01', label: 'CIRCULAR_LOOP_04', type: 'Circular Ring', name: 'Layering Loop (Panama)', x: 520, y: 320, volume: '$340,000', risk: 94, status: 'CRITICAL', hops: 3 },
  ];

  const links = [
    { source: 'acc_01', target: 'mule_01', amount: '$450,000', isRing: false },
    { source: 'acc_01', target: 'mule_02', amount: '$620,000', isRing: false },
    { source: 'mule_01', target: 'shell_01', amount: '$410,000', isRing: true },
    { source: 'mule_02', target: 'shell_01', amount: '$580,000', isRing: true },
    { source: 'shell_01', target: 'vault_01', amount: '$980,000', isRing: false },
    { source: 'shell_01', target: 'ring_01', amount: '$340,000', isRing: true },
    { source: 'ring_01', target: 'mule_02', amount: '$340,000', isRing: true },
  ];

  const filteredNodes = nodes.filter(n => {
    if (n.hops > hopDepth) return false;
    if (filterType !== 'all' && n.type !== filterType) return false;
    if (showRingsOnly && n.type !== 'Circular Ring' && n.type !== 'Shell Corp') return false;
    return true;
  });

  const handleQuarantine = (nodeLabel: string) => {
    triggerToast(`QUARANTINE ENFORCED: Account ${nodeLabel} frozen & flagged across network.`, 'critical');
    if (selectedNode) setSelectedNode({ ...selectedNode, status: 'QUARANTINED', risk: 99 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Share2 className="h-6 w-6 text-cyan-400" />
            <span>Interactive Multi-Hop Money Laundering Network Graph</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Trace multi-tier account flows (Origin ➔ Mule ➔ Shell Corp ➔ Offshore Vault) & detect circular layering rings.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Dynamic Hop Depth Control */}
          <div className="hidden sm:flex items-center space-x-2 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-xl font-mono text-xs">
            <span className="text-slate-400">Hop Depth:</span>
            <span className="text-cyan-400 font-bold">{hopDepth} Hops</span>
            <input 
              type="range" 
              min={1} 
              max={3} 
              value={hopDepth} 
              onChange={e => {
                const val = Number(e.target.value);
                setHopDepth(val);
                triggerToast(`Filtered graph to ${val}-Hop network depth`, 'info');
              }} 
              className="w-16 accent-cyan-400 cursor-pointer"
            />
          </div>

          <button 
            onClick={() => setShowRingsOnly(!showRingsOnly)} 
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
              showRingsOnly 
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-lg shadow-rose-500/20' 
                : 'bg-slate-900 text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {showRingsOnly ? "⭕ Circular Rings Active" : "🔍 Highlight Circular Rings"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph Canvas */}
        <SpotlightCard className="p-6 lg:col-span-2 relative min-h-[460px] flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center mb-4 z-10">
            <div className="flex items-center space-x-2 text-xs font-mono">
              <span className="text-slate-400">Filter Node Type:</span>
              <select 
                value={filterType} 
                onChange={e => setFilterType(e.target.value)} 
                className="bg-[#13161A] border border-white/10 text-xs font-bold text-slate-200 rounded-xl p-2 focus:outline-none"
              >
                <option value="all">All Nodes (6)</option>
                <option value="Origin">Origin Vaults</option>
                <option value="Mule">Money Mules</option>
                <option value="Shell Corp">Shell Corporations</option>
                <option value="Circular Ring">Circular Layering Loops</option>
              </select>
            </div>

            <div className="text-xs font-mono text-cyan-400 font-bold">
              MULTI-HOP GRAPH ENGINE: ONLINE
            </div>
          </div>

          {/* SVG Multi-Hop Node Canvas */}
          <div className="relative z-10 w-full h-[360px]">
            <svg className="w-full h-full" viewBox="0 0 880 400">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
                <marker id="arrow-ring" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
                </marker>
              </defs>

              {/* Render Flow Links */}
              {links.map((link, idx) => {
                const srcNode = nodes.find(n => n.id === link.source);
                const tgtNode = nodes.find(n => n.id === link.target);
                if (!srcNode || !tgtNode) return null;

                const isRingLink = link.isRing;
                const strokeColor = isRingLink ? (showRingsOnly ? '#f43f5e' : '#fbbf24') : '#38bdf8';

                return (
                  <g key={idx}>
                    <path 
                      d={`M ${srcNode.x} ${srcNode.y} Q ${(srcNode.x + tgtNode.x) / 2} ${(srcNode.y + tgtNode.y) / 2 - (isRingLink ? 30 : 0)} ${tgtNode.x} ${tgtNode.y}`} 
                      fill="none" 
                      stroke={strokeColor} 
                      strokeWidth={isRingLink ? "2.5" : "1.8"} 
                      strokeDasharray={isRingLink ? "5 5" : "none"}
                      markerEnd={isRingLink ? "url(#arrow-ring)" : "url(#arrow)"}
                      className={isRingLink ? "animate-pulse" : ""}
                    />
                    <text 
                      x={(srcNode.x + tgtNode.x) / 2} 
                      y={(srcNode.y + tgtNode.y) / 2 - (isRingLink ? 35 : 8)} 
                      textAnchor="middle" 
                      fill={strokeColor} 
                      fontSize="9" 
                      fontWeight="700" 
                      className="font-mono"
                    >
                      {link.amount}
                    </text>
                  </g>
                );
              })}

              {/* Render Account Nodes */}
              {filteredNodes.map((n) => {
                const isSelected = selectedNode?.id === n.id;
                const isCritical = n.status === 'CRITICAL' || n.status === 'QUARANTINED';

                return (
                  <g 
                    key={n.id} 
                    onClick={() => setSelectedNode(n)} 
                    className="cursor-pointer group"
                  >
                    <circle 
                      cx={n.x} 
                      cy={n.y} 
                      r={isSelected ? '22' : isCritical ? '18' : '14'} 
                      fill={
                        n.status === 'QUARANTINED' ? 'rgba(239,68,68,0.4)' :
                        n.type === 'Circular Ring' ? 'rgba(244,63,94,0.35)' :
                        n.type === 'Shell Corp' ? 'rgba(245,158,11,0.3)' :
                        n.type === 'Mule' ? 'rgba(56,189,248,0.25)' : 'rgba(34,197,94,0.25)'
                      } 
                      stroke={isSelected ? '#ffffff' : 'none'}
                      strokeWidth="2"
                      className={isCritical ? "animate-ping" : ""}
                    />
                    <circle 
                      cx={n.x} 
                      cy={n.y} 
                      r={isSelected ? '14' : '10'} 
                      fill={
                        n.status === 'QUARANTINED' ? '#ef4444' :
                        n.type === 'Circular Ring' ? '#f43f5e' :
                        n.type === 'Shell Corp' ? '#f59e0b' :
                        n.type === 'Mule' ? '#38bdf8' : '#22c55e'
                      } 
                    />
                    <text 
                      x={n.x} 
                      y={n.y - 22} 
                      textAnchor="middle" 
                      fill="#ffffff" 
                      fontSize="10" 
                      fontWeight="800" 
                      className="font-mono shadow-sm"
                    >
                      {n.label}
                    </text>
                    <text 
                      x={n.x} 
                      y={n.y + 26} 
                      textAnchor="middle" 
                      fill="#94a3b8" 
                      fontSize="8" 
                      fontWeight="600" 
                      className="font-mono"
                    >
                      {n.type} ({n.volume})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="relative z-10 flex justify-between items-center text-xs font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>🕸️ NETWORK NODES: 6 ACTIVE | 2 CIRCULAR LOOPS FLAGGED</span>
            <span className="text-cyan-400 font-bold">CLICK NODE TO INSPECT</span>
          </div>
        </SpotlightCard>

        {/* Node Inspector Panel */}
        <SpotlightCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center space-x-2">
              <BrainCircuit className="h-4 w-4 text-cyan-400" />
              <span>Graph Account Inspector</span>
            </h3>

            {selectedNode ? (
              <div className="space-y-4">
                <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-cyan-400 font-extrabold uppercase font-mono">{selectedNode.label}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${
                      selectedNode.status === 'QUARANTINED' ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                      selectedNode.status === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    }`}>{selectedNode.status}</span>
                  </div>

                  <p className="text-xs font-bold text-white">{selectedNode.name}</p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 text-xs font-mono">
                    <div>
                      <span className="text-slate-400 text-[10px] block">Node Classification</span>
                      <span className="text-slate-200 font-bold">{selectedNode.type}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Laundering Risk</span>
                      <span className="text-rose-400 font-bold">{selectedNode.risk}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">24h Flow Volume</span>
                      <span className="text-cyan-300 font-bold">{selectedNode.volume}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Graph Hops</span>
                      <span className="text-amber-300 font-bold">{selectedNode.hops} Hops</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleQuarantine(selectedNode.label)} 
                  className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <Zap className="h-4 w-4" />
                  <span>Quarantine Account & Freeze Wire</span>
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 space-y-2">
                <Share2 className="h-10 w-10 mx-auto text-slate-600 animate-pulse" />
                <p className="text-xs font-medium">Click any account node on the graph canvas to inspect multi-hop transfer telemetry.</p>
              </div>
            )}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 16. WEB3 & CRYPTO WALLET THREAT SCANNER
// ==========================================
function CryptoThreatScannerSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [walletInput, setWalletInput] = useState<string>('0x12D90b2d699042b322a275467468146900a89B');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<any>({
    address: '0x12D90b2d699042b322a275467468146900a89B',
    chain: 'Ethereum Mainnet (ERC-20)',
    riskScore: 98,
    status: 'CRITICAL MIXER FLAG',
    balance: '42.8 ETH ($148,200)',
    txCount: 1420,
    firstSeen: 'Nov 2022',
    flags: [
      { name: 'Tornado Cash v2 Mixer Intercept', severity: 'CRITICAL', desc: 'Direct interaction with sanctioned mixer pool' },
      { name: 'OFAC Sanctions List Match', severity: 'HIGH', desc: 'Wallet linked to Specially Designated Nationals (SDN)' },
      { name: 'High Hop Velocity Layering', severity: 'HIGH', desc: '14 rapid transfers under 180 seconds across bridges' },
    ]
  });

  const presetWallets = [
    { label: '0x12D...89B (Tornado Cash)', addr: '0x12D90b2d699042b322a275467468146900a89B', risk: 98, status: 'CRITICAL MIXER FLAG', chain: 'Ethereum Mainnet', bal: '42.8 ETH', txs: 1420 },
    { label: 'bc1q9...x42 (Darknet Deposit)', addr: 'bc1q9x42k98a213l0048s91a274bb090x42', risk: 94, status: 'DARKNET MARKET LINK', chain: 'Bitcoin Network', bal: '8.4 BTC', txs: 890 },
    { label: '0x54A...991 (Reentrancy Risk)', addr: '0x54A9090b4412c332900991823901a182900991', risk: 72, status: 'SMART CONTRACT WARNING', chain: 'Arbitrum One', bal: '120.5 ETH', txs: 3400 },
    { label: '0x71C...301 (Clean Coinbase Vault)', addr: '0x71C9010049281a823019042890182301', risk: 12, status: 'CLEARED INSTITUTIONAL', chain: 'Ethereum Mainnet', bal: '1,450 ETH', txs: 12400 },
  ];

  const handleScan = (addrToScan?: string) => {
    const targetAddr = addrToScan || walletInput;
    setIsScanning(true);
    triggerToast(`Initiating deep on-chain scanner for ${targetAddr.substring(0, 10)}...`, 'info');

    setTimeout(() => {
      setIsScanning(false);
      const matchedPreset = presetWallets.find(p => p.addr === targetAddr);
      if (matchedPreset) {
        setScanResult({
          address: matchedPreset.addr,
          chain: matchedPreset.chain,
          riskScore: matchedPreset.risk,
          status: matchedPreset.status,
          balance: matchedPreset.bal,
          txCount: matchedPreset.txs,
          firstSeen: '2022-2024',
          flags: matchedPreset.risk > 70 ? [
            { name: 'On-Chain Mixer Intercept', severity: 'CRITICAL', desc: 'Interaction with privacy pools' },
            { name: 'Rapid Layering Hop', severity: 'HIGH', desc: 'Cross-chain bridge velocity anomaly' }
          ] : [
            { name: 'Verified KYC Exchange Vault', severity: 'LOW', desc: 'No sanctioned entity interactions' }
          ]
        });
      } else {
        setScanResult({
          address: targetAddr,
          chain: 'EVM Multi-Chain Scan',
          riskScore: 84,
          status: 'UNVERIFIED HIGH RISK',
          balance: '18.4 ETH',
          txCount: 420,
          firstSeen: 'Jan 2024',
          flags: [
            { name: 'Unverified Contract Interaction', severity: 'HIGH', desc: 'Recent deployment without source verification' }
          ]
        });
      }
      triggerToast(`On-Chain Scan Complete: Risk Score ${matchedPreset ? matchedPreset.risk : 84}%`, matchedPreset && matchedPreset.risk < 50 ? 'success' : 'critical');
    }, 900);
  };

  const handleBlacklist = () => {
    triggerToast(`BLACK-LISTED: Wallet ${scanResult.address.substring(0, 12)} blocked across Web3 SOC firewall.`, 'critical');
    setScanResult({ ...scanResult, status: 'PERMANENTLY BLACKLISTED', riskScore: 99 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Coins className="h-6 w-6 text-cyan-400" />
            <span>Web3 & Crypto Wallet Threat Scanner</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Scan Bitcoin & Ethereum addresses, detect crypto mixers (Tornado Cash), darknet deposits, and smart contract exploits.</p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 font-bold bg-cyan-500/10 border border-cyan-500/30 px-3.5 py-1.5 rounded-xl">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <span>ON-CHAIN RADAR: ACTIVE</span>
        </div>
      </div>

      {/* Preset Quick Buttons */}
      <div className="space-y-2">
        <span className="text-xs font-mono text-slate-400 font-bold">Quick Sample Wallet Scans:</span>
        <div className="flex flex-wrap gap-3">
          {presetWallets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => { setWalletInput(p.addr); handleScan(p.addr); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                walletInput === p.addr 
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-lg shadow-cyan-500/20' 
                  : 'bg-slate-900 text-slate-300 border-white/10 hover:border-cyan-500/40'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Scanner Input Box */}
      <SpotlightCard className="p-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Wallet className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              value={walletInput} 
              onChange={e => setWalletInput(e.target.value)} 
              placeholder="Paste ETH (0x...) or BTC (bc1...) Wallet Address or Transaction Hash"
              className="w-full bg-[#13161A] border border-white/10 text-xs font-mono text-cyan-300 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-cyan-400 transition-all"
            />
          </div>

          <button 
            onClick={() => handleScan()} 
            disabled={isScanning}
            className="w-full md:w-auto px-6 py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-2xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50"
          >
            {isScanning ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Scanning Chain...</span>
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                <span>Run Deep On-Chain Scan</span>
              </>
            )}
          </button>
        </div>
      </SpotlightCard>

      {/* Telemetry Scan Results Grid */}
      {scanResult && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gauge & Overview Card */}
          <SpotlightCard className="p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-xs text-slate-400 font-mono font-bold">TARGET ADDRESS</span>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black border font-mono ${
                  scanResult.riskScore > 75 ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                  scanResult.riskScore > 50 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                }`}>
                  {scanResult.status}
                </span>
              </div>

              <div className="text-center space-y-2 py-4">
                <div className="text-5xl font-black font-mono tracking-tight text-white">
                  <span className={scanResult.riskScore > 75 ? 'text-rose-400 drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]' : scanResult.riskScore > 50 ? 'text-amber-400' : 'text-emerald-400'}>
                    {scanResult.riskScore}%
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">ON-CHAIN THREAT INDEX</p>
              </div>

              <div className="space-y-2 text-xs font-mono pt-3 border-t border-white/10">
                <div className="flex justify-between">
                  <span className="text-slate-400">Blockchain Network</span>
                  <span className="text-cyan-300 font-bold">{scanResult.chain}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Wallet Balance</span>
                  <span className="text-white font-bold">{scanResult.balance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Transaction Count</span>
                  <span className="text-indigo-300 font-bold">{scanResult.txCount} Txs</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleBlacklist} 
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-rose-600/30 cursor-pointer transition-all"
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Blacklist Wallet Address Across SOC</span>
            </button>
          </SpotlightCard>

          {/* On-Chain Risk Attributions List */}
          <SpotlightCard className="p-6 lg:col-span-2 space-y-4">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
              <BrainCircuit className="h-4 w-4 text-cyan-400" />
              <span>On-Chain Forensic Attributions & Risk Flags</span>
            </h3>

            <div className="space-y-3">
              {scanResult.flags.map((flag: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-white font-mono">{flag.name}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">{flag.desc}</p>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border font-mono ${
                    flag.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                    flag.severity === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    {flag.severity}
                  </span>
                </div>
              ))}
            </div>

            {/* Smart Contract Decompiler & Bytecode Exploit Inspector */}
            <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl space-y-3">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-xs font-mono font-bold text-cyan-400">SOLIDITY BYTECODE DECOMPILER & EXPLOIT INSPECTOR</span>
                <span className="text-[10px] font-mono text-rose-400 font-bold">EXPLOIT RISK: REENTRANCY</span>
              </div>
              <div className="font-mono text-[11px] leading-relaxed text-slate-300 space-y-1 bg-black/60 p-3 rounded-xl overflow-x-auto">
                <p className="text-slate-500">// Decompiled contract at target address</p>
                <p className="text-cyan-300">function withdraw(uint256 amount) public &#123;</p>
                <p className="text-slate-300 ml-4">require(balances[msg.sender] &gt;= amount);</p>
                <p className="text-rose-400 font-bold ml-4 animate-pulse">// VULNERABILITY: Raw external call before state balance update</p>
                <p className="text-rose-300 font-mono ml-4">(bool success, ) = msg.sender.call&#123;value: amount&#125;("");</p>
                <p className="text-amber-300 ml-4 font-bold">balances[msg.sender] -= amount; // Reentrancy state update bug</p>
                <p className="text-cyan-300">&#125;</p>
              </div>
            </div>

            <div className="p-4 bg-cyan-950/30 border border-cyan-500/30 rounded-2xl text-xs font-mono text-cyan-300 flex justify-between items-center">
              <span>🛡️ SMART CONTRACT VULNERABILITY MATRIX: PASSED</span>
              <span className="font-bold text-white">REENTRANCY: 0.00%</span>
            </div>
          </SpotlightCard>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 17. AUTONOMOUS AI SOC INCIDENT RESPONDER
// ==========================================
function AutonomousAutoResponderSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [activeIncident, setActiveIncident] = useState<any>({
    id: 'INC-9041',
    title: 'High-Velocity SWIFT Wire to Cayman Shell Account',
    amount: '$180,000',
    riskScore: 96,
    user: 'acc_shell_99',
    ip: '185.220.101.4',
    status: 'AUTO-REMEDIATION COMPLETE',
    timestamp: 'Just Now',
  });

  const [selectedPlaybook, setSelectedPlaybook] = useState<'laundering' | 'stuffing' | 'api_hijack'>('laundering');
  const [isRunningSim, setIsRunningSim] = useState<boolean>(false);
  const [stepStatus, setStepStatus] = useState<{ [key: number]: 'idle' | 'running' | 'done' }>({
    1: 'done',
    2: 'done',
    3: 'done',
    4: 'done',
  });

  const playbooks = {
    laundering: {
      name: 'Playbook A: Severe Money Laundering',
      steps: [
        { num: 1, title: 'Auto-Freeze Bank Account & Quarantine Funds', detail: 'Locked target clearing house account', time: '0.8s' },
        { num: 2, title: 'Block Ingress IP & Revoke Session Tokens', detail: 'Firewall blacklisted IP 185.220.101.4', time: '1.4s' },
        { num: 3, title: 'Auto-Generate Security Incident Ticket', detail: 'Created FinCEN compliance ticket SEC-9041', time: '2.1s' },
        { num: 4, title: 'Broadcast Webhook Alert & Slack Notification', detail: 'Dispatched payload to #soc-alerts channel', time: '2.8s' },
      ]
    },
    stuffing: {
      name: 'Playbook B: Credential Stuffing Surge',
      steps: [
        { num: 1, title: 'Terminate Active User Sessions & JWTs', detail: 'Revoked 42 concurrent auth tokens', time: '0.6s' },
        { num: 2, title: 'Enforce Step-Up FIDO2 / 2FA Challenge', detail: 'Gated login route behind biometric challenge', time: '1.2s' },
        { num: 3, title: 'Apply Global /24 Subnet Rate-Limiting', detail: 'Throttled botnet ingress to 2 req/min', time: '1.9s' },
        { num: 4, title: 'Dispatch SOC Tier-2 Incident Ticket', detail: 'Logged anomalous brute-force signature', time: '2.5s' },
      ]
    },
    api_hijack: {
      name: 'Playbook C: API Key Exfiltration & Hijack',
      steps: [
        { num: 1, title: 'Instantly Invalidate Compromised API Key', detail: 'Revoked developer token fg_live_90184', time: '0.5s' },
        { num: 2, title: 'Flush Redis Token Blacklist Cache', detail: 'Purged active ingress connection pools', time: '1.1s' },
        { num: 3, title: 'Rotate Microservice Secret Credentials', detail: 'Regenerated HMAC signature encryption keys', time: '1.8s' },
        { num: 4, title: 'Trigger High-Priority PagerDuty Incident', detail: 'Paged on-call security engineering team', time: '2.4s' },
      ]
    }
  };

  const incidents = [
    { id: 'INC-9041', title: 'High-Velocity Wire ($180,000 to Cayman)', risk: 96, status: 'REMEDIATED' },
    { id: 'INC-8812', title: 'Tornado Cash Mixer Deposit (42.8 ETH)', risk: 98, status: 'REMEDIATED' },
    { id: 'INC-4402', title: 'Mobile Login Velocity Anomaly', risk: 64, status: 'EVALUATING' },
  ];

  const handleRunSim = () => {
    setIsRunningSim(true);
    setStepStatus({ 1: 'running', 2: 'idle', 3: 'idle', 4: 'idle' });
    triggerToast(`Executing ${playbooks[selectedPlaybook].name}... Auto-Responder active!`, 'info');

    setTimeout(() => {
      setStepStatus(prev => ({ ...prev, 1: 'done', 2: 'running' }));
      triggerToast('Step 1 Complete: Remediation gate enforced.', 'critical');
    }, 800);

    setTimeout(() => {
      setStepStatus(prev => ({ ...prev, 2: 'done', 3: 'running' }));
      triggerToast('Step 2 Complete: Ingress firewall rules updated.', 'critical');
    }, 1600);

    setTimeout(() => {
      setStepStatus(prev => ({ ...prev, 3: 'done', 4: 'running' }));
      triggerToast('Step 3 Complete: Incident documentation dispatched.', 'info');
    }, 2400);

    setTimeout(() => {
      setStepStatus(prev => ({ ...prev, 4: 'done' }));
      setIsRunningSim(false);
      triggerToast(`SUCCESS: ${playbooks[selectedPlaybook].name} completed in 2.8s!`, 'success');
    }, 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Bot className="h-6 w-6 text-cyan-400" />
            <span>Autonomous AI SOC Incident Responder</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Self-acting AI security workflows that execute 4-step auto-remediation protocols when risk exceeds 90%.</p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          {/* Playbook Switcher Dropdown */}
          <select
            value={selectedPlaybook}
            onChange={(e: any) => {
              setSelectedPlaybook(e.target.value);
              triggerToast(`Switched active incident response playbook`, 'info');
            }}
            className="bg-[#13161A] border border-cyan-500/40 text-xs font-mono font-bold text-cyan-300 rounded-xl p-2.5 focus:outline-none cursor-pointer"
          >
            <option value="laundering">🧊 Playbook A: Money Laundering Wire</option>
            <option value="stuffing">🔑 Playbook B: Credential Stuffing Surge</option>
            <option value="api_hijack">🚨 Playbook C: API Key Exfiltration</option>
          </select>

          <button
            onClick={handleRunSim}
            disabled={isRunningSim}
            className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white rounded-xl text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-rose-600/30 cursor-pointer disabled:opacity-50 transition-all flex-shrink-0"
          >
            <Zap className={`h-4 w-4 ${isRunningSim ? 'animate-spin' : ''}`} />
            <span>{isRunningSim ? 'Executing...' : 'Run Auto-Responder'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident Queue */}
        <SpotlightCard className="p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-rose-400" />
            <span>Live Security Incidents</span>
          </h3>

          <div className="space-y-3">
            {incidents.map((inc, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveIncident({ ...activeIncident, id: inc.id, title: inc.title, riskScore: inc.risk })}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  activeIncident.id === inc.id 
                    ? 'bg-rose-950/40 border-rose-500/50 shadow-lg shadow-rose-500/10' 
                    : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-mono font-bold text-cyan-400">{inc.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-black border font-mono ${
                    inc.risk > 90 ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {inc.risk}% RISK
                  </span>
                </div>
                <p className="text-xs font-bold text-white">{inc.title}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Workflow Timeline Visualizer */}
        <SpotlightCard className="p-6 lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div>
              <span className="text-xs font-mono text-slate-400">ACTIVE REMEDIATION WORKFLOW</span>
              <h4 className="text-sm font-extrabold text-white">{activeIncident.title}</h4>
            </div>

            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-mono font-bold">
              AI AGENT: AUTONOMOUS ACTIVE
            </span>
          </div>

          {/* 4-Step Incident Response Timeline */}
          <div className="space-y-4">
            {playbooks[selectedPlaybook].steps.map((step) => {
              const status = stepStatus[step.num];

              return (
                <div key={step.num} className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                  status === 'done' ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200' :
                  status === 'running' ? 'bg-cyan-950/40 border-cyan-400 animate-pulse text-white' : 'bg-slate-900/40 border-white/5 text-slate-500'
                }`}>
                  <div className="flex items-center space-x-4">
                    <div className={`h-8 w-8 rounded-xl font-mono text-xs font-bold flex items-center justify-center border ${
                      status === 'done' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' :
                      status === 'running' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300' : 'bg-slate-800 border-white/10 text-slate-500'
                    }`}>
                      {step.num}
                    </div>

                    <div>
                      <h5 className="text-xs font-bold font-mono">{step.title}</h5>
                      <p className="text-[11px] text-slate-400">{step.detail}</p>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-slate-400">{step.time}</span>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 18. INTERACTIVE DEVELOPER API SANDBOX
// ==========================================
function DeveloperApiSandboxSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('score');
  const [selectedLang, setSelectedLang] = useState<string>('curl');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [jsonResponse, setJsonResponse] = useState<string>(JSON.stringify({
    status: 200,
    message: "Transaction anomaly score evaluated successfully",
    eval_id: "tx_901842",
    risk_score: 0.942,
    decision: "CHALLENGE_2FA",
    latency_ms: 11.4,
    shap_attributions: {
      amount: 0.82,
      country_match: 0.54,
      device_velocity: 0.00,
      ip_reputation: -0.21
    }
  }, null, 2));

  const snippets: { [key: string]: { [lang: string]: string } } = {
    score: {
      curl: `curl -X POST "https://api.finguard-ai.io/v1/score" \\
  -H "Authorization: Bearer fg_live_9018428" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 180000, "country": "KY", "channel": "WIRE"}'`,
      python: `import requests

url = "https://api.finguard-ai.io/v1/score"
headers = {"Authorization": "Bearer fg_live_9018428", "Content-Type": "application/json"}
payload = {"amount": 180000, "country": "KY", "channel": "WIRE"}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`,
      node: `const response = await fetch("https://api.finguard-ai.io/v1/score", {
  method: "POST",
  headers: {
    "Authorization": "Bearer fg_live_9018428",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ amount: 180000, country: "KY", channel: "WIRE" })
});
const data = await response.json();
console.log(data);`
    },
    quarantine: {
      curl: `curl -X POST "https://api.finguard-ai.io/v1/quarantine" \\
  -H "Authorization: Bearer fg_live_9018428" \\
  -d '{"account_id": "ACC_SHELL_99", "reason": "MONEY_LAUNDERING_RING"}'`,
      python: `import requests
response = requests.post(
    "https://api.finguard-ai.io/v1/quarantine",
    json={"account_id": "ACC_SHELL_99", "reason": "MONEY_LAUNDERING_RING"},
    headers={"Authorization": "Bearer fg_live_9018428"}
)`,
      node: `await fetch("https://api.finguard-ai.io/v1/quarantine", {
  method: "POST",
  headers: { "Authorization": "Bearer fg_live_9018428", "Content-Type": "application/json" },
  body: JSON.stringify({ account_id: "ACC_SHELL_99", reason: "MONEY_LAUNDERING_RING" })
});`
    }
  };

  const handleSendApi = () => {
    setIsSending(true);
    triggerToast(`Sending API request to /v1/${selectedEndpoint}...`, 'info');

    setTimeout(() => {
      setIsSending(false);
      setJsonResponse(JSON.stringify({
        status: 200,
        timestamp: new Date().toISOString(),
        endpoint: `/api/v1/${selectedEndpoint}`,
        latency_ms: 11.4,
        result: selectedEndpoint === 'score' ? {
          risk_score: 0.96,
          action: "QUARANTINE_WIRE",
          shap_attributions: { amount: 0.88, velocity: 0.74 }
        } : {
          status: "ACCOUNT_FROZEN",
          quarantine_id: "QRT-90184",
          clearing_house_broadcast: true
        }
      }, null, 2));
      triggerToast(`HTTP 200 OK: Response received in 11.4ms!`, 'success');
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Code className="h-6 w-6 text-cyan-400" />
            <span>Interactive Developer API Sandbox</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Test RESTful API endpoints, view cURL/Python code snippets, and execute live JSON response payloads.</p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 px-3.5 py-1.5 rounded-xl font-bold">
          <span>OPENAPI SPEC v3.0.4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Request & Snippets Panel */}
        <SpotlightCard className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono font-bold text-slate-400">SELECT ENDPOINT</span>
            <select
              value={selectedEndpoint}
              onChange={e => setSelectedEndpoint(e.target.value)}
              className="bg-[#13161A] border border-white/10 text-xs font-mono font-bold text-cyan-300 rounded-xl p-2 focus:outline-none"
            >
              <option value="score">POST /api/v1/score (Risk Evaluation)</option>
              <option value="quarantine">POST /api/v1/quarantine (Freeze Account)</option>
            </select>
          </div>

          {/* Snippet Language Switcher */}
          <div className="flex space-x-2 border-b border-white/10 pb-3">
            {['curl', 'python', 'node'].map(lang => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                  selectedLang === lang 
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400' 
                    : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Code Snippet Display */}
          <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl font-mono text-xs text-slate-200 overflow-x-auto">
            <pre>{snippets[selectedEndpoint]?.[selectedLang] || snippets['score']['curl']}</pre>
          </div>

          <button
            onClick={handleSendApi}
            disabled={isSending}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50"
          >
            <Zap className={`h-4 w-4 ${isSending ? 'animate-spin' : ''}`} />
            <span>{isSending ? 'Sending Request...' : 'Send Test API Request'}</span>
          </button>
        </SpotlightCard>

        {/* Live Response Panel */}
        <SpotlightCard className="p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-extrabold text-emerald-400">HTTP 200 OK</span>
            </div>
            <span className="text-xs font-mono text-cyan-300 font-bold">LATENCY: 11.4ms</span>
          </div>

          <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl font-mono text-xs text-cyan-300 overflow-x-auto min-h-[260px]">
            <pre>{jsonResponse}</pre>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 19. BIOMETRIC LIVENESS & AI DEEPFAKE KYC SHIELD
// ==========================================
function BiometricKycShieldSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [livenessResult, setLivenessResult] = useState<any>({
    confidence: 99.8,
    status: 'REAL HUMAN VERIFIED',
    deepfakeScore: 0.02,
    landmarks: 128,
    livenessPass: true,
  });

  const handleScan = () => {
    setIsScanning(true);
    triggerToast('Initializing camera feed... Scanning facial liveness & anti-spoofing depth...', 'info');

    setTimeout(() => {
      setIsScanning(false);
      setLivenessResult({
        confidence: 99.8,
        status: 'REAL HUMAN VERIFIED',
        deepfakeScore: 0.02,
        landmarks: 128,
        livenessPass: true,
      });
      triggerToast('LIVENESS VERIFIED: 99.8% Real Human Confidence (0.02% Deepfake Risk)', 'success');
    }, 1200);
  };

  const handleRejectSpoof = () => {
    setLivenessResult({
      confidence: 14.2,
      status: 'SYNTHETIC DEEPFAKE SPOOF DETECTED',
      deepfakeScore: 98.4,
      landmarks: 42,
      livenessPass: false,
    });
    triggerToast('SECURITY REJECT: Synthetic Identity Deepfake Spoof Blocked!', 'critical');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <UserCheck className="h-6 w-6 text-cyan-400" />
            <span>Biometric Liveness & AI Deepfake KYC Shield</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Prevent synthetic identity fraud & deepfake photo spoofs during high-risk wire authorizations.</p>
        </div>

        <button
          onClick={handleScan}
          disabled={isScanning}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white rounded-xl text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50 transition-all"
        >
          <Camera className={`h-4 w-4 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Scanning Facial Mesh...' : 'Run Live Facial Liveness Scan'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Facial Scanner Box */}
        <SpotlightCard className="p-6 lg:col-span-2 relative min-h-[380px] flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center z-10 border-b border-white/10 pb-3">
            <span className="text-xs font-mono font-bold text-cyan-400">FACIAL DEPTH SCANNER: ACTIVE</span>
            <span className={`px-3 py-1 rounded-full text-[10px] font-black border font-mono ${
              livenessResult.livenessPass ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
            }`}>
              {livenessResult.status}
            </span>
          </div>

          {/* Scanner Overlay Visual */}
          <div className="relative z-10 my-6 flex flex-col items-center justify-center p-8 bg-slate-950/80 border border-white/10 rounded-3xl">
            <div className={`relative h-44 w-36 rounded-[45%] border-2 flex items-center justify-center transition-all ${
              isScanning ? 'border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)] animate-pulse' :
              livenessResult.livenessPass ? 'border-emerald-400 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.4)]'
            }`}>
              <UserCheck className={`h-16 w-16 ${livenessResult.livenessPass ? 'text-emerald-400' : 'text-rose-400'}`} />
              <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan-400 animate-bounce shadow-md shadow-cyan-400" />
            </div>

            <div className="mt-4 text-center space-y-1 font-mono text-xs">
              <p className="text-white font-bold">Target Wire: $180,000.00 (Customer CUST-804192)</p>
              <p className="text-slate-400">Blink & Depth Vectors Verified: 128 Points</p>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-center text-xs font-mono text-slate-400 border-t border-white/10 pt-3">
            <span>REAL-TIME ANTI-SPOOFING MODEL v4.2</span>
            <span className="text-emerald-400 font-bold">100% HARDWARE ENCLAVE SECURE</span>
          </div>
        </SpotlightCard>

        {/* Telemetry & Action Card */}
        <SpotlightCard className="p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center space-x-2">
              <BrainCircuit className="h-4 w-4 text-cyan-400" />
              <span>Biometric Telemetry</span>
            </h3>

            <div className="p-4 bg-slate-900/80 border border-white/10 rounded-2xl space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Human Liveness Score</span>
                <span className="text-emerald-400 font-bold">{livenessResult.confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Deepfake Spoof Risk</span>
                <span className="text-rose-400 font-bold">{livenessResult.deepfakeScore}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Facial Mesh Points</span>
                <span className="text-cyan-300 font-bold">{livenessResult.landmarks} Points</span>
              </div>
            </div>

            <button
              onClick={() => triggerToast('AUTHORIZED: High-risk wire $180,000 released via biometrics.', 'success')}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/30 cursor-pointer transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Authorize High-Risk Wire Transfer</span>
            </button>

            <button
              onClick={handleRejectSpoof}
              className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-rose-600/30 cursor-pointer transition-all"
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Simulate Synthetic Deepfake Spoof</span>
            </button>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 20. MULTI-AGENT AUTONOMOUS AI SOC SWARM
// ==========================================
function MultiAgentSwarmSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [swarmLogs, setSwarmLogs] = useState<any[]>([
    { agent: 'Agent Alpha (Security)', color: 'text-indigo-400', msg: 'Flagged wire transfer #INC-9041 ($180,000 to Cayman Islands). IP velocity: 14 req/sec.', time: '10:14:02' },
    { agent: 'Agent Beta (Crypto/Mixer)', color: 'text-cyan-400', msg: 'Cross-referencing destination wallet 0x71a... Match found in Tornado Cash mixer pool.', time: '10:14:03' },
    { agent: 'Agent Gamma (Legal/Compliance)', color: 'text-purple-400', msg: 'OFAC Sanctions match verified under 31 CFR 501. Immediate wire freeze mandated.', time: '10:14:04' },
    { agent: 'SWARM CONSENSUS', color: 'text-emerald-400 font-bold', msg: 'UNANIMOUS VOTE (3/3): Quarantine Account ACC_SHELL_99 & Broadcast Slack Alert.', time: '10:14:05' },
  ]);

  const handleRunSwarm = () => {
    setIsInvestigating(true);
    triggerToast('Activating 3-Agent AI Swarm Consensus Protocol...', 'info');

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Alpha (Security)', color: 'text-indigo-400', msg: 'New anomaly detected: High-frequency API payload tampering from IP 185.220.101.4.', time: new Date().toLocaleTimeString() }
      ]);
    }, 1000);

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Beta (Crypto/Mixer)', color: 'text-cyan-400', msg: 'Analyzed smart contract bytecode. Reentrancy vulnerability exploit vector flagged.', time: new Date().toLocaleTimeString() }
      ]);
    }, 2000);

    setTimeout(() => {
      setSwarmLogs(prev => [
        ...prev,
        { agent: 'Agent Gamma (Legal/Compliance)', color: 'text-purple-400', msg: 'Dispatched automated FinCEN Suspicious Activity Report (SAR-8041).', time: new Date().toLocaleTimeString() },
        { agent: 'SWARM CONSENSUS', color: 'text-emerald-400 font-bold', msg: 'UNANIMOUS CONSENSUS REACHED: Blocked Ingress & Executed Auto-Freeze.', time: new Date().toLocaleTimeString() }
      ]);
      setIsInvestigating(false);
      triggerToast('SWARM CONSENSUS EXECUTED: All 3 AI agents reached 100% agreement!', 'success');
    }, 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <Users className="h-6 w-6 text-cyan-400" />
            <span>Multi-Agent Autonomous AI SOC Swarm</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">3 Specialized AI Agents collaborating in real-time to reach unanimous consensus on critical security threats.</p>
        </div>

        <button
          onClick={handleRunSwarm}
          disabled={isInvestigating}
          className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-xs font-extrabold flex items-center space-x-2 shadow-lg shadow-indigo-500/25 cursor-pointer disabled:opacity-50 transition-all"
        >
          <Zap className={`h-4 w-4 ${isInvestigating ? 'animate-spin' : ''}`} />
          <span>{isInvestigating ? 'Agents Collaborating...' : 'Trigger Live Swarm Consensus Debate'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent 1: Security */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-indigo-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-extrabold font-mono text-sm">
              α
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Alpha</h3>
              <p className="text-[10px] text-indigo-300">Security & Payload Auditor</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Analyzes transaction velocity, IP reputation scores, and high-frequency API payload tampering.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 98.4%</span>
          </div>
        </SpotlightCard>

        {/* Agent 2: Crypto */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-cyan-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center font-extrabold font-mono text-sm">
              β
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Beta</h3>
              <p className="text-[10px] text-cyan-300">Blockchain & Mixer Specialist</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Traces multi-hop wallet transfers, Tornado Cash mixer deposits, and smart contract bytecode bugs.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 99.1%</span>
          </div>
        </SpotlightCard>

        {/* Agent 3: Legal */}
        <SpotlightCard className="p-6 space-y-3 border-t-2 border-t-purple-500">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center font-extrabold font-mono text-sm">
              γ
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-mono uppercase">Agent Gamma</h3>
              <p className="text-[10px] text-purple-300">Legal & Regulatory Officer</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">Evaluates OFAC Sanctions, FinCEN SAR compliance, FATF Travel Rule, and GDPR Article 22 mandates.</p>
          <div className="pt-2 flex justify-between text-[10px] font-mono text-emerald-400 font-bold">
            <span>STATUS: ACTIVE</span>
            <span>CONFIDENCE: 99.8%</span>
          </div>
        </SpotlightCard>

        {/* Live Swarm Discussion Terminal */}
        <SpotlightCard className="p-6 lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Live Agent-to-Agent Consensus Chatter</h3>
            </div>
            <span className="text-xs font-mono text-cyan-300 font-bold">PROTOCOLS: UNANIMOUS (3/3)</span>
          </div>

          <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl font-mono text-xs space-y-2 max-h-64 overflow-y-auto">
            {swarmLogs.map((log, idx) => (
              <div key={idx} className="flex space-x-3 text-[11px]">
                <span className="text-slate-500 flex-shrink-0">[{log.time}]</span>
                <span className={`font-bold flex-shrink-0 ${log.color}`}>{log.agent}:</span>
                <span className="text-slate-300">{log.msg}</span>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

// ==========================================
// 21. TIME-SERIES ML THREAT FORECASTING
// ==========================================
function MlThreatForecastingSection({ triggerToast }: { triggerToast: (msg: string, type?: 'info'|'success'|'critical') => void }) {
  const [timeHorizon, setTimeHorizon] = useState<number>(24);
  const [isMitigated, setIsMitigated] = useState<boolean>(false);
  const [activeSpikeDetail, setActiveSpikeDetail] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-cyan-400" />
            <span>Time-Series Machine Learning Threat Forecasting</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">Predictive LSTM neural network projecting fraud velocity spikes and confidence bounds over 24-72 hours.</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Mitigation Simulation Toggle */}
          <button
            onClick={() => {
              setIsMitigated(!isMitigated);
              triggerToast(isMitigated ? "Mitigation disabled: Showing raw unmitigated threat projection." : "Mitigation active: Threat curve flattened by -68%!", isMitigated ? 'info' : 'success');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              isMitigated 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-lg shadow-emerald-500/20' 
                : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white'
            }`}
          >
            {isMitigated ? '🛡️ Mitigation Active (Curve Flattened)' : '⚡ Simulate AI Mitigation'}
          </button>

          {/* Time Horizon Selector */}
          <div className="flex space-x-1.5 bg-slate-900 border border-white/10 p-1.5 rounded-xl text-xs font-mono">
            {[24, 48, 72].map(hours => (
              <button
                key={hours}
                onClick={() => {
                  setTimeHorizon(hours);
                  triggerToast(`Switched threat forecast horizon to +${hours} Hours`, 'info');
                }}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  timeHorizon === hours ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                +{hours}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Projected Peak Ingress Stream</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white font-mono">{isMitigated ? '15,400' : '48,200'}</span>
            <span className={`text-xs font-bold font-mono ${isMitigated ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isMitigated ? '-68% Mitigated' : '+34% Spike'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">{isMitigated ? 'Adaptive AI rate-limiting successfully flattened incoming surge.' : 'Expected peak traffic at 03:00 UTC during Asian market open.'}</p>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Projected Fraud Outflow</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white font-mono">{isMitigated ? '$120K' : '$1.42M'}</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">{isMitigated ? 'Protected' : 'Quarantined'}</span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">Auto-responder rules active for high-value wire channels.</p>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-2">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">LSTM Model Confidence</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-cyan-400 font-mono">95.4%</span>
            <span className="text-xs font-bold text-cyan-300 font-mono">Upper Bound</span>
          </div>
          <p className="text-[11px] text-slate-400 font-light">Trained on 1.2M historical transaction cycles.</p>
        </SpotlightCard>
      </div>

      {/* Visual Time-Series Forecast Graphic */}
      <SpotlightCard className="p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <span className="text-xs font-mono font-bold text-white">PREDICTIVE ATTACK VELOCITY CURVE (+{timeHorizon} HOURS)</span>
          <span className={`text-xs font-mono font-bold ${isMitigated ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>
            {isMitigated ? 'STATUS: MITIGATED SAFE BASELINE' : 'STATUS: CRITICAL ANOMALY PROJECTED'}
          </span>
        </div>

        {/* SVG Time-Series Curve */}
        <div className="relative h-56 bg-slate-950 border border-white/10 rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
          <svg className="absolute inset-0 w-full h-full p-4" preserveAspectRatio="none" viewBox="0 0 500 150">
            {/* Shading */}
            <path 
              d={isMitigated ? "M0,120 Q125,115 250,118 T500,122 L500,150 L0,150 Z" : "M0,100 Q125,20 250,70 T500,30 L500,150 L0,150 Z"} 
              fill={isMitigated ? "rgba(34,197,94,0.08)" : "rgba(6,182,212,0.08)"} 
            />
            {/* Main Forecast Line */}
            <path 
              d={isMitigated ? "M0,120 Q125,115 250,118 T500,122" : "M0,110 Q125,35 250,85 T500,45"} 
              fill="none" 
              stroke={isMitigated ? "#22c55e" : "#06b6d4"} 
              strokeWidth="3" 
            />
            {/* Projected Spike Point */}
            {!isMitigated && (
              <g 
                onClick={() => setActiveSpikeDetail('Projected Carding Botnet Surge: 48,200 req/sec from residential IP proxy cluster')}
                className="cursor-pointer"
              >
                <circle cx="250" cy="85" r="8" fill="#f43f5e" className="animate-ping" />
                <circle cx="250" cy="85" r="5" fill="#f43f5e" />
              </g>
            )}
          </svg>

          <div className="relative z-10 flex justify-between text-[10px] font-mono text-slate-500">
            <span>NOW</span>
            <span>+{timeHorizon/2}h {isMitigated ? '(Rate-Limited)' : '(Targeted Botnet Surge)'}</span>
            <span>+{timeHorizon}h</span>
          </div>

          {activeSpikeDetail && (
            <div className="relative z-10 p-2.5 bg-black/80 border border-cyan-400 text-cyan-300 text-xs font-mono rounded-xl flex justify-between items-center">
              <span>🔍 {activeSpikeDetail}</span>
              <button onClick={() => setActiveSpikeDetail(null)} className="text-slate-400 hover:text-white font-bold ml-2">✕</button>
            </div>
          )}

          <div className="relative z-10 p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs font-mono text-rose-300 flex justify-between items-center">
            <span>🚨 PREDICTIVE ALERT: {isMitigated ? 'Surge prevented via automated rate-limiting.' : `Potential Botnet Carding Sweep projected at +${timeHorizon/2}h.`}</span>
            <button
              onClick={() => {
                setIsMitigated(true);
                triggerToast('Pre-emptively increased firewall rate-limits by +25%! Curve flattened.', 'success');
              }}
              className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold text-[10px] transition-all cursor-pointer"
            >
              Pre-emptively Rate-Limit
            </button>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
