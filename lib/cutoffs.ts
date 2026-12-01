import { DAYS, type Day, type OpeningHours } from './hours.ts';
import { validateCutoffs, type SameDayCutoff } from '../content/cutoffs.ts';

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

/** Formats 24-hour HH:MM into traditional 12-hour clock text like "9:30 a.m." or "5:30 p.m.". */
export function formatClock12(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'p.m.' : 'a.m.';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr} ${period}`;
}

export type CutoffState = 'open' | 'passed' | 'closed' | 'none' | 'neutral';

export interface CutoffStatus {
  state: CutoffState;
  todayDay: Day | null;
  label: string;
  todayCutoff: SameDayCutoff | null;
  nextCutoff: SameDayCutoff | null;
}

/**
 * Computes today's same-day cutoff status in the business time zone.
 * Static/server rendering should never call this for live status; pass it from a client component.
 */
export function cutoffStatus(
  cutoffs: readonly SameDayCutoff[],
  hours: readonly OpeningHours[],
  timeZone: string,
  now = new Date(),
): CutoffStatus {
  if (cutoffs.length === 0) {
    return {
      state: 'none',
      todayDay: null,
      label: 'Same-day service is not offered at the moment.',
      todayCutoff: null,
      nextCutoff: null,
    };
  }
  validateCutoffs(cutoffs, hours);
  if (!timeZone) {
    return {
      state: 'neutral',
      todayDay: null,
      label: 'See same-day cutoff times below.',
      todayCutoff: null,
      nextCutoff: null,
    };
  }

  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now);
  } catch {
    return {
      state: 'neutral',
      todayDay: null,
      label: 'See same-day cutoff times below.',
      todayCutoff: null,
      nextCutoff: null,
    };
  }

  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const todayIndex = DAYS.indexOf(part('weekday') as Day);
  if (todayIndex < 0) {
    return {
      state: 'neutral',
      todayDay: null,
      label: 'See same-day cutoff times below.',
      todayCutoff: null,
      nextCutoff: null,
    };
  }

  const todayDay = DAYS[todayIndex];
  const currentMinutes = (Number(part('hour')) % 24) * 60 + Number(part('minute'));
  const todayCutoff = cutoffs.find((c) => c.day === todayDay) ?? null;
  const todayHours = hours.find((h) => h.day === todayDay);
  const isClosedToday = !todayHours?.opens || !todayHours?.closes;

  if (todayCutoff && currentMinutes < toMinutes(todayCutoff.dropOffBy)) {
    return {
      state: 'open',
      todayDay,
      label: `Same-day open — drop off by ${formatClock12(todayCutoff.dropOffBy)}, ready from ${formatClock12(todayCutoff.readyFrom)}`,
      todayCutoff,
      nextCutoff: todayCutoff,
    };
  }

  let nextCutoff: SameDayCutoff | null = null;
  for (let offset = 1; offset <= 7; offset++) {
    const day = DAYS[(todayIndex + offset) % 7];
    const match = cutoffs.find((c) => c.day === day);
    if (match) {
      nextCutoff = match;
      break;
    }
  }

  if (isClosedToday) {
    return {
      state: 'closed',
      todayDay,
      label: nextCutoff
        ? `Closed today — next same-day: ${nextCutoff.day} by ${formatClock12(nextCutoff.dropOffBy)}`
        : 'Closed today.',
      todayCutoff: null,
      nextCutoff,
    };
  }

  if (!todayCutoff) {
    return {
      state: 'closed',
      todayDay,
      label: nextCutoff
        ? `No same-day today — next same-day: ${nextCutoff.day} by ${formatClock12(nextCutoff.dropOffBy)}`
        : 'No same-day service today.',
      todayCutoff: null,
      nextCutoff,
    };
  }

  return {
    state: 'passed',
    todayDay,
    label: nextCutoff
      ? `Today’s cutoff has passed — next same-day: ${nextCutoff.day} by ${formatClock12(nextCutoff.dropOffBy)}`
      : 'Today’s cutoff has passed.',
    todayCutoff,
    nextCutoff,
  };
}

export interface CutoffSummaryGroup {
  daysLabel: string;
  dropOffBy: string;
  readyFrom: string;
}

const SHORT_DAY: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

/** Groups consecutive weekdays with identical cutoff times for static/neutral summaries. */
export function groupCutoffs(cutoffs: readonly SameDayCutoff[]): CutoffSummaryGroup[] {
  const ordered = DAYS.map((day) => cutoffs.find((c) => c.day === day)).filter(
    (entry): entry is SameDayCutoff => Boolean(entry),
  );
  const groups: { days: Day[]; dropOffBy: string; readyFrom: string }[] = [];
  for (const entry of ordered) {
    const prev = groups[groups.length - 1];
    const prevIdx = prev ? DAYS.indexOf(prev.days[prev.days.length - 1]) : -2;
    const currIdx = DAYS.indexOf(entry.day);
    if (
      prev &&
      currIdx === prevIdx + 1 &&
      prev.dropOffBy === entry.dropOffBy &&
      prev.readyFrom === entry.readyFrom
    ) {
      prev.days.push(entry.day);
    } else {
      groups.push({ days: [entry.day], dropOffBy: entry.dropOffBy, readyFrom: entry.readyFrom });
    }
  }
  return groups.map((g) => ({
    daysLabel:
      g.days.length === 1
        ? SHORT_DAY[g.days[0]]
        : `${SHORT_DAY[g.days[0]]}–${SHORT_DAY[g.days[g.days.length - 1]]}`,
    dropOffBy: g.dropOffBy,
    readyFrom: g.readyFrom,
  }));
}

/** Groups consecutive weekdays with identical opening hours for compact summaries. */
export function groupOpeningHours(
  hours: readonly OpeningHours[],
): { daysLabel: string; hoursLabel: string }[] {
  const groups: { days: Day[]; opens?: string; closes?: string }[] = [];
  for (const day of DAYS) {
    const entry = hours.find((h) => h.day === day);
    if (!entry) continue;
    const prev = groups[groups.length - 1];
    if (prev && prev.opens === entry.opens && prev.closes === entry.closes) {
      prev.days.push(day);
    } else {
      groups.push({ days: [day], opens: entry.opens, closes: entry.closes });
    }
  }
  return groups.map((g) => ({
    daysLabel:
      g.days.length === 1
        ? g.days[0]
        : `${g.days[0]}–${g.days[g.days.length - 1]}`,
    hoursLabel:
      g.opens && g.closes
        ? `${formatClock12(g.opens)}–${formatClock12(g.closes)}`
        : 'Closed',
  }));
}
