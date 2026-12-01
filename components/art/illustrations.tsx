/**
 * Bespoke 1920s steam-laundry SVG illustrations.
 * Shared style: 2px ink outlines, round joins, palette token fills, halftone dots, copper accents.
 * Zero business-specific text (only generic "LAUNDRY" and tag numbers like "No. 404").
 */

/** Front-loading 1920s delivery cargo tricycle with wicker box and wrapped shirt parcel. */
export function CargoTrike({ className = 'w-full max-w-[260px] h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 170"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="trike-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--ink)" opacity="0.16" />
        </pattern>
      </defs>
      <TrikeShape />
    </svg>
  );
}

/** The cargo trike drawing (280 x 170 units), shared by CargoTrike and the delivery page-head scene. */
export function TrikeShape() {
  return (
    <>
      {/* Ground shadow */}
      <ellipse cx="144" cy="156" rx="116" ry="7" fill="var(--ink)" opacity="0.12" />
      {/* Rear wheel */}
      <g transform="translate(56, 122)">
        <circle r="30" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
        <circle r="24" stroke="var(--copper)" strokeWidth="1.5" />
        <circle r="5" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M0 -24 V24 M-24 0 H24 M-17 -17 L17 17 M17 -17 L-17 17" stroke="var(--ink)" strokeWidth="1.2" opacity="0.6" />
      </g>
      {/* Front cargo wheel */}
      <g transform="translate(216, 126)">
        <circle r="26" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
        <circle r="20" stroke="var(--copper)" strokeWidth="1.5" />
        <circle r="5" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M0 -20 V20 M-20 0 H20 M-14 -14 L14 14 M14 -14 L-14 14" stroke="var(--ink)" strokeWidth="1.2" opacity="0.6" />
      </g>
      {/* Frame */}
      <path
        d="M56 122 L98 76 H148 L122 122 Z M98 76 L92 56 M148 76 L156 54 M122 122 L216 126"
        stroke="var(--ink)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Saddle & handlebars */}
      <path d="M80 56 H104 C106 56 106 62 100 62 H84 Z" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M144 54 H168 C172 54 174 58 172 62" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      {/* Wrapped shirt parcel on top of cargo box */}
      <g transform="translate(168, 22)">
        <rect x="0" y="10" width="66" height="24" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
        <rect x="0" y="10" width="66" height="24" rx="3" fill="url(#trike-dots)" />
        <line x1="33" y1="10" x2="33" y2="34" stroke="var(--stamp)" strokeWidth="2" />
        <path d="M25 10 C25 2, 33 6, 33 10 C33 6, 41 2, 41 10" stroke="var(--stamp)" strokeWidth="2" fill="none" />
      </g>
      {/* Front wicker cargo box */}
      <rect x="150" y="54" width="106" height="60" rx="4" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.4" />
      <line x1="150" y1="68" x2="256" y2="68" stroke="var(--copper)" strokeWidth="1.6" />
      <line x1="150" y1="102" x2="256" y2="102" stroke="var(--copper)" strokeWidth="1.6" />
      {/* Enamel plate on side of cargo box: generic "LAUNDRY" */}
      <rect x="160" y="72" width="86" height="26" rx="3" fill="var(--primary)" stroke="var(--ink)" strokeWidth="1.8" />
      <text
        x="203"
        y="89.5"
        textAnchor="middle"
        fill="var(--on-primary)"
        fontFamily="var(--font-display)"
        fontSize="12"
        letterSpacing="1.5"
      >
        LAUNDRY
      </text>
    </>
  );
}

