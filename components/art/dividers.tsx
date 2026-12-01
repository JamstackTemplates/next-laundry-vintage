import type { SVGProps } from 'react';

/** Small decorative claim-tag emblem for the wordmark. Contains no letters. */
export function ClaimTagMark({ className = 'h-8 w-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Looped string */}
      <path
        d="M18 14 C18 4, 28 3, 27 9 C26 13, 18 11, 18 14"
        stroke="var(--copper)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Square buff claim tag body */}
      <rect
        x="4"
        y="11"
        width="28"
        height="33"
        rx="2"
        fill="var(--tag)"
        stroke="var(--ink)"
        strokeWidth="2.2"
      />
      {/* Punched grommet */}
      <circle cx="18" cy="18.5" r="5.2" fill="var(--tag-edge)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="18" cy="18.5" r="2.6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
      {/* Abstract ticket rule marks (never letters) */}
      <line x1="10" y1="28.5" x2="26" y2="28.5" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="34.5" x2="21" y2="34.5" stroke="var(--stamp)" strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="39.5" x2="17" y2="39.5" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Full-width gently sagging clothesline with wooden end posts, wooden pegs,
 * a hanging striped sock and a pressed handkerchief.
 */
export function ClotheslineDivider({
  className = 'w-full block',
  variant = 'full',
}: {
  className?: string;
  variant?: 'full' | 'footer';
}) {
  const strokeColor = variant === 'footer' ? 'var(--on-bluing-muted)' : 'var(--ink)';
  const postFill = variant === 'footer' ? 'var(--copper)' : 'var(--tag)';
  return (
    <div className="w-full overflow-hidden no-print" aria-hidden="true">
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        fill="none"
        className={`h-14 sm:h-16 ${className}`}
      >
        {/* Left & right wooden posts */}
        <rect x="8" y="8" width="12" height="56" rx="2" fill={postFill} stroke={strokeColor} strokeWidth="2" />
        <rect x="1180" y="8" width="12" height="56" rx="2" fill={postFill} stroke={strokeColor} strokeWidth="2" />
        {/* Sagging clothesline */}
        <path
          d="M20 20 Q300 42 600 32 T1180 20"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Wooden peg 1 & handkerchief */}
        <g transform="translate(230, 29)">
          <rect x="-4" y="-9" width="8" height="16" rx="1.5" fill="var(--copper)" stroke={strokeColor} strokeWidth="1.8" />
          <path
            d="M-18 4 L18 2 L24 32 L-14 35 Z"
            fill="var(--surface)"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M-11 10 L13 8.5 M-9 26 L16 24" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="3 3" />
        </g>
        {/* Wooden peg 2 & striped sock */}
        <g transform="translate(910, 27)">
          <rect x="-4" y="-9" width="8" height="16" rx="1.5" fill="var(--copper)" stroke={strokeColor} strokeWidth="1.8" />
          <path
            d="M-8 3 H8 V22 C8 28 16 30 22 31 C25 32 25 37 20 38 C12 39 2 37 -4 32 C-7 29 -8 25 -8 20 Z"
            fill="var(--tag)"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="-7" y1="10" x2="7" y2="10" stroke="var(--stamp)" strokeWidth="2.2" />
          <line x1="-7" y1="15" x2="7" y2="15" stroke="var(--primary)" strokeWidth="2.2" />
        </g>
        {/* Spare peg near center */}
        <rect x="596" y="22" width="8" height="16" rx="1.5" fill="var(--copper)" stroke={strokeColor} strokeWidth="1.8" />
      </svg>
    </div>
  );
}

/** Three rising steam curls used at the top of bluing bands and page heads. */
export function SteamCurlDivider({
  className = 'h-10 w-32',
  tone = 'copper',
}: {
  className?: string;
  tone?: 'copper' | 'light';
}) {
  const stroke = tone === 'light' ? 'var(--on-bluing-muted)' : 'var(--copper)';
  return (
    <svg
      viewBox="0 0 140 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M28 40 C22 30, 36 22, 29 12 C25 7, 31 3, 35 5"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M70 42 C60 30, 82 22, 71 10 C67 5, 73 2, 77 4"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M112 40 C106 30, 120 22, 113 12 C109 7, 115 3, 119 5"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Horizontal copper boiler pipe with elbow bracket and pressure gauge. */
export function CopperPipeBand({ className = 'w-full h-14' }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 56"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Main copper steam pipe */}
      <rect x="0" y="24" width="1200" height="11" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="0" y1="27.5" x2="1200" y2="27.5" stroke="var(--surface)" strokeWidth="1.5" opacity="0.45" />
      {/* Pipe collars */}
      {[160, 460, 780, 1060].map((x) => (
        <rect key={x} x={x} y="21" width="14" height="17" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" />
      ))}
      {/* Pressure gauge on the right */}
      <g transform="translate(920, 0)">
        <rect x="-5" y="16" width="10" height="10" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="0" cy="14" r="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="0" cy="14" r="9" stroke="var(--copper)" strokeWidth="1.2" />
        <line x1="0" y1="14" x2="5.5" y2="9" stroke="var(--stamp)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="0" cy="14" r="2" fill="var(--ink)" />
      </g>
    </svg>
  );
}
