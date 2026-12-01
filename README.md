# Vintage Steam Laundry (`next-laundry-vintage`)

A 1920s steam-laundry static website template built with Next.js, Tailwind CSS v4 and the Jamstacks theme/support-form integration. Designed for neighbourhood dry cleaners and laundries with clear claim-tag price rails, a live same-day cutoff stub, a garment care-label decoder and cargo-trike pickup and delivery zones.

Local development requires Node 24 or later and npm. To preview locally:

```sh
npm ci
npm run dev
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with the painted pressing room in an arched shop window (light/dark versions), live same-day cutoff stub, cutoff timetable, featured price rail, four-stage care ledger, delivery zone route teaser, care-label ribbon, Find us enamel plate and `DryCleaningOrLaundry` JSON-LD |
| `/prices/` | Full price list with sticky category jump stubs, progressive "Same-day only" filter, Wash & fold scale, claim-tag rails, linen ledger, special-care tags, compact cutoff stub and counter notes |
| `/care/` | Interactive satin-ribbon care-label decoder (definition list without JS), seven-fabric pressing-room notebook and pocket-check slip |
| `/delivery/` | Cargo-trike pickup & delivery flow, six zone route stations, morning/evening pickup windows, folded-ticket FAQs and enquiry CTA |
| `/contact/` | Hosted Jamstacks support form when configured (email fallback when unconfigured), visible email with copy button, phone, hours and pinned "Useful to include" slip |
| `/404.html` | Themed "Lost in the wash" page with the Unclaimed odd-sock illustration |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Business display name (`name`), meta description, hostname (`domain`), IANA `timeZone` and Jamstacks `siteId`/`cdnUrl`. Renaming `name` here updates the header, footer, hero transom overlay, `<title>`, metadata and structured data automatically. |
| `content/business.ts` | Email, phone (leave blank to hide), street address, Find us note, weekly opening hours and Contact page enquiry copy |
| `content/services.ts` | Service categories, per-item/per-lb prices, `sameDay` eligibility, `turnaround`, `available` (`false` shows a `PAUSED` stamp and hides from the same-day filter) and `featured` (3–6 items on the Home rail) |
| `content/cutoffs.ts` | Same-day drop-off and ready times per weekday (drives the hero stub, timetable board and footer line) |
| `content/delivery.ts` | Pickup & delivery zones, neighbourhoods, days, fees, free-delivery minimums and pickup windows (empty zones hide the Home teaser and show a neutral notice on `/delivery/`) |
| `content/care.ts` | Ten care-label symbols and seven fabric notebook entries |
| `app/page.tsx`, `app/*/page.tsx` | Page-specific headings, prose, labels and calls to action (written verbatim in JSX) |
| `app/tailwind.input.css` | "Starched morning" (light) and "boiler room at night" (dark) colour tokens, textures, claim-tag/stamp/ribbon styles, reduced-motion and print rules |
| `components/art/` | `hero-scene.tsx` (swaps `public/hero-light.webp` and `public/hero-dark.webp` with the theme; replace both files together to change the hero painting) `page-head-scenes.tsx` (arched shop-window scenes for the inner page heads: price rail, pressing bench, delivery street, counter desk) and inline SVG illustrations (clothesline, cargo trike, flat iron, counter bell, station clock, hanging scale, linen pile, 404 sock, 10 care symbols and icons) |
| `lib/structured-data.ts` | `DryCleaningOrLaundry` schema.org JSON-LD derived from `content/` |
| `app/sitemap.ts` | Static sitemap listing all public routes |

### Most frequent owner edits

- **Change a price or pause a service:** edit `content/services.ts` (for example, update `trousers.price` or set `sweater.available = false`). Run `npm run check` to validate IDs, decimals and same-day rules.
- **Adjust a same-day cutoff:** edit `dropOffBy` or `readyFrom` in `content/cutoffs.ts`. The hero stub, timetable board and footer update automatically.
- **Add a neighbourhood or change a zone fee:** edit `content/delivery.ts`.
- **Update holiday or counter hours:** edit `business.hours` in `content/business.ts`.

## Typography & appearance

Self-hosted via `@fontsource` (all licensed under the SIL Open Font License 1.1):

- **Bevan** (`@fontsource/bevan`) — display headings, wordmark, transom and oversized numerals
- **Alegreya** (`@fontsource-variable/alegreya`) — body copy and small-caps navigation
- **Xanh Mono** (`@fontsource/xanh-mono`) — claim-tag numbers, prices, cutoff times and rubber stamps

Light and dark themes use the `jamstacks` package's `ThemeProvider`, `ThemeScript` and `DarkModeToggle`.

## Public configuration & Contact contract

```json
{
  "name": "The Larkspur Steam Laundry",
  "description": "Neighbourhood dry cleaning, laundered shirts and wash & fold with clear prices, same-day cutoffs and pickup and delivery by cargo trike.",
  "domain": "next-laundry-vintage.jamstacks.net",
  "timeZone": "America/Los_Angeles",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config `timeZone` |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only on `/contact/` when configured. Without a site ID, no embed host or script is rendered and the email fallback is shown. Navigation to and from `/contact/` always uses full-document links via `SiteLink`.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Gallery metadata and light/dark captures live in `jamstacks/` (removable for customer sites) and are checked separately with `node --test jamstacks/config.test.mjs`.
