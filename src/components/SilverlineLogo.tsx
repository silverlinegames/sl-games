import React from 'react';

interface SilverlineLogoProps {
  compact?: boolean;
}

export const SilverlineLogo: React.FC<SilverlineLogoProps> = ({ compact = false }) => {
  return (
    <div className={`slg-logo ${compact ? 'is-compact' : ''}`}>
      <svg
        className="slg-logo-mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="slg-blade-top" x1="10" y1="12" x2="50" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="slg-blade-bot" x1="14" y1="34" x2="54" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="13"
          fill="#0B0E15"
          stroke="rgba(226, 232, 240, 0.2)"
          strokeWidth="2"
        />
        <path d="M46 14H23L12 28H35L46 14Z" fill="url(#slg-blade-top)" />
        <path d="M18 50H41L52 36H29L18 50Z" fill="url(#slg-blade-bot)" />
        <path
          d="M11 41L53 23"
          stroke="var(--accent, #f59e0b)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="52" cy="23" r="2.8" fill="#FFFFFF" />
      </svg>

      <div className="slg-wordmark">
        <span className="slg-title">
          silver<span className="slg-line">line</span>
          <span className="slg-games">games</span>
        </span>
        {!compact && <span className="slg-sub">3D NATIVE ARCADE</span>}
      </div>
    </div>
  );
};
