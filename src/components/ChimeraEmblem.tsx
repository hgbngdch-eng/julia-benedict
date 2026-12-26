import React from 'react';

interface ChimeraEmblemProps {
  className?: string;
  variant?: 'badge' | 'crest';
}

export const ChimeraEmblem: React.FC<ChimeraEmblemProps> = ({
  className = 'w-6 h-6',
  variant = 'badge',
}) => {
  const isCrest = variant === 'crest';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Símbolo da Quimera"
    >
      <defs>
        <linearGradient id="chimera-grad" x1="16" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <radialGradient id="chimera-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>

      {isCrest && <circle cx="60" cy="60" r="56" fill="url(#chimera-glow)" />}

      {/* Hexagonal Sovereign Shield */}
      <path
        d="M60 7L105 29V66C105 88 85 104 60 113C35 104 15 88 15 66V29L60 7Z"
        fill={isCrest ? '#09090b' : 'none'}
        stroke={isCrest ? 'url(#chimera-grad)' : 'currentColor'}
        strokeWidth={isCrest ? '3' : '5'}
        strokeLinejoin="round"
      />

      {/* Sweeping Chimera Dragon Wings */}
      <path
        d="M22 44L41 36L46 53L28 57L22 44Z"
        fill={isCrest ? '#10b981' : 'currentColor'}
        fillOpacity={isCrest ? '0.28' : '0.35'}
      />
      <path
        d="M98 44L79 36L74 53L92 57L98 44Z"
        fill={isCrest ? '#22d3ee' : 'currentColor'}
        fillOpacity={isCrest ? '0.28' : '0.35'}
      />

      {/* Crowned Horned Chimera Head & Mane */}
      <path
        d="M42 22L49 36L60 28L71 36L78 22L84 40L75 56L79 68L60 82L41 68L45 56L36 40L42 22Z"
        stroke={isCrest ? 'url(#chimera-grad)' : 'currentColor'}
        strokeWidth={isCrest ? '3.2' : '4.5'}
        strokeLinejoin="round"
        fill={isCrest ? '#0f172a' : 'none'}
      />

      {/* Chimera Eyes */}
      <path
        d="M47 49L55 52L49 56Z"
        fill={isCrest ? '#34d399' : 'currentColor'}
      />
      <path
        d="M73 49L65 52L71 56Z"
        fill={isCrest ? '#22d3ee' : 'currentColor'}
      />

      {/* Central Core Nose / Fang Geometry */}
      <path
        d="M60 56L65 65L60 72L55 65L60 56Z"
        fill={isCrest ? 'url(#chimera-grad)' : 'currentColor'}
      />

      {/* Coiled Serpent Tail Crest at Base */}
      <path
        d="M36 82C43 92 52 96 60 96C68 96 77 92 84 82"
        stroke={isCrest ? 'url(#chimera-grad)' : 'currentColor'}
        strokeWidth={isCrest ? '3' : '4.2'}
        strokeLinecap="round"
      />
      <circle cx="86" cy="80" r={isCrest ? '3.5' : '4.5'} fill={isCrest ? '#34d399' : 'currentColor'} />
    </svg>
  );
};
