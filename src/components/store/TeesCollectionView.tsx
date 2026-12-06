'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Ruler, Layers } from 'lucide-react';
import { useProductStore } from '@/store/productStore';
import { ProductCard } from '@/components/product/ProductCard';
import { products as fallbackProducts } from '@/lib/mock-data';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { getCategoryLabel, interleaveByCategory } from '@/lib/catalog-helpers';

type FitFilter = 'all' | 'boxy-tees' | 'heavyweight' | 'acid-wash' | 'graphic';

const silhouetteCards: {
  id: FitFilter;
  title: string;
  spec: string;
  description: string;
  image: string;
}[] = [
  {
    id: 'boxy-tees',
    title: 'Boxy Fit Tees',
    spec: '280–300gsm • Drop Shoulder',
    description: 'Generous chest width with cropped length & 2.8cm high-rib crew collar.',
    image: '/images/tees_hero_boxy.jpg',
  },
  {
    id: 'heavyweight',
    title: '300gsm+ Heavyweight',
    spec: 'Loopwheel Combed Jersey',
    description: 'High-density matte weave with sculptural drape and zero opacity.',
    image: '/images/tees_heavyweight_stack.jpg',
  },
  {
    id: 'acid-wash',
    title: 'Acid & Vintage Wash',
    spec: 'Mineral Enzyme Dyed',
    description: 'Sun-faded charcoal tones finished with twin-needle shoulder seams.',
    image: '/images/tees_acid_wash.jpg',
  },
  {
    id: 'graphic',
    title: 'Graphic Editions',
    spec: 'Numbered Puff & Embroidery',
    description: 'Limited collector editions pairing heavyweight blanks with raised puff ink.',
    image: '/images/tees_atelier_fit.jpg',
  },
];

export function TeesCollectionView() {
  const searchParams = useSearchParams();
  const urlFit = (searchParams.get('fit') || 'all') as FitFilter;
  const storeProducts = useProductStore((s) => s.products);

  const [mounted, setMounted] = useState(false);
  const [selectedFit, setSelectedFit] = useState<FitFilter>(urlFit);

  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
    setSelectedFit((searchParams.get('fit') as FitFilter) || 'all');
  }, [searchParams]);

  const activeProducts = useMemo(
    () => (mounted ? storeProducts : fallbackProducts).filter((p) => p.isActive),
    [mounted, storeProducts]
  );

  const displayedProducts = useMemo(() => {
    const filtered =
      selectedFit === 'all'
        ? activeProducts
        : activeProducts.filter((p) => p.categoryId === selectedFit);
    return selectedFit === 'all' ? interleaveByCategory(filtered) : filtered;
  }, [activeProducts, selectedFit]);

  return (
    <div
      className={cn(
        'min-h-screen transition-colors pb-20',
        isLight ? 'bg-[#F5F3EE] text-slate-900' : 'bg-[#07080B] text-white'
      )}
    >
      {/* Hero Banner */}
      <section className="relative py-12 sm:py-20 border-b border-stone-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-500 font-semibold block">
              QXYRA Drop 01 • Dedicated Line
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif font-light tracking-tight leading-[1.06]">
              Oversized &amp;{' '}
              <span className={cn('italic', isLight ? 'text-amber-700' : 'text-amber-400')}>
                Boxy Fit
              </span>{' '}
              Streetwear Tees
            </h1>
            <p
              className={cn(
                'text-xs sm:text-base font-light max-w-xl leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-300'
              )}
            >
              Built purely around architectural boxy silhouettes in 280gsm, 300gsm, and 340gsm combed jersey. Select a cut below to filter active inventory or open the Fit Calculator.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/#fit-studio"
                className="px-5 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors inline-flex items-center gap-2"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Open Fit &amp; GSM Studio</span>
              </Link>
              <Link
                href="/returns"
                className={cn(
                  'px-5 py-3 rounded-xl border text-xs uppercase tracking-[0.18em] font-medium transition-colors',
                  isLight
                    ? 'bg-white border-stone-300 text-slate-800 hover:border-amber-600'
                    : 'bg-white/5 border-white/15 text-white hover:border-amber-400'
                )}
              >
                7-Day Size Guarantee
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <Image
                src="/images/tees_hero_boxy.jpg"
                alt="QXYRA Obsidian Boxy Tee"
                fill
                priority
                sizes="300px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <Image
                src="/images/tees_atelier_fit.jpg"
                alt="QXYRA Bone Chalk 320gsm Boxy Tee"
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Silhouette Selector Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-500" />
            <h2 className="text-xl sm:text-2xl font-serif font-light">Filter by Silhouette</h2>
          </div>
          {selectedFit !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedFit('all')}
              className="text-xs uppercase tracking-widest text-amber-500 hover:underline cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {silhouetteCards.map((card) => {
            const active = selectedFit === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedFit(active ? 'all' : card.id)}
                className={cn(
                  'group text-left rounded-2xl border overflow-hidden transition-all cursor-pointer',
                  active
                    ? 'border-amber-400 ring-2 ring-amber-400/25'
                    : isLight
                    ? 'bg-white border-stone-200 hover:border-amber-600'
                    : 'bg-[#0C0F16] border-white/10 hover:border-amber-400/40'
                )}
              >
                <div className="luxury-media-card relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[10px] font-mono text-amber-300 font-semibold">
                    {card.spec}
                  </span>
                </div>
                <div className="p-3.5 sm:p-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-base sm:text-lg font-medium">{card.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <p
                    className={cn(
                      'text-[11px] font-light line-clamp-2',
                      isLight ? 'text-slate-600' : 'text-stone-400'
                    )}
                  >
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Product Grid or Staged Drop Empty View */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 pt-4">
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
              'py-14 sm:py-20 text-center border border-dashed rounded-3xl p-6 sm:p-12 space-y-4',
              isLight ? 'bg-white border-stone-300' : 'bg-[#0C0F16] border-amber-500/25'
            )}
          >
            <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto text-xl">
              ✦
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-light">
              {selectedFit === 'all'
                ? 'Drop 01 Streetwear Vault Ready'
                : `${getCategoryLabel(selectedFit)} Drops Staged`}
            </h3>
            <p
              className={cn(
                'text-xs sm:text-sm font-light max-w-md mx-auto leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-400'
              )}
            >
              Ready to add live Heavyweight Boxy Tee pieces with LKR pricing, size matrix (S–XL), and colorways.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
