'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, Heart, ShoppingBag, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, BRAND_NAME } from '@/lib/constants';
import { MobileNav } from './MobileNav';
import { Logo } from './Logo';
import { CurrencySelector } from '@/components/currency/CurrencySelector';
import { useCartStore } from '@/store/cartStore';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';

export function Header() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const itemCount = useCartStore((s) => s.getItemCount());
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b backdrop-blur-xl',
          isLight
            ? scrolled
              ? 'bg-[#F5F3EE]/95 border-stone-200/90 text-slate-900 shadow-sm'
              : 'bg-[#F5F3EE]/90 border-stone-200/70 text-slate-900'
            : scrolled
            ? 'bg-[#07080B]/95 border-white/10 text-white shadow-2xl'
            : 'bg-[#07080B]/88 border-white/10 text-white'
        )}
      >
        {/* Top Announcement Strip */}
        <div
          className={cn(
            'border-b text-[10px] sm:text-[11px] transition-colors',
            isLight
              ? 'bg-[#EAE5DA] border-stone-300/70 text-slate-700'
              : 'bg-[#040507] border-white/10 text-stone-300'
          )}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span className="uppercase tracking-[0.16em] font-medium truncate">
                <strong className={isLight ? 'text-slate-900' : 'text-white'}>{BRAND_NAME}</strong>{' '}
                • 280–340GSM BOXY SILHOUETTES
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={cn(
                  'hidden md:inline text-[10px] uppercase tracking-[0.18em] font-semibold',
                  isLight ? 'text-amber-800' : 'text-amber-400/90'
                )}
              >
                7-Day Size Exchange
              </span>
              <span className="opacity-30 hidden md:inline">|</span>
              <CurrencySelector showRateBadge={false} />
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Mobile Left Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className={cn(
                'p-2 -ml-1 rounded-xl border transition-colors cursor-pointer',
                isLight
                  ? 'border-stone-300 bg-white/80 text-slate-900 hover:border-amber-600'
                  : 'border-white/15 bg-white/5 text-white hover:border-amber-400/50'
              )}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Center on Mobile, Left on Desktop: Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <Logo size="md" showText />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href.split('#')[0]);
              const hasChildren = Boolean(item.children && item.children.length > 0);

              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHoveredNav(item.name)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'inline-flex items-center gap-1.5 py-2 text-xs uppercase tracking-[0.18em] font-medium transition-colors',
                      isActive
                        ? isLight
                          ? 'text-amber-800 font-semibold'
                          : 'text-amber-400 font-semibold'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-950'
                        : 'text-stone-300 hover:text-white'
                    )}
                  >
                    <span>{item.name}</span>
                    {item.badge && (
                      <span
                        className={cn(
                          'text-[9px] px-1.5 py-0.5 rounded font-mono tracking-wider font-semibold',
                          isLight
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-amber-400/15 text-amber-300 border border-amber-400/30'
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    {hasChildren && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {hasChildren && hoveredNav === item.name && (
                    <div
                      className={cn(
                        'absolute left-0 top-full pt-2 w-80 z-50 animate-in fade-in slide-in-from-top-1 duration-150'
                      )}
                    >
                      <div
                        className={cn(
                          'rounded-2xl border p-2.5 shadow-2xl space-y-1',
                          isLight
                            ? 'bg-white border-stone-200 text-slate-900'
                            : 'bg-[#0D1017] border-white/15 text-white'
                        )}
                      >
                        {item.children?.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            onClick={() => setHoveredNav(null)}
                            className={cn(
                              'block p-3 rounded-xl transition-colors',
                              isLight
                                ? 'hover:bg-stone-100'
                                : 'hover:bg-white/5'
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                                {child.name}
                              </span>
                              {child.badge && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-400 text-black font-bold">
                                  {child.badge}
                                </span>
                              )}
                            </div>
                            {child.description && (
                              <p
                                className={cn(
                                  'text-[11px] mt-1 font-light leading-snug',
                                  isLight ? 'text-slate-500' : 'text-stone-400'
                                )}
                              >
                                {child.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ThemeToggle />

            <Link
              href="/search"
              aria-label="Search Drops"
              className={cn(
                'p-2 rounded-xl border transition-colors',
                isLight
                  ? 'border-stone-200 bg-white/80 text-slate-700 hover:text-slate-950 hover:border-amber-500'
                  : 'border-white/10 bg-white/5 text-stone-300 hover:text-white hover:border-amber-400/40'
              )}
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </Link>

            <Link
              href="/account/wishlist"
              aria-label="Wishlist"
              className={cn(
                'hidden sm:flex p-2 rounded-xl border transition-colors',
                isLight
                  ? 'border-stone-200 bg-white/80 text-slate-700 hover:text-slate-950 hover:border-amber-500'
                  : 'border-white/10 bg-white/5 text-stone-300 hover:text-white hover:border-amber-400/40'
              )}
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className={cn(
                'relative p-2 rounded-xl border transition-colors inline-flex items-center gap-1.5',
                isLight
                  ? 'border-stone-200 bg-white/80 text-slate-900 hover:border-amber-600'
                  : 'border-white/10 bg-white/5 text-white hover:border-amber-400/50'
              )}
            >
              <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {mounted && itemCount > 0 && (
                <span className="min-w-4 h-4 px-1 rounded-full bg-amber-400 text-black text-[10px] font-bold font-mono flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