/** Vintage cast-iron flat iron on a wooden sleeve board with a wisp of steam. */
export function IronSleeveBoard({ className = 'w-full max-w-[240px] h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 170" fill="none" aria-hidden="true" className={className}>
      {/* Rising steam wisps */}
      <path d="M188 54 C196 42, 184 30, 194 18" stroke="var(--copper)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M206 58 C214 48, 204 38, 212 26" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" />
      {/* Wooden sleeve board */}
      <path
        d="M22 108 H222 C236 108 242 116 242 122 C242 128 236 134 222 134 H22 C14 134 12 128 12 121 C12 114 14 108 22 108 Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2.4"
      />
      <line x1="22" y1="121" x2="232" y2="121" stroke="var(--line)" strokeWidth="1.8" strokeDasharray="5 4" />
      {/* Sleeve board folding wooden legs */}
      <path d="M56 134 L72 158 H172 L188 134" stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="60" y="150" width="124" height="10" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
      {/* Cast-iron flat iron */}
      <g transform="translate(54, 46)">
        {/* Handle */}
        <path
          d="M24 34 L34 10 H96 L108 34"
          stroke="var(--ink)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="44" y="4" width="44" height="12" rx="6" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2.2" />
        {/* Iron body */}
        <path
          d="M12 62 C12 42, 34 34, 72 34 H116 C134 34, 150 48, 154 62 Z"
          fill="var(--primary)"
          stroke="var(--ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Soleplate */}
        <rect x="8" y="56" width="148" height="8" rx="3" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

/** Brass service bell on a wooden counter edge beside a stack of claim tags. */
export function CounterBell({ className = 'w-full max-w-[240px] h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 175" fill="none" aria-hidden="true" className={className}>
      {/* Ring lines above bell */}
      <path d="M74 28 C82 22, 92 20, 100 22" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" />
      <path d="M126 22 C134 20, 144 22, 152 28" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" />
      {/* Bell plunger */}
      <rect x="108" y="34" width="10" height="14" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="101" y="28" width="24" height="8" rx="4" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
      {/* Brass dome */}
      <path
        d="M54 106 C54 64, 78 46, 113 46 C148 46, 172 64, 172 106 Z"
        fill="var(--copper)"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Highlight sheen on dome */}
      <path d="M76 92 C78 72, 90 58, 106 56" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* Bell base */}
      <rect x="44" y="106" width="138" height="14" rx="4" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2" />
      {/* Stack of blank claim tags beside the bell */}
      <g transform="translate(182, 86)">
        <rect x="6" y="18" width="54" height="16" rx="2" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" />
        <rect x="3" y="9" width="54" height="16" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M6 0 H48 L56 6 V16 H0 V6 Z" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="14" cy="8" r="2.8" fill="var(--copper)" stroke="var(--ink)" strokeWidth="1.5" />
      </g>
      {/* Wooden counter top */}
      <rect x="12" y="120" width="236" height="18" rx="3" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.4" />
      <rect x="24" y="138" width="212" height="24" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.4" />
      <line x1="36" y1="150" x2="224" y2="150" stroke="var(--on-bluing-muted)" strokeWidth="1.6" />
    </svg>
  );
}

