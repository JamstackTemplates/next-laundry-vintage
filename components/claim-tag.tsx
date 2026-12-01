import type { ReactNode } from 'react';
import { formatPrice, formatUnit, type ServiceItem } from '../content/services';

/** Signature buff claim tag with punched grommet, string loop, mono ticket number and stamp. */
export function ClaimTag({
  ticketNo,
  item,
  tiltClass = '',
  heightClass = '',
}: {
  ticketNo: string;
  item: ServiceItem;
  tiltClass?: string;
  heightClass?: string;
}) {
  const paused = !item.available;

  return (
    <article
      className={`relative flex flex-col items-center ${heightClass}`}
    >
      {/* Hanging string from rail */}
      <span
        className="h-6 w-[2px] bg-copper no-print"
        aria-hidden="true"
      />
      <div
        className={`claim-tag claim-tag-sway flex w-full flex-col justify-between px-4 pb-5 pt-7 ${tiltClass} ${
          paused ? 'opacity-70 grayscale-[45%]' : ''
        }`}
      >
        <span
          className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
          aria-hidden="true"
        />

        <div>
          <div className="flex items-center justify-between gap-2 border-b border-ink/25 pb-2">
            <span className="font-mono text-xs text-muted">
              No. {ticketNo}
            </span>
            {paused ? (
              <span className="rubber-stamp">PAUSED</span>
            ) : item.sameDay ? (
              <span className="rubber-stamp">SAME-DAY</span>
            ) : null}
          </div>

          <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-ink">
            {item.name}
          </h3>
        </div>

        <div className="mt-4 border-t border-dashed border-ink/30 pt-3">
          <p className="flex items-baseline gap-1.5">
            {item.priceFrom ? (
              <span className="font-mono text-xs uppercase text-muted">
                from
              </span>
            ) : null}
            <span className="font-display text-2xl text-ink">
              {formatPrice(item.price)}
            </span>
            <span className="font-mono text-xs text-muted">
              {formatUnit(item.unit)}
            </span>
          </p>

          {item.minimum ? (
            <p className="mt-1 font-mono text-xs text-muted">
              Min. {formatPrice(item.minimum)}
            </p>
          ) : null}

          {!item.sameDay && item.turnaround ? (
            <p className="mt-1 font-mono text-xs text-muted">
              Ready in {item.turnaround}
            </p>
          ) : null}

          {item.note ? (
            <p className="mt-2 text-xs italic leading-snug text-muted">
              {item.note}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Simple decorative tag wrapper for custom content (e.g. "Full price list" end-post tag). */
export function HangingTagNote({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`claim-tag relative px-5 pb-5 pt-8 ${className}`}>
      <span
        className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
