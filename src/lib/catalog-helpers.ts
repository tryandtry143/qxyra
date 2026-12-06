import { BRAND_NAME } from '@/lib/constants';
import { Product } from '@/types';

/**
 * Interleaves active streetwear tees across primary QXYRA silhouettes
 * so mixed "All Drops" galleries surface a balanced drop variety.
 */
export function interleaveByCategory(items: Product[]): Product[] {
  const buckets: Record<'boxy-tees' | 'heavyweight' | 'acid-wash' | 'graphic' | 'other', Product[]> = {
    'boxy-tees': [],
    heavyweight: [],
    'acid-wash': [],
    graphic: [],
    other: [],
  };

  items.forEach((p) => {
    if (p.categoryId === 'boxy-tees') buckets['boxy-tees'].push(p);
    else if (p.categoryId === 'heavyweight') buckets.heavyweight.push(p);
    else if (p.categoryId === 'acid-wash') buckets['acid-wash'].push(p);
    else if (p.categoryId === 'graphic') buckets.graphic.push(p);
    else buckets.other.push(p);
  });

  const mixed: Product[] = [];
  const maxLen = Math.max(
    buckets['boxy-tees'].length,
    buckets.heavyweight.length,
    buckets['acid-wash'].length,
    buckets.graphic.length,
    buckets.other.length
  );

  for (let i = 0; i < maxLen; i++) {
    if (buckets['boxy-tees'][i]) mixed.push(buckets['boxy-tees'][i]);
    if (buckets.heavyweight[i]) mixed.push(buckets.heavyweight[i]);
    if (buckets['acid-wash'][i]) mixed.push(buckets['acid-wash'][i]);
    if (buckets.graphic[i]) mixed.push(buckets.graphic[i]);
    if (buckets.other[i]) mixed.push(buckets.other[i]);
  }
  return mixed;
}

/**
 * Maps internal streetwear tee category IDs to editorial department labels.
 */
export function getCategoryLabel(categoryId: string): string {
  if (categoryId === 'boxy-tees') return 'Boxy Fit';
  if (categoryId === 'heavyweight') return '300gsm+ Heavyweight';
  if (categoryId === 'acid-wash') return 'Acid Wash';
  if (categoryId === 'graphic') return 'Graphic Edition';
  return BRAND_NAME;
}
