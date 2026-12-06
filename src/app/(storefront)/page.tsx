import type { Metadata } from 'next';
import { GatewayHero } from '@/components/home/GatewayHero';
import { StorePreview } from '@/components/home/StorePreview';
import { LabsShowcase } from '@/components/home/LabsShowcase';
import { BrandStory } from '@/components/home/BrandStory';
import { TrustBadges } from '@/components/home/TrustBadges';
import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${BRAND_NAME} | ${BRAND_TAGLINE} — Luxury Oversized Boxy Tees`,
  description:
    'QXYRA engineers luxury 280–340gsm combed-cotton boxy oversized tees, vintage acid-wash silhouettes, and numbered streetwear editions with bespoke structural fit.',
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col w-full transition-colors">
      <GatewayHero />
      <StorePreview />
      <LabsShowcase />
      <BrandStory />
      <TrustBadges />
    </div>
  );
}
