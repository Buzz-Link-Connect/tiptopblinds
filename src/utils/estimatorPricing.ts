import { getProductById, UPGRADE_RULES, type ProductConfig } from '@/data/estimatorConfig';

export interface LineItem {
  id: string;
  areaName: string;
  productType: string;
  widthMm: number;
  heightMm: number;
  mountType: string;
  accessDifficulty: string;
  windowShape: string;
  quantity: number;
  materialType: string;
  fabricTier: string;
  motorised: boolean;
}

export interface LineItemEstimate extends LineItem {
  unitLow: number;
  unitHigh: number;
  totalLow: number;
  totalHigh: number;
}

function getSizeBand(widthMm: number): 'small' | 'medium' | 'large' {
  if (widthMm <= 1200) return 'small';
  if (widthMm <= 2000) return 'medium';
  return 'large';
}

export function estimateLineItem(item: LineItem): LineItemEstimate {
  const product = getProductById(item.productType);
  if (!product) {
    return { ...item, unitLow: 0, unitHigh: 0, totalLow: 0, totalHigh: 0 };
  }

  const band = getSizeBand(item.widthMm);
  let [low, high] = product.priceBands[band];

  // Premium fabric
  if (item.fabricTier === 'Premium') {
    low *= 1 + UPGRADE_RULES.premiumFabric.min;
    high *= 1 + UPGRADE_RULES.premiumFabric.max;
  }

  // Motorisation
  if (item.motorised) {
    low += UPGRADE_RULES.motorisation.min;
    high += UPGRADE_RULES.motorisation.max;
  }

  // Hard access
  if (['First floor', 'Double storey', 'Apartment access'].includes(item.accessDifficulty)) {
    low *= 1 + UPGRADE_RULES.hardAccess.min;
    high *= 1 + UPGRADE_RULES.hardAccess.max;
  }

  // Bay window
  if (['Bay window', 'Corner'].includes(item.windowShape)) {
    low *= 1 + UPGRADE_RULES.bayWindow.min;
    high *= 1 + UPGRADE_RULES.bayWindow.max;
  }

  low = Math.round(low);
  high = Math.round(high);

  return {
    ...item,
    unitLow: low,
    unitHigh: high,
    totalLow: low * item.quantity,
    totalHigh: high * item.quantity,
  };
}

export function calculateProjectEstimate(items: LineItem[]): {
  lineItems: LineItemEstimate[];
  subtotalLow: number;
  subtotalHigh: number;
  discountPercent: number;
  totalLow: number;
  totalHigh: number;
  totalWindows: number;
} {
  const lineItems = items.map(estimateLineItem);
  const subtotalLow = lineItems.reduce((s, i) => s + i.totalLow, 0);
  const subtotalHigh = lineItems.reduce((s, i) => s + i.totalHigh, 0);
  const totalWindows = lineItems.reduce((s, i) => s + i.quantity, 0);

  // Bulk discount
  const rule = UPGRADE_RULES.bulkDiscount.find(
    (r) => totalWindows >= r.minWindows && totalWindows <= r.maxWindows
  );
  const discountPercent = rule?.discount ?? 0;

  const totalLow = Math.round(subtotalLow * (1 - discountPercent));
  const totalHigh = Math.round(subtotalHigh * (1 - discountPercent));

  return { lineItems, subtotalLow, subtotalHigh, discountPercent, totalLow, totalHigh, totalWindows };
}
