'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { BRAND_NAME } from '@/lib/constants';

export function BrandStory() {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className={cn(
        'py-16 sm:py-24 transition-colors',
        isLight ? 'bg-[#F5F3EE] text-slate-900' : 'bg-[#07080B] text-white'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span
            className={cn(
              'text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold block',
              isLight ? 'text-amber-700' : 'text-amber-400'
            )}
          >
            Philosophy • Quiet Street Luxury
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight">
            One Garment.{' '}
            <span className={cn('italic', isLight ? 'text-amber-700' : 'text-amber-400')}>
              Perfected In Every Gram.
            </span>
          </h2>
          <p
            className={cn(
              'text-xs sm:text-base font-light leading-relaxed',
              isLight ? 'text-slate-600' : 'text-stone-400'
            )}
          >
            Instead of spreading thin across unrelated accessories, {BRAND_NAME} focuses obsessively on heavyweight streetwear tees — dialing in shoulder drop, collar recovery rib, and mineral pigment wash.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className={cn(
              'p-7 sm:p-10 rounded-3xl border space-y-4 transition-colors',
              isLight
                ? 'bg-white border-stone-200 shadow-lg shadow-stone-200/40'
                : 'bg-[#0C0F16] border-white/10'
            )}
          >
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest block">
              01. Architectural Drape
            </span>
            <h3 className="text-2xl font-serif font-light">Wide Boxy Pattern Block</h3>
            <p
              className={cn(
                'text-xs sm:text-sm font-light leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-400'
              )}
            >
              Engineered with an extended shoulder seam, relaxed bicep sleeves, and a clean slightly-cropped waist hem that frames layered or standalone streetwear outfits cleanly.
            </p>
            <Link
              href="/tees?fit=boxy-tees"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-amber-500 font-semibold hover:text-amber-400 pt-1"
            >
              <span>Inspect Boxy Fit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className={cn(
              'p-7 sm:p-10 rounded-3xl border space-y-4 transition-colors',
              isLight
                ? 'bg-white border-stone-200 shadow-lg shadow-stone-200/40'
                : 'bg-[#0C0F16] border-white/10'
            )}
          >
            <span className="text-xs font-mono text-amber-500 uppercase tracking-widest block">
              02. Mill &amp; Dye Craft
            </span>
            <h3 className="text-2xl font-serif font-light">2.8cm Collar &amp; Pigment Wash</h3>
            <p
              className={cn(
                'text-xs sm:text-sm font-light leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-400'
              )}
            >
              Every tee is pre-shrunk and topped with our thick high-recovery rib collar so the neckline sits flat and structured after dozens of wears.
            </p>
            <Link
              href="/#fit-studio"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-amber-500 font-semibold hover:text-amber-400 pt-1"
            >
              <span>Open Fit &amp; GSM Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
