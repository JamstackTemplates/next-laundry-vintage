import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { business, headline } from '../content/business.ts';
import { careSymbols, fabrics, validateCare } from '../content/care.ts';
import { sameDayCutoffs, validateCutoffs, type SameDayCutoff } from '../content/cutoffs.ts';
import { deliveryZones, pickupWindows, validateDelivery } from '../content/delivery.ts';
import { serviceCategories, services, validateServices } from '../content/services.ts';
import { parseOpeningHours, validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const careSvgSource = readFileSync(new URL('../components/art/care-symbols.tsx', import.meta.url), 'utf8');
const CARE_SYMBOL_SVG_IDS = [...careSvgSource.matchAll(/id === '([a-z0-9-]+)'/g)].map((m) => m[1]);

test('business content has actionable required fields and valid hours', () => {
  for (const key of ['name', 'description', 'email'] as const) {
    assert.ok(business[key].trim(), `business.${key}: required`);
  }
  assert.ok(headline.trim(), 'headline: required');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 3, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
  if (business.hours.length > 0) {
    validateHours(business.hours);
  }
});

test('structured data emits DryCleaningOrLaundry derived from content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'DryCleaningOrLaundry');
  assert.equal(schema.name, business.name);
  assert.equal(schema.email, business.email);
  assert.equal(schema.address, business.address || undefined);
  assert.equal(schema.priceRange, '$$');
  const openDays = business.hours.filter((h) => h.opens && h.closes).length;
  assert.equal(Boolean(schema.openingHoursSpecification), openDays > 0);
  assert.deepEqual(schema.areaServed, deliveryZones.map((z) => z.name));
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('services catalog passes validation and rejects invalid entries naming the item ID', () => {
  validateServices(serviceCategories, services);

  assert.throws(
    () => validateServices(serviceCategories, [...services, { ...services[0] }]),
    /wash-fold/,
  );
  assert.throws(
    () =>
      validateServices(serviceCategories, [
        ...services.slice(0, -1),
        { ...services[services.length - 1], categoryId: 'unknown-cat' },
      ]),
    /leather-suede/,
  );
  assert.throws(
    () =>
      validateServices(serviceCategories, [
        ...services.slice(0, -1),
        { ...services[services.length - 1], price: 12.345 },
      ]),
    /leather-suede/,
  );
  assert.throws(
    () =>
      validateServices(serviceCategories, [
        ...services.map((s) => (s.id === 'trousers' ? { ...s, turnaround: '2 days' } : s)),
      ]),
    /trousers/,
  );
  assert.throws(
    () =>
      validateServices(serviceCategories, [
        ...services.map((s) => (s.id === 'dress' ? { ...s, turnaround: '' } : s)),
      ]),
    /dress/,
  );
  assert.throws(
    () =>
      validateServices(serviceCategories, [
        ...services.map((s) => (s.id === 'sweater' ? { ...s, available: false } : s)),
      ]),
    /sweater/,
  );
  assert.throws(
    () =>
      validateServices(
        serviceCategories,
        services.map((s) => ({ ...s, featured: false })),
      ),
    /featured/,
  );
});

test('same-day cutoffs pass validation and reject closed days or out-of-hours times naming the day', () => {
  validateCutoffs(sameDayCutoffs, business.hours);

  const sampleHours = parseOpeningHours('Mo-Fr 07:00–19:00; Sa 08:00–16:00');
  const sampleCutoffs: SameDayCutoff[] = [
    { day: 'Monday', dropOffBy: '09:30', readyFrom: '17:30' },
    { day: 'Tuesday', dropOffBy: '09:30', readyFrom: '17:30' },
    { day: 'Saturday', dropOffBy: '08:30', readyFrom: '13:00' },
  ];

  assert.throws(
    () =>
      validateCutoffs(
        [...sampleCutoffs, { day: 'Sunday', dropOffBy: '09:00', readyFrom: '15:00' }],
        sampleHours,
      ),
    /Sunday/,
  );
  assert.throws(
    () =>
      validateCutoffs(
        sampleCutoffs.map((c) => (c.day === 'Monday' ? { ...c, dropOffBy: '06:30' } : c)),
        sampleHours,
      ),
    /Monday/,
  );
  assert.throws(
    () =>
      validateCutoffs(
        sampleCutoffs.map((c) => (c.day === 'Saturday' ? { ...c, readyFrom: '16:30' } : c)),
        sampleHours,
      ),
    /Saturday/,
  );
  assert.throws(
    () =>
      validateCutoffs(
        sampleCutoffs.map((c) => (c.day === 'Tuesday' ? { ...c, readyFrom: '09:00' } : c)),
        sampleHours,
      ),
    /Tuesday/,
  );
});

test('delivery zones and pickup windows pass validation and reject uncovered days or negative fees', () => {
  validateDelivery(deliveryZones, pickupWindows);

  assert.throws(
    () => validateDelivery([...deliveryZones, { ...deliveryZones[0] }], pickupWindows),
    /zone-1/,
  );
  assert.throws(
    () =>
      validateDelivery(
        deliveryZones.map((z) => (z.id === 'zone-2' ? { ...z, fee: -1 } : z)),
        pickupWindows,
      ),
    /zone-2/,
  );
  assert.throws(
    () =>
      validateDelivery(
        deliveryZones.map((z) => (z.id === 'zone-6' ? { ...z, days: ['Sunday'] } : z)),
        pickupWindows,
      ),
    /zone-6/,
  );
  assert.throws(
    () =>
      validateDelivery(
        deliveryZones,
        pickupWindows.map((w) => (w.id === 'evening' ? { ...w, start: '21:00', end: '19:00' } : w)),
      ),
    /evening/,
  );
});

test('care symbols and fabrics pass validation and every symbol has an inline SVG', () => {
  validateCare(careSymbols, fabrics, CARE_SYMBOL_SVG_IDS);

  assert.throws(
    () =>
      validateCare(
        careSymbols,
        fabrics,
        CARE_SYMBOL_SVG_IDS.filter((id) => id !== 'dry-clean'),
      ),
    /dry-clean/,
  );
});
