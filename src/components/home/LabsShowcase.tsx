'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Ruler, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

type FabricWeight = '280' | '300' | '340';
type FitStyle = 'boxy' | 'oversized';
type Colorway = 'obsidian' | 'bone' | 'slate' | 'espresso';

const fabricSpecs: Record<
  FabricWeight,
  {
    title: string;
    subtitle: string;
    collarRib: string;
    shrinkage: string;
    drapeRating: string;
    finish: string;
    image: string;
  }
> = {
  '280': {
    title: '280gsm Essential Jersey',
    subtitle: 'Tropical-weight structured single knit — breathable yet opaque with crisp shoulder form.',
    collarRib: '2.6cm 1x1 High-Recovery Rib',
    shrinkage: 'Pre-shrunk (< 1.2% tolerance)',
    drapeRating: 'Medium-Structured Boxy',
    finish: 'Silicone Bio-Wash Soft Handfeel',
    image: '/images/tees_hero_boxy.jpg',
  },
  '300': {
    title: '300gsm Signature Heavyweight',
    subtitle: 'Our flagship luxury streetwear weight balancing architectural hang with all-day Sri Lankan wearability.',
    collarRib: '2.8cm Double-Stitched Mock Rib',
    shrinkage: 'Pre-shrunk (< 1.0% tolerance)',
    drapeRating: 'Architectural Heavy Drape',
    finish: 'Long-Staple Combed Ring-Spun',
    image: '/images/tees_heavyweight_stack.jpg',
  },
  '340': {
    title: '340gsm Archival Loopwheel',
    subtitle: 'Ultra-dense heavyweight jersey engineered for rigid collector silhouettes that never cling.',
    collarRib: '3.1cm Armor Crew Neckline',
    shrinkage: 'Enzyme Pre-Cured Zero Torque',
    drapeRating: 'Maximum Sculptural Rigidity',
    finish: 'Dry-Hand Heavy Mineral Jersey',
    image: '/images/tees_atelier_fit.jpg',
  },
};

const sizeTable = {
  S: { chest: '116 cm', length: '68 cm', shoulder: '54 cm', sleeve: '23 cm' },
  M: { chest: '122 cm', length: '71 cm', shoulder: '57 cm', sleeve: '24 cm' },
  L: { chest: '128 cm', length: '74 cm', shoulder: '60 cm', sleeve: '25 cm' },
  XL: { chest: '134 cm', length: '77 cm', shoulder: '63 cm', sleeve: '26 cm' },
};

const colorways: Record<
  Colorway,
  { name: string; swatch: string; note: string; previewImg: string }
> = {
  obsidian: {
    name: 'Obsidian Black',
    swatch: '#121316',
    note: 'Deep pitch-black reactive dye',
    previewImg: '/images/tees_hero_boxy.jpg',
  },
  bone: {
    name: 'Bone Chalk',
    swatch: '#EFECE3',
    note: 'Unbleached warm luxury off-white',
    previewImg: '/images/tees_atelier_fit.jpg',
  },
  slate: {
    name: 'Washed Charcoal',
    swatch: '#3A3D42',
    note: 'Mineral enzyme faded vintage slate',
    previewImg: '/images/tees_acid_wash.jpg',
  },
  espresso: {
    name: 'Earth Espresso',
    swatch: '#463327',
    note: 'Roasted tonal dark cacao pigment',
    previewImg: '/images/tees_heavyweight_stack.jpg',
  },
};

