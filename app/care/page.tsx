import type { Metadata } from 'next';
import { careSymbols, fabrics } from '../../content/care';
import { PressingBenchScene } from '../../components/art/page-head-scenes';
import { SteamCurlDivider } from '../../components/art/dividers';
import { CareDecoder } from '../../components/care-decoder';
import { PageHead } from '../../components/page-head';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Garment care',
  description:
    'Decode garment care-label symbols, see how we treat each fabric and read our pocket-check list before drop-off.',
  alternates: { canonical: absoluteUrl('/care/') },
};

export default function CarePage() {
  return (
    <>
      <PageHead
        eyebrow="Pressing room manual"
        title="Garment care"
        motif={<PressingBenchScene />}
      >
        <p>
          What we do with each fabric, and how to read the label before it
          reaches us.
        </p>
      </PageHead>

      {/* 1. Care-label decoder */}
      <section aria-labelledby="decoder-heading" className="bg-paper-grain py-12 sm:py-16">
        <div className="wrap">
          <p className="eyebrow">Satin ribbon guide</p>
          <h2 id="decoder-heading" className="mt-1 text-3xl text-ink sm:text-4xl">
            Care-label decoder
          </h2>
          <p className="mt-2 mb-8 max-w-(--measure) text-lg text-muted">
            Every little tub, triangle and iron stitched into a seam tells us
            how the cloth behaves under heat, water and solvent.
          </p>
          <CareDecoder symbols={careSymbols} />
        </div>
      </section>

      {/* 2. Fabric notebook (ruled pressing-room ledger) */}
      <section
        aria-labelledby="fabric-notebook-heading"
        className="bg-subway-tile edge-hang edge-pinked border-t-2 border-ink py-12 [--edge-fill:var(--tile)] sm:py-16"
      >
        <div className="wrap">
          <p className="eyebrow">Bench ledger</p>
          <h2
            id="fabric-notebook-heading"
            className="mt-1 text-3xl text-ink sm:text-4xl"
          >
            Fabric notebook
          </h2>
          <p className="mt-2 mb-8 max-w-(--measure) text-lg text-muted">
            How we clean and press the seven cloths we see most across the
            counter, plus one habit that keeps each garment longer at home.
          </p>

          <div className="rounded-ui border-2 border-ink bg-surface">
            <div className="hidden grid-cols-[220px_1fr_1fr] gap-6 border-b-2 border-ink bg-tag/60 px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink md:grid">
              <span>Fabric</span>
              <span>Our method</span>
              <span>At home</span>
            </div>
            <ul className="divide-y divide-line">
              {fabrics.map((fabric) => (
                <li
                  key={fabric.id}
                  className="grid gap-4 px-6 py-5 md:grid-cols-[220px_1fr_1fr] md:gap-6"
                >
                  <h3 className="font-display text-xl text-primary-ink">
                    {fabric.name}
                  </h3>
                  <div>
                    <span className="mb-1 block font-mono text-[0.72rem] uppercase tracking-wider text-copper md:hidden">
                      Our method
                    </span>
                    <p className="text-base text-ink">{fabric.method}</p>
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[0.72rem] uppercase tracking-wider text-copper md:hidden">
                      At home
                    </span>
                    <p className="text-base italic text-muted">{fabric.homeTip}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Before you bring it in (torn pocket-check slip) */}
      <section aria-labelledby="pocket-check-heading" className="bg-paper-grain py-12 sm:py-16">
        <div className="wrap">
          <div className="mx-auto max-w-2xl rounded-ui border-2 border-dashed border-ink bg-tag p-6 shadow-[var(--shadow-tag)] sm:p-8">
            <p className="eyebrow">Pocket-check slip</p>
            <h2
              id="pocket-check-heading"
              className="mt-1 text-3xl text-ink"
            >
              Before you bring it in
            </h2>
            <ul className="mt-5 space-y-3.5 text-lg text-ink">
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2 border-ink bg-surface font-mono text-xs font-bold text-primary"
                >
                  ✓
                </span>
                <span>Empty every pocket</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2 border-ink bg-surface font-mono text-xs font-bold text-primary"
                >
                  ✓
                </span>
                <span>Point out stains and what caused them</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2 border-ink bg-surface font-mono text-xs font-bold text-primary"
                >
                  ✓
                </span>
                <span>Tell us about loose buttons or open seams</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2 border-ink bg-surface font-mono text-xs font-bold text-primary"
                >
                  ✓
                </span>
                <span>
                  Bring matching pieces together so suits are cleaned as a set
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Closing note on a bluing band */}
      <section className="bg-bluing-band edge-perforated relative pb-16 pt-12 text-center">
        <div className="wrap flex flex-col items-center">
          <SteamCurlDivider tone="light" className="mb-3 h-8 w-24" />
          <p className="max-w-2xl font-serif text-xl leading-relaxed text-on-bluing sm:text-2xl">
            If a label says do not dry clean, we&apos;ll tell you before we
            start and suggest the gentlest safe method.
          </p>
        </div>
      </section>
    </>
  );
}
