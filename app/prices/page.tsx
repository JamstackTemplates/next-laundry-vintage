import type { Metadata } from 'next';
import { business } from '../../content/business';
import { sameDayCutoffs } from '../../content/cutoffs';
import { serviceCategories, services } from '../../content/services';
import { PriceRailScene } from '../../components/art/page-head-scenes';
import { CutoffStub } from '../../components/cutoff-stub';
import { PageHead } from '../../components/page-head';
import { PriceListClient } from '../../components/price-list-client';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Prices',
  description:
    'Per-item dry cleaning, laundered shirts, wash & fold by weight, household linen and same-day service cutoffs.',
  alternates: { canonical: absoluteUrl('/prices/') },
};

export default function PricesPage() {
  return (
    <>
      <PageHead
        eyebrow="Counter & rail tariff"
        title="Price list"
        motif={<PriceRailScene />}
      >
        <p>
          Prices are per item unless marked. Tags marked same-day are ready the
          same evening when dropped off before the cutoff.
        </p>
      </PageHead>

      <PriceListClient categories={serviceCategories} items={services} />

      {/* Closing compact cutoff stub + paper slip with pricing & stain notes */}
      <section
        aria-label="Same-day cutoffs and pricing notes"
        className="bg-subway-tile border-t-2 border-ink py-12 sm:py-16"
      >
        <div className="wrap grid items-start gap-8 md:grid-cols-2">
          {sameDayCutoffs.length > 0 ? (
            <CutoffStub
              cutoffs={sameDayCutoffs}
              hours={business.hours}
              timeZone={business.timeZone}
              compact
            />
          ) : null}

          <div className="rounded-ui border-2 border-ink bg-surface p-6">
            <p className="eyebrow">Counter notes</p>
            <ul className="mt-3 space-y-3 text-base text-ink">
              <li className="border-b border-dashed border-line pb-3">
                Prices marked &apos;from&apos; depend on fabric, trims and size;
                we confirm before cleaning.
              </li>
              <li>
                Stains are treated free of charge, but we can&apos;t promise
                every stain will lift.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
