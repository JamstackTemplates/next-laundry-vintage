# Website plan

This repository already contains the GitHub template files. To build this website, tell the coding
agent **`Implement plan/PLAN.md`**. The agent should read the
[build instructions](PROMPT_TEMPLATE.md) in this folder and the root [AGENTS.md](../AGENTS.md), then
implement the brief below.

## Business and audience

- Business and website purpose — The Larkspur Steam Laundry is a fictional neighbourhood dry cleaner
  and laundry with a walk-in counter, a pressing room and a cargo-trike pickup and delivery round. It
  serves busy locals who need shirts, suits and household linen cleaned properly and back quickly:
  office workers, renters without a washer, families with bulky bedding, and people with one precious
  garment (silk, wool, a wedding dress). This is a **sample for the Jamstacks gallery**; every detail
  below is fictitious.
- Visitor priority — The home page answers **"What will it cost, and can I have it back today?"** on the
  first screen: the hero shows today's same-day cutoff stub and a short price teaser. The single primary
  action is **See prices and cutoffs** (`/prices/`). The secondary action, used lower on the page and on
  the delivery page, is **Ask about a pickup** (`/contact/`).
- Business details (all stored once in `content/business.ts`):
  - Email: `counter@larkspursteam.example` (always visible on Contact and in the footer)
  - Phone: `(503) 555-0146`
  - Address: `1418 SE Hawthorne Blvd, Portland, OR 97214`, a short walk east of the Hawthorne
    Bridge (public landmark)
  - Opening hours: Monday–Friday 7:00 a.m.–7:00 p.m.; Saturday 8:00 a.m.–4:00 p.m.; Sunday closed
  - Same-day cutoffs: Monday–Friday drop off by 9:30 a.m., ready from 5:30 p.m.; Saturday drop off by
    8:30 a.m., ready from 1:00 p.m.; no same-day service on Sunday
  - Service area: six pickup and delivery zones (see Core content)
  - Time zone: `America/Los_Angeles` (also set `timeZone` in `site.config.json`)
- Public metadata:
  - Meta description: "Neighbourhood dry cleaning, laundered shirts and wash & fold with clear prices,
    same-day cutoffs and pickup and delivery by cargo trike."
  - Domain: `next-laundry-vintage.jamstacks.net`
  - schema.org type: `DryCleaningOrLaundry`, with `openingHoursSpecification`, `address`, `telephone`,
    `email`, `areaServed` (zone names) and `priceRange` `$$`, all derived from content.
  - Template ID: `next-laundry-vintage`; gallery type `laundry`, style `vintage`.
  - Gallery name: **Vintage Steam Laundry**
  - Gallery description: "A 1920s steam-laundry design for dry cleaners and laundries: claim-tag price
    rails, a same-day cutoff stub, a care-label decoder and pickup zones on a route line."

## Pages and content

Navigation (compact): **Prices**, **Garment care**, **Pickup & delivery**, **Contact**. The wordmark
links Home.

- Home (`/`):
  - Hero headline (one plain string, the single child of `Hero.Heading`): "Clean shirts by supper,
    pressed the old-fashioned way."
  - Hero introduction (one plain string): "Drop off before the morning cutoff and collect the same
    evening, or let our cargo trike pick up and bring it back folded, hung and tagged."
  - Primary action: "See prices and cutoffs" → `/prices/`
  - Sections in order:
    1. Hero, with today's same-day cutoff stub and the open-now badge
    2. Same-day timetable: "Today by tonight" with the cutoff board for every day
    3. Price rail teaser: "On the line this week", five featured price tags, link "Full price list"
    4. How we care for it: four stamped steps (Tag, Treat, Press, Wrap)
    5. Pickup & delivery teaser: "We come to you", zones on a route line, action "Ask about a pickup"
    6. Read your care label: one woven label with five symbols, link "Decode every symbol"
    7. Find us: address, hours, phone, email, map link, open-now status
- Prices (`/prices/`, nav "Prices") — every service and price, and which ones qualify for same-day.
  1. Page head: "Price list", intro "Prices are per item unless marked. Tags marked same-day are ready
     the same evening when dropped off before the cutoff."
  2. Category jump stubs (anchor links) and a "Same-day only" filter toggle
  3. Wash & fold (by weight)
  4. Laundered shirts
  5. Dry cleaning
  6. Pressing only
  7. Household & bedding
  8. Special care
  9. Same-day cutoff stub (compact repeat of the timetable) and notes: "Prices marked 'from' depend on
     fabric, trims and size; we confirm before cleaning." "Stains are treated free of charge, but we
     can't promise every stain will lift."