/** Round wall station clock with Roman numerals and a red cutoff marker. Fixed neutral hands. */
export function StationClock({ className = 'h-36 w-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden="true" className={className}>
      {/* Outer copper bezel */}
      <circle cx="80" cy="80" r="74" fill="var(--copper)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="80" cy="80" r="64" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
      <circle cx="80" cy="80" r="58" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="3 4" />
      {/* Red cutoff marker near 9:30 */}
      <path d="M24 72 L34 76 L24 80 Z" fill="var(--stamp)" />
      {/* Roman numerals */}
      <text x="80" y="34" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="14">XII</text>
      <text x="132" y="85" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="14">III</text>
      <text x="80" y="136" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="14">VI</text>
      <text x="28" y="85" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="14">IX</text>
      {/* Neutral fixed hands (10:10) */}
      <line x1="80" y1="80" x2="54" y2="62" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="80" y1="80" x2="114" y2="54" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      <line x1="80" y1="80" x2="52" y2="88" stroke="var(--stamp)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="80" cy="80" r="5" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

/** Vintage brass-dial hanging laundry scale for the Wash & fold section. */
export function HangingScale({ className = 'w-40 h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 220" fill="none" aria-hidden="true" className={className}>
      {/* Top hook */}
      <path d="M90 8 C90 2, 102 2, 102 10 C102 18, 90 18, 90 28" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      {/* Brass dial */}
      <circle cx="90" cy="68" r="40" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2.6" />
      <circle cx="90" cy="68" r="32" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="90" cy="68" r="25" stroke="var(--line)" strokeWidth="1.4" strokeDasharray="3 4" />
      <line x1="90" y1="68" x2="108" y2="52" stroke="var(--stamp)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="90" cy="68" r="4" fill="var(--ink)" />
      {/* Chains */}
      <line x1="90" y1="108" x2="90" y2="124" stroke="var(--ink)" strokeWidth="3" />
      <line x1="90" y1="124" x2="34" y2="168" stroke="var(--ink)" strokeWidth="2.2" />
      <line x1="90" y1="124" x2="146" y2="168" stroke="var(--ink)" strokeWidth="2.2" />
      {/* Folded laundry bundle in pan */}
      <rect x="48" y="146" width="84" height="22" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.2" />
      <line x1="58" y1="157" x2="122" y2="157" stroke="var(--primary)" strokeWidth="1.6" />
      {/* Brass pan */}
      <path d="M22 168 H158 L142 198 H38 Z" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="18" y="164" width="144" height="8" rx="3" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

/** Stacked pile of folded bedding and table linen for the Household section. */
export function FoldedLinenPile({ className = 'w-44 h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 170" fill="none" aria-hidden="true" className={className}>
      {/* Bottom duvet */}
      <rect x="16" y="114" width="168" height="38" rx="10" fill="var(--tile)" stroke="var(--ink)" strokeWidth="2.4" />
      <line x1="28" y1="133" x2="172" y2="133" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="6 5" />
      {/* Middle wool blanket */}
      <rect x="26" y="76" width="148" height="38" rx="8" fill="var(--tag)" stroke="var(--ink)" strokeWidth="2.4" />
      <line x1="38" y1="95" x2="162" y2="95" stroke="var(--copper)" strokeWidth="2.2" />
      {/* Top pressed table linen */}
      <rect x="38" y="42" width="124" height="34" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.4" />
      <line x1="50" y1="59" x2="150" y2="59" stroke="var(--line)" strokeWidth="1.6" />
      {/* Twine ribbon & bow */}
      <line x1="100" y1="42" x2="100" y2="152" stroke="var(--stamp)" strokeWidth="2.6" />
      <path d="M100 42 C82 26, 72 34, 86 42 M100 42 C118 26, 128 34, 114 42" stroke="var(--stamp)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** 404 illustration: "Unclaimed" — a single odd sock hanging on the clothesline with tag No. 404. */
export function UnclaimedSockArt({ className = 'w-full max-w-[340px] h-auto mx-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      role="img"
      aria-label="A single odd sock hanging on a clothesline beside an unclaimed claim tag numbered 404"
      className={className}
    >
      {/* Drifting steam curl */}
      <path d="M294 176 C282 154, 310 136, 294 114 C286 102, 298 92, 306 96" stroke="var(--copper)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Clothesline */}
      <path d="M12 42 Q180 68 348 42" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
      {/* Wooden peg 1 & odd sock */}
      <g transform="translate(122, 54)">
        <rect x="-5" y="-14" width="10" height="24" rx="2" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
        <path
          d="M-16 8 H16 V68 C16 84 36 90 54 96 C62 99 60 118 46 120 C24 122 2 114 -12 100 C-18 93 -16 82 -16 68 Z"
          fill="var(--surface)"
          stroke="var(--ink)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="-15" y1="24" x2="15" y2="24" stroke="var(--primary)" strokeWidth="4" />
        <line x1="-15" y1="36" x2="15" y2="36" stroke="var(--stamp)" strokeWidth="4" />
        <path d="M36 92 C44 100, 44 112, 34 119" stroke="var(--primary)" strokeWidth="2" />
      </g>
      {/* Wooden peg 2 & unclaimed claim tag No. 404 */}
      <g transform="translate(234, 52) rotate(5)">
        <rect x="-5" y="-14" width="10" height="24" rx="2" fill="var(--copper)" stroke="var(--ink)" strokeWidth="2" />
        <line x1="0" y1="8" x2="0" y2="26" stroke="var(--copper)" strokeWidth="2" />
        <path
          d="M-24 22 H24 L36 34 V116 H-36 V34 Z"
          fill="var(--tag)"
          stroke="var(--ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="36" r="5.5" fill="var(--paper)" stroke="var(--copper)" strokeWidth="2.2" />
        <text
          x="0"
          y="72"
          textAnchor="middle"
          fill="var(--ink)"
          fontFamily="var(--font-mono)"
          fontSize="14"
        >
          No. 404
        </text>
        <rect x="-26" y="84" width="52" height="18" rx="2" stroke="var(--stamp)" strokeWidth="1.8" />
        <text
          x="0"
          y="97"
          textAnchor="middle"
          fill="var(--stamp)"
          fontFamily="var(--font-mono)"
          fontSize="9.5"
          letterSpacing="1"
        >
          UNCLAIMED
        </text>
      </g>
    </svg>
  );
}
