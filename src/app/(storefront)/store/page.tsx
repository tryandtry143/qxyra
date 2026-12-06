import { Metadata } from 'next';
import { Suspense } from 'react';
import { StoreCatalog } from '@/components/store/StoreCatalog';
import { StoreBanner } from '@/components/store/StoreBanner';
import { BRAND_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${BRAND_NAME} Drops | Heavyweight Boxy & Oversized Streetwear Tees`,
  description: `Shop all ${BRAND_NAME} streetwear drops: signature boxy fit tees, 300gsm+ heavyweight combed cotton essentials, mineral acid-wash pieces, and limited graphic editions.`,
};

export default function StorePage() {
  return (
    <div className="min-h-screen py-6 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-14">
        <StoreBanner />

        <Suspense
          fallback={
            <div className="py-24 text-center text-amber-400 font-serif text-lg animate-pulse">
              Loading {BRAND_NAME} Streetwear Drops...
            </div>
          }
        >
          <StoreCatalog />
        </Suspense>
      </div>
    </div>
  );
}
