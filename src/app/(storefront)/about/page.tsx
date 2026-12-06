import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { BRAND_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `About ${BRAND_NAME} | Heavyweight Streetwear Tee Atelier`,
  description: `Discover ${BRAND_NAME}: architectural boxy silhouettes, 280–340gsm combed loopwheel cotton jersey, structured 2.8cm collars, and mineral garment washes.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 border-b border-stone-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] uppercase tracking-[0.22em] font-semibold">
            <span>The Streetwear Atelier</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-light tracking-tight text-slate-900 dark:text-white leading-tight">
            Engineered Silhouette. <br />
            <span className="text-amber-700 dark:text-amber-400 italic font-normal">
              Heavyweight Presence.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            {BRAND_NAME} was founded around one obsession: perfecting the heavyweight oversized streetwear tee. No filler categories — just architectural boxy drape, 280–340gsm long-staple cotton knit, and structured mock-rib necklines built to hold shape for years.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-stone-200 dark:border-white/10 shadow-2xl">
            <Image
              src="/images/tees_heavyweight_stack.jpg"
              alt="QXYRA 300gsm Heavyweight Cotton Jersey"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400 font-semibold block">
              Our Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 dark:text-white">
              Three Mill Pillars Behind Every Tee
            </h2>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-gray-300 font-light">
              <li className="p-4 rounded-2xl bg-white dark:bg-[#0D1017] border border-stone-200 dark:border-white/10">
                <strong className="text-slate-900 dark:text-white block font-medium mb-1">
                  01. 280–340gsm Combed Jersey
                </strong>
                Dense custom-knitted cotton that drapes off the frame cleanly with zero sheerness.
              </li>
              <li className="p-4 rounded-2xl bg-white dark:bg-[#0D1017] border border-stone-200 dark:border-white/10">
                <strong className="text-slate-900 dark:text-white block font-medium mb-1">
                  02. Signature Boxy Drop-Shoulder Block
                </strong>
                Wider chest width, slightly cropped waist hem, and relaxed bicep sleeves calibrated to modern luxury proportions.
              </li>
              <li className="p-4 rounded-2xl bg-white dark:bg-[#0D1017] border border-stone-200 dark:border-white/10">
                <strong className="text-slate-900 dark:text-white block font-medium mb-1">
                  03. 2.8cm Dense Rib Collar
                </strong>
                Double-stitched high-recovery rib neckline engineered never to bacon or lose tension.
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/tees"
                className="px-6 py-3 rounded-xl bg-amber-400 text-black text-xs uppercase tracking-[0.18em] font-semibold hover:bg-amber-300 transition-colors"
              >
                Explore Boxy Tees →
              </Link>
              <Link
                href="/#fit-studio"
                className="px-6 py-3 rounded-xl border border-stone-300 dark:border-white/15 text-slate-900 dark:text-white text-xs uppercase tracking-[0.18em] font-medium hover:border-amber-400 transition-colors"
              >
                Open Fit Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