- Garment care (`/care/`, nav "Garment care") — explains how each fabric is handled and decodes care
  labels.
  1. Page head: "Garment care", intro "What we do with each fabric, and how to read the label before
     it reaches us."
  2. Care-label decoder (the symbol collection)
  3. Fabric notebook: each fabric with our method and a home tip
  4. Before you bring it in: a pocket-check checklist ("Empty every pocket", "Point out stains and
     what caused them", "Tell us about loose buttons or open seams", "Bring matching pieces together
     so suits are cleaned as a set")
  5. A short note: "If a label says do not dry clean, we'll tell you before we start and suggest the
     gentlest safe method."
- Pickup & delivery (`/delivery/`, nav "Pickup & delivery") — explains the zones, fees, windows and
  how to arrange a pickup.
  1. Page head: "Pickup & delivery", intro "Leave a bag on the step and we'll bring it back clean,
     usually two working days later."
  2. How it works: four steps (Send an enquiry, We confirm a window, We collect, We return)
  3. Zones on a route line with days, fee and free-delivery minimum
  4. Pickup windows timetable
  5. Questions: "What if I'm not home?", "Can I mix laundry and dry cleaning in one bag?", "How do I
     pay?" (answer: "We send the bill when your order is ready; nothing is charged through this
     website."), "Is same-day available by delivery?" (answer: "Not by delivery; same-day is for
     counter drop-offs before the cutoff.")
  6. Action: "Ask about a pickup" → `/contact/`
- Contact (`/contact/`, nav "Contact") — see Contact below.
- 404 (themed): heading "Lost in the wash", text "That page came out of the drum without its tag.
  Try the price list or head back to the counter.", links to Home and Prices.
- Add `/prices/`, `/care/` and `/delivery/` to the sitemap with per-page metadata.

### Core content

All collections are typed, documented and validated, with IDs that are unique, lowercase and
URL-safe. Currency is USD; prices are stored as numbers in dollars and formatted at runtime.

- `content/business.ts`: name (mirrors `site.config.json`), email, phone, address parts, map query,
  opening hours (`OpeningHours[]` for the existing helper), time zone, and the Find us sentence
  ("A short walk east of the Hawthorne Bridge, with two loading spaces out front.").
- `content/cutoffs.ts` — same-day cutoffs. Fields: `day`, `dropOffBy` (`HH:MM`), `readyFrom`
  (`HH:MM`). Days without an entry have no same-day service.

  | day | dropOffBy | readyFrom |
  | --- | --- | --- |
  | Monday–Friday (one entry each) | 09:30 | 17:30 |
  | Saturday | 08:30 | 13:00 |

  Validation: `dropOffBy` is after opening, `readyFrom` is after `dropOffBy`, and both are before
  closing that day; no same-day entry on a closed day; no time crosses midnight.
- `content/services.ts` — the price list. Category fields: `id`, `title`, `summary`. Item fields:
  `id`, `categoryId`, `name`, `price` (USD), `unit` (`item` | `lb` | `panel` | `set`), `priceFrom`
  (boolean, shows "from"), `minimum` (optional USD order minimum), `sameDay` (boolean), `turnaround`
  (text when not same-day, e.g. "3 working days"), `note` (optional), `available` (boolean; false
  shows a "Paused" stamp and is excluded from the same-day filter), `featured` (boolean, Home rail).

  | category | id | name | price | unit | from | sameDay | turnaround | available | featured |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | wash-fold | wash-fold | Wash & fold | 2.25 | lb | no | yes | — (minimum $22.50) | yes | yes |
  | wash-fold | wash-fold-delicates | Delicates, hand washed | 4.50 | lb | no | no | 2 working days | yes | no |
  | shirts | shirt-hanger | Laundered shirt, on a hanger | 3.75 | item | no | yes | — | yes | yes |
  | shirts | shirt-folded | Laundered shirt, folded & boxed | 4.25 | item | no | yes | — | yes | no |
  | shirts | shirt-linen | Linen shirt, hand finished | 6.50 | item | no | no | 2 working days | yes | no |
  | dry-cleaning | suit-two-piece | Two-piece suit | 21.00 | set | no | yes | — | yes | yes |
  | dry-cleaning | trousers | Trousers or skirt | 10.50 | item | no | yes | — | yes | no |
  | dry-cleaning | blazer | Blazer or sports coat | 12.00 | item | no | yes | — | yes | no |
  | dry-cleaning | dress | Dress | 16.00 | item | yes | no | 2 working days | yes | yes |
  | dry-cleaning | silk-blouse | Silk blouse | 11.00 | item | no | no | 2 working days | yes | no |
  | dry-cleaning | sweater | Sweater or knit | 9.50 | item | no | yes | — | yes | no |
  | dry-cleaning | winter-coat | Winter coat | 28.00 | item | yes | no | 3 working days | yes | no |
  | pressing | press-shirt | Shirt, press only | 3.25 | item | no | yes | — | yes | no |
  | pressing | press-trousers | Trousers, press only | 6.00 | item | no | yes | — | yes | no |
  | pressing | press-suit | Suit, press only | 12.00 | set | no | yes | — | yes | no |
  | household | duvet-queen | Duvet, queen or king | 34.00 | item | no | no | 3 working days | yes | yes |
  | household | blanket-wool | Wool blanket | 22.00 | item | no | no | 3 working days | yes | no |
  | household | table-linen | Tablecloth or napkins, pressed | 4.50 | item | yes | no | 2 working days | yes | no |
  | household | curtains | Curtains, lined | 14.00 | panel | yes | no | 5 working days | yes | no |
  | special | wedding-gown | Wedding gown, cleaned & boxed | 245.00 | item | yes | no | 3 weeks | yes | no |
  | special | down-jacket | Down jacket | 32.00 | item | no | no | 4 working days | yes | no |
  | special | leather-suede | Leather or suede | 65.00 | item | yes | no | 3 weeks | no | no |

  Category summaries: wash-fold "Washed, dried and folded by weight, sorted by colour."; shirts
  "Washed, lightly starched to taste and pressed on our shirt buck."; dry-cleaning "Solvent-cleaned,
  spotted by hand and steam finished."; pressing "Clean garments steam pressed and hung."; household
  "Bedding, table linen and curtains."; special "Garments that need a slower hand." Leather-suede note:
  "Paused while our specialist partner is closed for the season."

  Validation: unique item and category IDs; every `categoryId` exists; price > 0 and ≤ 1000 with at
  most two decimals; `sameDay` items must not set `turnaround`, and non-same-day items must; an item
  marked `sameDay` must be `available`; 3–6 featured items; failures name the item ID.
- `content/care.ts`:
  - Care symbols (`id`, `family` (`wash` | `bleach` | `dry` | `iron` | `professional`), `label`,
    `meaning`, `whatWeDo`), drawn as inline SVG keyed by `id`:
    `wash-30` (tub with one dot, "Machine wash cold", "We wash it cool with your colours"),
    `hand-wash` (tub with hand, "Hand wash only", "Delicates wash at the sink, by hand"),
    `do-not-wash` (crossed tub, "Do not wash", "We dry clean or spot clean instead"),
    `no-bleach` (crossed triangle, "Do not bleach", "Oxygen-free stain treatment only"),
    `tumble-low` (square, circle, one dot, "Tumble dry low", "Low heat, taken out damp for pressing"),
    `line-dry` (square with curved top line, "Line dry", "Hung in the drying room"),
    `iron-medium` (iron with two dots, "Iron warm", "Pressed through a cloth"),
    `do-not-iron` (crossed iron, "Do not iron", "Steamed on a form instead"),
    `dry-clean` (circle with P, "Dry clean", "Our standard dry-clean process"),
    `do-not-dry-clean` (crossed circle, "Do not dry clean", "We call you before choosing a method").
  - Fabrics (`id`, `name`, `method`, `homeTip`): `cotton-shirting`, `wool-suiting`, `silk`, `linen`,
    `cashmere-knit`, `down`, `beaded-sequinned`, each with one or two concrete sentences, e.g.
    silk: method "Dry cleaned cool, spotted by hand and pressed through a cloth.", home tip "Keep
    perfume and deodorant off silk; both leave rings we can't always lift."
- `content/delivery.ts`:
  - Zones (`id`, `name`, `neighbourhoods` (array of names, displayed as a list), `days` (from the
    weekday list), `fee` (USD), `freeOver` (USD or null)):

    | id | name | neighbourhoods | days | fee | freeOver |
    | --- | --- | --- | --- | --- | --- |
    | zone-1 | Zone 1 | Buckman, Hosford-Abernethy, Sunnyside | Mon–Sat | 0 | null |
    | zone-2 | Zone 2 | Richmond, Kerns, Laurelhurst | Mon–Fri | 5 | 40 |
    | zone-3 | Zone 3 | Brooklyn, Creston-Kenilworth | Mon, Wed, Fri | 5 | 40 |
    | zone-4 | Zone 4 | Downtown, Pearl District | Tue, Thu | 8 | 60 |
    | zone-5 | Zone 5 | Sellwood, Woodstock | Tue, Fri | 10 | 75 |
    | zone-6 | Zone 6 | Irvington, Grant Park | Wed | 10 | 75 |

  - Pickup windows (`id`, `label`, `start`, `end`, `days`): `morning` "Morning round" 07:00–10:00
    Mon–Sat; `evening` "Evening round" 17:00–20:00 Mon–Fri. Validate start < end, no crossing
    midnight, and every zone day is covered by at least one window.
  - Standard return: "two working days" (text field) and bag note ("Use any bag; we'll swap it for
    one of ours on the first visit.").
- Owner's most frequent edits: a price change in `content/services.ts`; pausing or resuming an item
  (`available`); changing a same-day cutoff in `content/cutoffs.ts`; adding a neighbourhood or
  changing a zone fee in `content/delivery.ts`; holiday hours in `content/business.ts`.

- Contact (`/contact/`):
  - Purpose: questions about stains, fabrics and prices, and pickup or delivery enquiries.
  - Heading "Ask at the counter"; introduction "Send a question or ask about a pickup. Pickups,
    quotes and special-care work are only arranged once we reply to confirm a window and price."
  - "Useful to include in your message": your neighbourhood or cross street (for pickups); the
    day and window you'd prefer (morning or evening round); what you're sending and roughly how
    much; any stains, fabrics or labels we should know about; whether you need anything back by a
    certain date.
  - The hosted form has only name, email and message; everything above goes in the message text.
  - Public email always visible beside the form (with copy button), plus phone and hours from
    `content/business.ts`.
  - Wording rule: pickups, deliveries, quotes and special-care jobs are *enquiries*. Nothing may say
    a pickup is booked, scheduled, confirmed or paid for by sending the form.

## Design and behavior

- Visual direction — **"Bluing, starch and claim tags"**: a 1920s neighbourhood steam laundry. White
  subway-tiled pressing room, enamel shop signs, laundry-bluing blue, starch-box cream, copper boiler
  pipes and pinked paper claim tags on string. Layout is a counter-and-rail system: sections are
  bands of tiled wall, starch-cream paper and deep bluing, separated by a clothesline divider; content
  hangs from rails rather than sitting in boxes.
  - Display font: **Bevan** (`@fontsource/bevan`), a heavy slab serif for headings, the wordmark and
    oversized cutoff numerals.
  - Body font: **Alegreya** (`@fontsource-variable/alegreya`), a warm book serif for copy, with its
    small caps for labels.
  - Tag and ticket font: **Xanh Mono** (`@fontsource/xanh-mono`) for claim-tag numbers, prices,
    times and stamps.
  - None of these are used by sibling templates (checked against the built `next-*` checkouts; the
    closest siblings, `next-cleaning-sparkle` and `next-tailor-editorial`, use Young Serif/Lexend and
    their own families).
  - Light palette ("starched morning"):

    | token | hex | use |
    | --- | --- | --- |
    | paper | `#F5EFE0` | page background, starch-cream |
    | surface | `#FFFCF4` | tags, label ribbons |
    | tile | `#E4EBF0` | tiled-wall bands |
    | ink | `#1B2236` | text and line art |
    | muted | `#59607A` | secondary text |
    | primary (bluing) | `#2A4693` | buttons, links, bluing bands; white text 8.6:1 |
    | copper | `#A85A24` | pipes, accents, focus ring partner |
    | tag | `#EAD6A6` | claim-tag buff |
    | stamp | `#B0342B` | "Same-day" and "Paused" stamps |
    | line | `#C9BFA8` | rules, string, clothesline |

  - Dark palette ("boiler room at night"), its own mood: tiles lit by a warm bulb, bluing glows:

    | token | hex |
    | --- | --- |
    | paper | `#121829` |
    | surface | `#1B2338` |
    | tile | `#1F2A42` |
    | ink | `#EEE6D2` |
    | muted | `#A7AEC4` |
    | primary | `#3B5BC4` (white text 5.6:1) |
    | copper | `#D98A4E` |
    | tag | `#3A3222` (tags read as aged card with cream text) |
    | stamp | `#E0645A` |
    | line | `#3B4560` |

  - Textures: subtle paper grain (SVG `feTurbulence` overlay at low opacity) on cream bands; a CSS
    subway-tile pattern (offset rectangles with 1px grout lines) on tile bands; halftone dot shading
    in the artwork; faint steam curls drifting up from section edges.
  - **Signature element: the claim tag.** A pinked-edge buff card with a punched grommet hole, a
    looped string and a mono ticket number ("No. 0418", generic). Prices hang as claim tags clipped to
    a clothesline rail; the hero's cutoff is a tear-off ticket stub; the 404 is an unclaimed tag.
    Tags sway slightly on hover (disabled under reduced motion) and a red rubber stamp marks
    "SAME-DAY" or "PAUSED".
- Artwork — all inline SVG React components, no photography or stock icons. Shared style: 2px ink
  outlines with round joins, flat fills from the palette tokens (via `currentColor`/CSS variables so
  they re-theme in dark mode), halftone dot patterns for shading, copper highlights, slight hand
  wobble on long lines, and paper grain over the whole piece.
  - **Hero scene, "Pressing room"**: a tiled back wall with a copper steam pipe running across; a
    scissor-arm steam press breathing a soft cloud; a garment rail of three shirts and a suit bag on
    hangers, each with a claim tag; a wicker laundry basket of folded linen; a starch box and bluing
    bottle on a shelf; an arched window behind showing a cargo trike parked at the curb. An enamel
    sign on the wall reads the generic word "LAUNDRY". Above the window, a gilt glass transom is
    left blank: the business name sits there as live HTML text from `config.name`, wrapping to two
    lines and shrinking for long names. The scene scales to fill the right two-thirds at 1440px and
    sits above the headline, cropped to the rail and press, at 390px.
  - **Clothesline divider**: a gently sagging line with wooden pegs, end posts and one or two small
    hanging items (sock, handkerchief); spans full width between sections, variable length.
  - **Steam curl divider**: three rising curls used at the top of bluing bands and page heads.
  - **Tiled wall band**: the CSS tile pattern plus an SVG copper pipe with a pressure gauge, used
    behind the "How we care" section.
  - **Cargo trike**: a front-loading delivery tricycle with a wicker box carrying a plate with the
    generic word "LAUNDRY" and a parcel of wrapped shirts; used on the delivery teaser and page head.
  - **Iron & sleeve board**: an old flat iron on a sleeve board with a wisp of steam; used on the care
    steps and the Garment care page head.
  - **Counter bell**: a brass service bell on a wooden counter edge with a stack of tags; Contact page.
  - **Station clock**: a round wall clock with Roman numerals and a red cutoff hand marker; used with
    the same-day timetable (decorative, the hands are fixed at a neutral angle).
  - **Care symbols**: the ten care-label symbols above, drawn as small line icons on the label ribbon.
  - **Small icons**: hanger, folded shirt, scale (by weight), duvet, needle, clock, trike, pin; used in
    category stubs and step lists.
  - **404 art, "Unclaimed"**: a single odd sock hanging alone on the clothesline with an unclaimed
    claim tag ("No. 404") and a drifting steam curl.
  - **OG image (1200×630)**: the tiled wall with the clothesline of claim tags, a shirt on a hanger and
    steam rising from the press, in the light palette with a bluing band at the bottom. No words at
    all.
  - No artwork contains the business name, slogan, street, town, phone, year or prices. Signs and
    plates use only "LAUNDRY", "No. 0418"-style numbers or abstract marks; the name appears only as
    live HTML overlay on the hero transom.
- Page compositions
  - Header: starch-cream bar with a thin bluing rule below; wordmark is `config.name` in Bevan with a
    small claim-tag mark before it (the tag is decoration, never contains letters); nav in Alegreya
    small caps; Contact as a bluing button; mobile menu as a hanging tag that drops down. Long names
    wrap to two lines rather than overflow.
  - Footer: deep bluing band with tile pattern at low contrast, the clothesline divider across the top,
    columns for address/hours, email/phone, nav and today's cutoff line; copper hairlines.
  - Page heads: tiled band with a steam curl, a large Bevan title on a claim-tag-shaped plate, and a
    page-specific motif (trike, iron, tags) at the right.
  - Home:
    1. Hero: asymmetric split on paper grain. Left third: headline in Bevan (component styles the last
       sentence in bluing), introduction, primary button, and the tear-off **cutoff stub** overlapping
       the hero art's bottom edge (perforated edge, "Drop off by" / "Ready from" times, open-now
       badge). Right two-thirds: Pressing room scene with the live-name transom. At 390px: cropped
       scene on top with transom name, then headline, button and stub — all within the first screen.
       At 1440px: scene fills the right with the headline at about 88px.
    2. Same-day timetable: full-bleed deep bluing band with steam curls; station clock left; right a
       railway-departure-style board (Day / Drop off by / Ready from) in Xanh Mono with oversized
       Bevan cutoff numerals for today (browser-highlighted row).
    3. Price rail: clothesline divider becomes the rail; five featured claim tags hang at slightly
       different heights and angles with name, price and same-day stamp; horizontal scroll with snap
       at 390px; "Full price list" link pinned as a tag on the end post.
    4. How we care: tiled wall band with copper pipe; iron & sleeve board illustration overlapping the
       band's left edge; four steps as a stamped ledger with oversized numerals 1–4.
    5. Pickup teaser: cream band, cargo trike riding along a dashed road line; zones as stops on that
       route line (abstract, not a map) with fee pennants; "Ask about a pickup" button.
    6. Care label: one long woven satin label ribbon (stitched ends, slight fold) running diagonally
       across a tile band, carrying five symbols with captions; link "Decode every symbol".
    7. Find us: an enamel sign plate (rounded corners, bolts) holding address, hours table, phone,
       email and the Find us sentence; map link button; open-now badge. Two-column at desktop,
       stacked at mobile.
  - Prices: page head with tags; a sticky row of category stubs (ticket-shaped anchor links) and the
    "Same-day only" toggle; **Wash & fold** as a large hanging scale illustration with the per-lb price
    in oversized numerals and the minimum on a small tag; **Shirts**, **Dry cleaning** and **Pressing**
    as claim-tag rails (tags in a wrapping row hanging from a line, 2–5 per row by width); **Household**
    as a stacked-linen ledger (folded linen pile illustration beside a ruled list with dotted leaders
    to prices); **Special care** as larger single tags with turnaround and notes, the paused leather
    tag greyed with a red "PAUSED" stamp; closing compact cutoff stub and price notes on a paper slip.
  - Garment care: page head with iron; **care-label decoder** as a long satin label with all ten
    symbols as buttons, the selected symbol's meaning and "what we do" shown on a hanging tag below;
    **fabric notebook** as a ruled pressing-room ledger with fabric names in the margin in Bevan and
    method/home tip columns; **before you bring it in** as a torn pocket-check slip with checkbox-style
    marks (decorative, not inputs); closing note on a bluing band.
  - Pickup & delivery: page head with the trike; **how it works** as four stops on a horizontal route
    stub (vertical at mobile); **zones** as a route line with six stations, each station a tag listing
    neighbourhoods, days, fee and free-over amount; **pickup windows** as a two-row timetable board in
    the bluing band; **questions** as `details` elements styled as folded laundry tickets; action
    band with the counter bell.
  - Contact: cream counter scene with the counter bell art on the left and the hosted form (or email
    fallback) on the right on a large claim-tag panel; "Useful to include" as a pinned paper slip;
    email, phone and hours on an enamel plate.
  - 404: tiled band, the Unclaimed art centred, Bevan heading, two buttons.
  - Print: plain black on white, no art or bands, prices and cutoffs printed as clean tables.
- Design for replaceable copy
  - Hero headline and introduction are each one plain string; the `Hero.Heading` component styles the
    last sentence (no hand-split spans, no fixed line count).
  - The name is read from `config.name` in the header, footer, `<title>`, metadata, the hero transom
    overlay and structured data. The wordmark has no per-letter styling and wraps cleanly; the transom
    fits 12–45 characters by wrapping and `clamp()` sizing.
  - Email, phone, address, map query, hours, cutoffs and zones each live once in `content/`.
  - The town, street and Hawthorne Bridge landmark appear only in the address and the single Find us
    sentence in `content/business.ts`; neighbourhood names only in `content/delivery.ts`. Headlines
    and general copy never name the city. The route line is abstract so any zones work.
  - Blank phone hides the phone line; empty zones hide the delivery teaser and show "Pickup and
    delivery is not offered at the moment."; empty cutoffs hide the stub and timetable.
- Interactions
  - **Same-day cutoff stub** (client component): computes today in `America/Los_Angeles`, refreshes
    every minute. States: "Same-day open — drop off by 9:30 a.m., ready from 5:30 p.m." (times from
    content); "Today's cutoff has passed — next same-day: Thursday by 9:30 a.m."; "Closed today — next
    same-day: Monday by 9:30 a.m.". Without JS (and in static HTML), it shows the neutral weekday and
    Saturday cutoff list. Highlights today's row in the timetable board.
  - **Open-now badge**: the existing helper with content hours; neutral "See opening hours" without JS.
  - **Same-day only filter** on Prices: a toggle that hides non-same-day and paused items and empty
    categories, announces the count in a live region; without JS every item shows and the toggle is
    not rendered. Category stubs are plain anchors.
  - **Care-label decoder**: symbol buttons with `aria-pressed`, keyboard operable, updating the tag
    below; without JS every symbol's meaning and "what we do" render as a definition list.
  - **Map link** via the inherited map helper (opens externally); no embedded map required.
  - Questions use native `details`/`summary`. No hours or windows cross midnight.
- Acceptance criteria
  - Visual:
    - The first screen at 390px shows the Pressing room art with the live name on the transom, the
      headline, the "See prices and cutoffs" button and the cutoff stub; at 1440px the art fills the
      right two-thirds with the stub overlapping its edge.
    - The claim tag appears on Home (price rail, cutoff stub), Prices (every rail), the header mark
      and the 404.
    - No two consecutive Home sections share a layout or background (paper → bluing → rail → tile →
      cream route → tile ribbon → enamel plate).
    - Header, footer, page heads, Contact and 404 all use Bevan/Alegreya/Xanh Mono and the themed
      art; nothing could pass for the neutral starter, and no section is a plain card grid.
    - Dark mode keeps the tile pattern, paper grain, halftone and claim tags with the boiler-room
      palette, not an inverted one; primary buttons keep white text in both modes.
    - No artwork, OG image or generated image contains the business name, slogan, address, phone,
      prices or other business-specific text (only "LAUNDRY" and generic tag numbers).
    - Changing `site.config.json` name to a 45-character name, the headline to a much shorter and a
      much longer string, and the phone to blank updates every visible occurrence (header, footer,
      transom, title) without overflow at 390px and 1440px.
  - Brief-specific:
    - Content tests for services (unique IDs, valid category references, price range and decimals,
      same-day/turnaround rules, same-day items available, 3–6 featured), cutoffs (within that day's
      hours, ready after drop-off, none on closed days), delivery (unique zone IDs, valid days,
      fee/freeOver non-negative, windows cover every zone day) and care symbols (unique IDs, every
      ID has an SVG) — each failure names the item.
    - Cutoff-status tests in `America/Los_Angeles`: 9:29 and 9:30 a.m. on a weekday (open vs passed),
      Saturday 8:30 a.m. boundary, Friday after cutoff → next is Saturday, Saturday after cutoff and
      Sunday → next is Monday, and the DST changes on 2027-03-14 and 2027-11-07.
    - Same-day filter shows exactly the available `sameDay` items and hides empty categories; no-JS
      Prices shows every item.
    - Copy rule: no page says a pickup, delivery or quote is booked, confirmed or paid via the site;
      Contact says arrangements are confirmed only by reply.
    - Owner edit end to end: change `trousers` price to 11.25 and mark `sweater` unavailable in
      `content/services.ts`; rebuild and confirm Prices, the Home rail (if featured) and the filter
      reflect it, and the sweater shows the "PAUSED" stamp.
    - Changing Monday's `dropOffBy` to `10:00` updates the stub, timetable and footer line with no
      other edits.
