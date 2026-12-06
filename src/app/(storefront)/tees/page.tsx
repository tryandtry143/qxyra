import { Metadata } from 'next';
import { Suspense } from 'react';
import { TeesCollectionView } from '@/components/store/TeesCollectionView';
import { BRAND_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Boxy Fit & Heavyweight Streetwear Tees | ${BRAND_NAME}`,
  description: `Shop ${BRAND_NAME} 280–340gsm combed-cotton boxy oversized tees, mineral acid-wash silhouettes, and limited graphic editions with islandwide Cash on Delivery.`,
};

export default function TeesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-28 text-center text-amber-400 font-serif text-lg animate-pulse">
          Loading {BRAND_NAME} Boxy Tees...
        </div>
      }
    >
      <TeesCollectionView />
    </Suspense>
  );
}
