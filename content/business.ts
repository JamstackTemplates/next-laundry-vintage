import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Clean shirts by supper, pressed the old-fashioned way.";
export const publicEmail = "counter@larkspursteam.example";
export const publicPhone: string = "(503) 555-0146";
export const mapAddress: string = "1418 SE Hawthorne Blvd, Portland, OR, 97214, US";
export const findUsNote: string = "A short walk east of the Hawthorne Bridge, with two loading spaces out front.";
export const openingSchedule: string = "Mo-Fr 07:00–19:00; Sa 08:00–16:00";
export const openingHours: OpeningHours[] = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public display name, read from site.config.json so renaming happens in one place. */
  name: string;
  /** Plain-text description used for fallback metadata and structured data. */
  description: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public counter phone number; leave blank to hide the phone line. */
  phone: string;
  /** Shop street address; leave blank to hide the address and map link. */
  address: string;
  /** Single location sentence shown in the Find us section. */
  findUsNote: string;
  /** IANA time zone used for open-now and same-day cutoff calculations. */
  timeZone: string;
  /** Weekly counter opening hours. Every weekday appears once; omit times for closed days. */
  hours: OpeningHours[];
  /** Contact page copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Must state that pickups, quotes and special care are confirmed only by reply. */
    introduction: string;
    /** Prompts for what to write in the message field, not extra form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: site.name,
  description: site.description,
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  findUsNote,
  timeZone: site.timeZone || 'America/Los_Angeles',
  hours: openingHours,
  enquiries: {
    title: 'Ask at the counter',
    introduction:
      'Send a question or ask about a pickup. Pickups, quotes and special-care work are only arranged once we reply to confirm a window and price.',
    usefulToInclude: [
      'Your neighbourhood or cross street (for pickups)',
      'The day and window you’d prefer (morning or evening round)',
      'What you’re sending and roughly how much',
      'Any stains, fabrics or labels we should know about',
      'Whether you need anything back by a certain date',
    ],
  },
};
