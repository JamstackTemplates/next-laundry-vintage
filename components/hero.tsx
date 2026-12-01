import type { CSSProperties, ReactNode } from 'react';
import { business } from '../content/business';
import { sameDayCutoffs } from '../content/cutoffs';
import { formatPrice, formatUnit, services } from '../content/services';
import { ClaimTagMark, SteamCurlDivider } from './art/dividers';
import { HeroScene } from './art/hero-scene';
import { CutoffStub } from './cutoff-stub';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

const HEADING_CLASS =
  'text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.04] tracking-tight text-ink';

/**
 * Splits a single plain-string headline so the closing sentence (or final clause)
 * is highlighted in bluing without requiring hand-split spans in page.tsx.
 */
function Heading({ children }: { children: string }) {
  const sentences = children.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g);
  if (sentences && sentences.length > 1) {
    const lead = sentences.slice(0, -1).join('');
    const tail = sentences[sentences.length - 1];
    return (
      <h1 className={HEADING_CLASS}>
        {lead}
        <span className="text-primary-ink">{tail}</span>
      </h1>
    );
  }
  const commaIdx = children.lastIndexOf(', ');
  if (commaIdx > 0 && commaIdx < children.length - 4) {
    return (
      <h1 className={HEADING_CLASS}>
        {children.slice(0, commaIdx + 2)}
        <span className="text-primary-ink">{children.slice(commaIdx + 2)}</span>
      </h1>
    );
  }
  return <h1 className={HEADING_CLASS}>{children}</h1>;
}

function Introduction({ children }: { children: string }) {
  return (
    <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-muted">
      {children}
    </p>
  );
}

function Action({ children }: ContentProps) {
  return (
    <div className="mt-6">
      <SiteLink href="/prices/" className="button px-6 py-3 text-lg">
        {children}
      </SiteLink>
    </div>
  );
}

function HeroSection({ children }: ContentProps) {
  const teaserItems = services.filter((s) => s.featured && s.available).slice(0, 3);
  const edge = { '--edge-fill': 'var(--paper)' } as CSSProperties;

  return (
    <section
      className="bg-paper-grain edge-hang edge-pinked pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-20"
      style={edge}
    >
      {/* Background decoration: art-deco rays behind the shop window */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="sunburst [--sun-x:50%] [--sun-y:30%] lg:[--sun-x:72%] lg:[--sun-y:45%]" />
      </div>

      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,38rem)]">
          {/* Arched shop window: first on mobile, right-hand column on desktop */}
          <div className="relative order-1 lg:col-start-2 lg:row-start-1">
            <div className="shop-window mr-2.5 sm:mr-3">
              <HeroScene className="aspect-[4/3] w-full lg:aspect-square" />
            </div>
            {/* A claim tag hanging off the window casing */}
            <div
              className="claim-tag-sway absolute right-0 top-12 hidden origin-top rotate-12 sm:block lg:top-16"
              aria-hidden="true"
            >
              <ClaimTagMark className="h-20 w-15 drop-shadow-[3px_4px_0_var(--ink)]" />
            </div>
          </div>

          <div className="order-2 lg:col-start-1 lg:row-start-1 lg:pb-24 lg:pt-4">
            <SteamCurlDivider className="steam-rise mb-3 hidden h-9 w-28 sm:block" />
            {children}

            {teaserItems.length > 0 ? (
              <ul aria-label="Featured rates" className="mt-6 flex flex-wrap gap-2.5">
                {teaserItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 rounded-xs border-2 border-ink bg-tag py-1 pl-2 pr-3 font-mono text-sm text-ink shadow-[2px_2px_0_var(--ink)]"
                  >
                    <span className="claim-tag-grommet !h-2.5 !w-2.5" aria-hidden="true" />
                    <span>{item.name.split(',')[0]}</span>
                    <strong className="font-normal text-primary-ink">
                      {formatPrice(item.price)} {formatUnit(item.unit)}
                    </strong>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {sameDayCutoffs.length > 0 ? (
            /* Ticket stub: after the copy on mobile; tucked over the window's lower-left corner on desktop */
            <div className="relative z-20 order-3 lg:col-start-2 lg:row-start-1 lg:-mb-12 lg:-ml-24 lg:w-[25rem] lg:self-end lg:-rotate-2">
              <CutoffStub
                cutoffs={sameDayCutoffs}
                hours={business.hours}
                timeZone={business.timeZone}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export const Hero = Object.assign(HeroSection, { Heading, Introduction, Action });
