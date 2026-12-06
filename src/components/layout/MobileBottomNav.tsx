'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Shirt, Ruler, Layers, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

export function MobileBottomNav() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const tabs = [
    { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
    { label: 'Tees', href: '/tees', icon: Shirt, active: pathname.startsWith('/tees') },
    { label: 'Fit Studio', href: '/#fit-studio', icon: Ruler, active: false },
    { label: 'Drops', href: '/store', icon: Layers, active: pathname.startsWith('/store') },
    {
      label: 'Bag',
      href: '/cart',
      icon: ShoppingBag,
      active: pathname.startsWith('/cart') || pathname.startsWith('/checkout'),
      badge: mounted && itemCount > 0 ? itemCount : undefined,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-1 pointer-events-none">
      <nav
        aria-label="Mobile quick navigation"
        className={cn(
          'pointer-events-auto max-w-md mx-auto rounded-2xl border backdrop-blur-xl shadow-2xl px-2 py-1.5 grid grid-cols-5 items-center',
          isLight
            ? 'bg-[#F5F3EE]/95 border-stone-300/80 text-slate-700'
            : 'bg-[#0B0E14]/92 border-white/15 text-stone-300'
        )}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                'relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors',
                tab.active
                  ? isLight
                    ? 'text-amber-800 bg-amber-100/70'
                    : 'text-amber-400 bg-amber-400/10'
                  : isLight
                  ? 'hover:text-slate-950'
                  : 'hover:text-white'
              )}
            >
              <div className="relative">
                <Icon className="w-[18px] h-[18px]" strokeWidth={tab.active ? 2.2 : 1.75} />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-amber-400 text-black text-[9px] font-bold font-mono flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[9.5px] font-medium tracking-wide whitespace-nowrap">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
