export type ServiceUnit = 'item' | 'lb' | 'panel' | 'set';

export interface ServiceCategory {
  /** Unique lowercase URL-safe identifier used as an anchor on /prices/. */
  id: string;
  /** Category heading shown on the price list and jump stubs. */
  title: string;
  /** Short one-line description of how items in this group are handled. */
  summary: string;
}

export interface ServiceItem {
  /** Unique lowercase URL-safe identifier. */
  id: string;
  /** Must match a ServiceCategory id above. */
  categoryId: string;
  /** Customer-facing service name. */
  name: string;
  /** Price in USD (0 < price <= 1000, at most two decimal places). */
  price: number;
  /** Pricing unit displayed beside the price. */
  unit: ServiceUnit;
  /** When true, prefixes the price with "from" for garments that vary by fabric or trim. */
  priceFrom: boolean;
  /** Optional minimum order charge in USD (for example, wash & fold minimum). */
  minimum?: number;
  /** True when eligible for same-day service if dropped off before the cutoff. */
  sameDay: boolean;
  /** Standard turnaround when sameDay is false; omit when sameDay is true. */
  turnaround?: string;
  /** Optional note displayed on the tag or ledger row. */
  note?: string;
  /** Set to false to pause a service; shows a "PAUSED" stamp and excludes it from the same-day filter. */
  available: boolean;
  /** Set to true (3 to 6 items total) to hang this tag on the Home price rail. */
  featured: boolean;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'wash-fold',
    title: 'Wash & fold',
    summary: 'Washed, dried and folded by weight, sorted by colour.',
  },
  {
    id: 'shirts',
    title: 'Laundered shirts',
    summary: 'Washed, lightly starched to taste and pressed on our shirt buck.',
  },
  {
    id: 'dry-cleaning',
    title: 'Dry cleaning',
    summary: 'Solvent-cleaned, spotted by hand and steam finished.',
  },
  {
    id: 'pressing',
    title: 'Pressing only',
    summary: 'Clean garments steam pressed and hung.',
  },
  {
    id: 'household',
    title: 'Household & bedding',
    summary: 'Bedding, table linen and curtains.',
  },
  {
    id: 'special',
    title: 'Special care',
    summary: 'Garments that need a slower hand.',
  },
];

