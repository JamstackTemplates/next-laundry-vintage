'use client';

import { useEffect, useState } from 'react';
import type { SameDayCutoff } from '../content/cutoffs';
import type { OpeningHours } from '../lib/hours';
import { cutoffStatus, formatClock12, groupCutoffs, type CutoffStatus } from '../lib/cutoffs';
import { OpenBadge } from './open-badge';

/**
 * Tear-off same-day cutoff stub.
 * - Empty cutoffs: renders nothing.
 * - Static/no-JS: shows neutral grouped weekday/Saturday cutoffs.
 * - Browser: computes live status in the business time zone and refreshes every minute.
 */
export function CutoffStub({
  cutoffs,
  hours,
  timeZone,
  compact = false,
  className = '',
}: {
  cutoffs: readonly SameDayCutoff[];
  hours: readonly OpeningHours[];
  timeZone: string;
  compact?: boolean;
  className?: string;
}) {
  const [live, setLive] = useState<CutoffStatus | null>(null);

  useEffect(() => {
    if (cutoffs.length === 0) return;
    const update = () => setLive(cutoffStatus(cutoffs, hours, timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [cutoffs, hours, timeZone]);

  if (cutoffs.length === 0) return null;

  const groups = groupCutoffs(cutoffs);

  return (
    <div
      className={`ticket-stub p-4 sm:p-5 ${className}`}
      aria-label="Same-day service cutoff"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <span className="font-mono text-xs uppercase tracking-widest text-copper">
          Same-day ticket stub
        </span>
        {!compact ? <OpenBadge hours={hours} timeZone={timeZone} /> : null}
      </div>

      <div className="ticket-stub-perf pt-3">
        {live && live.state === 'open' && live.todayCutoff ? (
          <div>
            <div className="flex items-center gap-2">
              <span className="rubber-stamp">SAME-DAY</span>
              <span className="font-mono text-xs text-muted">
                {live.todayDay}
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-ink">{live.label}</p>
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-ink/20 pt-2.5 font-mono">
              <div>
                <span className="block text-[0.7rem] uppercase tracking-wider text-muted">
                  Drop off by
                </span>
                <span className="font-display text-lg text-ink">
                  {formatClock12(live.todayCutoff.dropOffBy)}
                </span>
              </div>
              <div>
                <span className="block text-[0.7rem] uppercase tracking-wider text-muted">
                  Ready from
                </span>
                <span className="font-display text-lg text-ink">
                  {formatClock12(live.todayCutoff.readyFrom)}
                </span>
              </div>
            </div>
          </div>
        ) : live && (live.state === 'passed' || live.state === 'closed') ? (
          <div>
            <p className="text-sm font-semibold text-ink">{live.label}</p>
            {live.nextCutoff ? (
              <div className="mt-2.5 grid grid-cols-2 gap-3 border-t border-ink/20 pt-2.5 font-mono">
                <div>
                  <span className="block text-[0.7rem] uppercase tracking-wider text-muted">
                    Next drop-off ({live.nextCutoff.day})
                  </span>
                  <span className="font-display text-base text-ink">
                    {formatClock12(live.nextCutoff.dropOffBy)}
                  </span>
                </div>
                <div>
                  <span className="block text-[0.7rem] uppercase tracking-wider text-muted">
                    Ready from
                  </span>
                  <span className="font-display text-base text-ink">
                    {formatClock12(live.nextCutoff.readyFrom)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <ul className="space-y-1.5 font-mono text-xs sm:text-sm text-ink">
            {groups.map((g) => (
              <li key={g.daysLabel} className="flex flex-wrap justify-between gap-x-3">
                <span className="font-bold">{g.daysLabel}</span>
                <span>
                  Drop off by {formatClock12(g.dropOffBy)} · Ready {formatClock12(g.readyFrom)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
