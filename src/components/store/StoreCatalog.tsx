'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useProductStore } from '@/store/productStore';
import { ProductCard } from '@/components/product/ProductCard';
import { StoreCategoryCard } from '@/components/store/StoreCategoryCard';
import { products as fallbackProducts } from '@/lib/mock-data';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { BRAND_NAME } from '@/lib/constants';
import { interleaveByCategory, getCategoryLabel } from '@/lib/catalog-helpers';

type TeeCategory = 'all' | 'boxy-tees' | 'heavyweight' | 'acid-wash' | 'graphic';

export function StoreCatalog() {
  const searchParams = useSearchParams();
  const urlFit = (searchParams.get('fit') || searchParams.get('category')) as TeeCategory | null;
  const urlSub = searchParams.get('sub');

  const storeProducts = useProductStore((s) => s.products);
  const [mounted, setMounted] = useState(false);
  const [selectedFit, setSelectedFit] = useState<TeeCategory>(urlFit || 'all');
  const [selectedSub, setSelectedSub] = useState<string | null>(urlSub || null);

  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
    if (urlFit) setSelectedFit(urlFit);
    if (urlSub) setSelectedSub(urlSub);
  }, [urlFit, urlSub]);

  const activeProducts = useMemo(
    () => (mounted ? storeProducts : fallbackProducts).filter((p) => p.isActive),
    [mounted, storeProducts]
  );

  const boxyCount = activeProducts.filter((p) => p.categoryId === 'boxy-tees').length;
  const heavyCount = activeProducts.filter((p) => p.categoryId === 'heavyweight').length;
  const acidCount = activeProducts.filter((p) => p.categoryId === 'acid-wash').length;
  const graphicCount = activeProducts.filter((p) => p.categoryId === 'graphic').length;

  const displayedProducts = useMemo(() => {
    const filtered = activeProducts.filter((p) => {
      if (selectedFit !== 'all' && p.categoryId !== selectedFit) return false;
      if (selectedSub && p.subcategoryId !== selectedSub) return false;
      return true;
    });
    return selectedFit === 'all' ? interleaveByCategory(filtered) : filtered;
  }, [activeProducts, selectedFit, selectedSub]);

  return (
    <div className="space-y-12">
      {/* 4 Core Streetwear Silhouette Showcase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StoreCategoryCard
          title="Boxy Fit Tees"
          subtitle="Dropped shoulders, wider chest block, cropped hem & thick 2.8cm collar ribbing."
          href="/tees?fit=boxy-tees"
          image="/images/tees_hero_boxy.jpg"
          itemCount={boxyCount}
          subcategories={[
            { name: 'Essential Boxy', href: '/tees?fit=boxy-tees&sub=essential-boxy' },
            { name: 'Cropped Architectural', href: '/tees?fit=boxy-tees&sub=cropped-boxy' },
          ]}
        />

        <StoreCategoryCard
          title="300gsm+ Heavyweight"
          subtitle="Dense double-carded loopwheel combed cotton jersey built for structured luxury drape."
          href="/tees?fit=heavyweight"
          image="/images/tees_heavyweight_stack.jpg"
          itemCount={heavyCount}
          subcategories={[
            { name: '300gsm Signature Core', href: '/tees?fit=heavyweight&sub=300gsm-core' },
            { name: '340gsm Archival Knit', href: '/tees?fit=heavyweight&sub=340gsm-archival' },
          ]}
        />

        <StoreCategoryCard
          title="Acid & Vintage Wash"
          subtitle="Mineral enzyme-washed & sun-faded charcoal palettes with twin-needle yoke stitching."
          href="/tees?fit=acid-wash"
          image="/images/tees_acid_wash.jpg"
          itemCount={acidCount}
          subcategories={[
            { name: 'Mineral Enzyme Wash', href: '/tees?fit=acid-wash&sub=mineral-wash' },
            { name: 'Sun-Faded Slate', href: '/tees?fit=acid-wash&sub=sun-faded' },
          ]}
        />

        <StoreCategoryCard
          title="Graphic Editions"
          subtitle="Limited release 3D puff-print, tonal embroidery & collector street graphics."
          href="/tees?fit=graphic"
          image="/images/tees_atelier_fit.jpg"
          itemCount={graphicCount}
          subcategories={[
            { name: '3D Puff Print', href: '/tees?fit=graphic&sub=puff-print' },
            { name: 'Tonal Embroidery', href: '/tees?fit=graphic&sub=tonal-embroidery' },
          ]}
        />
      </div>

      {/* Filter & Drop Grid */}
      <div className="space-y-6 pt-4">
        <div
          className={cn(
            'flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 transition-colors',
            isLight ? 'border-stone-200' : 'border-white/10'
          )}
        >
          <div>
            <h2
              className={cn(
                'text-2xl sm:text-3xl font-serif font-light tracking-wide',
                isLight ? 'text-slate-900' : 'text-white'
              )}
            >
              {selectedFit === 'all'
                ? `All Streetwear Tees (${displayedProducts.length})`
                : `${getCategoryLabel(selectedFit)} (${displayedProducts.length})`}
            </h2>
            <p className={cn('text-xs font-light mt-1', isLight ? 'text-slate-500' : 'text-stone-400')}>
              Engineered by {BRAND_NAME} Atelier.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'all' as TeeCategory, label: `All (${activeProducts.length})` },
              { id: 'boxy-tees' as TeeCategory, label: `Boxy Fit (${boxyCount})` },
              { id: 'heavyweight' as TeeCategory, label: `300gsm+ (${heavyCount})` },
              { id: 'acid-wash' as TeeCategory, label: `Acid Wash (${acidCount})` },
              { id: 'graphic' as TeeCategory, label: `Graphics (${graphicCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedFit(tab.id);
                  setSelectedSub(null);
                }}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer font-medium whitespace-nowrap shrink-0',
                  selectedFit === tab.id
                    ? 'bg-amber-400 text-black font-semibold shadow'
                    : isLight
                    ? 'bg-stone-100 border border-stone-200 text-slate-700 hover:bg-stone-200'
                    : 'bg-white/5 border border-white/10 text-stone-300 hover:text-white'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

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
              'py-14 sm:py-20 text-center border border-dashed rounded-2xl p-6 sm:p-12 space-y-4 transition-colors',
              isLight ? 'bg-white border-stone-300 text-slate-900' : 'bg-[#0C0F16] border-amber-500/25 text-white'
            )}
          >
            <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto text-xl">
              ✦
            </div>
            <h3 className="font-serif text-xl sm:text-3xl font-light tracking-tight">
              Streetwear Drop 01 Staged
            </h3>
            <p
              className={cn(
                'text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-400'
              )}
            >
              Oversized boxy fit, 300gsm heavyweight, and mineral acid-wash tees are ready to populate here once stock items are uploaded.
            </p>
            <div className="pt-2">
              <Link
                href="/#fit-studio"
                className="inline-block px-6 py-2.5 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors"
              >
                Check Fit &amp; GSM Studio →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
