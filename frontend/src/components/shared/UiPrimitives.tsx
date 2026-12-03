import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// PARTICLE NEURAL NETWORK BACKDROP
// ==========================================
export function ParticleBackground({ theme }: { theme?: 'dark' | 'light' }) {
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
// 3D ROTATING WIREFRAME TRANSACTIONS GLOBE
// ==========================================
export function GlobalTransactionGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let angleY = 0;
    let angleX = 0.2;

    const points: { x: number; y: number; z: number; isFlagged: boolean }[] = [];
    const count = 80;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        isFlagged: i % 15 === 0
      });
    }

    const drawGlobe = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = Math.min(canvas.width, canvas.height) * 0.4;

      ctx.strokeStyle = "rgba(59, 130, 246, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * (i / 3), 0, Math.PI * 2);
        ctx.stroke();
      }

      angleY += 0.005;

      const projected = points.map(p => {
        let x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY);
        let z1 = p.x * Math.sin(angleY) + p.z * Math.cos(angleY);

        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        const scale = 1 / (1 + z2 * 0.4);
        return {
          x: cx + x1 * r * scale,
          y: cy + y2 * r * scale,
          depth: z2,
          isFlagged: p.isFlagged
        };
      });

      projected.sort((a, b) => b.depth - a.depth);

      projected.forEach(p => {
        const opacity = (1.5 - p.depth) / 2.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isFlagged ? 5 : 2.5, 0, Math.PI * 2);

        if (p.isFlagged) {
          ctx.fillStyle = `rgba(239, 68, 68, ${opacity})`;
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

// ==========================================
// PREMIUM SKELETON LOADER
// ==========================================
export function SkeletonLoader() {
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

// ==========================================
// LIVE ANIMATED WAVEFORM AUDIO SPECTRUM METER
// ==========================================
export function LiveWaveformMeter({ bars = 14, color = "cyan" }: { bars?: number; color?: "cyan" | "emerald" | "indigo" | "amber" | "rose" }) {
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

// ==========================================
// PREMIUM SPOTLIGHT CARD WITH 3D PERSPECTIVE HOVER TILT
// ==========================================
export function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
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

// ==========================================
// ANIMATED COUNTER COUNT-UP HELPER
// ==========================================
export function AnimatedCounter({ value, prefix = "", suffix = "", duration = 800 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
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
