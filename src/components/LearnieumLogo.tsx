import React from 'react';

interface LearnieumLogoProps {
  variant?: 'light' | 'dark' | 'color';
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LearnieumLogo: React.FC<LearnieumLogoProps> = ({
  variant = 'color',
  className = '',
  showTagline = true,
  size = 'md',
}) => {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', text: 'text-lg', tagline: 'text-[9px]' },
    md: { icon: 'w-10 h-10', text: 'text-2xl', tagline: 'text-[10px]' },
    lg: { icon: 'w-14 h-14', text: 'text-3xl', tagline: 'text-xs' },
  };

  const textNavyClass = variant === 'light' ? 'text-white' : 'text-[#0B1F4D]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* SVG Emblem matching the brand logo */}
      <div className={`relative flex-shrink-0 ${sizeMap[size].icon}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lrnUblueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E4FBF" />
              <stop offset="60%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="lrnStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F0A93A" />
            </linearGradient>
          </defs>

          {/* Main 'U' outline shape */}
          <path
            d="M45 40 C45 35 68 32 72 40 L72 105 C72 135 88 152 100 152 C112 152 128 135 128 105 L128 75 C128 65 135 52 145 48 C135 70 148 100 148 112 C148 148 126 172 100 172 C74 172 52 148 52 112 L52 40 Z"
            fill="url(#lrnUblueGrad)"
          />

          {/* Left Serif Flare */}
          <path d="M38 38 C38 34 75 34 75 38 L72 44 C60 43 48 43 38 38 Z" fill="#0B1F4D" />

          {/* Central Globe Lines */}
          <g stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.95">
            <circle cx="100" cy="82" r="19" strokeWidth="3.5" />
            <ellipse cx="100" cy="82" rx="9" ry="19" />
            <line x1="81" y1="82" x2="119" y2="82" />
            <line x1="84" y1="73" x2="116" y2="73" />
            <line x1="84" y1="91" x2="116" y2="91" />
          </g>

          {/* Open Book at bottom center */}
          <g fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M82 130 C90 126 97 126 100 129 C103 126 110 126 118 130 L118 142 C110 138 103 138 100 141 C97 138 90 138 82 142 Z" fill="#ffffff" fillOpacity="0.25" />
            <line x1="100" y1="129" x2="100" y2="141" strokeWidth="2.5" />
          </g>

          {/* Rising Human Figure on Right Branch */}
          <g fill="none">
            {/* Head */}
            <circle cx="132" cy="50" r="7.5" fill="#0B1F4D" />
            {/* Body Swoop */}
            <path d="M118 80 C125 65 130 58 138 58 C144 58 148 64 146 75 C142 95 130 115 118 122" stroke="#0B1F4D" strokeWidth="5.5" strokeLinecap="round" />
            {/* Reaching Arm */}
            <path d="M132 54 L146 32" stroke="#0B1F4D" strokeWidth="4.5" strokeLinecap="round" />
          </g>

          {/* Golden Star at top right */}
          <path
            d="M152 18 L155 25 L162 26 L157 31 L158 38 L152 34 L146 38 L147 31 L142 26 L149 25 Z"
            fill="url(#lrnStarGrad)"
            stroke="#D97706"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col leading-none">
        <span className={`font-serif tracking-tight font-bold ${sizeMap[size].text} ${textNavyClass}`}>
          Learnieum
        </span>
        {showTagline && (
          <span className={`font-sans tracking-widest uppercase font-semibold text-[#F0A93A] mt-0.5 ${sizeMap[size].tagline}`}>
            ACADEMY
          </span>
        )}
      </div>
    </div>
  );
};
