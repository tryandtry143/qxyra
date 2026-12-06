import React from 'react';
import { Metadata } from 'next';
import { BRAND_NAME, SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Privacy Policy | ${BRAND_NAME}`,
  description: `Learn how ${BRAND_NAME} collects, protects, and handles your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 bg-white dark:bg-[#0D1017] text-slate-700 dark:text-gray-300 p-6 sm:p-12 rounded-2xl border border-stone-200 dark:border-white/10 shadow-xl">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 font-semibold">
            Legal &amp; Transparency
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 dark:text-white mt-1.5">
            Privacy Policy
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-xs mt-2">
            Last updated: December 2026
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">1. Overview</h2>
            <p>
              Welcome to {BRAND_NAME} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We respect your privacy and are committed to safeguarding personal data you share when visiting or purchasing streetwear pieces at{' '}
              <span className="text-amber-700 dark:text-amber-300 font-medium">https://qxyra.com</span>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              2. Information We Collect
            </h2>
            <p>
              When placing an order through our online store, we collect essential fulfillment details including your name, email address, delivery address, mobile contact number, and payment status confirmation. We never store raw payment card numbers on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-gray-400">
              <li>To process, inspect, pack, and dispatch your {BRAND_NAME} apparel orders.</li>
              <li>To provide real-time delivery updates, size exchange support, and drop notifications.</li>
              <li>To protect against fraudulent transactions and maintain account integrity.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              4. Courier &amp; Logistics Sharing
            </h2>
            <p>
              Delivery details are shared strictly with trusted islandwide and international courier partners solely to fulfill your parcel. We never sell or rent client information to third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-medium text-slate-900 dark:text-white">
              5. Client Concierge Inquiries
            </h2>
            <p>
              For any privacy or data requests, email our concierge desk at{' '}
              <span className="text-amber-700 dark:text-amber-400 font-medium">{SUPPORT_EMAIL}</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
