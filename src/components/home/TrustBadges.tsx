'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

export function TrustBadges() {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  const badges = [
    {
      icon: '✦',
      title: '280–340gsm Combed Jersey',
      description: 'Heavyweight long-staple cotton checked per batch',
    },
    {
      icon: '❖',
      title: '2.8cm Structured Collar',
      description: 'High-recovery rib engineered against collar bacon',
    },
    {
      icon: '◈',
      title: 'Islandwide Fast COD',
      description: 'Sealed frosted zip garment bag straight to your door',
    },
    {
      icon: '⚜',
      title: '7-Day Size Exchange',
      description: 'Effortless fit swap if you prefer a relaxed size up',
    },
  ];

  return (
    <section
      className={cn(
        'py-12 border-t transition-colors',
        isLight
          ? 'bg-[#EFECE4] border-stone-200 text-slate-900'
          : 'bg-[#090B10] border-white/10 text-white'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className={cn(
                'p-4 sm:p-6 rounded-2xl border space-y-2 transition-colors',
                isLight
                  ? 'bg-white border-stone-200'
                  : 'bg-[#0E121B] border-white/10'
              )}
            >
              <span className="text-amber-500 text-lg block">{badge.icon}</span>
              <h3 className="text-xs sm:text-sm font-semibold">{badge.title}</h3>
              <p
                className={cn(
                  'text-[11px] sm:text-xs font-light leading-relaxed',
                  isLight ? 'text-slate-600' : 'text-stone-400'
                )}
              >
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
