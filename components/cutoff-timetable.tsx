'use client';

import { useEffect, useState } from 'react';
import type { SameDayCutoff } from '../content/cutoffs';
import { DAYS, type Day, type OpeningHours } from '../lib/hours';
import { cutoffStatus, formatClock12 } from '../lib/cutoffs';

/**
 * Railway-departure-style cutoff board in Xanh Mono with oversized Bevan numerals
 * highlighting today's row once mounted in the browser.
 */
export function CutoffTimetable({
  cutoffs,
  hours,
  timeZone,
}: {
  cutoffs: readonly SameDayCutoff[];
  hours: readonly OpeningHours[];
  timeZone: string;
}) {
  const [todayDay, setTodayDay] = useState<Day | null>(null);

  useEffect(() => {
    if (cutoffs.length === 0) return;
    const update = () => {
      const status = cutoffStatus(cutoffs, hours, timeZone);
      setTodayDay(status.todayDay);
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [cutoffs, hours, timeZone]);

  if (cutoffs.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-ui border-2 border-copper/70 bg-bluing-well p-4 sm:p-6">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-copper/60 font-mono text-xs uppercase tracking-widest text-on-bluing-muted">
            <th scope="col" className="pb-3 pr-4 font-normal">
              Day
            </th>
            <th scope="col" className="pb-3 pr-4 font-normal">
              Drop off by
            </th>
            <th scope="col" className="pb-3 font-normal">
              Ready from
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-on-bluing/15">
          {DAYS.map((day) => {
            const entry = cutoffs.find((c) => c.day === day);
            const isToday = todayDay === day;
            return (
              <tr
                key={day}
                className={
                  isToday
                    ? 'bg-tag/15 text-on-bluing'
                    : 'text-on-bluing/90'
                }
              >
                <th
                  scope="row"
                  className="py-3 pr-4 font-mono text-sm font-normal"
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{day}</span>
                    {isToday ? (
                      <span className="rounded-xs border border-copper bg-copper px-1.5 py-0.5 text-[0.65rem] uppercase tracking-wider text-on-primary">
                        Today
                      </span>
                    ) : null}
                  </span>
                </th>
                <td className="py-3 pr-4">
                  {entry ? (
                    <span
                      className={
                        isToday
                          ? 'font-display text-xl text-tag sm:text-2xl'
                          : 'font-mono text-sm sm:text-base'
                      }
                    >
                      {formatClock12(entry.dropOffBy)}
                    </span>
                  ) : (
                    <span className="font-mono text-xs uppercase tracking-wider text-on-bluing-muted">
                      No same-day
                    </span>
                  )}
                </td>
                <td className="py-3">
                  {entry ? (
                    <span
                      className={
                        isToday
                          ? 'font-display text-xl text-tag sm:text-2xl'
                          : 'font-mono text-sm sm:text-base'
                      }
                    >
                      {formatClock12(entry.readyFrom)}
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-on-bluing-muted">
                      —
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