export const services: ServiceItem[] = [
  {
    id: 'wash-fold',
    categoryId: 'wash-fold',
    name: 'Wash & fold',
    price: 2.25,
    unit: 'lb',
    priceFrom: false,
    minimum: 22.5,
    sameDay: true,
    available: true,
    featured: true,
  },
  {
    id: 'wash-fold-delicates',
    categoryId: 'wash-fold',
    name: 'Delicates, hand washed',
    price: 4.5,
    unit: 'lb',
    priceFrom: false,
    sameDay: false,
    turnaround: '2 working days',
    available: true,
    featured: false,
  },
  {
    id: 'shirt-hanger',
    categoryId: 'shirts',
    name: 'Laundered shirt, on a hanger',
    price: 3.75,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: true,
  },
  {
    id: 'shirt-folded',
    categoryId: 'shirts',
    name: 'Laundered shirt, folded & boxed',
    price: 4.25,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'shirt-linen',
    categoryId: 'shirts',
    name: 'Linen shirt, hand finished',
    price: 6.5,
    unit: 'item',
    priceFrom: false,
    sameDay: false,
    turnaround: '2 working days',
    available: true,
    featured: false,
  },
  {
    id: 'suit-two-piece',
    categoryId: 'dry-cleaning',
    name: 'Two-piece suit',
    price: 21.0,
    unit: 'set',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: true,
  },
  {
    id: 'trousers',
    categoryId: 'dry-cleaning',
    name: 'Trousers or skirt',
    price: 10.5,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'blazer',
    categoryId: 'dry-cleaning',
    name: 'Blazer or sports coat',
    price: 12.0,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'dress',
    categoryId: 'dry-cleaning',
    name: 'Dress',
    price: 16.0,
    unit: 'item',
    priceFrom: true,
    sameDay: false,
    turnaround: '2 working days',
    available: true,
    featured: true,
  },
  {
    id: 'silk-blouse',
    categoryId: 'dry-cleaning',
    name: 'Silk blouse',
    price: 11.0,
    unit: 'item',
    priceFrom: false,
    sameDay: false,
    turnaround: '2 working days',
    available: true,
    featured: false,
  },
  {
    id: 'sweater',
    categoryId: 'dry-cleaning',
    name: 'Sweater or knit',
    price: 9.5,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'winter-coat',
    categoryId: 'dry-cleaning',
    name: 'Winter coat',
    price: 28.0,
    unit: 'item',
    priceFrom: true,
    sameDay: false,
    turnaround: '3 working days',
    available: true,
    featured: false,
  },
  {
    id: 'press-shirt',
    categoryId: 'pressing',
    name: 'Shirt, press only',
    price: 3.25,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'press-trousers',
    categoryId: 'pressing',
    name: 'Trousers, press only',
    price: 6.0,
    unit: 'item',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'press-suit',
    categoryId: 'pressing',
    name: 'Suit, press only',
    price: 12.0,
    unit: 'set',
    priceFrom: false,
    sameDay: true,
    available: true,
    featured: false,
  },
  {
    id: 'duvet-queen',
    categoryId: 'household',
    name: 'Duvet, queen or king',
    price: 34.0,
    unit: 'item',
    priceFrom: false,
    sameDay: false,
    turnaround: '3 working days',
    available: true,
    featured: true,
  },
  {
    id: 'blanket-wool',
    categoryId: 'household',
    name: 'Wool blanket',
    price: 22.0,
    unit: 'item',
    priceFrom: false,
    sameDay: false,
    turnaround: '3 working days',
    available: true,
    featured: false,
  },
  {
    id: 'table-linen',
    categoryId: 'household',
    name: 'Tablecloth or napkins, pressed',
    price: 4.5,
    unit: 'item',
    priceFrom: true,
    sameDay: false,
    turnaround: '2 working days',
    available: true,
    featured: false,
  },
  {
    id: 'curtains',
    categoryId: 'household',
    name: 'Curtains, lined',
    price: 14.0,
    unit: 'panel',
    priceFrom: true,
    sameDay: false,
    turnaround: '5 working days',
    available: true,
    featured: false,
  },
  {
    id: 'wedding-gown',
    categoryId: 'special',
    name: 'Wedding gown, cleaned & boxed',
    price: 245.0,
    unit: 'item',
    priceFrom: true,
    sameDay: false,
    turnaround: '3 weeks',
    available: true,
    featured: false,
  },
  {
    id: 'down-jacket',
    categoryId: 'special',
    name: 'Down jacket',
    price: 32.0,
    unit: 'item',
    priceFrom: false,
    sameDay: false,
    turnaround: '4 working days',
    available: true,
    featured: false,
  },
  {
    id: 'leather-suede',
    categoryId: 'special',
    name: 'Leather or suede',
    price: 65.0,
    unit: 'item',
    priceFrom: true,
    sameDay: false,
    turnaround: '3 weeks',
    note: 'Paused while our specialist partner is closed for the season.',
    available: false,
    featured: false,
  },
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const hasAtMostTwoDecimals = (value: number) =>
  Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatUnit(unit: ServiceUnit): string {
  switch (unit) {
    case 'lb':
      return '/ lb';
    case 'panel':
      return '/ panel';
    case 'set':
      return '/ set';
    default:
      return '/ item';
  }
}

export function validateServices(
  categories: readonly ServiceCategory[],
  items: readonly ServiceItem[],
): void {
  const categoryIds = new Set<string>();
  for (const cat of categories) {
    if (!ID_PATTERN.test(cat.id)) {
      throw new Error(`services: category "${cat.id}" must have a lowercase URL-safe id`);
    }
    if (categoryIds.has(cat.id)) {
      throw new Error(`services: duplicate category id "${cat.id}"`);
    }
    if (!cat.title.trim() || !cat.summary.trim()) {
      throw new Error(`services: category "${cat.id}" requires title and summary`);
    }
    categoryIds.add(cat.id);
  }

  const itemIds = new Set<string>();
  let featuredCount = 0;

  for (const item of items) {
    if (!ID_PATTERN.test(item.id)) {
      throw new Error(`services: item "${item.id}" must have a lowercase URL-safe id`);
    }
    if (itemIds.has(item.id)) {
      throw new Error(`services: duplicate item id "${item.id}"`);
    }
    itemIds.add(item.id);

    if (!categoryIds.has(item.categoryId)) {
      throw new Error(`services: item "${item.id}" references unknown category "${item.categoryId}"`);
    }
    if (!item.name.trim()) {
      throw new Error(`services: item "${item.id}" requires a name`);
    }
    if (
      typeof item.price !== 'number' ||
      !Number.isFinite(item.price) ||
      item.price <= 0 ||
      item.price > 1000 ||
      !hasAtMostTwoDecimals(item.price)
    ) {
      throw new Error(
        `services: item "${item.id}" price (${item.price}) must be > 0, <= 1000 and have at most two decimals`,
      );
    }
    if (item.minimum !== undefined) {
      if (
        typeof item.minimum !== 'number' ||
        !Number.isFinite(item.minimum) ||
        item.minimum <= 0 ||
        item.minimum > 1000 ||
        !hasAtMostTwoDecimals(item.minimum)
      ) {
        throw new Error(
          `services: item "${item.id}" minimum (${item.minimum}) must be > 0, <= 1000 and have at most two decimals`,
        );
      }
    }
    if (item.sameDay && item.turnaround) {
      throw new Error(`services: same-day item "${item.id}" must not set turnaround`);
    }
    if (!item.sameDay && !item.turnaround?.trim()) {
      throw new Error(`services: non-same-day item "${item.id}" must set turnaround`);
    }
    if (item.sameDay && !item.available) {
      throw new Error(`services: same-day item "${item.id}" must be available`);
    }
    if (item.featured) {
      featuredCount += 1;
    }
  }

  if (featuredCount < 3 || featuredCount > 6) {
    throw new Error(`services: expected 3 to 6 featured items, found ${featuredCount}`);
  }
}
