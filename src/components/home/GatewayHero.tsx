'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { BRAND_NAME } from '@/lib/constants';

interface LookbookSlide {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  badge: string;
  cta: string;
  href: string;
  image: string;
}

const slides: LookbookSlide[] = [
  {
    id: 'boxy-tees',
    index: '01',
    tag: 'Signature Silhouette',
    title: 'Boxy Oversized Tees',
    subtitle:
      'Dropped shoulders, cropped architectural hem, and a dense 2.8cm high-rib crew collar built for effortless volume.',
    badge: '280–300GSM CUT',
    cta: 'Shop Boxy Fit',
    href: '/tees?fit=boxy-tees',
    image: '/images/tees_hero_boxy.jpg',
  },
  {
    id: 'heavyweight',
    index: '02',
    tag: 'Mill Engineering',
    title: '300gsm+ Heavyweight',
    subtitle:
      'Custom double-carded combed cotton jersey in Obsidian Black, Bone Chalk, and Earth Espresso with zero sheerness.',
    badge: 'LOOPWHEEL KNIT',
    cta: 'Explore Heavyweight',
    href: '/tees?fit=heavyweight',
    image: '/images/tees_heavyweight_stack.jpg',
  },
  {
    id: 'acid-wash',
    index: '03',
    tag: 'Garment Dyed',
    title: 'Acid & Vintage Wash',
    subtitle:
      'Sun-faded charcoal & enzyme-washed patina finished with tonal twin-needle yoke stitching.',
    badge: 'LIMITED BATCH',
    cta: 'View Acid Wash',
    href: '/tees?fit=acid-wash',
    image: '/images/tees_acid_wash.jpg',
  },
];

