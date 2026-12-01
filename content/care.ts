export type CareFamily = 'wash' | 'bleach' | 'dry' | 'iron' | 'professional';

export const CARE_SYMBOL_IDS = [
  'wash-30',
  'hand-wash',
  'do-not-wash',
  'no-bleach',
  'tumble-low',
  'line-dry',
  'iron-medium',
  'do-not-iron',
  'dry-clean',
  'do-not-dry-clean',
] as const;

export type CareSymbolId = (typeof CARE_SYMBOL_IDS)[number];

export interface CareSymbol {
  /** Unique lowercase URL-safe ID matching an inline SVG icon in components/art/care-symbols.tsx. */
  id: CareSymbolId;
  /** Care-label symbol family. */
  family: CareFamily;
  /** Short title shown on the satin ribbon and button label. */
  label: string;
  /** Plain-English meaning of the garment tag symbol. */
  meaning: string;
  /** How our pressing room handles garments carrying this mark. */
  whatWeDo: string;
}

export interface FabricEntry {
  /** Unique lowercase URL-safe identifier. */
  id: string;
  /** Fabric name printed in the ledger margin. */
  name: string;
  /** How we clean and finish this fabric in the shop. */
  method: string;
  /** Practical care tip for keeping the garment well between visits. */
  homeTip: string;
}

export const careSymbols: CareSymbol[] = [
  {
    id: 'wash-30',
    family: 'wash',
    label: 'Machine wash cold',
    meaning: 'Machine wash in cold water (30 °C) on a gentle cycle.',
    whatWeDo: 'We wash it cool with your colours.',
  },
  {
    id: 'hand-wash',
    family: 'wash',
    label: 'Hand wash only',
    meaning: 'Submerge gently by hand in cool water; no machine agitation.',
    whatWeDo: 'Delicates wash at the sink, by hand.',
  },
  {
    id: 'do-not-wash',
    family: 'wash',
    label: 'Do not wash',
    meaning: 'Water will shrink, warp or mark this cloth or lining.',
    whatWeDo: 'We dry clean or spot clean instead.',
  },
  {
    id: 'no-bleach',
    family: 'bleach',
    label: 'Do not bleach',
    meaning: 'Avoid chlorine and strong bleaches that weaken or yellow fibres.',
    whatWeDo: 'Oxygen-free stain treatment only.',
  },
  {
    id: 'tumble-low',
    family: 'dry',
    label: 'Tumble dry low',
    meaning: 'Dry on a low heat setting to avoid shrinking or scorching.',
    whatWeDo: 'Low heat, taken out damp for pressing.',
  },
  {
    id: 'line-dry',
    family: 'dry',
    label: 'Line dry',
    meaning: 'Hang to air-dry naturally rather than tumbling in heat.',
    whatWeDo: 'Hung in the drying room.',
  },
  {
    id: 'iron-medium',
    family: 'iron',
    label: 'Iron warm',
    meaning: 'Safe for a warm iron up to 150 °C without heavy scorch.',
    whatWeDo: 'Pressed through a cloth.',
  },
  {
    id: 'do-not-iron',
    family: 'iron',
    label: 'Do not iron',
    meaning: 'Direct soleplate heat will shine, melt or flatten the finish.',
    whatWeDo: 'Steamed on a form instead.',
  },
  {
    id: 'dry-clean',
    family: 'professional',
    label: 'Dry clean',
    meaning: 'Clean with standard dry-cleaning solvent rather than water.',
    whatWeDo: 'Our standard dry-clean process.',
  },
  {
    id: 'do-not-dry-clean',
    family: 'professional',
    label: 'Do not dry clean',
    meaning: 'Solvent could dissolve trims, bonding, prints or coatings.',
    whatWeDo: 'We call you before choosing a method.',
  },
];

/** Five representative symbols featured on the Home satin label ribbon. */
export const homeCareSymbolIds: CareSymbolId[] = [
  'wash-30',
  'no-bleach',
  'line-dry',
  'iron-medium',
  'dry-clean',
];

