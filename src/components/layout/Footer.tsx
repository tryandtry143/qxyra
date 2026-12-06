'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND_NAME, BRAND_DESCRIPTION, FOOTER_LINKS, SOCIAL_LINKS, SUPPORT_EMAIL } from '@/lib/constants';
import { Logo } from './Logo';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { theme } = useTheme();
  const isLight = mounted && theme === 'light';

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      className={cn(
        'border-t transition-colors pb-24 md:pb-12',
        isLight
          ? 'bg-[#ECE7DD] border-stone-300 text-slate-700'
          : 'bg-[#050609] border-white/10 text-stone-400'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-10 space-y-12">
        {/* Top VIP Drop Early Access Card */}
        <div
          className={cn(
            'rounded-3xl border p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors',
            isLight
              ? 'bg-white border-stone-200 shadow-lg shadow-stone-200/50'
              : 'bg-[#0B0E14] border-white/10'
          )}
        >
          <div className="space-y-2 max-w-xl">
            <span
              className={cn(
                'text-[10px] uppercase tracking-[0.25em] font-semibold block',
                isLight ? 'text-amber-700' : 'text-amber-400'
              )}
            >
              Private Drop Dispatch
            </span>
            <h3
              className={cn(
                'text-2xl sm:text-3xl font-serif font-light',
                isLight ? 'text-slate-900' : 'text-white'
              )}
            >
              Early Access to 300gsm+ Streetwear Drops
            </h3>
            <p className="text-xs sm:text-sm font-light leading-relaxed">
              Receive private restock alerts, numbered boxy-fit releases, and secret archival colorways before public launch.
            </p>
          </div>

          {subscribed ? (
            <div className="px-5 py-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-medium">
              ✓ Added to {BRAND_NAME} Private Drop List
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className={cn(
                  'px-4 py-3 rounded-xl border text-xs min-w-[240px] focus:outline-none',
                  isLight
                    ? 'bg-stone-50 border-stone-300 text-slate-900 focus:border-amber-600'
                    : 'bg-[#07080B] border-white/15 text-white focus:border-amber-400'
                )}
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                Join Drop List →
              </button>
            </form>
          )}
        </div>

        {/* Navigation Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10">
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Logo size="md" />
            <p className="text-xs font-light leading-relaxed max-w-xs">{BRAND_DESCRIPTION}</p>
            <p className="text-[11px] font-mono text-amber-500">{SUPPORT_EMAIL}</p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="col-span-1 md:col-span-2 space-y-3">
              <h4
                className={cn(
                  'text-[11px] uppercase tracking-[0.2em] font-semibold',
                  isLight ? 'text-slate-900' : 'text-white'
                )}
              >
                {group.title}
              </h4>
              <ul className="space-y-2 text-xs font-light">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div
          className={cn(
            'pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]',
            isLight ? 'border-stone-300 text-slate-500' : 'border-white/10 text-stone-500'
          )}
        >
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} Streetwear Atelier. All rights reserved.
          </p>
          <div className="flex items-center gap-5 uppercase tracking-widest">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
