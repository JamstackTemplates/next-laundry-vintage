'use client';

import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/** Neutral static output; browser refreshes in the business zone every minute. */
export function OpenBadge({
  hours,
  timeZone,
  className = '',
}: {
  hours: readonly OpeningHours[];
  timeZone?: string;
  className?: string;
}) {
  const zone = timeZone || site.timeZone;
  const [label, setLabel] = useState('See opening hours');

  useEffect(() => {
    if (hours.length === 0) return;
    const update = () => setLabel(openingLabel(hours, zone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, zone]);

  if (hours.length === 0) return null;

  const isOpen = label.startsWith('Open now');

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-ui border border-ink/40 bg-surface px-2.5 py-1 font-mono text-xs text-ink ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${isOpen ? 'bg-primary' : 'bg-copper'}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