export function LabsShowcase() {
  const [mounted, setMounted] = useState(false);
  const [selectedGsm, setSelectedGsm] = useState<FabricWeight>('300');
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(72);
  const [fitPref, setFitPref] = useState<FitStyle>('boxy');
  const [selectedColor, setSelectedColor] = useState<Colorway>('obsidian');

  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  const recommendedSize = useMemo((): keyof typeof sizeTable => {
    const score = (heightCm - 155) * 0.48 + (weightKg - 50) * 0.65 + (fitPref === 'oversized' ? 8 : 0);
    if (score < 16) return 'S';
    if (score < 30) return 'M';
    if (score < 44) return 'L';
    return 'XL';
  }, [heightCm, weightKg, fitPref]);

  const activeSpec = fabricSpecs[selectedGsm];
  const activeMeasure = sizeTable[recommendedSize];
  const activeColor = colorways[selectedColor];

  return (
    <section
      id="fit-studio"
      className={cn(
        'py-14 sm:py-24 border-y transition-colors',
        isLight
          ? 'bg-[#EAE6DC] border-stone-200 text-slate-900'
          : 'bg-[#0A0C12] border-white/10 text-white'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span
              className={cn(
                'text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold block',
                isLight ? 'text-amber-700' : 'text-amber-400'
              )}
            >
              Interactive Mill &amp; Fit Atelier
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight">
              GSM Architecture &amp;{' '}
              <span className={cn('italic', isLight ? 'text-amber-700' : 'text-amber-400')}>
                Boxy Fit Studio
              </span>
            </h2>
            <p
              className={cn(
                'text-xs sm:text-sm font-light leading-relaxed',
                isLight ? 'text-slate-600' : 'text-stone-400'
              )}
            >
              Dial in your preferred cotton weight, inspect flat-lay garment geometry, and calculate your exact QXYRA size before dropping in.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* LEFT: Cotton Weight & Mill Specs */}
          <div
            className={cn(
              'lg:col-span-6 p-6 sm:p-8 rounded-3xl border space-y-6 transition-colors',
              isLight
                ? 'bg-white border-stone-200 shadow-xl shadow-stone-300/30'
                : 'bg-[#0E121B] border-white/10'
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  01. Select Cotton Weight
                </span>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-500 border border-amber-400/30 font-semibold">
                Mill Verified
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(['280', '300', '340'] as FabricWeight[]).map((gsm) => (
                <button
                  key={gsm}
                  type="button"
                  onClick={() => setSelectedGsm(gsm)}
                  className={cn(
                    'py-2.5 px-3 rounded-xl border text-xs font-mono font-semibold transition-all cursor-pointer',
                    selectedGsm === gsm
                      ? 'bg-amber-400 text-black border-amber-400 shadow'
                      : isLight
                      ? 'bg-stone-50 border-stone-200 text-slate-700 hover:border-amber-600'
                      : 'bg-white/5 border-white/10 text-stone-300 hover:border-amber-400/40'
                  )}
                >
                  {gsm} GSM
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-5 gap-4 items-center">
              <div className="sm:col-span-2 relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-black">
                <Image
                  src={activeSpec.image}
                  alt={activeSpec.title}
                  fill
                  sizes="220px"
                  className="object-cover transition-all duration-500"
                />
              </div>

              <div className="sm:col-span-3 space-y-3">
                <h3 className="text-xl font-serif font-medium">{activeSpec.title}</h3>
                <p
                  className={cn(
                    'text-xs font-light leading-relaxed',
                    isLight ? 'text-slate-600' : 'text-stone-400'
                  )}
                >
                  {activeSpec.subtitle}
                </p>

                <div className="space-y-2 pt-1 text-xs">
                  {[
                    { k: 'Collar Spec', v: activeSpec.collarRib },
                    { k: 'Drape Profile', v: activeSpec.drapeRating },
                    { k: 'Pre-Shrink', v: activeSpec.shrinkage },
                    { k: 'Surface Finish', v: activeSpec.finish },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className={cn(
                        'flex items-center justify-between gap-2 pb-1.5 border-b',
                        isLight ? 'border-stone-200' : 'border-white/10'
                      )}
                    >
                      <span className={isLight ? 'text-slate-500' : 'text-stone-400'}>{row.k}</span>
                      <span className="font-mono text-[11px] font-medium text-right">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Size & Fit Calculator + Palette Preview */}
          <div
            className={cn(
              'lg:col-span-6 p-6 sm:p-8 rounded-3xl border space-y-6 transition-colors',
              isLight
                ? 'bg-white border-stone-200 shadow-xl shadow-stone-300/30'
                : 'bg-[#0E121B] border-white/10'
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-amber-400" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  02. Interactive Boxy Size Finder
                </span>
              </div>
              <span className="text-xs font-mono text-amber-500 font-bold">
                Size: {recommendedSize}
              </span>
            </div>

            {/* Sliders */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div
                className={cn(
                  'p-4 rounded-2xl border space-y-2',
                  isLight ? 'bg-stone-50 border-stone-200' : 'bg-black/35 border-white/10'
                )}
              >
                <div className="flex justify-between text-xs">
                  <span className={isLight ? 'text-slate-600' : 'text-stone-400'}>Height</span>
                  <span className="font-mono font-semibold text-amber-500">{heightCm} cm</span>
                </div>
                <input
                  type="range"
                  min={155}
                  max={195}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  aria-label="Height in cm"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div
                className={cn(
                  'p-4 rounded-2xl border space-y-2',
                  isLight ? 'bg-stone-50 border-stone-200' : 'bg-black/35 border-white/10'
                )}
              >
                <div className="flex justify-between text-xs">
                  <span className={isLight ? 'text-slate-600' : 'text-stone-400'}>Weight</span>
                  <span className="font-mono font-semibold text-amber-500">{weightKg} kg</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={105}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  aria-label="Weight in kg"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Silhouette Fit Preference + Palette Swatches */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-widest text-stone-400 block">
                  Drape Preference
                </span>
                <div className="inline-flex rounded-xl p-1 border border-stone-200 dark:border-white/10 bg-stone-100 dark:bg-black/40">
                  {[
                    { id: 'boxy' as const, label: 'True Boxy' },
                    { id: 'oversized' as const, label: 'Wide Oversized' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFitPref(mode.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer',
                        fitPref === mode.id
                          ? 'bg-amber-400 text-black font-semibold'
                          : isLight
                          ? 'text-slate-600'
                          : 'text-stone-300'
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-widest text-stone-400 block">
                  Tone Preview ({activeColor.name})
                </span>
                <div className="flex items-center gap-2">
                  {(Object.keys(colorways) as Colorway[]).map((cKey) => (
                    <button
                      key={cKey}
                      type="button"
                      onClick={() => setSelectedColor(cKey)}
                      aria-label={colorways[cKey].name}
                      className={cn(
                        'w-7 h-7 rounded-full border-2 transition-transform cursor-pointer',
                        selectedColor === cKey
                          ? 'scale-110 border-amber-400 ring-2 ring-amber-400/30'
                          : 'border-white/25 hover:scale-105'
                      )}
                      style={{ backgroundColor: colorways[cKey].swatch }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Size Result Card */}
            <div
              className={cn(
                'p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4',
                isLight
                  ? 'bg-amber-50/70 border-amber-300/80'
                  : 'bg-amber-400/10 border-amber-400/30'
              )}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Recommended QXYRA Size: {recommendedSize}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono">
                  <span className="whitespace-nowrap">Chest: {activeMeasure.chest}</span>
                  <span className="whitespace-nowrap">Length: {activeMeasure.length}</span>
                  <span className="whitespace-nowrap">Shoulder: {activeMeasure.shoulder}</span>
                  <span className="whitespace-nowrap">Sleeve: {activeMeasure.sleeve}</span>
                </div>
              </div>

              <Link
                href="/tees"
                className="px-4 py-2.5 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-amber-300 transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Browse Size {recommendedSize}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
