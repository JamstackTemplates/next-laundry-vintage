import type { Metadata } from 'next';
import { business } from '../../content/business';
import { CounterDeskScene } from '../../components/art/page-head-scenes';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { groupOpeningHours } from '../../lib/cutoffs';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const addressLine = business.address;
  const hourGroups = groupOpeningHours(business.hours);

  return (
    <>
      <PageHead
        eyebrow="Counter desk"
        title={business.enquiries.title}
        motif={<CounterDeskScene />}
      >
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <section className="bg-paper-grain py-12 sm:py-16">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          {/* Left column: Counter bell motif (mobile) + enamel contact plate + pinned slip */}
          <aside
            aria-label="Contact details"
            className="space-y-6 lg:col-span-5"
          >
            <div className="enamel-plate p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow">Direct line</p>
                {business.hours.length > 0 ? (
                  <OpenBadge hours={business.hours} timeZone={business.timeZone} />
                ) : null}
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <h2 className="text-xl text-ink">Email</h2>
                  <p className="mt-1">
                    <a
                      className="text-link wrap-anywhere font-mono text-sm"
                      href={`mailto:${business.email}`}
                    >
                      {business.email}
                    </a>
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <CopyEmail email={business.email} />
                  </div>
                </div>

                {business.phone ? (
                  <div className="border-t border-dashed border-line pt-4">
                    <h2 className="text-xl text-ink">Phone</h2>
                    <p className="mt-1 font-mono text-sm">
                      <a
                        className="text-link"
                        href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                      >
                        {business.phone}
                      </a>
                    </p>
                  </div>
                ) : null}

                {addressLine ? (
                  <div className="border-t border-dashed border-line pt-4">
                    <h2 className="text-xl text-ink">Counter address</h2>
                    <p className="mt-1 text-base text-muted">{addressLine}</p>
                  </div>
                ) : null}

                {hourGroups.length > 0 ? (
                  <div className="border-t border-dashed border-line pt-4">
                    <h2 className="text-xl text-ink">Counter hours</h2>
                    <ul className="mt-2 space-y-1 text-sm text-muted">
                      {hourGroups.map((g) => (
                        <li key={g.daysLabel} className="flex justify-between gap-2">
                          <span className="font-semibold text-ink">
                            {g.daysLabel}
                          </span>
                          <span className="font-mono text-xs">
                            {g.hoursLabel}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Pinned paper slip: Useful to include */}
            <div className="rounded-ui border-2 border-dashed border-ink bg-tag p-6">
              <p className="eyebrow">Pinned slip</p>
              <h2 className="mt-1 text-xl text-ink">
                Useful to include in your message
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-ink">
                {business.enquiries.usefulToInclude.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right column: Hosted form (or email fallback) on a large claim-tag panel */}
          <section
            aria-label="Enquiry form"
            className="lg:col-span-7"
          >
            <div className="claim-tag px-6 pb-8 pt-10 sm:px-8">
              <span
                className="claim-tag-grommet absolute left-1/2 top-3 -translate-x-1/2"
                aria-hidden="true"
              />
              <div className="mb-5 border-b border-ink/25 pb-3">
                <p className="font-mono text-xs uppercase tracking-widest text-copper">
                  Counter enquiry slip
                </p>
                <p className="mt-1 text-sm text-muted">
                  Write to ask about stains, fabrics, quotes or a cargo-trike
                  pickup. Arrangements are confirmed only when we reply.
                </p>
              </div>

              {hosted ? (
                <div className="rounded-ui border border-line bg-surface p-5 sm:p-6">
                  <JamstacksSupportForm
                    siteId={site.jamstacksSite}
                    embedUrl={site.jamstacksEmbedUrl}
                    email={business.email}
                  />
                </div>
              ) : (
                <div className="rounded-ui border-2 border-ink bg-surface p-6">
                  <h2 className="text-2xl text-ink">Write to us directly</h2>
                  <p className="mt-3 text-base text-muted">
                    The online enquiry form is not connected right now. Please
                    send your message to{' '}
                    <a
                      className="text-link wrap-anywhere"
                      href={`mailto:${business.email}`}
                    >
                      {business.email}
                    </a>{' '}
                    using the details alongside, and we will reply to confirm
                    any pickup window or price.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
