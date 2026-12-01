import { DAYS, type Day } from '../lib/hours.ts';

export interface DeliveryZone {
  /** Unique lowercase URL-safe identifier. */
  id: string;
  /** Short zone name shown on the route station tag and structured data. */
  name: string;
  /** Neighbourhoods served in this zone, rendered as a list. */
  neighbourhoods: string[];
  /** Days of the week the cargo trike runs this zone. */
  days: Day[];
  /** Round-trip pickup & delivery fee in USD (0 for free). */
  fee: number;
  /** Order total in USD above which delivery is free, or null when already free or not applicable. */
  freeOver: number | null;
}

export interface PickupWindow {
  /** Unique lowercase URL-safe identifier. */
  id: string;
  /** Display name for the round. */
  label: string;
  /** Start time in 24-hour HH:MM. */
  start: string;
  /** End time in 24-hour HH:MM (must be after start, no crossing midnight). */
  end: string;
  /** Days of the week this window runs. */
  days: Day[];
}

export const deliveryInfo = {
  /** Standard turnaround text for pickup and delivery rounds. */
  standardReturn: 'two working days',
  /** First-visit bag instruction shown on the delivery page. */
  bagNote: 'Use any bag; we’ll swap it for one of ours on the first visit.',
};

export const deliveryZones: DeliveryZone[] = [
  {
    id: 'zone-1',
    name: 'Zone 1',
    neighbourhoods: ['Buckman', 'Hosford-Abernethy', 'Sunnyside'],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    fee: 0,
    freeOver: null,
  },
  {
    id: 'zone-2',
    name: 'Zone 2',
    neighbourhoods: ['Richmond', 'Kerns', 'Laurelhurst'],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    fee: 5,
    freeOver: 40,
  },
  {
    id: 'zone-3',
    name: 'Zone 3',
    neighbourhoods: ['Brooklyn', 'Creston-Kenilworth'],
    days: ['Monday', 'Wednesday', 'Friday'],
    fee: 5,
    freeOver: 40,
  },
  {
    id: 'zone-4',
    name: 'Zone 4',
    neighbourhoods: ['Downtown', 'Pearl District'],
    days: ['Tuesday', 'Thursday'],
    fee: 8,
    freeOver: 60,
  },
  {
    id: 'zone-5',
    name: 'Zone 5',
    neighbourhoods: ['Sellwood', 'Woodstock'],
    days: ['Tuesday', 'Friday'],
    fee: 10,
    freeOver: 75,
  },
  {
    id: 'zone-6',
    name: 'Zone 6',
    neighbourhoods: ['Irvington', 'Grant Park'],
    days: ['Wednesday'],
    fee: 10,
    freeOver: 75,
  },
];

export const pickupWindows: PickupWindow[] = [
  {
    id: 'morning',
    label: 'Morning round',
    start: '07:00',
    end: '10:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  {
    id: 'evening',
    label: 'Evening round',
    start: '17:00',
    end: '20:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  },
];

const SHORT_DAY: Record<Day, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

/** Formats a list of weekdays into a concise label such as "Mon–Sat" or "Mon, Wed, Fri". */
export function formatDayList(days: readonly Day[]): string {
  const ordered = DAYS.filter((d) => days.includes(d));
  if (ordered.length === 0) return '';
  if (ordered.length === 1) return SHORT_DAY[ordered[0]];
  const indices = ordered.map((d) => DAYS.indexOf(d));
  const consecutive = indices.every((val, i) => i === 0 || val === indices[i - 1] + 1);
  if (consecutive && ordered.length >= 3) {
    return `${SHORT_DAY[ordered[0]]}–${SHORT_DAY[ordered[ordered.length - 1]]}`;
  }
  return ordered.map((d) => SHORT_DAY[d]).join(', ');
}

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

export function validateDelivery(
  zones: readonly DeliveryZone[],
  windows: readonly PickupWindow[],
): void {
  const windowIds = new Set<string>();
  const coveredDays = new Set<Day>();

  for (const win of windows) {
    if (!ID_PATTERN.test(win.id)) {
      throw new Error(`delivery: window "${win.id}" must have a lowercase URL-safe id`);
    }
    if (windowIds.has(win.id)) {
      throw new Error(`delivery: duplicate window id "${win.id}"`);
    }
    windowIds.add(win.id);
    if (!win.label.trim()) {
      throw new Error(`delivery: window "${win.id}" requires a label`);
    }
    if (!CLOCK.test(win.start) || !CLOCK.test(win.end) || toMinutes(win.start) >= toMinutes(win.end)) {
      throw new Error(`delivery: window "${win.id}" needs HH:MM start before end; overnight windows are unsupported`);
    }
    if (win.days.length === 0) {
      throw new Error(`delivery: window "${win.id}" must list at least one day`);
    }
    for (const day of win.days) {
      if (!DAYS.includes(day)) {
        throw new Error(`delivery: window "${win.id}" has unknown day "${String(day)}"`);
      }
      coveredDays.add(day);
    }
  }

  const zoneIds = new Set<string>();
  for (const zone of zones) {
    if (!ID_PATTERN.test(zone.id)) {
      throw new Error(`delivery: zone "${zone.id}" must have a lowercase URL-safe id`);
    }
    if (zoneIds.has(zone.id)) {
      throw new Error(`delivery: duplicate zone id "${zone.id}"`);
    }
    zoneIds.add(zone.id);
    if (!zone.name.trim()) {
      throw new Error(`delivery: zone "${zone.id}" requires a name`);
    }
    if (zone.neighbourhoods.length === 0 || zone.neighbourhoods.some((n) => !n.trim())) {
      throw new Error(`delivery: zone "${zone.id}" requires at least one neighbourhood`);
    }
    if (typeof zone.fee !== 'number' || !Number.isFinite(zone.fee) || zone.fee < 0) {
      throw new Error(`delivery: zone "${zone.id}" fee must be non-negative`);
    }
    if (zone.freeOver !== null && (typeof zone.freeOver !== 'number' || !Number.isFinite(zone.freeOver) || zone.freeOver < 0)) {
      throw new Error(`delivery: zone "${zone.id}" freeOver must be null or non-negative`);
    }
    if (zone.days.length === 0) {
      throw new Error(`delivery: zone "${zone.id}" must list at least one service day`);
    }
    for (const day of zone.days) {
      if (!DAYS.includes(day)) {
        throw new Error(`delivery: zone "${zone.id}" has unknown day "${String(day)}"`);
      }
      if (!coveredDays.has(day)) {
        throw new Error(`delivery: zone "${zone.id}" runs on ${day}, which is not covered by any pickup window`);
      }
    }
  }
}
