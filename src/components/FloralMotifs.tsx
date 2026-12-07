import React from 'react';

export function GaneshaGoldMotif({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Auspicious Golden Lord Ganesha"
    >
      <defs>
        <linearGradient id="ganeshaGold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A6F1C" />
          <stop offset="35%" stopColor="#E6C767" />
          <stop offset="65%" stopColor="#FFF0B8" />
          <stop offset="100%" stopColor="#B88928" />
        </linearGradient>
      </defs>
      {/* Sacred Halo */}
      <circle cx="60" cy="60" r="52" stroke="url(#ganeshaGold)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <circle cx="60" cy="60" r="46" stroke="url(#ganeshaGold)" strokeWidth="1" opacity="0.45" />
      {/* Crown / Mukut */}
      <path
        d="M46 31 L60 15 L74 31 C68 28 52 28 46 31 Z"
        fill="url(#ganeshaGold)"
        opacity="0.95"
      />
      <path d="M51 34 H69" stroke="url(#ganeshaGold)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Tilak */}
      <path d="M60 39 V47" stroke="url(#ganeshaGold)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Left & Right Ears */}
      <path
        d="M42 42 C25 40 20 56 26 67 C31 76 41 72 44 65"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="url(#ganeshaGold)"
        fillOpacity="0.14"
      />
      <path
        d="M78 42 C95 40 100 56 94 67 C89 76 79 72 76 65"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="url(#ganeshaGold)"
        fillOpacity="0.14"
      />
      {/* Head & Trunk */}
      <path
        d="M45 41 C45 35 75 35 75 41 C77 52 72 62 63 65 C60 66 59 73 63 79 C67 85 73 84 74 79 C75 76 71 75 69 77"
        stroke="url(#ganeshaGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blessing Curve & Lotus Seat */}
      <path
        d="M36 90 C46 84 74 84 84 90 C78 97 68 99 60 99 C52 99 42 97 36 90 Z"
        fill="url(#ganeshaGold)"
        fillOpacity="0.22"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.8"
      />
      <circle cx="60" cy="12" r="2.2" fill="url(#ganeshaGold)" />
    </svg>
  );
}

export function LuxuryMandala({ className = 'w-64 h-64' }: { className?: string }) {
  const petals = Array.from({ length: 16 });
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mandalaGold" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C59B3B" />
          <stop offset="50%" stopColor="#F4DC8B" />
          <stop offset="100%" stopColor="#9A6F1C" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="110" stroke="url(#mandalaGold)" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.55" />
      <circle cx="120" cy="120" r="96" stroke="url(#mandalaGold)" strokeWidth="1.2" opacity="0.65" />
      <circle cx="120" cy="120" r="68" stroke="url(#mandalaGold)" strokeWidth="0.8" opacity="0.5" />
      {petals.map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 26 C128 45 128 65 120 82 C112 65 112 45 120 26 Z"
              stroke="url(#mandalaGold)"
              strokeWidth="1.1"
              fill="url(#mandalaGold)"
              fillOpacity="0.08"
            />
            <circle cx="120" cy="17" r="2.2" fill="url(#mandalaGold)" opacity="0.7" />
          </g>
        );
      })}
      <circle cx="120" cy="120" r="30" stroke="url(#mandalaGold)" strokeWidth="1.2" fill="url(#mandalaGold)" fillOpacity="0.07" />
    </svg>
  );
}

export function WhiteRoseCluster({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Eucalyptus Leaves */}
      <g opacity="0.9">
        <ellipse cx="32" cy="86" rx="18" ry="8" transform="rotate(-35 32 86)" fill="#065F46" />
        <ellipse cx="48" cy="106" rx="16" ry="7" transform="rotate(-15 48 106)" fill="#047857" />
        <ellipse cx="102" cy="40" rx="17" ry="7.5" transform="rotate(28 102 40)" fill="#065F46" />
        <ellipse cx="110" cy="64" rx="14" ry="6.5" transform="rotate(10 110 64)" fill="#10B981" fillOpacity="0.65" />
        <path d="M22 108 Q68 68 118 32" stroke="#065F46" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Main White Rose */}
      <g transform="translate(58, 62)">
        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#E5D3A3" strokeWidth="1.2" />
        <path d="M-16 -4 C-12 -18 12 -18 16 -4 C18 10 8 18 0 18 C-10 18 -18 10 -16 -4 Z" fill="#F9FAFB" stroke="#D4AF37" strokeWidth="0.9" />
        <path d="M-10 -2 C-6 -12 8 -11 10 -2 C11 7 4 11 -1 11 C-7 11 -12 6 -10 -2 Z" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="4.5" fill="#F3E5AB" stroke="#C59B3B" strokeWidth="0.7" />
      </g>
      {/* Jasmine Blossoms */}
      <g transform="translate(94, 88)">
        <circle cx="0" cy="-7" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="7" cy="0" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="0" cy="7" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="-7" cy="0" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="0" cy="0" r="2.5" fill="#D4AF37" />
      </g>
      <g transform="translate(34, 44) scale(0.8)">
        <circle cx="0" cy="-7" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="7" cy="0" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="0" cy="7" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="-7" cy="0" r="5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
        <circle cx="0" cy="0" r="2.5" fill="#D4AF37" />
      </g>
    </svg>
  );
}

