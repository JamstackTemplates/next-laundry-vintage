import type { Metadata } from 'next';
import {
  deliveryInfo,
  deliveryZones,
  formatDayList,
  pickupWindows,
} from '../../content/delivery';
import { formatPrice } from '../../content/services';
import { formatClock12 } from '../../lib/cutoffs';
import { CounterBell } from '../../components/art/illustrations';
import { DeliveryStreetScene } from '../../components/art/page-head-scenes';
import { SteamCurlDivider } from '../../components/art/dividers';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Pickup & delivery',
  description:
    'Cargo-trike pickup and delivery zones, service days, fees, pickup windows and how to request a round.',
  alternates: { canonical: absoluteUrl('/delivery/') },
};

export default function DeliveryPage() {
  if (deliveryZones.length === 0) {
    return (
      <>
        <PageHead
          eyebrow="Cargo-trike round"
          title="Pickup & delivery"
          motif={<DeliveryStreetScene />}
        >
          <p>Pickup and delivery is not offered at the moment.</p>
        </PageHead>
        <section className="bg-paper-grain py-14">
          <div className="wrap">
            <p className="max-w-(--measure) text-lg text-muted">
              Counter drop-off is open during regular hours. Send us a note if
              you have a question about a garment or quote.
            </p>
            <div className="mt-6">
              <SiteLink href="/contact/" className="button">
                Ask at the counter
              </SiteLink>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHead
        eyebrow="Cargo-trike round"
        title="Pickup & delivery"
        motif={<DeliveryStreetScene />}
      >
        <p>
          Leave a bag on the step and we&apos;ll bring it back clean, usually{' '}
          {deliveryInfo.standardReturn} later.
        </p>
      </PageHead>

      {/* 1. How it works (four stops on a route stub) */}
      <section aria-labelledby="how-it-works-heading" className="bg-paper-grain py-12 sm:py-16">
        <div className="wrap">
          <p className="eyebrow">Four stops</p>
          <h2
            id="how-it-works-heading"
            className="mt-1 text-3xl text-ink sm:text-4xl"
          >
            How it works
          </h2>

          <ol className="relative mt-8 grid gap-6 md:grid-cols-4">
            <li className="rounded-ui border-2 border-ink bg-surface p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-copper">
                Stop 01
              </span>
              <h3 className="mt-1 text-xl text-ink">Send an enquiry</h3>
              <p className="mt-2 text-base text-muted">
                Tell us your neighbourhood, preferred round and roughly what is
                in the bag.
              </p>
            </li>
            <li className="rounded-ui border-2 border-ink bg-surface p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-copper">
                Stop 02
              </span>
              <h3 className="mt-1 text-xl text-ink">We confirm a window</h3>
              <p className="mt-2 text-base text-muted">
                We reply by email to agree on your day and round before adding
                you to the route.
              </p>
            </li>
            <li className="rounded-ui border-2 border-ink bg-surface p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-copper">
                Stop 03
              </span>
              <h3 className="mt-1 text-xl text-ink">We collect</h3>
              <p className="mt-2 text-base text-muted">
                {deliveryInfo.bagNote}
              </p>
            </li>
            <li className="rounded-ui border-2 border-ink bg-surface p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-copper">
                Stop 04
              </span>
              <h3 className="mt-1 text-xl text-ink">We return</h3>
              <p className="mt-2 text-base text-muted">
                Everything comes back hung, folded and tagged, usually{' '}
                {deliveryInfo.standardReturn} later.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 2. Zones on a route line */}
      <section
        aria-labelledby="zones-heading"
        className="bg-subway-tile edge-hang edge-pinked border-t-2 border-ink py-12 [--edge-fill:var(--tile)] sm:py-16"
      >
        <div className="wrap">
          <p className="eyebrow">Route line</p>
          <h2 id="zones-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
            Zones &amp; fees
          </h2>
          <p className="mt-2 max-w-(--measure) text-lg text-muted">
            Our cargo trike runs six local zones on fixed days. Fees cover both
            pickup and return.
          </p>

          <div className="relative mt-8">
            <div
              className="hidden border-t-2 border-dashed border-copper md:block"
              aria-hidden="true"
            />
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryZones.map((zone, idx) => (
                <li key={zone.id} className="flex flex-col items-center">
                  <span
                    className="hidden h-5 w-5 -translate-y-2.5 rounded-full border-2 border-ink bg-primary md:block"
                    aria-hidden="true"
                  />
                  <div className="claim-tag w-full px-5 pb-5 pt-7">
                    <span
                      className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-2 border-b border-ink/25 pb-2">
                      <span className="font-mono text-xs text-muted">
                        Stop 0{idx + 1}
                      </span>
                      <span className="font-mono text-xs font-bold text-primary-ink">
                        {formatDayList(zone.days)}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl text-ink">{zone.name}</h3>

                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {zone.neighbourhoods.map((hood) => (
                        <li
                          key={hood}
                          className="rounded-xs border border-ink/30 bg-surface px-2 py-0.5 text-sm text-ink"
                        >
                          {hood}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-dashed border-ink/30 pt-3 font-mono text-sm">
                      <span className="font-display text-xl text-ink">
                        {zone.fee === 0 ? 'Free' : formatPrice(zone.fee)}
                      </span>
                      <span className="text-xs text-muted">
                        {zone.fee === 0
                          ? 'No minimum'
                          : zone.freeOver !== null
                            ? `Free over ${formatPrice(zone.freeOver)}`
                            : 'Round-trip fee'}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Pickup windows timetable (bluing band) */}
      <section
        aria-labelledby="windows-heading"
        className="bg-bluing-band edge-perforated relative pb-20 pt-14 sm:pb-24 sm:pt-18"
      >
        <div className="wrap">
          <SteamCurlDivider tone="light" className="mb-2 h-8 w-24" />
          <p className="font-mono text-xs uppercase tracking-widest text-copper">
            Trike schedule
          </p>
          <h2
            id="windows-heading"
            className="mt-1 text-3xl text-on-bluing sm:text-4xl"
          >
            Pickup windows
          </h2>

          <div className="mt-6 overflow-x-auto rounded-ui border-2 border-copper/70 bg-ink/35 p-4 sm:p-6">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-copper/60 font-mono text-xs uppercase tracking-widest text-on-bluing-muted">
                  <th scope="col" className="pb-3 pr-4 font-normal">
                    Round
                  </th>
                  <th scope="col" className="pb-3 pr-4 font-normal">
                    Window
                  </th>
                  <th scope="col" className="pb-3 font-normal">
                    Days
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-on-bluing/15">
                {pickupWindows.map((win) => (
                  <tr key={win.id}>
                    <th
                      scope="row"
                      className="py-4 pr-4 font-display text-xl font-normal text-tag"
                    >
                      {win.label}
                    </th>
                    <td className="py-4 pr-4 font-mono text-base text-on-bluing">
                      {formatClock12(win.start)}–{formatClock12(win.end)}
                    </td>
                    <td className="py-4 font-mono text-sm text-on-bluing-muted">
                      {formatDayList(win.days)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Questions (folded laundry tickets using native details/summary) */}
      <section aria-labelledby="questions-heading" className="bg-paper-grain py-12 sm:py-16">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">Folded tickets</p>
          <h2 id="questions-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
            Questions
          </h2>

          <div className="mt-6 space-y-4">
            <details className="rounded-ui border-2 border-ink bg-surface p-5">
              <summary className="cursor-pointer font-display text-lg text-ink">
                What if I&apos;m not home?
              </summary>
              <p className="mt-3 border-t border-dashed border-line pt-3 text-base text-muted">
                Leave your bag in a dry, sheltered spot on the porch or with a
                building desk, and tell us where to look when we confirm your
                window. We hang clean returns in the same spot.
              </p>
            </details>

            <details className="rounded-ui border-2 border-ink bg-surface p-5">
              <summary className="cursor-pointer font-display text-lg text-ink">
                Can I mix laundry and dry cleaning in one bag?
              </summary>
              <p className="mt-3 border-t border-dashed border-line pt-3 text-base text-muted">
                Best to put wash &amp; fold and dry cleaning in two separate
                bags, or tuck a quick note inside pointing out which pieces are
                for dry cleaning or pressing only.
              </p>
            </details>

            <details className="rounded-ui border-2 border-ink bg-surface p-5">
              <summary className="cursor-pointer font-display text-lg text-ink">
                How do I pay?
              </summary>
              <p className="mt-3 border-t border-dashed border-line pt-3 text-base text-muted">
                We send the bill when your order is ready; nothing is charged
                through this website.
              </p>
            </details>

            <details className="rounded-ui border-2 border-ink bg-surface p-5">
              <summary className="cursor-pointer font-display text-lg text-ink">
                Is same-day available by delivery?
              </summary>
              <p className="mt-3 border-t border-dashed border-line pt-3 text-base text-muted">
                Not by delivery; same-day is for counter drop-offs before the
                cutoff.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 5. Action band with counter bell */}
      <section className="bg-subway-tile border-t-2 border-ink py-12 sm:py-16">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
          <CounterBell className="h-auto w-44 justify-self-center" />
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-1 text-3xl text-ink">
              Send a pickup enquiry
            </h2>
            <p className="mt-2 max-w-xl text-base text-muted">
              Tell us your neighbourhood and preferred round, and we will write
              back to confirm a window.
            </p>
          </div>
          <div>
            <SiteLink href="/contact/" className="button">
              Ask about a pickup
            </SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
