import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { ClaimTagMark } from './art/dividers';
import { MobileNav, type NavItem } from './mobile-nav';
import { SiteLink } from './site-link';

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/prices/', label: 'Prices' },
  { href: '/care/', label: 'Garment care' },
  { href: '/delivery/', label: 'Pickup & delivery' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-xs">
      <div className="wrap flex min-h-20 items-center justify-between gap-3 py-2.5">
        <SiteLink
          href="/"
          className="flex min-w-0 max-w-[14rem] items-center gap-2.5 text-ink no-underline hover:no-underline sm:max-w-[20rem] lg:max-w-[24rem]"
        >
          <ClaimTagMark className="h-9 w-7 shrink-0" />
          <span className="line-clamp-2 font-display text-base leading-[1.12] tracking-tight text-ink sm:text-lg">
            {business.name}
          </span>
        </SiteLink>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                className="small-caps text-base font-semibold text-ink no-underline hover:text-primary-ink hover:underline"
              >
                {item.label}
              </SiteLink>
            ))}
            <SiteLink
              href="/contact/"
              markCurrent="page"
              className="button min-h-10 px-4 py-1.5 text-sm"
            >
              Contact
            </SiteLink>
          </nav>

          <DarkModeToggle />
          <MobileNav items={NAV_ITEMS} />
        </div>
      </div>
      {/* Striped shop awning hanging from the sign board */}
      <div className="awning-wrap absolute inset-x-0 top-full" aria-hidden="true">
        <div className="awning" />
      </div>
    </header>
  );
}
