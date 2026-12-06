'use client';

import { Suspense, useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '@/components/layout';
import { ProductGrid, ProductSort } from '@/components/product';
import { useProductStore } from '@/store/productStore';
import { products as initialProducts } from '@/lib/mock-data';
import { SortOption } from '@/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const storeProducts = useProductStore((s) => s.products);
  const [mounted, setMounted] = useState(false);
  const [sort, setSort] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setMounted(true);
  }, []);

  const productsList = useMemo(
    () => (mounted ? storeProducts : initialProducts),
    [mounted, storeProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = productsList.filter(
      (p) =>
        (p.isActive ?? true) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryId.toLowerCase().includes(q))
    );

    switch (sort) {
      case 'price_asc':
        result.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice));
        break;
      case 'price_desc':
        result.sort((a, b) => (b.salePrice || b.basePrice) - (a.salePrice || a.basePrice));
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popular':
        result.sort((a, b) => b.totalSold - a.totalSold);
        break;
      case 'rating_desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [productsList, query, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[70vh]">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: query ? `Search: ${query}` : 'Search Drops', href: `/search?q=${query}` },
        ]}
      />

      <div className="mt-8 mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-slate-900 dark:text-white">
          {query ? `Search results for "${query}"` : 'Search Streetwear Drops'}
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        <ProductSort
          totalProducts={filteredProducts.length}
          sort={sort}
          onSortChange={setSort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onMobileFiltersClick={() => {}}
        />

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-white dark:bg-[#0D1017] rounded-2xl border border-dashed border-stone-300 dark:border-amber-500/25 text-center space-y-3">
            <span className="text-3xl text-amber-500">✦</span>
            <h3 className="font-serif text-2xl font-light text-slate-900 dark:text-white">
              {query ? `No tees found matching "${query}"` : 'Drop 01 Streetwear Catalog Incoming'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 max-w-md">
              Explore our signature boxy silhouettes and interactive GSM &amp; Size Fit Studio while new pieces are cataloged.
            </p>
            <Link
              href="/tees"
              className="mt-2 px-6 py-2.5 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors"
            >
              Browse Boxy Tees →
            </Link>
          </div>
        ) : (
          <ProductGrid products={filteredProducts} viewMode={viewMode} />
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-amber-400 font-serif">Searching Drops...</div>}>
      <SearchContent />
    </Suspense>
  );
}
