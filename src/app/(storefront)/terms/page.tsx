import React from 'react';
import { Metadata } from 'next';
import { BRAND_NAME, SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Terms of Service | ${BRAND_NAME}`,
  description: `Terms and conditions governing purchases and site usage at ${BRAND_NAME}.`,
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-white dark:bg-[#0D1017] text-slate-700 dark:text-gray-300 p-6 sm:p-12 rounded-2xl border border-stone-200 dark:border-white/10 shadow-xl">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 font-semibold">
            Terms &amp; Agreements
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 dark:text-white mt-1.5">
            Terms of Service
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-xs mt-2">
            Effective Date: December 2026
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing or placing an order on {BRAND_NAME} (https://qxyra.com), you agree to be bound by these Terms of Service and our Garment Exchange &amp; Shipping policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              2. Limited Drop Releases &amp; Pricing
            </h2>
            <p>
              All prices are displayed in Sri Lankan Rupees (LKR) or your chosen display currency. Due to small-batch combed cotton milling and garment-dye production, quantities per colorway drop are strictly limited and reserved once checkout is completed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              3. Delivery &amp; Size Exchanges
            </h2>
            <p>
              Islandwide Cash on Delivery (COD) parcels typically arrive within 1–3 business days. Size exchanges are honored within 7 days for unworn, unwashed garments with original tags and frosted dust bags intact.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              4. Intellectual Property
            </h2>
            <p>
              All garment pattern blocks, photography, graphic artwork, and brand marks belong exclusively to {BRAND_NAME}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              5. Client Support
            </h2>
            <p>
              Questions regarding orders or policies may be directed to{' '}
              <span className="text-amber-700 dark:text-amber-400 font-medium">{SUPPORT_EMAIL}</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
