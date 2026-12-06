import React from 'react';
import { Metadata } from 'next';
import { BRAND_NAME, SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `7-Day Size Exchange & Returns | ${BRAND_NAME}`,
  description: `Hassle-free 7-day size exchanges and quality returns at ${BRAND_NAME}.`,
};

export default function ReturnsPolicyPage() {
  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-white dark:bg-[#0D1017] text-slate-700 dark:text-gray-300 p-6 sm:p-12 rounded-2xl border border-stone-200 dark:border-white/10 shadow-xl">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 font-semibold">
            Client Confidence Guarantee
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 dark:text-white mt-1.5">
            Size Exchanges &amp; Returns
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-xs mt-2">
            Simple 7-Day Fit Swap Policy
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              1. 7-Day Boxy Fit Exchange Window
            </h2>
            <p>
              Boxy oversized silhouettes fit differently depending on shoulder drape preference. If you wish to swap sizes (e.g. Size M to Size L) or received a damaged garment, request an exchange within 7 days of delivery.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              2. Eligibility Conditions
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-gray-400">
              <li>Garment must be unworn, unwashed, and free of fragrance or deodorant marks.</li>
              <li>Original woven neck label, hangtags, and {BRAND_NAME} frosted zip bag must be intact.</li>
              <li>Manufacturing defect or wrong item/colorway dispatched by our warehouse.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              3. How to Request an Exchange
            </h2>
            <p>
              Message our WhatsApp concierge or email{' '}
              <span className="text-amber-700 dark:text-amber-400 font-medium">{SUPPORT_EMAIL}</span> with:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-600 dark:text-gray-400">
              <li>Your {BRAND_NAME} Order Number (e.g. QX-...).</li>
              <li>Requested replacement size or a clear photo if reporting a stitching flaw.</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
