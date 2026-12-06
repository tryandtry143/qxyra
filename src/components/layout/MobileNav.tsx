'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Search, ArrowRight, Ruler, Layers, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BRAND_NAME } from '@/lib/constants';
import { Logo } from './Logo';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { CurrencySelector } from '@/components/currency/CurrencySelector';
import { useTheme } from '@/context/ThemeContext';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const silhouettes = [
    {
      title: 'Signature Boxy Fit',
      meta: 'Drop-shoulder • 2.8cm collar',
      href: '/tees?fit=boxy-tees',
    },
    {
      title: '300gsm+ Heavyweight',
      meta: 'Combed loopwheel knit',
      href: '/tees?fit=heavyweight',
    },
    {
      title: 'Acid & Vintage Wash',
      meta: 'Mineral charcoal fades',
      href: '/tees?fit=acid-wash',
    },
    {
      title: 'Graphic Editions',
      meta: 'Numbered puff & embroidery',
      href: '/tees?fit=graphic',
    },
  ];

  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={cn(
          'relative w-[88%] max-w-sm h-full flex flex-col border-r shadow-2xl overflow-y-auto',
          isLight
            ? 'bg-[#F5F3EE] border-stone-200 text-slate-900'
            : 'bg-[#07080B] border-white/10 text-white'
        )}
      >
        {/* Drawer Header */}
        <div
          className={cn(
            'flex items-center justify-between px-5 py-4 border-b',
            isLight ? 'border-stone-200' : 'border-white/10'
          )}
        >
          <Logo size="sm" onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Navigation"
            className={cn(
              'p-2 rounded-xl border transition-colors cursor-pointer',
              isLight
                ? 'border-stone-300 bg-white text-slate-800'
                : 'border-white/15 bg-white/5 text-white'
            )}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-6 flex-1">
          {/* Quick Search */}
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search boxy tees, 300gsm, acid wash..."
              className={cn(
                'w-full pl-10 pr-4 py-3 rounded-xl border text-xs focus:outline-none transition-colors',
                isLight
                  ? 'bg-white border-stone-300 text-slate-900 placeholder:text-slate-400 focus:border-amber-600'
                  : 'bg-[#0D1017] border-white/15 text-white placeholder:text-stone-500 focus:border-amber-400'
              )}
            />
          </form>

          {/* Silhouettes Grid */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.22em] text-amber-500 font-semibold">
                Streetwear Silhouettes
              </span>
              <Link
                href="/tees"
                onClick={onClose}
                className="text-[10px] uppercase tracking-wider text-amber-400 hover:underline"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {silhouettes.map((sil) => (
                <Link
                  key={sil.title}
                  href={sil.href}
                  onClick={onClose}
                  className={cn(
                    'p-3.5 rounded-2xl border transition-all group',
                    isLight
                      ? 'bg-white border-stone-200 hover:border-amber-600'
                      : 'bg-[#0D1017] border-white/10 hover:border-amber-400/50'
                  )}
                >
                  <p className="text-xs font-semibold leading-snug group-hover:text-amber-400 transition-colors">
                    {sil.title}
                  </p>
                  <p
                    className={cn(
                      'text-[10px] mt-1 font-light',
                      isLight ? 'text-slate-500' : 'text-stone-400'
                    )}
                  >
                    {sil.meta}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Primary Navigation Links */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-amber-500 font-semibold block">
              Navigate {BRAND_NAME}
            </span>
            <div className="space-y-1.5">
              {[
                { label: 'Home Editorial', href: '/', icon: Sparkles },
                { label: 'GSM & Fit Studio', href: '/#fit-studio', icon: Ruler },
                { label: 'All Streetwear Drops', href: '/store', icon: Layers },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center justify-between p-3.5 rounded-xl border text-xs font-medium transition-colors',
                      isLight
                        ? 'bg-white border-stone-200 text-slate-900 hover:border-amber-600'
                        : 'bg-[#0D1017] border-white/10 text-stone-100 hover:border-amber-400/40'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-amber-400" />
                      {link.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Support Links */}
          <div
            className={cn(
              'pt-4 border-t grid grid-cols-2 gap-2 text-xs',
              isLight ? 'border-stone-200 text-slate-600' : 'border-white/10 text-stone-400'
            )}
          >
            <Link href="/about" onClick={onClose} className="py-1.5 hover:text-amber-400">
              About Atelier
            </Link>
            <Link href="/returns" onClick={onClose} className="py-1.5 hover:text-amber-400">
              7-Day Size Swap
            </Link>
            <Link href="/shipping" onClick={onClose} className="py-1.5 hover:text-amber-400">
              Islandwide COD
            </Link>
            <Link href="/contact" onClick={onClose} className="py-1.5 hover:text-amber-400">
              Client Concierge
            </Link>
          </div>
        </div>

        {/* Footer Preferences Bar */}
        <div
          className={cn(
            'p-4 border-t flex items-center justify-between gap-3',
            isLight ? 'bg-[#EAE5DA] border-stone-200' : 'bg-[#040507] border-white/10'
          )}
        >
          <CurrencySelector showRateBadge={false} />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
