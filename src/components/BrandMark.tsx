import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Original geometric meridian emblem for UN CONGRESS.
 * Intentionally distinct from official United Nations emblems.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="18" cy="18" rx="7.5" ry="16" stroke="currentColor" strokeWidth="1.2" />
    <line x1="2" y1="18" x2="34" y2="18" stroke="currentColor" strokeWidth="1.2" />
    <line x1="5" y1="10.5" x2="31" y2="10.5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
    <line x1="5" y1="25.5" x2="31" y2="25.5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
    <circle cx="18" cy="18" r="2.75" fill="#C99A2E" />
  </svg>
);

interface FlagEmblemProps {
  colors: [string, string, string];
  layout: 'horizontal' | 'vertical' | 'cross' | 'circle';
  label: string;
  className?: string;
}

export const FlagEmblem: React.FC<FlagEmblemProps> = ({
  colors,
  layout,
  label,
  className = 'w-6 h-4',
}) => (
  <svg
    viewBox="0 0 24 16"
    className={`${className} rounded-[2px] border border-slate-300/70 shrink-0`}
    role="img"
    aria-label={`${label} flag`}
  >
    {layout === 'horizontal' && (
      <>
        <rect x="0" y="0" width="24" height="5.34" fill={colors[0]} />
        <rect x="0" y="5.33" width="24" height="5.34" fill={colors[1]} />
        <rect x="0" y="10.66" width="24" height="5.34" fill={colors[2]} />
      </>
    )}
    {layout === 'vertical' && (
      <>
        <rect x="0" y="0" width="8" height="16" fill={colors[0]} />
        <rect x="8" y="0" width="8" height="16" fill={colors[1]} />
        <rect x="16" y="0" width="8" height="16" fill={colors[2]} />
      </>
    )}
    {layout === 'cross' && (
      <>
        <rect x="0" y="0" width="24" height="16" fill={colors[0]} />
        <rect x="9.5" y="0" width="5" height="16" fill={colors[1]} />
        <rect x="0" y="5.5" width="24" height="5" fill={colors[1]} />
        <rect x="10.5" y="0" width="3" height="16" fill={colors[2]} />
        <rect x="0" y="6.5" width="24" height="3" fill={colors[2]} />
      </>
    )}
    {layout === 'circle' && (
      <>
        <rect x="0" y="0" width="24" height="16" fill={colors[0]} />
        <circle cx="12" cy="8" r="4.2" fill={colors[1]} />
        <circle cx="12" cy="8" r="1.5" fill={colors[2]} />
      </>
    )}
  </svg>
);