export function GatewayHero() {
  const [mounted, setMounted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={cn(
        'relative overflow-hidden border-b transition-colors pt-8 pb-12 sm:py-16 lg:py-20',
        isLight
          ? 'bg-[#F5F3EE] border-stone-200 text-slate-900'
          : 'bg-[#07080B] border-white/10 text-white'
      )}
    >
      {/* Subtle Radial Warm Gold Ambient Halo */}
      <div
        className={cn(
          'pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-30',
          isLight ? 'bg-amber-300/35' : 'bg-amber-500/20'
        )}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Editorial Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 sm:space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span
                className={cn(
                  'text-[10px] sm:text-xs uppercase tracking-[0.22em] font-semibold',
                  isLight ? 'text-amber-800' : 'text-amber-300'
                )}
              >
                {BRAND_NAME} Drop 01 • Luxury Streetwear
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light tracking-tight leading-[1.06]">
              Heavyweight{' '}
              <span className={cn('italic font-normal', isLight ? 'text-amber-700' : 'text-amber-400')}>
                Boxy Tees
              </span>
              <br />
              Built to Hold Form.
            </h1>

            <p
              className={cn(
                'text-xs sm:text-base font-light leading-relaxed max-w-xl',
                isLight ? 'text-slate-600' : 'text-stone-300'
              )}
            >
              Engineered 280–340gsm combed cotton jersey with dropped shoulders, architectural boxy proportions, and structured 2.8cm high-rib collars.
            </p>
          </div>

          {/* Primary Actions & Spec Pills */}
          <div className="space-y-4 lg:text-right">
            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              <Link
                href="/tees"
                className="px-6 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors shadow-lg inline-flex items-center gap-2"
              >
                <span>Shop Boxy Tees</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/#fit-studio"
                className={cn(
                  'px-5 py-3 rounded-xl border text-xs uppercase tracking-[0.18em] font-medium transition-colors inline-flex items-center gap-2',
                  isLight
                    ? 'bg-white border-stone-300 text-slate-900 hover:border-amber-600'
                    : 'bg-white/5 border-white/15 text-white hover:border-amber-400'
                )}
              >
                <span>Fit &amp; GSM Studio</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-1.5 lg:justify-end">
              {['280–340gsm Cotton', 'Drop-Shoulder Cut', '2.8cm Rib Collar', 'Islandwide COD'].map(
                (spec) => (
                  <span
                    key={spec}
                    className={cn(
                      'text-[10px] font-mono px-2.5 py-1 rounded-full border',
                      isLight
                        ? 'bg-white/80 border-stone-200 text-slate-600'
                        : 'bg-white/[0.04] border-white/10 text-stone-300'
                    )}
                  >
                    {spec}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* MOBILE: Smooth Auto-Changing Lookbook Slider (below md) */}
        <div className="md:hidden space-y-3">
          <div className="luxury-media-card relative aspect-[4/4.3] w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0B0E14]">
            {slides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <Link
                  key={slide.id}
                  href={slide.href}
                  className={cn(
                    'absolute inset-0 transition-all duration-1000 ease-out block',
                    isActive
                      ? 'opacity-100 scale-100 pointer-events-auto z-10'
                      : 'opacity-0 scale-105 pointer-events-none z-0'
                  )}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={cn(
                      'object-cover object-center transition-transform duration-[5000ms] ease-linear',
                      isActive ? 'scale-105' : 'scale-100'
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/75 text-amber-300 border border-amber-400/35 backdrop-blur-md font-semibold">
                      {slide.index}. {slide.tag.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-amber-400 text-black font-bold">
                      {slide.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 space-y-2 text-white">
                    <h2 className="text-3xl font-serif font-light tracking-tight leading-none">
                      {slide.title}
                    </h2>
                    <p className="text-xs text-stone-200 font-light leading-relaxed line-clamp-2">
                      {slide.subtitle}
                    </p>
                    <div className="pt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-amber-300 font-semibold">
                      <span>{slide.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Interactive Slide Progress Switchers */}
          <div className="grid grid-cols-3 gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={cn(
                  'text-left p-2.5 rounded-xl border transition-all cursor-pointer',
                  activeSlide === idx
                    ? isLight
                      ? 'bg-white border-amber-600 shadow-sm'
                      : 'bg-[#0D1017] border-amber-400/70'
                    : isLight
                    ? 'bg-white/60 border-stone-200 opacity-70'
                    : 'bg-white/[0.03] border-white/10 opacity-65'
                )}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[9px] font-mono text-amber-500 font-bold">{slide.index}</span>
                  <div
                    className={cn(
                      'h-1 flex-1 rounded-full overflow-hidden',
                      isLight ? 'bg-stone-200' : 'bg-white/10'
                    )}
                  >
                    <div
                      className={cn(
                        'h-full bg-amber-400 transition-all duration-500',
                        activeSlide === idx ? 'w-full' : 'w-0'
                      )}
                    />
                  </div>
                </div>
                <p className="text-[10px] font-medium truncate">{slide.title}</p>
              </button>
            ))}
          </div>
        </div>

        {/* DESKTOP: Architectural 3-Column Streetwear Lookbook Triptych */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {slides.map((card, idx) => (
            <Link
              key={card.id}
              href={card.href}
              className={cn(
                'luxury-media-card group relative aspect-[3/4] rounded-3xl overflow-hidden border transition-all duration-500 shadow-xl',
                isLight
                  ? 'border-stone-200 hover:border-amber-600 bg-white'
                  : 'border-white/10 hover:border-amber-400/50 bg-[#0D1017]'
              )}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 33vw, 400px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-black/70 text-amber-300 border border-amber-400/35 backdrop-blur-md font-semibold">
                  {card.index}. {card.tag.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-stone-200 border border-white/15 backdrop-blur-md">
                  {card.badge}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 space-y-2.5 text-white">
                <h2 className="text-2xl lg:text-3xl font-serif font-light tracking-tight group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h2>
                <p className="text-xs text-stone-300 font-light leading-relaxed line-clamp-2">
                  {card.subtitle}
                </p>
                <div className="pt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
