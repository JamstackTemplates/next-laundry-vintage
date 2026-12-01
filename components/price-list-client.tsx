'use client';

import { useEffect, useState } from 'react';
import {
  formatPrice,
  formatUnit,
  type ServiceCategory,
  type ServiceItem,
} from '../content/services';
import { ClaimTag } from './claim-tag';
import { FoldedLinenPile, HangingScale } from './art/illustrations';
import {
  DuvetIcon,
  FoldedShirtIcon,
  HangerIcon,
  NeedleIcon,
  ScaleIcon,
} from './art/icons';

function categoryIcon(id: string) {
  switch (id) {
    case 'wash-fold':
      return <ScaleIcon className="h-4 w-4 shrink-0 text-copper" />;
    case 'shirts':
      return <FoldedShirtIcon className="h-4 w-4 shrink-0 text-copper" />;
    case 'dry-cleaning':
      return <HangerIcon className="h-4 w-4 shrink-0 text-copper" />;
    case 'pressing':
      return <HangerIcon className="h-4 w-4 shrink-0 text-copper" />;
    case 'household':
      return <DuvetIcon className="h-4 w-4 shrink-0 text-copper" />;
    default:
      return <NeedleIcon className="h-4 w-4 shrink-0 text-copper" />;
  }
}

const TILTS = ['-rotate-1', 'rotate-1', '-rotate-[0.6deg]', 'rotate-[0.8deg]'];

/**
 * Interactive price list with sticky category jump stubs and progressive "Same-day only" filter.
 * Without JS: every item renders and the filter toggle is not shown.
 */
