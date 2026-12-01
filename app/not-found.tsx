import { UnclaimedSockArt } from '../components/art/illustrations';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="bg-subway-tile edge-hang edge-scallop py-16 [--edge-fill:var(--tile)] sm:py-24">
      <div className="wrap flex flex-col items-center text-center">
        <UnclaimedSockArt className="h-auto w-full max-w-[340px]" />
        <p className="eyebrow mt-6">Ticket No. 404</p>
        <h1 className="mt-2 text-4xl text-ink sm:text-5xl">Lost in the wash</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          That page came out of the drum without its tag. Try the price list or
          head back to the counter.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <SiteLink href="/" className="button">
            Back to the counter
          </SiteLink>
          <SiteLink href="/prices/" className="button button-quiet">
            See the price list
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
