'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useProductStore } from '@/store/productStore';
import { ProductCard } from '@/components/product/ProductCard';
import { products as fallbackProducts } from '@/lib/mock-data';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { BRAND_NAME } from '@/lib/constants';
import { interleaveByCategory, getCategoryLabel } from '@/lib/catalog-helpers';

type TeeFilter = 'all' | 'boxy-tees' | 'heavyweight' | 'acid-wash' | 'graphic';

const filterTabs: { id: TeeFilter; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'boxy-tees', label: 'Boxy Fit' },
  { id: 'heavyweight', label: '300gsm+ Heavy' },
  { id: 'acid-wash', label: 'Acid Wash' },
  { id: 'graphic', label: 'Graphics' },
];

export function StorePreview() {
  const storeProducts = useProductStore((s) => s.products);
  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<TeeFilter>('all');

  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeProducts = useMemo(
    () => (mounted ? storeProducts : fallbackProducts).filter((p) => p.isActive),
    [mounted, storeProducts]
  );

  const displayedProducts = useMemo(() => {
    const filtered =
      activeFilter === 'all'
        ? activeProducts
        : activeProducts.filter((p) => p.categoryId === activeFilter);
    return activeFilter === 'all' ? interleaveByCategory(filtered) : filtered;
  }, [activeProducts, activeFilter]);

  return (
    <section
      className={cn(
        'py-14 sm:py-22 transition-colors',
        isLight ? 'bg-[#F5F3EE] text-slate-900' : 'bg-[#07080B] text-white'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-stone-200 dark:border-white/10 pb-6">
          <div className="space-y-1.5">
            <span
              className={cn(
                'text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold block',
                isLight ? 'text-amber-700' : 'text-amber-400'
              )}
            >
              Curated Drop Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight">
              {BRAND_NAME}{' '}
              <span className={cn('italic', isLight ? 'text-amber-700' : 'text-amber-400')}>
                Streetwear Rotation
              </span>
            </h2>
          </div>

          {/* Responsive Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-xl text-xs uppercase tracking-[0.14em] transition-all whitespace-nowrap shrink-0 cursor-pointer font-medium',
                  activeFilter === tab.id
                    ? 'bg-amber-400 text-black font-semibold shadow'
                    : isLight
                    ? 'bg-white border border-stone-200 text-slate-700 hover:border-amber-600'
                    : 'bg-white/5 border border-white/10 text-stone-300 hover:border-amber-400/50'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Product Grid OR Clean Empty Drop 01 Lookbook */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={getCategoryLabel(product.categoryId)}
              />
            ))}
          </div>
        ) : (
          <div
            className={cn(
              'rounded-3xl border p-6 sm:p-10 grid lg:grid-cols-12 gap-6 items-center transition-colors',
              isLight
                ? 'bg-white border-stone-200 shadow-lg shadow-stone-200/40'
                : 'bg-[#0C0F16] border-white/10'
            )}
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-500 text-[10px] font-mono uppercase tracking-widest font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>Drop 01 Vault Staged</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-serif font-light tracking-tight">
                Streetwear Tee Pieces Arriving Momentarily
              </h3>
              <p
                className={cn(
                  'text-xs sm:text-sm font-light leading-relaxed max-w-xl',
                  isLight ? 'text-slate-600' : 'text-stone-400'
                )}
              >
                The storefront is 100% calibrated for QXYRA oversized boxy tees, 300gsm+ combed heavyweight releases, and acid-washed drops. Upcoming tee releases will populate here with instant LKR pricing and size variants as soon as stock opens.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/tees"
                  className="px-6 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore Lookbook Silhouettes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/#fit-studio"
                  className={cn(
                    'px-5 py-3 rounded-xl border text-xs uppercase tracking-[0.18em] font-medium transition-colors',
                    isLight
                      ? 'border-stone-300 text-slate-800 hover:border-amber-600'
                      : 'border-white/15 text-white hover:border-amber-400'
                  )}
                >
                  Check Your Boxy Fit Size
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/images/tees_atelier_fit.jpg"
                  alt="Bone Chalk 320gsm Boxy Tee"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/images/tees_acid_wash.jpg"
                  alt="Mineral Acid Wash Drop Shoulder Tee"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
