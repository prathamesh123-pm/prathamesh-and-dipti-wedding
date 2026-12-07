import { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/wedding';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  kind: 'petal' | 'leaf' | 'sparkle';
  alpha: number;
  phase: number;
}

export default function NatureEnvironment({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(48, Math.max(24, Math.floor(width / 28)));
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const kinds: Array<'petal' | 'leaf' | 'sparkle'> = ['petal', 'petal', 'leaf', 'sparkle'];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: -0.25 + Math.random() * 0.55,
        vy: 0.35 + Math.random() * 0.65,
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        kind: kinds[idx % kinds.length],
        alpha: 0.45 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.3;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.kind === 'petal') {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = theme === 'dark' ? '#F8FAFC' : '#FFFFFF';
          ctx.shadowColor = 'rgba(212, 175, 55, 0.35)';
          ctx.shadowBlur = 4;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.72, p.size * 1.15, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'leaf') {
          ctx.globalAlpha = p.alpha * 0.75;
          ctx.fillStyle = theme === 'dark' ? '#34D399' : '#059669';
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.9, 0, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.9, 0, 0, -p.size);
          ctx.fill();
        } else {
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + p.phase));
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = theme === 'dark' ? '#FDE68A' : '#D4AF37';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none no-print"
      aria-hidden="true"
    >
      {/* Sky Gradient Backdrop */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#031B15] via-[#062F24] to-[#041E17]'
            : 'bg-gradient-to-b from-[#CFEAF8] via-[#EAF7F3] to-[#F7FBF8]'
        }`}
      />

      {/* Soft Sun Rays */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[130vw] h-[75vh] animate-sunray"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 10%, rgba(243, 223, 162, 0.12) 0%, rgba(16, 185, 129, 0.05) 45%, transparent 72%)'
              : 'radial-gradient(ellipse at 50% 8%, rgba(255, 248, 214, 0.85) 0%, rgba(255, 240, 184, 0.25) 42%, transparent 72%)',
        }}
      />

      {/* Drifting White Clouds */}
      <div className="absolute top-6 left-0 right-0 h-44 animate-cloud opacity-85">
        <svg viewBox="0 0 1440 200" fill="none" className="w-full h-full preserve-3d">
          <g fill={theme === 'dark' ? '#0D4A38' : '#FFFFFF'} fillOpacity={theme === 'dark' ? 0.35 : 0.78}>
            <ellipse cx="220" cy="80" rx="115" ry="34" />
            <ellipse cx="265" cy="64" rx="75" ry="30" />
            <ellipse cx="170" cy="72" rx="64" ry="26" />

            <ellipse cx="760" cy="54" rx="140" ry="36" />
            <ellipse cx="810" cy="38" rx="88" ry="32" />
            <ellipse cx="705" cy="48" rx="72" ry="24" />

            <ellipse cx="1220" cy="96" rx="125" ry="32" />
            <ellipse cx="1260" cy="80" rx="82" ry="28" />
          </g>
        </svg>
      </div>

      {/* Flying Birds Across Sky */}
      <div className="animate-bird-soar absolute top-10 left-0">
        <svg width="78" height="34" viewBox="0 0 78 34" fill="none">
          <g className="animate-bird-flap" stroke={theme === 'dark' ? '#A7F3D0' : '#065F46'} strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 16 Q12 8 20 15 Q28 8 36 16" />
            <path d="M44 24 Q50 18 56 23 Q62 18 68 24" opacity="0.75" />
          </g>
        </svg>
      </div>

      {/* Animated Butterfly 1 */}
      <div className="animate-butterfly-a absolute top-0 left-0">
        <svg width="34" height="30" viewBox="0 0 34 30" fill="none">
          <g className="animate-wing">
            <path d="M17 15 C8 4 2 9 4 17 C6 23 13 21 17 15 Z" fill="#FDE68A" stroke="#C59B3B" strokeWidth="1" />
            <path d="M17 15 C26 4 32 9 30 17 C28 23 21 21 17 15 Z" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1" />
            <path d="M17 16 C11 20 9 27 14 27 C16 27 17 21 17 16 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="0.8" />
            <path d="M17 16 C23 20 25 27 20 27 C18 27 17 21 17 16 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="0.8" />
          </g>
          <line x1="17" y1="9" x2="17" y2="25" stroke="#065F46" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Animated Butterfly 2 */}
      <div className="animate-butterfly-b absolute top-0 left-0">
        <svg width="28" height="24" viewBox="0 0 34 30" fill="none">
          <g className="animate-wing">
            <path d="M17 15 C8 4 2 9 4 17 C6 23 13 21 17 15 Z" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
            <path d="M17 15 C26 4 32 9 30 17 C28 23 21 21 17 15 Z" fill="#FDE68A" stroke="#D4AF37" strokeWidth="1" />
          </g>
          <line x1="17" y1="10" x2="17" y2="24" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Hanging Flowering Vines (Top Corners) */}
      <svg
        viewBox="0 0 220 240"
        fill="none"
        className="absolute top-0 left-0 w-36 sm:w-52 opacity-80 animate-sway"
      >
        <path d="M-10 0 Q55 75 26 175" stroke="#065F46" strokeWidth="2.5" />
        <path d="M35 0 Q85 60 66 135" stroke="#047857" strokeWidth="1.8" />
        <ellipse cx="26" cy="48" rx="14" ry="6" transform="rotate(-30 26 48)" fill="#065F46" />
        <ellipse cx="44" cy="86" rx="13" ry="5.5" transform="rotate(24 44 86)" fill="#047857" />
        <ellipse cx="32" cy="130" rx="12" ry="5" transform="rotate(-20 32 130)" fill="#10B981" fillOpacity="0.7" />
        <circle cx="30" cy="166" r="7" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="65" cy="126" r="6" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="54" cy="60" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.9" />
      </svg>

      <svg
        viewBox="0 0 220 240"
        fill="none"
        className="absolute top-0 right-0 w-36 sm:w-52 opacity-80 animate-sway-reverse"
      >
        <path d="M230 0 Q165 75 194 175" stroke="#065F46" strokeWidth="2.5" />
        <path d="M185 0 Q135 60 154 135" stroke="#047857" strokeWidth="1.8" />
        <ellipse cx="194" cy="48" rx="14" ry="6" transform="rotate(30 194 48)" fill="#065F46" />
        <ellipse cx="176" cy="86" rx="13" ry="5.5" transform="rotate(-24 176 86)" fill="#047857" />
        <ellipse cx="188" cy="130" rx="12" ry="5" transform="rotate(20 188 130)" fill="#10B981" fillOpacity="0.7" />
        <circle cx="190" cy="166" r="7" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="155" cy="126" r="6" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="166" cy="60" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.9" />
      </svg>

      {/* Distant Emerald Royal Garden Canopy Horizon */}
      <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 opacity-55">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0 180 L0 120 Q90 65 180 110 Q270 50 380 105 Q490 58 610 115 Q740 45 870 110 Q990 60 1120 108 Q1260 55 1370 102 L1440 120 L1440 180 Z"
            fill={theme === 'dark' ? '#04382A' : '#A7E3C6'}
            fillOpacity="0.55"
          />
          <path
            d="M0 180 L0 140 Q140 96 290 132 Q460 88 640 138 Q830 92 1020 134 Q1220 90 1440 138 L1440 180 Z"
            fill={theme === 'dark' ? '#064E3B' : '#059669'}
            fillOpacity="0.22"
          />
        </svg>
      </div>

      {/* Floating Petals, Leaves & Golden Sparkles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
