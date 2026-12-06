import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND_NAME } from '@/lib/constants';

export function ShopTheLook() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-4">
      <h2 className="text-3xl font-serif font-light">{BRAND_NAME} Boxy Streetwear Archive</h2>
      <Link
        href="/tees"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold"
      >
        <span>Explore Drop 01</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </section>
  );
}