export const fabrics: FabricEntry[] = [
  {
    id: 'cotton-shirting',
    name: 'Cotton shirting',
    method: 'Washed in soft water with collar and cuff pre-spotting, then pressed damp on our shirt buck and collar form.',
    homeTip: 'Unbutton cuffs and collars before tossing shirts in the hamper so the edges do not pull or fray.',
  },
  {
    id: 'wool-suiting',
    name: 'Wool suiting',
    method: 'Solvent-cleaned gently, hand-spotted and steam-finished over a tailor’s ham so the lapels keep their roll.',
    homeTip: 'Brush dust off after wearing and rest a wool suit for a day on a broad wooden hanger between wears.',
  },
  {
    id: 'silk',
    name: 'Silk',
    method: 'Dry cleaned cool, spotted by hand and pressed through a cloth.',
    homeTip: 'Keep perfume and deodorant off silk; both leave rings we can’t always lift.',
  },
  {
    id: 'linen',
    name: 'Linen',
    method: 'Washed cool or dry cleaned depending on structure, then hand-finished while damp for a crisp drape without shine.',
    homeTip: 'Store linen on padded hangers rather than folded sharp, as deep creases wear the flax along the fold.',
  },
  {
    id: 'cashmere-knit',
    name: 'Cashmere & knits',
    method: 'Cleaned cool on a short cycle, laid flat to dry on mesh frames and steamed to shape without stretching.',
    homeTip: 'Fold knits in a drawer with cedar rather than hanging them; hangers leave bumps at the shoulders.',
  },
  {
    id: 'down',
    name: 'Down',
    method: 'Washed in mild soap, rinsed twice to clear residue and tumbled low with clean wool balls until every baffle lofts.',
    homeTip: 'Never store a down coat or duvet compressed in a vacuum bag; trapped moisture clumps the feathers.',
  },
  {
    id: 'beaded-sequinned',
    name: 'Beaded & sequinned',
    method: 'Turned inside out in a mesh guard, tested on an inner seam first, cleaned gently and hand-steamed off the board.',
    homeTip: 'Point out loose threads or missing beads at drop-off so we can secure the area before cleaning.',
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateCare(
  symbols: readonly CareSymbol[],
  fabricList: readonly FabricEntry[],
  availableSvgIds: ReadonlySet<string> | readonly string[],
): void {
  const svgSet = availableSvgIds instanceof Set ? availableSvgIds : new Set(availableSvgIds);
  const symbolIds = new Set<string>();
  for (const sym of symbols) {
    if (!ID_PATTERN.test(sym.id)) {
      throw new Error(`care: symbol "${sym.id}" must have a lowercase URL-safe id`);
    }
    if (symbolIds.has(sym.id)) {
      throw new Error(`care: duplicate symbol id "${sym.id}"`);
    }
    symbolIds.add(sym.id);
    if (!sym.label.trim() || !sym.meaning.trim() || !sym.whatWeDo.trim()) {
      throw new Error(`care: symbol "${sym.id}" requires label, meaning and whatWeDo`);
    }
    if (!svgSet.has(sym.id)) {
      throw new Error(`care: symbol "${sym.id}" has no matching SVG illustration`);
    }
  }

  const fabricIds = new Set<string>();
  for (const fabric of fabricList) {
    if (!ID_PATTERN.test(fabric.id)) {
      throw new Error(`care: fabric "${fabric.id}" must have a lowercase URL-safe id`);
    }
    if (fabricIds.has(fabric.id)) {
      throw new Error(`care: duplicate fabric id "${fabric.id}"`);
    }
    fabricIds.add(fabric.id);
    if (!fabric.name.trim() || !fabric.method.trim() || !fabric.homeTip.trim()) {
      throw new Error(`care: fabric "${fabric.id}" requires name, method and homeTip`);
    }
  }
}
