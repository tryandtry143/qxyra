'use client';

import { useState, useEffect, useMemo } from 'react';
import { products as defaultProducts } from '@/lib/mock-data';
import { useProductStore } from '@/store/productStore';
import { ProductCard } from '@/components/product/ProductCard';
import { getCategoryLabel } from '@/lib/catalog-helpers';
import Link from 'next/link';

export default function DealsPage() {
  const storeProducts = useProductStore((s) => s.products);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const productsList = useMemo(
    () => (mounted ? storeProducts : defaultProducts),
    [mounted, storeProducts]
  );

  const saleProducts = productsList.filter(
    (p) => p.isActive && p.salePrice && p.salePrice < p.basePrice
  );

  return (
    <div className="min-h-screen pb-20">
      <section className="py-16 sm:py-24 px-4 sm:px-6 text-center border-b border-stone-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400 font-semibold block">
            Limited Drop Releases
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-light text-slate-900 dark:text-white tracking-tight">
            Archive &amp; Drop <span className="text-amber-700 dark:text-amber-400 italic">Offers</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 max-w-2xl mx-auto font-light">
            Selected heavyweight boxy tees and bundle allocations from QXYRA seasonal releases.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        {saleProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {saleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={getCategoryLabel(product.categoryId)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-[#0D1017] rounded-3xl border border-dashed border-stone-300 dark:border-amber-500/25 p-8 space-y-4">
            <span className="text-3xl text-amber-500 block">✦</span>
            <h3 className="font-serif text-2xl font-light text-slate-900 dark:text-white">
              No Archive Markdowns Active
            </h3>
            <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm max-w-sm mx-auto font-light">
              Drop 01 heavyweight boxy pieces will appear here whenever seasonal bundle pricing is enabled.
            </p>
            <Link
              href="/tees"
              className="inline-block px-6 py-2.5 bg-amber-400 text-black font-semibold text-xs uppercase tracking-[0.18em] rounded-xl hover:bg-amber-300 transition-colors"
            >
              Explore Boxy Tees →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
