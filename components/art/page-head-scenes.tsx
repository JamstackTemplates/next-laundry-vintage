import type { ReactNode } from 'react';
import { TrikeShape } from './illustrations';

/**
 * Page-head scenes: each inner page looks into the shop through the same arched window as the
 * home hero (ink casing, copper keyline, offset bluing shadow, subway tile behind). Drawn with the
 * palette tokens only, so light and dark themes follow automatically. Decorative: aria-hidden.
 */

const OUTER = 'M12 326 V128 A138 116 0 0 1 288 128 V326 Z';
const INNER = 'M24 314 V130 A126 104 0 0 1 276 130 V314 Z';

function ArchWindow({
  id,
  className = 'h-auto w-64 lg:w-80',
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 310 340" fill="none" aria-hidden="true" className={className}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={INNER} />
        </clipPath>
        <pattern id={`${id}-tile`} width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="var(--tile)" />
          <path
            d="M0 0.5 H28 M0 7.5 H28 M0.5 0 V7 M14.5 7 V14"
            stroke="var(--tile-grout)"
            strokeWidth="1"
          />
        </pattern>
        <pattern id={`${id}-pin`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M1 0 V6" stroke="var(--primary)" strokeWidth="1.2" opacity="0.55" />
        </pattern>
      </defs>
      <path d={OUTER} transform="translate(9 10)" fill="var(--frame-shadow)" />
      <path d={OUTER} fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="310" height="340" fill={`url(#${id}-tile)`} />
        {children}
      </g>
      <path d={INNER} stroke="var(--copper)" strokeWidth="2.5" />
    </svg>
  );
}

/** Horizontal copper steam pipe with collars and an optional pressure gauge. */
function SteamPipe({ y, gaugeX }: { y: number; gaugeX?: number }) {
  return (
    <g>
      <rect x="0" y={y} width="310" height="11" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="0" y1={y + 3.5} x2="310" y2={y + 3.5} stroke="var(--surface)" strokeWidth="1.5" opacity="0.5" />
      {[64, 166, 262].map((x) => (
        <rect key={x} x={x} y={y - 3} width="12" height="17" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" />
      ))}
      {gaugeX !== undefined ? (
        <g transform={`translate(${gaugeX} ${y - 14})`}>
          <rect x="-4" y="6" width="8" height="10" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
          <circle r="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
          <circle r="8.5" stroke="var(--copper)" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="5" y2="-5" stroke="var(--stamp)" strokeWidth="2" strokeLinecap="round" />
          <circle r="1.8" fill="var(--ink)" />
        </g>
      ) : null}
    </g>
  );
}

/** A small manila claim tag on a string, with a reinforced hole and ruled lines. */
function TagOnString({ x, y, drop = 14, tilt = 0 }: { x: number; y: number; drop?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <line x1="0" y1="0" x2="0" y2={drop} stroke="var(--copper)" strokeWidth="1.5" />
      <g transform={`translate(0 ${drop})`}>
        <rect x="-10" y="0" width="20" height="27" rx="1.5" fill="var(--tag)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cy="6" r="3.2" fill="var(--tag-edge)" stroke="var(--ink)" strokeWidth="1" />
        <circle cy="6" r="1.4" fill="var(--paper)" />
        <path d="M-6 14 H6 M-6 18.5 H3" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M-6 22.5 H1" stroke="var(--stamp)" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Wire hanger hooked over a rail at the origin. */
function Hanger() {
  return (
    <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 12 V7 C-5 5 -6 -1 -3 -4 C0 -7 5 -5 5 -1" />
      <path d="M0 12 L-30 27 H30 Z" />
    </g>
  );
}

const SHIRT =
  'M-14 18 Q0 26 14 18 L34 28 L46 78 L34 82 L30 60 V146 H-30 V60 L-34 82 L-46 78 L-34 28 Z';
const JACKET =
  'M-14 18 Q0 22 14 18 L36 28 L46 132 L34 134 L30 70 V150 H-30 V70 L-34 134 L-46 132 L-36 28 Z';

function Shirt({ x, id, pinstripe = false }: { x: number; id: string; pinstripe?: boolean }) {
  return (
    <g transform={`translate(${x} 121) scale(0.85)`}>
      <Hanger />
      <path d={SHIRT} fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
      {pinstripe ? <path d={SHIRT} fill={`url(#${id}-pin)`} /> : null}
      <path d="M-14 18 L-5 33 L0 25 L5 33 L14 18" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 27 V146" stroke="var(--ink)" strokeWidth="1.4" />
      {[46, 68, 90, 112, 134].map((cy) => (
        <circle key={cy} cx="3.5" cy={cy} r="1.7" fill="var(--ink)" />
      ))}
      {pinstripe ? null : (
        <rect x="-24" y="46" width="14" height="15" rx="1" stroke="var(--ink)" strokeWidth="1.4" />
      )}
      <path d="M34 82 L46 78 M-34 82 L-46 78" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M-30 70 H30" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="3 3" />
    </g>
  );
}

function Jacket({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 121) scale(0.85)`}>
      <Hanger />
      <path d={JACKET} fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-9 20 L0 44 L9 20" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-1 32 L0 44 L1 32" stroke="var(--stamp)" strokeWidth="3" />
      <path d="M-14 18 L-4 76 L0 70 M14 18 L4 76 L0 70" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-14 18 L-22 40 L-8 52 M14 18 L22 40 L8 52" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="0" cy="96" r="2.6" fill="var(--tag)" stroke="var(--ink)" strokeWidth="1.2" />
      <circle cx="0" cy="116" r="2.6" fill="var(--tag)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M12 54 L24 50 L26 56 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M-26 104 H-10 M10 104 H26" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/** Wooden counter top with planked front, spanning the window at `y`. */
function Counter({ y }: { y: number }) {
  return (
    <g>
      <rect x="0" y={y} width="310" height="11" fill="var(--tag-edge)" stroke="var(--ink)" strokeWidth="2.2" />
      <rect x="0" y={y + 11} width="310" height={340 - y} fill="var(--bluing-band)" stroke="var(--ink)" strokeWidth="2.2" />
      {[30, 112, 196].map((x) => (
        <rect
          key={x}
          x={x}
          y={y + 22}
          width="70"
          height="40"
          rx="2"
          stroke="var(--on-bluing-muted)"
          strokeWidth="1.6"
          opacity="0.7"
        />
      ))}
    </g>
  );
}

/** Prices: a brass rail of claim-tagged shirts and a jacket over the counter. */
export function PriceRailScene({ className }: { className?: string }) {
  const id = 'ph-prices';
  return (
    <ArchWindow id={id} className={className}>
      <SteamPipe y={78} gaugeX={236} />
      {/* Rail brackets and brass rail */}
      <path d="M50 89 V118 M260 89 V118" stroke="var(--ink)" strokeWidth="3" />
      <rect x="34" y="117" width="242" height="7" rx="3.5" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      <Shirt x={94} id={id} />
      <Shirt x={156} id={id} pinstripe />
      <Jacket x={220} />
      <TagOnString x={130} y={190} tilt={-6} />
      <TagOnString x={192} y={190} drop={10} tilt={5} />
      <TagOnString x={256} y={233} drop={8} tilt={-4} />
      <Counter y={258} />
      {/* Folded shirts tied with twine */}
      <g transform="translate(34 216)">
        <rect x="0" y="28" width="74" height="14" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="4" y="15" width="66" height="14" rx="3" fill="var(--tile)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="8" y="2" width="58" height="14" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M22 2 L18 9 L26 9 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
        <path d="M37 0 V42" stroke="var(--copper)" strokeWidth="2" />
      </g>
      {/* Brown-paper parcel with string */}
      <g transform="translate(196 222)">
        <rect x="0" y="6" width="62" height="30" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M31 6 V36 M0 21 H62" stroke="var(--stamp)" strokeWidth="2" />
        <path d="M23 6 C22 -2 31 0 31 6 C31 0 40 -2 39 6" stroke="var(--stamp)" strokeWidth="2" />
      </g>
    </ArchWindow>
  );
}

/** Garment care: a flat iron steaming on a sleeve board beside a hanging woven care label. */
export function PressingBenchScene({ className }: { className?: string }) {
  const id = 'ph-care';
  return (
    <ArchWindow id={id} className={className}>
      <SteamPipe y={64} gaugeX={110} />
      {/* Wainscot panel and chair rail */}
      <rect x="0" y="262" width="310" height="80" fill="var(--bluing-band)" />
      <rect x="0" y="257" width="310" height="7" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      {/* Woven care label pegged to the pipe */}
      <g>
        <rect x="236" y="58" width="11" height="20" rx="2" fill="var(--tag-edge)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M218 74 H266 V226 L242 213 L218 226 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M223 80 H261 V216" stroke="var(--line)" strokeWidth="1.4" strokeDasharray="3 3" />
        <path d="M223 80 V216" stroke="var(--line)" strokeWidth="1.4" strokeDasharray="3 3" />
        <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Wash tub */}
          <path d="M228 88 L232 104 H252 L256 88" />
          <path d="M229 93 q3.5 -3 7 0 t7 0 t7 0 t6 0" />
          {/* Iron with one dot */}
          <path d="M229 134 C229 125 236 121 246 121 H252 L255 134 Z" />
          <path d="M236 121 C236 116 250 116 251 121" />
          <circle cx="243" cy="129" r="1.4" fill="var(--ink)" />
          {/* Dry-clean circle */}
          <circle cx="242" cy="158" r="10" />
          {/* Bleach triangle, crossed */}
          <path d="M231 198 L242 180 L253 198 Z" />
          <path d="M233 182 L251 198 M251 182 L233 198" stroke="var(--stamp)" />
        </g>
      </g>
      {/* Steam rising from the iron's nose */}
      <g stroke="var(--copper)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M168 178 C178 164 160 152 172 136 C178 128 172 120 178 112" />
        <path d="M188 182 C196 170 182 160 192 146" />
        <path d="M150 176 C156 166 146 158 154 148" />
      </g>
      {/* Sleeve board with legs */}
      <path d="M78 258 L96 304 H196 L214 258" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <rect x="86" y="298" width="120" height="10" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
      <path
        d="M36 232 H222 C236 232 242 240 242 246 C242 252 236 258 222 258 H36 C28 258 26 252 26 245 C26 238 28 232 36 232 Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2.4"
      />
      <path d="M36 245 H228" stroke="var(--line)" strokeWidth="1.6" strokeDasharray="5 4" />
      {/* Pale blue shirt laid on the board */}
      <path
        d="M34 232 C36 222 50 216 76 216 H200 C212 216 218 224 220 232 Z"
        fill="var(--on-bluing-muted)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <path d="M90 216 L84 232 M150 216 L156 232" stroke="var(--primary)" strokeWidth="1.4" opacity="0.7" />
      {/* Cast-iron flat iron */}
      <g transform="translate(46 154)">
        <path d="M24 34 L34 10 H96 L108 34" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="4" width="44" height="12" rx="6" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M12 62 C12 42 34 34 72 34 H116 C134 34 150 48 154 62 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M36 46 C48 40 70 39 92 39" stroke="var(--surface)" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
        <rect x="8" y="56" width="148" height="8" rx="3" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
      </g>
    </ArchWindow>
  );
}

/** Pickup & delivery: the cargo trike at the curb on a street of shopfronts. */
export function DeliveryStreetScene({ className }: { className?: string }) {
  const id = 'ph-delivery';
  return (
    <ArchWindow id={id} className={className}>
      {/* Open sky over the street */}
      <rect width="310" height="340" fill="var(--tile)" />
      <g transform="translate(206 92)">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M0 -26 V-40"
            transform={`rotate(${i * 30})`}
            stroke="var(--copper)"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        ))}
        <circle r="20" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
      </g>
      {/* Shopfronts */}
      <g stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="14" y="126" width="88" height="114" fill="var(--surface)" />
        <rect x="10" y="120" width="96" height="9" fill="var(--tag-edge)" />
        <rect x="100" y="104" width="86" height="136" fill="var(--tag)" />
        <rect x="96" y="98" width="94" height="9" fill="var(--tag-edge)" />
        <rect x="184" y="142" width="110" height="98" fill="var(--surface)" />
        <rect x="180" y="136" width="118" height="9" fill="var(--tag-edge)" />
      </g>
      {/* Windows */}
      <g fill="var(--tile)" stroke="var(--ink)" strokeWidth="1.8">
        <rect x="28" y="140" width="22" height="26" />
        <rect x="64" y="140" width="22" height="26" />
        <path d="M114 150 V126 A12 12 0 0 1 138 126 V150 Z" />
        <path d="M148 150 V126 A12 12 0 0 1 172 126 V150 Z" />
        <rect x="200" y="156" width="26" height="22" />
        <rect x="240" y="156" width="26" height="22" />
      </g>
      {/* Striped awnings over the ground floor */}
      {[
        { x: 20, w: 76, a: 'var(--primary)' },
        { x: 106, w: 74, a: 'var(--stamp)' },
        { x: 190, w: 98, a: 'var(--primary)' },
      ].map(({ x, w, a }) => (
        <g key={x}>
          <rect x={x} y="182" width={w} height="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
          {Array.from({ length: Math.floor(w / 12) }, (_, i) => (
            <rect key={i} x={x + i * 12} y="182" width="6" height="12" fill={a} />
          ))}
          <path
            d={`M${x} 194 ${Array.from({ length: Math.floor(w / 12) }, () => 'a6 6 0 0 0 12 0').join(' ')}`}
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
        </g>
      ))}
      {/* Doors */}
      <g fill="var(--bluing-band)" stroke="var(--ink)" strokeWidth="1.8">
        <rect x="46" y="206" width="22" height="34" />
        <rect x="132" y="206" width="22" height="34" />
        <rect x="226" y="206" width="24" height="34" />
      </g>
      {/* Street tree */}
      <path d="M262 240 V196" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <g fill="var(--primary)" stroke="var(--ink)" strokeWidth="2">
        <circle cx="252" cy="190" r="16" />
        <circle cx="272" cy="186" r="15" />
        <circle cx="262" cy="172" r="15" />
      </g>
      {/* Gas lamp */}
      <path d="M40 252 V168" stroke="var(--ink)" strokeWidth="3.5" />
      <path d="M32 168 H48 L44 154 H36 Z" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M34 154 L40 146 L46 154" fill="var(--copper)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Pavement, curb and road */}
      <rect x="0" y="240" width="310" height="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M60 240 V260 M140 240 V260 M220 240 V260" stroke="var(--line)" strokeWidth="1.6" />
      <rect x="0" y="260" width="310" height="80" fill="var(--bluing-band)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M0 302 H310" stroke="var(--tag)" strokeWidth="3" strokeDasharray="16 12" />
      {/* Cargo trike on the curb */}
      <g transform="translate(54 150) scale(0.78)">
        <TrikeShape />
      </g>
    </ArchWindow>
  );
}

/** Contact: the counter desk with a candlestick telephone, service bell and open ledger. */
export function CounterDeskScene({ className }: { className?: string }) {
  const id = 'ph-contact';
  return (
    <ArchWindow id={id} className={className}>
      <SteamPipe y={70} gaugeX={206} />
      {/* Tag board on the wall */}
      <g>
        <rect x="150" y="104" width="112" height="76" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M158 116 H254" stroke="var(--copper)" strokeWidth="2.4" />
        <TagOnString x={172} y={116} drop={6} tilt={-4} />
        <TagOnString x={200} y={116} drop={10} tilt={3} />
        <TagOnString x={228} y={116} drop={4} tilt={-2} />
        <TagOnString x={250} y={116} drop={12} tilt={5} />
      </g>
      <Counter y={230} />
      {/* Candlestick telephone */}
      <g>
        <path d="M92 228 C96 232 118 232 116 222" stroke="var(--ink)" strokeWidth="1.6" fill="none" />
        <path d="M62 230 L68 214 H94 L100 230 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="77" y="130" width="8" height="86" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M68 116 H94 L88 132 H74 Z" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="81" cy="116" rx="13" ry="3.5" fill="var(--tag)" stroke="var(--ink)" strokeWidth="1.8" />
        <path d="M85 150 H100" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="98" y="138" width="11" height="44" rx="5.5" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M96 182 H111 L114 192 H93 Z" fill="var(--copper)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M104 192 C108 202 100 206 106 212 C112 218 104 222 110 226" stroke="var(--ink)" strokeWidth="1.6" />
      </g>
      {/* Brass service bell */}
      <g transform="translate(110 156) scale(0.6)">
        <path d="M74 28 C82 22 92 20 100 22 M126 22 C134 20 144 22 152 28" stroke="var(--copper)" strokeWidth="3" strokeLinecap="round" />
        <rect x="108" y="34" width="10" height="14" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.5" />
        <rect x="101" y="28" width="24" height="8" rx="4" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2.5" />
        <path d="M54 106 C54 64 78 46 113 46 C148 46 172 64 172 106 Z" fill="var(--copper)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M76 92 C78 72 90 58 106 56" stroke="var(--surface)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <rect x="44" y="106" width="138" height="14" rx="4" fill="var(--bluing-band)" stroke="var(--ink)" strokeWidth="2.5" />
      </g>
      {/* Open ledger and pencil */}
      <g strokeLinejoin="round">
        <path d="M208 230 L236 222 L264 230 V216 L236 208 L208 216 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M236 208 V222" stroke="var(--ink)" strokeWidth="1.6" />
        <path d="M214 218 L230 213 M214 223 L230 218 M242 213 L258 218 M242 218 L258 223" stroke="var(--line)" strokeWidth="1.4" />
        <path d="M244 202 L276 192" stroke="var(--copper)" strokeWidth="4" strokeLinecap="round" />
      </g>
    </ArchWindow>
  );
}
