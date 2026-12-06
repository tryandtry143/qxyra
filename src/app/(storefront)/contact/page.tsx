'use client';

import { useState } from 'react';
import {
  BRAND_NAME,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY_NUMBER,
  HOTLINE_PHONE,
  SUPPORT_EMAIL,
  STORE_ADDRESS,
  STORE_HOURS,
} from '@/lib/constants';

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [desk, setDesk] = useState<'sizing' | 'orders' | 'drops'>('sizing');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen pb-24">
      <section className="border-b border-stone-200 dark:border-white/10 py-16 sm:py-24 px-4 sm:px-6 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] uppercase tracking-[0.22em] font-semibold">
          <span>Client Service &amp; Fit Desk</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-slate-900 dark:text-white">
          Contact <span className="text-amber-700 dark:text-amber-400 italic">{BRAND_NAME}</span>
        </h1>
        <p className="text-slate-600 dark:text-gray-400 text-xs sm:text-base max-w-xl mx-auto font-light leading-relaxed">
          Need boxy-fit sizing advice, islandwide Cash on Delivery status, or a 7-day size exchange? Our streetwear styling team responds rapidly.
        </p>

        <div className="pt-2">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20QXYRA%20Concierge!%20I%20would%20like%20assistance%20with%20a%20Streetwear%20Tee%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-[#25D366]/20 hover:scale-105 transition-transform"
          >
            <span>Direct WhatsApp Desk: {WHATSAPP_DISPLAY_NUMBER}</span>
          </a>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0D1017] border border-stone-200 dark:border-white/10 space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-serif font-light text-slate-900 dark:text-white">
                Message the Atelier
              </h2>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                Routed straight to our Colombo styling and dispatch desk.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-gray-400 block font-semibold">
                Inquiry Desk
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'sizing' as const, label: 'Fit & GSM Advice' },
                  { id: 'orders' as const, label: 'Orders & Exchanges' },
                  { id: 'drops' as const, label: 'Bulk & Drops' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDesk(item.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      desk === item.id
                        ? 'bg-amber-400 text-black font-semibold shadow'
                        : 'bg-stone-100 dark:bg-white/5 text-slate-600 dark:text-gray-300 border border-stone-200 dark:border-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  Inquiry Received
                </p>
                <p className="text-xs text-slate-600 dark:text-gray-300">
                  Our client desk will respond within 2 hours during atelier hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-black/40 border border-stone-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp (+94...)"
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-black/40 border border-stone-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your height/weight for fit recommendation, or order ID..."
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-black/40 border border-stone-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.2em] font-semibold hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  Send to Client Desk →
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0D1017] border border-stone-200 dark:border-white/10 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400 font-semibold block">
                Colombo Flagship Atelier
              </span>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{STORE_ADDRESS}</p>
              <p className="text-xs text-slate-500 dark:text-gray-400">{STORE_HOURS}</p>
              <div className="pt-3 border-t border-stone-200 dark:border-white/10 space-y-1.5 text-xs text-slate-600 dark:text-gray-300">
                <p>Hotline: {HOTLINE_PHONE}</p>
                <p>WhatsApp: {WHATSAPP_DISPLAY_NUMBER}</p>
                <p>Email: {SUPPORT_EMAIL}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
