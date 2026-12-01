import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function HangerIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M12 7a2 2 0 1 0-2-2" />
      <path d="M12 7v2.5L4 16a1.5 1.5 0 0 0 1 2.7h14a1.5 1.5 0 0 0 1-2.7l-8-6.5Z" />
    </svg>
  );
}

export function FoldedShirtIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <rect x="4" y="5" width="16" height="14" rx="1.5" />
      <path d="M8 5l4 4 4-4" />
      <line x1="12" y1="9" x2="12" y2="19" />
      <circle cx="12" cy="13" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="12" cy="16" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ScaleIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <circle cx="12" cy="8" r="4" />
      <line x1="12" y1="8" x2="14" y2="6.5" />
      <line x1="12" y1="12" x2="12" y2="16" />
      <path d="M6 16h12l-1.5 4h-9Z" />
    </svg>
  );
}

export function DuvetIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <rect x="3" y="7" width="18" height="4" rx="1.5" />
      <rect x="4" y="11" width="16" height="4" rx="1.5" />
      <rect x="5" y="15" width="14" height="4" rx="1.5" />
    </svg>
  );
}

export function NeedleIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M19 5L5 19" />
      <circle cx="16.5" cy="7.5" r="1.2" />
      <path d="M16 8c3 2 4 6 1 9s-7 2-9-1" />
    </svg>
  );
}

export function ClockIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function TrikeIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <circle cx="6.5" cy="17.5" r="3" />
      <circle cx="17.5" cy="17.5" r="3" />
      <path d="M6.5 17.5L10 11h5" />
      <rect x="13" y="8" width="7" height="5" rx="1" />
      <path d="M8 8h3" />
    </svg>
  );
}

export function PinIcon({ className = 'h-5 w-5', ...rest }: IconProps) {
  return (
    <svg {...baseProps} className={className} {...rest}>
      <path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  );
}
