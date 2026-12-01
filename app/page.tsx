import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { business, headline } from '../content/business';
import { careSymbols, homeCareSymbolIds } from '../content/care';
import { sameDayCutoffs } from '../content/cutoffs';
import { deliveryZones, formatDayList } from '../content/delivery';
import { formatPrice, services } from '../content/services';
import { CareSymbolIcon } from '../components/art/care-symbols';
import {
  ClotheslineDivider,
  CopperPipeBand,
  SteamCurlDivider,
} from '../components/art/dividers';
import {
  CargoTrike,
  IronSleeveBoard,
  StationClock,
} from '../components/art/illustrations';
import { PinIcon } from '../components/art/icons';
import { ClaimTag, HangingTagNote } from '../components/claim-tag';
import { CutoffTimetable } from '../components/cutoff-timetable';
import { Hero } from '../components/hero';
import { OpenBadge } from '../components/open-badge';
import { SiteLink } from '../components/site-link';
import { groupOpeningHours } from '../lib/cutoffs';
import { mapSearchUrl } from '../lib/maps';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

const RAIL_TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1'];
const RAIL_OFFSETS = ['mt-0', 'mt-3', 'mt-1', 'mt-4', 'mt-1.5'];

export default function HomePage() {
  const featuredServices = services.filter((item) => item.featured);
  const homeSymbols = homeCareSymbolIds
    .map((id) => careSymbols.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const addressLine = business.address;
  const hourGroups = groupOpeningHours(business.hours);

  return (
    <>
      {/* 1. Hero (paper grain + Pressing room scene + overlapping cutoff stub) */}
      <Hero>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>
          Drop off before the morning cutoff and collect the same evening, or let our cargo trike pick up and bring it back folded, hung and tagged.
        </Hero.Introduction>
        <Hero.Action>See prices and cutoffs</Hero.Action>
      </Hero>

      {/* 2. Same-day timetable (full-bleed deep bluing band) */}
      {sameDayCutoffs.length > 0 ? (
        <section
          aria-labelledby="timetable-heading"
          className="bg-bluing-band edge-perforated relative pb-20 pt-16 sm:pb-24 sm:pt-20"
        >
          <div className="wrap">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SteamCurlDivider tone="light" className="mb-2 h-8 w-24" />
                <p className="font-mono text-xs uppercase tracking-widest text-copper">
                  Counter timetable
                </p>
                <h2
                  id="timetable-heading"
                  className="mt-1 text-3xl text-on-bluing sm:text-5xl"
                >
                  Today by tonight
                </h2>
              </div>
              <p className="max-w-md text-base text-on-bluing-muted">
                Bring eligible shirts, suits or wash &amp; fold to the counter before
                the morning bell and collect them pressed and tagged the same day.
              </p>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-[200px_1fr]">
              <div className="hidden flex-col items-center lg:flex">
                <StationClock className="h-44 w-44" />
              </div>
              <CutoffTimetable
                cutoffs={sameDayCutoffs}
                hours={business.hours}
                timeZone={business.timeZone}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. Price rail teaser (clothesline divider becomes the rail) */}
      <section aria-labelledby="price-rail-heading" className="bg-shirting py-14 sm:py-18">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Claim-tag tariff</p>
              <h2
                id="price-rail-heading"
                className="mt-1 text-3xl text-ink sm:text-5xl"
              >
                On the line this week
              </h2>
            </div>
            <p className="max-w-md text-base text-muted">
              Clear per-item and per-pound rates posted right on the rail, with
              no surprise pressing surcharges.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <ClotheslineDivider />
        </div>

        <div className="wrap -mt-6">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
            {featuredServices.map((item, idx) => (
              <div
                key={item.id}
                className={`w-[220px] shrink-0 snap-start lg:w-auto ${RAIL_OFFSETS[idx % RAIL_OFFSETS.length]}`}
              >
                <ClaimTag
                  ticketNo={`041${idx + 1}`}
                  item={item}
                  tiltClass={RAIL_TILTS[idx % RAIL_TILTS.length]}
                />
              </div>
            ))}

            {/* End-post tag linking to the full price list */}
            <div className="flex w-[220px] shrink-0 snap-start flex-col items-center lg:mt-2 lg:w-auto">
              <span className="h-6 w-[2px] bg-copper no-print" aria-hidden="true" />
              <HangingTagNote className="claim-tag-sway flex h-full w-full flex-col justify-between bg-surface">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-copper">
                    All 6 groups
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug text-ink">
                    Every garment, every rate
                  </p>
                </div>
                <SiteLink
                  href="/prices/"
                  className="button mt-5 w-full text-center text-sm"
                >
                  Full price list
                </SiteLink>
              </HangingTagNote>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How we care for it (tiled wall band with copper pipe + overlapping iron) */}
      <section
        aria-labelledby="how-we-care-heading"
        className="bg-subway-tile edge-hang edge-scallop border-t-2 border-ink pb-16 pt-4"
        style={{ '--edge-fill': 'var(--tile)' } as CSSProperties}
      >
        <CopperPipeBand className="h-12 w-full sm:h-14" />

        <div className="wrap mt-6">
          <div className="grid items-start gap-10 lg:grid-cols-[260px_1fr]">
            <div>
              <p className="eyebrow">Pressing room</p>
              <h2
                id="how-we-care-heading"
                className="mt-1 text-3xl text-ink sm:text-4xl"
              >
                How we care for it
              </h2>
              <p className="mt-3 text-base text-muted">
                Every bundle follows the same four-stage ledger from the counter
                to the rail.
              </p>
              <div className="mt-6 lg:-ml-6">
                <IronSleeveBoard className="h-auto w-56" />
              </div>
            </div>

            <ol className="divide-y-2 divide-ink/20 rounded-ui border-2 border-ink bg-surface p-6 sm:p-8">
              <li className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[72px_1fr] sm:items-baseline">
                <span className="font-display text-5xl text-copper">
                  1
                </span>
                <div>
                  <h3 className="text-2xl text-ink">Tag</h3>
                  <p className="mt-1 text-base text-muted">
                    Every piece gets its own numbered claim tag and a quick check
                    for loose buttons, open hems and forgotten pocket notes.
                  </p>
                </div>
              </li>
              <li className="grid gap-3 py-5 sm:grid-cols-[72px_1fr] sm:items-baseline">
                <span className="font-display text-5xl text-copper">
                  2
                </span>
                <div>
                  <h3 className="text-2xl text-ink">Treat</h3>
                  <p className="mt-1 text-base text-muted">
                    Collar lines, cuff marks and spills are spotted by hand at
                    the bench before anything meets water or solvent.
                  </p>
                </div>
              </li>
              <li className="grid gap-3 py-5 sm:grid-cols-[72px_1fr] sm:items-baseline">
                <span className="font-display text-5xl text-copper">
                  3
                </span>
                <div>
                  <h3 className="text-2xl text-ink">Press</h3>
                  <p className="mt-1 text-base text-muted">
                    Shirts go onto the steam buck for crisp collars; suits and
                    silks are finished by hand over a sleeve board and cloth.
                  </p>
                </div>
              </li>
              <li className="grid gap-3 py-5 last:pb-0 sm:grid-cols-[72px_1fr] sm:items-baseline">
                <span className="font-display text-5xl text-copper">
                  4
                </span>
                <div>
                  <h3 className="text-2xl text-ink">Wrap</h3>
                  <p className="mt-1 text-base text-muted">
                    Hung on sturdy wire or folded in crisp brown paper, grouped
                    by ticket number and set on the pickup rail.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Pickup & delivery teaser (cream band + cargo trike on dashed route line) */}
      {deliveryZones.length > 0 ? (
        <section
          aria-labelledby="delivery-teaser-heading"
          className="bg-route-map edge-hang edge-pinked pb-16 pt-18 sm:pb-20 sm:pt-22"
          style={{ '--edge-fill': 'var(--paper)' } as CSSProperties}
        >
          <div className="wrap">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="eyebrow">Cargo-trike round</p>
                <h2
                  id="delivery-teaser-heading"
                  className="mt-1 text-3xl text-ink sm:text-5xl"
                >
                  We come to you
                </h2>
                <p className="mt-3 max-w-(--measure) text-lg text-muted">
                  Leave a bag on the porch on your route day and our cargo trike
                  returns everything clean, pressed and tagged two working days
                  later.
                </p>
              </div>
              <div className="justify-self-center md:justify-self-end">
                <CargoTrike className="h-auto w-56 sm:w-64" />
              </div>
            </div>

            {/* Abstract dashed route line with zone stops */}
            <div className="relative mt-8">
              <div
                className="hidden border-t-2 border-dashed border-copper lg:block"
                aria-hidden="true"
              />
              <ol className="grid gap-4 sm:grid-cols-2 lg:-mt-3 lg:grid-cols-6">
                {deliveryZones.map((zone) => (
                  <li key={zone.id} className="flex flex-col items-start lg:items-center">
                    <span
                      className="hidden h-5 w-5 rounded-full border-2 border-ink bg-primary lg:block"
                      aria-hidden="true"
                    />
                    <div className="mt-2 w-full rounded-ui border-2 border-ink bg-surface p-3.5 text-left lg:text-center">
                      <span className="inline-block rounded-xs bg-tag px-2 py-0.5 font-mono text-xs font-bold text-ink">
                        {zone.fee === 0 ? 'Free' : `${formatPrice(zone.fee)}`}
                      </span>
                      <p className="mt-1.5 font-display text-base text-ink">
                        {zone.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.72rem] text-muted">
                        {formatDayList(zone.days)}
                      </p>
                      <p className="mt-1.5 text-xs leading-snug text-muted">
                        {zone.neighbourhoods.join(', ')}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SiteLink href="/contact/" className="button">
                Ask about a pickup
              </SiteLink>
              <SiteLink href="/delivery/" className="text-link font-semibold">
                See routes and pickup windows
              </SiteLink>
            </div>
          </div>
        </section>
      ) : null}

      {/* 6. Read your care label (satin ribbon running diagonally across a tile band) */}
      <section
        aria-labelledby="care-label-heading"
        className="bg-subway-tile edge-hang edge-scallop py-16 sm:py-20"
        style={{ '--edge-fill': 'var(--tile)' } as CSSProperties}
      >
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Woven label guide</p>
              <h2
                id="care-label-heading"
                className="mt-1 text-3xl text-ink sm:text-4xl"
              >
                Read your care label
              </h2>
            </div>
            <SiteLink href="/care/" className="button button-quiet">
              Decode every symbol
            </SiteLink>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl px-4">
          <div className="satin-ribbon bg-twill rounded-ui px-6 py-7 sm:-rotate-[0.8deg]">
            <ul className="grid grid-cols-2 gap-6 sm:grid-cols-5">
              {homeSymbols.map((sym) => (
                <li
                  key={sym.id}
                  className="flex flex-col items-center text-center"
                >
                  <CareSymbolIcon id={sym.id} className="h-12 w-12 text-ink" />
                  <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {sym.label}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted">
                    {sym.whatWeDo}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Find us (enamel sign plate) */}
      <section
        aria-labelledby="find-us-heading"
        className="bg-paper-grain edge-hang edge-pinked pb-18 pt-20 sm:pb-22 sm:pt-24"
        style={{ '--edge-fill': 'var(--paper)' } as CSSProperties}
      >
        {/* Background decoration: sunburst rays rising behind the enamel sign */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="sunburst [--sun-x:50%] [--sun-y:100%]" />
        </div>
        <div className="wrap relative">
          <div className="enamel-plate p-7 sm:p-10">
            <div className={hourGroups.length > 0 ? 'grid gap-8 md:grid-cols-2' : 'grid gap-8'}>
              <div>
                <p className="eyebrow">Walk-in counter</p>
                <h2
                  id="find-us-heading"
                  className="mt-1 text-3xl text-ink sm:text-4xl"
                >
                  Find us
                </h2>
                {business.hours.length > 0 ? (
                  <div className="mt-3">
                    <OpenBadge hours={business.hours} timeZone={business.timeZone} />
                  </div>
                ) : null}

                {addressLine ? (
                  <p className="mt-5 flex items-start gap-2 text-lg font-bold text-ink">
                    <PinIcon className="mt-1 h-5 w-5 shrink-0 text-copper" />
                    <span>{addressLine}</span>
                  </p>
                ) : null}

                {business.findUsNote ? (
                  <p className="mt-2 text-base text-muted">
                    {business.findUsNote}
                  </p>
                ) : null}

                <div className="mt-5 space-y-2 text-base">
                  {business.phone ? (
                    <p className="font-mono text-sm text-ink">
                      Phone:{' '}
                      <a
                        className="text-link"
                        href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                      >
                        {business.phone}
                      </a>
                    </p>
                  ) : null}
                  <p className="font-mono text-sm text-ink">
                    Email:{' '}
                    <a
                      className="text-link wrap-anywhere"
                      href={`mailto:${business.email}`}
                    >
                      {business.email}
                    </a>
                  </p>
                </div>

                {addressLine ? (
                  <div className="mt-6">
                    <a
                      href={mapSearchUrl(addressLine)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button-quiet"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                ) : null}
              </div>

              {hourGroups.length > 0 ? (
                <div className="border-t-2 border-dashed border-line pt-6 md:border-l-2 md:border-t-0 md:pl-8 md:pt-0">
                  <p className="eyebrow">Counter hours</p>
                  <table className="mt-3 w-full border-collapse text-left">
                    <tbody className="divide-y divide-line">
                      {hourGroups.map((g) => (
                        <tr key={g.daysLabel}>
                          <th
                            scope="row"
                            className="py-2.5 pr-4 font-serif text-base font-bold text-ink"
                          >
                            {g.daysLabel}
                          </th>
                          <td className="py-2.5 text-right font-mono text-sm text-muted">
                            {g.hoursLabel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </>
  );
}
