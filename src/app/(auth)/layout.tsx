import Link from 'next/link';
import { BRAND_NAME } from '@/lib/constants';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F3EE] dark:bg-[#07080B] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <span className="text-4xl font-serif font-medium tracking-[0.22em] text-slate-900 dark:text-white">
              {BRAND_NAME}
            </span>
          </Link>
        </div>
        <div className="bg-white dark:bg-[#0D1017] rounded-2xl shadow-xl border border-stone-200 dark:border-white/10 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