export function HangingGarland({ className = 'w-full h-16' }: { className?: string }) {
  const strands = [8, 16, 24, 34, 44, 56, 66, 76, 84, 92];
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 6 Q100 32 200 10 Q300 32 400 6" stroke="#065F46" strokeWidth="2.4" fill="none" />
      <path d="M0 10 Q100 36 200 14 Q300 36 400 10" stroke="#D4AF37" strokeWidth="1.2" fill="none" opacity="0.8" />
      {strands.map((pct, idx) => {
        const x = pct * 4;
        const len = idx % 2 === 0 ? 44 : 30;
        return (
          <g key={pct} transform={`translate(${x}, 14)`}>
            <line x1="0" y1="0" x2="0" y2={len} stroke="#047857" strokeWidth="1" opacity="0.7" />
            <circle cx="0" cy={len * 0.35} r="3.5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
            <circle cx="0" cy={len * 0.7} r="4" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.6" />
            <circle cx="0" cy={len} r="3" fill="#E8C66A" />
          </g>
        );
      })}
    </svg>
  );
}

export function LotusBlossom({ className = 'w-14 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M50 8 C58 22 58 40 50 52 C42 40 42 22 50 8 Z" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1.3" />
      <path d="M50 52 C34 45 25 32 26 18 C36 22 45 34 50 52 Z" fill="#F9FAFB" stroke="#C59B3B" strokeWidth="1.2" />
      <path d="M50 52 C66 45 75 32 74 18 C64 22 55 34 50 52 Z" fill="#F9FAFB" stroke="#C59B3B" strokeWidth="1.2" />
      <path d="M50 54 C28 52 14 42 10 30 C24 31 38 40 50 54 Z" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.1" />
      <path d="M50 54 C72 52 86 42 90 30 C76 31 62 40 50 54 Z" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.1" />
      <circle cx="50" cy="54" r="3" fill="#D4AF37" />
    </svg>
  );
}

export function EventIllustration({ motif }: { motif: 'haldi' | 'pheras' }) {
  if (motif === 'haldi') {
    return (
      <svg viewBox="0 0 180 110" fill="none" className="w-40 h-24 mx-auto" aria-hidden="true">
        {/* Brass Urli Bowl with White Roses & Jasmine */}
        <ellipse cx="90" cy="78" rx="54" ry="16" fill="#D4AF37" fillOpacity="0.22" stroke="#B88928" strokeWidth="1.8" />
        <path d="M40 78 C46 98 134 98 140 78" fill="#C59B3B" fillOpacity="0.32" stroke="#9A6F1C" strokeWidth="1.8" />
        <ellipse cx="90" cy="74" rx="44" ry="10" fill="#ECFDF5" stroke="#065F46" strokeWidth="1" />
        {/* Floating White Roses & Lotus */}
        <circle cx="70" cy="72" r="8" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1" />
        <circle cx="92" cy="70" r="10" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1.1" />
        <circle cx="112" cy="73" r="7.5" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1" />
        <ellipse cx="56" cy="73" rx="8" ry="4" fill="#065F46" opacity="0.8" />
        <ellipse cx="124" cy="74" rx="8" ry="4" fill="#047857" opacity="0.8" />
        {/* Hanging Eucalyptus */}
        <path d="M25 14 Q90 34 155 14" stroke="#065F46" strokeWidth="1.6" />
        <circle cx="60" cy="24" r="4" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="90" cy="27" r="4.5" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="120" cy="24" r="4" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 110" fill="none" className="w-40 h-24 mx-auto" aria-hidden="true">
      {/* Sacred Floral Mandap & Havan */}
      <path d="M36 92 V38 C36 22 65 14 90 14 C115 14 144 22 144 38 V92" stroke="#C59B3B" strokeWidth="2.4" />
      <path d="M44 92 V42 C44 28 70 22 90 22 C110 22 136 28 136 42 V92" stroke="#065F46" strokeWidth="1.4" />
      <line x1="26" y1="92" x2="154" y2="92" stroke="#C59B3B" strokeWidth="2" />
      {/* Sacred Flame */}
      <path d="M90 54 C97 64 98 74 90 80 C82 74 83 64 90 54 Z" fill="#F4DC8B" stroke="#B88928" strokeWidth="1.4" />
      <rect x="76" y="80" width="28" height="10" rx="2" fill="#D4AF37" fillOpacity="0.3" stroke="#9A6F1C" strokeWidth="1.2" />
      {/* Floral Arch Crown */}
      <circle cx="90" cy="15" r="7" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1.1" />
      <circle cx="66" cy="20" r="5" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1" />
      <circle cx="114" cy="20" r="5" fill="#FFFFFF" stroke="#C59B3B" strokeWidth="1" />
    </svg>
  );
}
