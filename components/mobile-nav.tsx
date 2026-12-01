'use client';

import { useState } from 'react';
import { SiteLink } from './site-link';

export interface NavItem {
  href: string;
  label: string;
}

/** Mobile hanging claim-tag menu drawer. */
export function MobileNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-tag-menu"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-11 items-center gap-2 rounded-ui border-2 border-ink bg-tag px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink"
      >
        <span>{open ? 'Close' : 'Menu'}</span>
        <span aria-hidden="true">{open ? '×' : '≡'}</span>
      </button>

      {open ? (
        <div
          id="mobile-tag-menu"
          className="claim-tag absolute right-0 top-[calc(100%+0.75rem)] z-50 w-56 px-5 pb-5 pt-7"
        >
          <span
            className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
            aria-hidden="true"
          />
          <nav aria-label="Mobile" className="mt-2 flex flex-col gap-3">
            {items.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                onClick={() => setOpen(false)}
                className="small-caps border-b border-line pb-2 text-base font-semibold text-ink no-underline hover:text-primary-ink"
              >
                {item.label}
              </SiteLink>
            ))}
            <SiteLink
              href="/contact/"
              markCurrent="page"
              onClick={() => setOpen(false)}
              className="button mt-1 w-full text-center text-sm"
            >
              Contact
            </SiteLink>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
