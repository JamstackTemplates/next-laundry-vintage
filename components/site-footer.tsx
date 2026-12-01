import { business } from '../content/business';
import { sameDayCutoffs } from '../content/cutoffs';
import { formatClock12, groupCutoffs, groupOpeningHours } from '../lib/cutoffs';
import { ClotheslineDivider } from './art/dividers';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const addressLine = business.address;
  const hourGroups = groupOpeningHours(business.hours);
  const cutoffGroups = groupCutoffs(sameDayCutoffs);

  return (
    <footer className="bg-bluing-band pt-5 text-on-bluing">
      <ClotheslineDivider variant="footer" />

      <div className="wrap py-12">
        <div className="grid gap-8 border-b border-copper/50 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg leading-snug text-on-bluing">
              {business.name}
            </p>
            {addressLine ? (
              <p className="mt-3 text-sm text-on-bluing-muted">{addressLine}</p>
            ) : null}
            {hourGroups.length > 0 ? (
              <ul className="mt-3 space-y-1 text-sm text-on-bluing-muted">
                {hourGroups.map((g) => (
                  <li key={g.daysLabel}>
                    <span className="font-semibold text-on-bluing">{g.daysLabel}:</span>{' '}
                    {g.hoursLabel}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-copper">
              Counter desk
            </p>
            <p className="mt-3 text-sm">
              <a
                href={`mailto:${business.email}`}
                className="wrap-anywhere text-on-bluing underline decoration-copper underline-offset-4 hover:text-tag"
              >
                {business.email}
              </a>
            </p>
            {business.phone ? (
              <p className="mt-2 font-mono text-sm text-on-bluing">
                <a
                  href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                  className="text-on-bluing no-underline hover:underline"
                >
                  {business.phone}
                </a>
              </p>
            ) : null}
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-copper">
              Around the shop
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <SiteLink href="/" className="text-on-bluing no-underline hover:underline">
                  Home
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/prices/" className="text-on-bluing no-underline hover:underline">
                  Prices
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/care/" className="text-on-bluing no-underline hover:underline">
                  Garment care
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/delivery/" className="text-on-bluing no-underline hover:underline">
                  Pickup &amp; delivery
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/contact/" className="text-on-bluing no-underline hover:underline">
                  Contact
                </SiteLink>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-copper">
              Same-day cutoffs
            </p>
            {cutoffGroups.length > 0 ? (
              <ul className="mt-3 space-y-1.5 font-mono text-xs leading-relaxed text-on-bluing-muted">
                {cutoffGroups.map((g) => (
                  <li key={g.daysLabel}>
                    <span className="text-on-bluing">{g.daysLabel}:</span> drop off by{' '}
                    {formatClock12(g.dropOffBy)}, ready {formatClock12(g.readyFrom)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-on-bluing-muted">
                Standard turnaround applies across all services.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-on-bluing-muted">
          <p>{business.name}</p>
          <span title="Made with love by jamstacks.net">
            with{' '}
            <span role="img" aria-label="love">
              ❤️
            </span>{' '}
            <a
              className="text-on-bluing no-underline hover:underline"
              href="https://jamstacks.net"
            >
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
