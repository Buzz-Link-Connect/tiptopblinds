import type { LineItem } from './estimatorPricing';

interface ScoringInput {
  timeline: string;
  windowCount: string;
  motorisationInterest: boolean;
  hasExternalProducts: boolean;
  hasPhotos: boolean;
  totalEstimateHigh: number;
  contactComplete: boolean;
  priorities: string[];
}

export function calculateLeadScore(input: ScoringInput): number {
  let score = 0;

  // Timeline urgency (0-25)
  if (input.timeline === 'ASAP') score += 25;
  else if (input.timeline === '1–4 weeks') score += 20;
  else if (input.timeline === '1–3 months') score += 10;
  else score += 3;

  // Window count (0-20)
  if (input.windowCount === '10+') score += 20;
  else if (input.windowCount === '7–10') score += 15;
  else if (input.windowCount === '4–6') score += 10;
  else if (input.windowCount === '2–3') score += 5;
  else score += 2;

  // Motorisation (0-10)
  if (input.motorisationInterest) score += 10;

  // External products (0-10)
  if (input.hasExternalProducts) score += 10;

  // Photo upload (0-10)
  if (input.hasPhotos) score += 10;

  // Budget estimate (0-15)
  if (input.totalEstimateHigh > 10000) score += 15;
  else if (input.totalEstimateHigh > 5000) score += 10;
  else if (input.totalEstimateHigh > 2000) score += 5;

  // Contact completeness (0-10)
  if (input.contactComplete) score += 10;

  return Math.min(score, 100);
}

export function isHighIntent(input: ScoringInput): boolean {
  return (
    input.timeline === 'ASAP' ||
    ['4–6', '7–10', '10+'].includes(input.windowCount) ||
    input.motorisationInterest ||
    input.hasExternalProducts ||
    input.totalEstimateHigh > 5000 ||
    input.hasPhotos
  );
}

export function generateTags(input: ScoringInput & {
  products: string[];
  inServiceArea: boolean;
}): string[] {
  const tags: string[] = ['Estimator Lead'];

  input.products.forEach((p) => {
    tags.push(p.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
  });

  if (isHighIntent(input)) tags.push('High Intent Lead');
  if (input.motorisationInterest) tags.push('Motorisation Interest');
  if (!input.inServiceArea) tags.push('Out of Service Area Lead');
  if (input.hasExternalProducts) tags.push('External Products');

  return [...new Set(tags)];
}