export function PriceListClient({
  categories,
  items,
}: {
  categories: readonly ServiceCategory[];
  items: readonly ServiceItem[];
}) {
  const [mounted, setMounted] = useState(false);
  const [sameDayOnly, setSameDayOnly] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visibleItems = sameDayOnly
    ? items.filter((item) => item.sameDay && item.available)
    : items;

  const visibleCategories = categories
    .map((cat) => ({
      ...cat,
      items: visibleItems.filter((item) => item.categoryId === cat.id),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div>
      {/* Sticky category jump stubs + progressive Same-day only toggle */}
      <div className="sticky top-20 z-30 border-b-2 border-ink bg-paper/95 py-3 backdrop-blur-xs no-print">
        <div className="wrap flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Price categories"
            className="flex flex-wrap items-center gap-2"
          >
            {visibleCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex items-center gap-1.5 rounded-ui border border-ink bg-tag px-3 py-1.5 font-mono text-xs text-ink no-underline transition-colors hover:bg-surface"
              >
                {categoryIcon(cat.id)}
                <span>{cat.title}</span>
              </a>
            ))}
          </nav>

          {mounted ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={sameDayOnly}
                onClick={() => setSameDayOnly((prev) => !prev)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-ui border-2 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  sameDayOnly
                    ? 'border-stamp bg-stamp text-on-primary'
                    : 'border-ink bg-surface text-ink hover:bg-tag'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full border ${
                    sameDayOnly ? 'border-on-primary bg-on-primary' : 'border-ink bg-transparent'
                  }`}
                  aria-hidden="true"
                />
                <span>Same-day only</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {sameDayOnly
                  ? `Showing ${visibleItems.length} same-day services in ${visibleCategories.length} categories.`
                  : `Showing all ${visibleItems.length} services.`}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Category bands */}
      <div className="divide-y-2 divide-line">
        {visibleCategories.map((cat, catIdx) => {
          // 1. Wash & fold: Hanging scale + oversized per-lb numerals
          if (cat.id === 'wash-fold') {
            const primaryWash = cat.items[0];
            const extraWash = cat.items.slice(1);
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="bg-paper-grain py-12 sm:py-16"
              >
                <div className="wrap">
                  <div className="mb-8">
                    <p className="eyebrow">By weight</p>
                    <h2 className="mt-1 text-3xl text-ink sm:text-4xl">
                      {cat.title}
                    </h2>
                    <p className="mt-2 max-w-(--measure) text-lg text-muted">
                      {cat.summary}
                    </p>
                  </div>

                  <div className="grid items-center gap-8 rounded-ui border-2 border-ink bg-surface p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto]">
                    <div className="justify-self-center">
                      <HangingScale className="h-auto w-36 sm:w-44" />
                    </div>

                    {primaryWash ? (
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl text-ink sm:text-3xl">
                            {primaryWash.name}
                          </h3>
                          {!primaryWash.available ? (
                            <span className="rubber-stamp">PAUSED</span>
                          ) : primaryWash.sameDay ? (
                            <span className="rubber-stamp">SAME-DAY</span>
                          ) : null}
                        </div>
                        <p className="mt-3 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-5xl text-primary-ink sm:text-6xl">
                            {formatPrice(primaryWash.price)}
                          </span>
                          <span className="font-mono text-base text-muted">
                            {formatUnit(primaryWash.unit)}
                          </span>
                        </p>
                        {primaryWash.minimum ? (
                          <div className="mt-4 inline-flex items-center gap-2 rounded-ui border border-ink bg-tag px-3.5 py-1.5 font-mono text-xs text-ink">
                            <span>Order minimum:</span>
                            <strong className="font-bold">
                              {formatPrice(primaryWash.minimum)}
                            </strong>
                          </div>
                        ) : null}
                        {!primaryWash.sameDay && primaryWash.turnaround ? (
                          <p className="mt-2 font-mono text-xs text-muted">
                            Ready in {primaryWash.turnaround}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {extraWash.length > 0 ? (
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                        {extraWash.map((item, idx) => (
                          <ClaimTag
                            key={item.id}
                            ticketNo={`010${idx + 2}`}
                            item={item}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            );
          }

          // 2. Household & bedding: Stacked linen pile + ruled ledger with dotted leaders
          if (cat.id === 'household') {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="bg-subway-tile py-12 sm:py-16"
              >
                <div className="wrap">
                  <div className="mb-8">
                    <p className="eyebrow">Linen ledger</p>
                    <h2 className="mt-1 text-3xl text-ink sm:text-4xl">
                      {cat.title}
                    </h2>
                    <p className="mt-2 max-w-(--measure) text-lg text-muted">
                      {cat.summary}
                    </p>
                  </div>

                  <div className="grid items-start gap-8 rounded-ui border-2 border-ink bg-surface p-6 sm:p-8 lg:grid-cols-[200px_1fr]">
                    <div className="justify-self-center lg:pt-2">
                      <FoldedLinenPile className="h-auto w-44" />
                    </div>

                    <ul className="divide-y divide-line">
                      {cat.items.map((item) => {
                        const paused = !item.available;
                        return (
                          <li
                            key={item.id}
                            className={`py-4 first:pt-0 last:pb-0 ${
                              paused ? 'opacity-65' : ''
                            }`}
                          >
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="font-serif text-xl font-bold text-ink">
                                {item.name}
                              </span>
                              {paused ? (
                                <span className="rubber-stamp">PAUSED</span>
                              ) : item.sameDay ? (
                                <span className="rubber-stamp">SAME-DAY</span>
                              ) : null}
                              <span className="dotted-leader hidden sm:block" aria-hidden="true" />
                              <span className="ml-auto flex items-baseline gap-1 font-mono text-base text-ink">
                                {item.priceFrom ? (
                                  <span className="text-xs uppercase text-muted">
                                    from
                                  </span>
                                ) : null}
                                <strong className="font-display text-xl font-normal">
                                  {formatPrice(item.price)}
                                </strong>
                                <span className="text-xs text-muted">
                                  {formatUnit(item.unit)}
                                </span>
                              </span>
                            </div>
                            <p className="mt-1 font-mono text-xs text-muted">
                              {item.sameDay
                                ? 'Eligible for same-day service'
                                : `Ready in ${item.turnaround}`}
                              {item.note ? ` · ${item.note}` : ''}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </section>
            );
          }

          // 3. Special care: Larger single tags with turnaround and notes
          if (cat.id === 'special') {
            return (
              <section
                key={cat.id}
                id={cat.id}
                className="bg-paper-grain py-12 sm:py-16"
              >
                <div className="wrap">
                  <div className="mb-8">
                    <p className="eyebrow">Specialist bench</p>
                    <h2 className="mt-1 text-3xl text-ink sm:text-4xl">
                      {cat.title}
                    </h2>
                    <p className="mt-2 max-w-(--measure) text-lg text-muted">
                      {cat.summary}
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.items.map((item, idx) => (
                      <ClaimTag
                        key={item.id}
                        ticketNo={`060${idx + 1}`}
                        item={item}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 4. Shirts, Dry cleaning, Pressing: Claim-tag rails hanging from a rail line
          const isTiled = catIdx % 2 === 1;
          return (
            <section
              key={cat.id}
              id={cat.id}
              className={`${isTiled ? 'bg-subway-tile' : 'bg-paper-grain'} py-12 sm:py-16`}
            >
              <div className="wrap">
                <div className="mb-6">
                  <p className="eyebrow">Claim-tag rail</p>
                  <h2 className="mt-1 text-3xl text-ink sm:text-4xl">
                    {cat.title}
                  </h2>
                  <p className="mt-2 max-w-(--measure) text-lg text-muted">
                    {cat.summary}
                  </p>
                </div>

                {/* Horizontal rail bar */}
                <div
                  className="h-1.5 w-full rounded-full border border-ink bg-copper no-print"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {cat.items.map((item, idx) => (
                    <ClaimTag
                      key={item.id}
                      ticketNo={`0${catIdx + 1}${String(idx + 1).padStart(2, '0')}`}
                      item={item}
                      tiltClass={TILTS[idx % TILTS.length]}
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
