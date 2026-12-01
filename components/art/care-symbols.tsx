import type { SVGProps } from 'react';
import type { CareSymbolId } from '../../content/care';

/**
 * Ten inline SVG garment care symbols drawn in the 2px ink outline house style.
 * Exported IDs allow tests to verify every content symbol has a matching illustration.
 */
export const CARE_SYMBOL_SVG_IDS: readonly CareSymbolId[] = [
  'wash-30',
  'hand-wash',
  'do-not-wash',
  'no-bleach',
  'tumble-low',
  'line-dry',
  'iron-medium',
  'do-not-iron',
  'dry-clean',
  'do-not-dry-clean',
];

type Props = SVGProps<SVGSVGElement> & {
  id: CareSymbolId;
};

export function CareSymbolIcon({ id, className = 'h-10 w-10', ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {id === 'wash-30' && (
        <>
          <path d="M7 17 L12 37 H36 L41 17" />
          <path d="M9.5 22 Q15 18 20.5 22 T31.5 22 T38.5 22" />
          <circle cx="24" cy="30" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
      {id === 'hand-wash' && (
        <>
          <path d="M7 19 L12 37 H36 L41 19" />
          <path d="M9.5 24 Q14 21 18.5 24" />
          <path d="M31.5 24 Q35 21 38.5 24" />
          <path d="M21 10 V27 C21 29 23 30.5 25 30.5 C27.5 30.5 29.5 28.5 29.5 26 V16" />
          <path d="M24 12 V23 M27 13 V23 M18.5 16 V25" />
        </>
      )}
      {id === 'do-not-wash' && (
        <>
          <path d="M7 17 L12 37 H36 L41 17" />
          <path d="M9.5 22 Q15 18 20.5 22 T31.5 22 T38.5 22" />
          <line x1="8" y1="11" x2="40" y2="41" stroke="var(--stamp)" strokeWidth="2.6" />
          <line x1="40" y1="11" x2="8" y2="41" stroke="var(--stamp)" strokeWidth="2.6" />
        </>
      )}
      {id === 'no-bleach' && (
        <>
          <polygon points="24,10 40,37 8,37" />
          <line x1="9" y1="12" x2="39" y2="40" stroke="var(--stamp)" strokeWidth="2.6" />
          <line x1="39" y1="12" x2="9" y2="40" stroke="var(--stamp)" strokeWidth="2.6" />
        </>
      )}
      {id === 'tumble-low' && (
        <>
          <rect x="9" y="9" width="30" height="30" rx="2" />
          <circle cx="24" cy="24" r="11" />
          <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
      {id === 'line-dry' && (
        <>
          <rect x="9" y="9" width="30" height="30" rx="2" />
          <path d="M9 14 Q24 26 39 14" />
        </>
      )}
      {id === 'iron-medium' && (
        <>
          <path d="M12 18 H31 C35 18 38 22 39 34 H9 C10 26 15 24 22 24 H37" />
          <circle cx="21" cy="29.5" r="1.9" fill="currentColor" stroke="none" />
          <circle cx="28" cy="29.5" r="1.9" fill="currentColor" stroke="none" />
        </>
      )}
      {id === 'do-not-iron' && (
        <>
          <path d="M12 18 H31 C35 18 38 22 39 34 H9 C10 26 15 24 22 24 H37" />
          <line x1="9" y1="12" x2="39" y2="40" stroke="var(--stamp)" strokeWidth="2.6" />
          <line x1="39" y1="12" x2="9" y2="40" stroke="var(--stamp)" strokeWidth="2.6" />
        </>
      )}
      {id === 'dry-clean' && (
        <>
          <circle cx="24" cy="24" r="15" />
          <path d="M20 32 V16 H26 C29 16 31 18 31 20.5 C31 23 29 25 26 25 H20" />
        </>
      )}
      {id === 'do-not-dry-clean' && (
        <>
          <circle cx="24" cy="24" r="15" />
          <line x1="9" y1="9" x2="39" y2="39" stroke="var(--stamp)" strokeWidth="2.6" />
          <line x1="39" y1="9" x2="9" y2="39" stroke="var(--stamp)" strokeWidth="2.6" />
        </>
      )}
    </svg>
  );
}
