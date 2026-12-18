'use client';

import Link from 'next/link';
import { products } from '@/lib/mock-data';
import { ProductCard } from '@/components/product/ProductCard';
import { getCategoryLabel } from '@/lib/catalog-helpers';

interface RelatedProductsProps {
  currentProductId: string;
  categoryId: string;
}

export function RelatedProducts({ currentProductId, categoryId }: RelatedProductsProps) {
  const relatedProducts = products
    .filter((p) => p.categoryId === categoryId && p.id !== currentProductId && p.isActive)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <section className="py-10 sm:py-12 border-t border-white/10 mt-10">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-light tracking-wide text-white">
          You May Also Like
        </h2>
        <Link
          href="/tees"
          className="text-xs sm:text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            categoryName={getCategoryLabel(product.categoryId)}
          />
        ))}
      </div>
    </section>
  );
}
