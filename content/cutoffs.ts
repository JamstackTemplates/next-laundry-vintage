import { DAYS, type Day, type OpeningHours } from '../lib/hours.ts';
import { openingHours } from './business.ts';

export interface SameDayCutoff {
  /** Day of the week with same-day counter service. Omit days without same-day service. */
  day: Day;
  /** Latest local HH:MM drop-off time to qualify for same-day service. */
  dropOffBy: string;
  /** Earliest local HH:MM pickup time the same day. */
  readyFrom: string;
}

const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

/** Keeps only cutoffs whose day is open and whose window sits inside opening hours. */
export function cutoffsForHours(
  cutoffs: readonly SameDayCutoff[],
  hours: readonly OpeningHours[],
): SameDayCutoff[] {
  return cutoffs.filter((entry) => {
    const dayHours = hours.find((h) => h.day === entry.day);
    if (!dayHours?.opens || !dayHours.closes) return false;
    const openMin = toMinutes(dayHours.opens);
    const closeMin = toMinutes(dayHours.closes);
    const dropMin = toMinutes(entry.dropOffBy);
    const readyMin = toMinutes(entry.readyFrom);
    return dropMin > openMin && readyMin > dropMin && readyMin < closeMin;
  });
}

/**
 * Same-day counter service cutoffs.
 * Edit a day's dropOffBy or readyFrom here to update the hero stub, timetable board and footer.
 * Remove an entry to turn off same-day service for that day.
 */
const defaultSameDayCutoffs: SameDayCutoff[] = [
  { day: 'Monday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Tuesday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Wednesday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Thursday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Friday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Saturday', dropOffBy: '08:30', readyFrom: '13:00' },
];

export const sameDayCutoffs: SameDayCutoff[] = cutoffsForHours(defaultSameDayCutoffs, openingHours);

export function validateCutoffs(
  cutoffs: readonly SameDayCutoff[],
  hours: readonly OpeningHours[],
): void {
  const seen = new Set<Day>();
  for (const entry of cutoffs) {
    if (!DAYS.includes(entry.day)) {
      throw new Error(`cutoffs: unknown day "${String(entry.day)}"`);
    }
    if (seen.has(entry.day)) {
      throw new Error(`cutoffs: ${entry.day} appears more than once`);
    }
    seen.add(entry.day);
    if (!CLOCK.test(entry.dropOffBy) || !CLOCK.test(entry.readyFrom)) {
      throw new Error(`cutoffs: ${entry.day} must use HH:MM times`);
    }
    const dayHours = hours.find((h) => h.day === entry.day);
    if (!dayHours || !dayHours.opens || !dayHours.closes) {
      throw new Error(`cutoffs: ${entry.day} has a same-day cutoff on a closed day`);
    }
    const openMin = toMinutes(dayHours.opens);
    const closeMin = toMinutes(dayHours.closes);
    const dropMin = toMinutes(entry.dropOffBy);
    const readyMin = toMinutes(entry.readyFrom);
    if (dropMin <= openMin) {
      throw new Error(`cutoffs: ${entry.day} dropOffBy (${entry.dropOffBy}) must be after opening (${dayHours.opens})`);
    }
    if (readyMin <= dropMin) {
      throw new Error(`cutoffs: ${entry.day} readyFrom (${entry.readyFrom}) must be after dropOffBy (${entry.dropOffBy})`);
    }
    if (dropMin >= closeMin || readyMin >= closeMin) {
      throw new Error(`cutoffs: ${entry.day} times must be before closing (${dayHours.closes})`);
    }
  }
}
