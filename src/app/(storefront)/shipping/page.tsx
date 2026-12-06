import React from 'react';
import { Metadata } from 'next';
import { BRAND_NAME, SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Delivery & Dispatch | ${BRAND_NAME}`,
  description: `Islandwide Cash on Delivery and worldwide express dispatch timelines for ${BRAND_NAME} streetwear drops.`,
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-white dark:bg-[#0D1017] text-slate-700 dark:text-gray-300 p-6 sm:p-12 rounded-2xl border border-stone-200 dark:border-white/10 shadow-xl">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 font-semibold">
            Delivery &amp; Fulfillment
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 dark:text-white mt-1.5">
            Shipping Policy
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-xs mt-2">
            Fast Islandwide COD &amp; Worldwide Courier Dispatch
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              1. Studio Quality Check &amp; Dispatch
            </h2>
            <p>
              Every tee undergoes a collar-rib, seam-stitch, and GSM inspection before being sealed in a reusable {BRAND_NAME} frosted zip bag. In-stock orders ship within 24 hours on business days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              2. Estimated Delivery Timeframes
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-stone-200 dark:border-white/10 text-xs">
                <thead>
                  <tr className="bg-stone-100 dark:bg-black/50 text-amber-800 dark:text-amber-400">
                    <th className="p-3 border border-stone-200 dark:border-white/10">Destination Region</th>
                    <th className="p-3 border border-stone-200 dark:border-white/10">Estimated Delivery Time</th>
                    <th className="p-3 border border-stone-200 dark:border-white/10">Courier Partners</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-stone-200 dark:border-white/10">
                    <td className="p-3">Colombo &amp; Suburbs (Sri Lanka)</td>
                    <td className="p-3">Same / Next Business Day</td>
                    <td className="p-3">QXYRA Express Rider (COD)</td>
                  </tr>
                  <tr className="border-b border-stone-200 dark:border-white/10">
                    <td className="p-3">Islandwide Sri Lanka</td>
                    <td className="p-3">1 – 3 Business Days</td>
                    <td className="p-3">PromptXP / Domex / Prompt COD</td>
                  </tr>
                  <tr className="border-b border-stone-200 dark:border-white/10">
                    <td className="p-3">Middle East, UK &amp; Europe</td>
                    <td className="p-3">4 – 8 Business Days</td>
                    <td className="p-3">DHL Express / Aramex</td>
                  </tr>
                  <tr>
                    <td className="p-3">USA, Canada &amp; Australia</td>
                    <td className="p-3">5 – 10 Business Days</td>
                    <td className="p-3">DHL Express International</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              3. Shipping Concierge
            </h2>
            <p>
              For tracking updates or urgent same-day Colombo delivery requests, contact{' '}
              <span className="text-amber-700 dark:text-amber-400 font-medium">{SUPPORT_EMAIL}</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
