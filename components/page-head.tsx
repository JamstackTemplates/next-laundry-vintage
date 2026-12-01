import type { CSSProperties, ReactNode } from 'react';
import { SteamCurlDivider } from './art/dividers';

/** Tiled page head with a scalloped hem, sunburst rays, steam curls, a claim-tag title plate and an optional right-side motif. */
export function PageHead({
  eyebrow,
  title,
  children,
  id,
  motif,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  /** Page-specific vintage SVG motif shown to the right at desktop widths. */
  motif?: ReactNode;
}) {
  return (
    <header
      className="bg-subway-tile edge-hang edge-scallop pb-14 pt-12 sm:pb-18 sm:pt-16"
      style={{ '--edge-fill': 'var(--tile)' } as CSSProperties}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="sunburst [--sun-x:85%] [--sun-y:50%]" />
      </div>
      <div className="wrap relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <SteamCurlDivider className="mb-3 h-8 w-24" />
          <div className="claim-tag inline-block px-6 pb-5 pt-7 sm:px-8">
            <span
              className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
              aria-hidden="true"
            />
            <p className="eyebrow">{eyebrow}</p>
            <h1
              id={id}
              className="mt-1.5 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.08] text-ink"
            >
              {title}
            </h1>
          </div>
          {children ? (
            <div className="mt-5 max-w-(--measure) text-lg leading-relaxed text-ink/90">
              {children}
            </div>
          ) : null}
        </div>
        {motif ? (
          <div className="hidden justify-self-end md:block" aria-hidden="true">
            {motif}
          </div>
        ) : null}
      </div>
    </header>
  );
}
