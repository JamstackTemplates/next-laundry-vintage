import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { SameDayCutoff } from '../content/cutoffs.ts';
import { cutoffStatus } from '../lib/cutoffs.ts';
import { parseOpeningHours } from '../lib/hours.ts';

const ZONE = 'America/Los_Angeles';
const fixtureHours = parseOpeningHours('Mo-Fr 07:00–19:00; Sa 08:00–16:00');
const fixtureCutoffs: SameDayCutoff[] = [
  { day: 'Monday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Tuesday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Wednesday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Thursday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Friday', dropOffBy: '09:30', readyFrom: '17:30' },
  { day: 'Saturday', dropOffBy: '08:30', readyFrom: '13:00' },
];

test('weekday 9:29 a.m. is open and 9:30 a.m. has passed in America/Los_Angeles', () => {
  // 2027-01-13 is a Wednesday (PST = UTC-8). 09:29 PST = 17:29Z; 09:30 PST = 17:30Z.
  const before = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-13T17:29:00Z'));
  assert.equal(before.state, 'open');
  assert.equal(before.todayDay, 'Wednesday');
  assert.match(before.label, /Same-day open — drop off by 9:30 a\.m\., ready from 5:30 p\.m\./);

  const atCutoff = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-13T17:30:00Z'));
  assert.equal(atCutoff.state, 'passed');
  assert.equal(atCutoff.nextCutoff?.day, 'Thursday');
  assert.match(atCutoff.label, /Today’s cutoff has passed — next same-day: Thursday by 9:30 a\.m\./);
});

test('Saturday 8:29 a.m. vs 8:30 a.m. boundary and weekend rollover to Monday', () => {
  // 2027-01-15 Friday 10:00 PST = 18:00Z -> next is Saturday by 8:30 a.m.
  const friAfter = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-15T18:00:00Z'));
  assert.equal(friAfter.state, 'passed');
  assert.equal(friAfter.nextCutoff?.day, 'Saturday');
  assert.match(friAfter.label, /Saturday by 8:30 a\.m\./);

  // 2027-01-16 Saturday 08:29 PST = 16:29Z -> open
  const satBefore = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-16T16:29:00Z'));
  assert.equal(satBefore.state, 'open');
  assert.match(satBefore.label, /8:30 a\.m\..*1:00 p\.m\./);

  // 2027-01-16 Saturday 08:30 PST = 16:30Z -> passed, next is Monday by 9:30 a.m.
  const satAfter = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-16T16:30:00Z'));
  assert.equal(satAfter.state, 'passed');
  assert.equal(satAfter.nextCutoff?.day, 'Monday');
  assert.match(satAfter.label, /Monday by 9:30 a\.m\./);

  // 2027-01-17 Sunday 11:00 PST = 19:00Z -> closed today, next is Monday by 9:30 a.m.
  const sunday = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-01-17T19:00:00Z'));
  assert.equal(sunday.state, 'closed');
  assert.equal(sunday.nextCutoff?.day, 'Monday');
  assert.match(sunday.label, /Closed today — next same-day: Monday by 9:30 a\.m\./);
});

test('DST transitions on 2027-03-14 and 2027-11-07 preserve local cutoff times', () => {
  // 2027-03-14 Sunday: US Pacific springs forward from PST (-8) to PDT (-7) at 2:00 a.m.
  const springSunday = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-03-14T18:00:00Z'));
  assert.equal(springSunday.state, 'closed');
  assert.equal(springSunday.nextCutoff?.day, 'Monday');

  // 2027-03-15 Monday (PDT = UTC-7): 09:29 PDT = 16:29Z (open), 09:30 PDT = 16:30Z (passed).
  const springMonOpen = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-03-15T16:29:00Z'));
  assert.equal(springMonOpen.state, 'open');
  const springMonPassed = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-03-15T16:30:00Z'));
  assert.equal(springMonPassed.state, 'passed');

  // 2027-11-07 Sunday: US Pacific falls back from PDT (-7) to PST (-8) at 2:00 a.m.
  const fallSunday = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-11-07T18:00:00Z'));
  assert.equal(fallSunday.state, 'closed');
  assert.equal(fallSunday.nextCutoff?.day, 'Monday');

  // 2027-11-08 Monday (PST = UTC-8): 09:29 PST = 17:29Z (open), 09:30 PST = 17:30Z (passed).
  const fallMonOpen = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-11-08T17:29:00Z'));
  assert.equal(fallMonOpen.state, 'open');
  const fallMonPassed = cutoffStatus(fixtureCutoffs, fixtureHours, ZONE, new Date('2027-11-08T17:30:00Z'));
  assert.equal(fallMonPassed.state, 'passed');
});

test('editing Monday dropOffBy to 10:00 updates status calculation without other edits', () => {
  const edited = fixtureCutoffs.map((c) =>
    c.day === 'Monday' ? { ...c, dropOffBy: '10:00' } : c,
  );
  // 2027-01-18 Monday 09:45 PST = 17:45Z
  const status = cutoffStatus(edited, fixtureHours, ZONE, new Date('2027-01-18T17:45:00Z'));
  assert.equal(status.state, 'open');
  assert.match(status.label, /10:00 a\.m\./);
});

test('empty cutoffs or missing timeZone stay safe and neutral', () => {
  assert.equal(cutoffStatus([], fixtureHours, ZONE).state, 'none');
  assert.equal(cutoffStatus(fixtureCutoffs, fixtureHours, '').state, 'neutral');
  assert.equal(cutoffStatus(fixtureCutoffs, fixtureHours, 'Mars/Olympus').state, 'neutral');
});
