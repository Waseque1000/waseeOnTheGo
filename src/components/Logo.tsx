import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', showSubtitle = true, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      {/* Brand Icon Badge */}
      <div
        className={`${iconSize} rounded-2xl bg-gradient-to-br from-[#d86a45] via-[var(--primary)] to-[#8f371c] text-white flex items-center justify-center shadow-md shadow-[var(--primary)]/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-[var(--primary)]/30 relative overflow-hidden shrink-0`}
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1"
        >
          {/* Compass Ring Accent */}
          <circle cx="256" cy="256" r="215" stroke="rgba(255,255,255,0.25)" strokeWidth="8" strokeDasharray="14 16" />
          
          {/* Cardinal markers */}
          <line x1="256" y1="50" x2="256" y2="76" stroke="#ffd59e" strokeWidth="12" strokeLinecap="round" />
          <line x1="256" y1="436" x2="256" y2="462" stroke="rgba(255,255,255,0.5)" strokeWidth="10" strokeLinecap="round" />
          <line x1="50" y1="256" x2="76" y2="256" stroke="rgba(255,255,255,0.5)" strokeWidth="10" strokeLinecap="round" />
          <line x1="436" y1="256" x2="462" y2="256" stroke="rgba(255,255,255,0.5)" strokeWidth="10" strokeLinecap="round" />

          {/* North Star */}
          <path d="M 256 86 L 261 106 L 281 111 L 261 116 L 256 136 L 251 116 L 231 111 L 251 106 Z" fill="#ffd59e" />

          {/* Iconic W Monogram (Twin Expedition Peaks) */}
          <path
            d="M 116 172 L 184 366 L 256 228 L 328 366 L 396 172 L 348 172 L 302 302 L 256 202 L 210 302 L 164 172 Z"
            fill="#ffffff"
          />

          {/* Journey Trail Arc */}
          <path
            d="M 144 398 Q 256 434 368 398"
            stroke="#ffd59e"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col">
        <span className={`font-serif ${textSize} font-bold leading-tight tracking-tight text-[var(--on-surface)]`}>
          Wasee<span className="text-[var(--primary)] font-sans font-extrabold tracking-normal">OnTheGo</span>
        </span>
        {showSubtitle && (
          <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[var(--outline)] group-hover:text-[var(--primary)] transition-colors">
            Expeditions & Field Guides
          </span>
        )}
      </div>
    </Link>
  );
}

