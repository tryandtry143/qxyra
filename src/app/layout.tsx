import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { TrackingPixels } from "@/components/analytics/TrackingPixels";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { WhatsAppFloatingButton } from "@/components/common/WhatsAppFloatingButton";
import { UrlPromoListener } from "@/components/promo/UrlPromoListener";
import { BRAND_NAME, BRAND_FULL_NAME, BRAND_TAGLINE } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://qxyra.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/images/qxyra_logo_navy.png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/images/qxyra_logo_navy.png",
    apple: [
      { url: "/images/qxyra_logo_navy.png" },
    ],
  },
  title: {
    default: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: "QXYRA engineers heavyweight 280–340gsm combed-cotton boxy oversized tees, mineral acid-wash silhouettes, and structured streetwear essentials built to hold form.",
  keywords: [
    "QXYRA",
    "QXYRA Streetwear",
    "Boxy Fit T-Shirt",
    "Oversized Streetwear Tee",
    "300gsm Heavyweight Cotton Tee",
    "Acid Wash T-Shirt",
    "Drop Shoulder Tee Sri Lanka",
    "Luxury Streetwear Tees",
    "Heavyweight Blank Tee",
    "QXYRA Apparel"
  ],
  authors: [{ name: BRAND_FULL_NAME }],
  creator: BRAND_FULL_NAME,
  publisher: BRAND_FULL_NAME,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
    description: "280–340gsm heavyweight boxy oversized tees, mineral acid-wash silhouettes, and architectural streetwear essentials.",
    url: siteUrl,
    siteName: BRAND_NAME,
    images: [
      {
        url: "/images/tees_hero_boxy.jpg",
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} Heavyweight Boxy Streetwear Tees`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} | ${BRAND_TAGLINE}`,
    description: "Heavyweight 280–340gsm boxy oversized streetwear tees with structured 2.8cm high-rib collars.",
    creator: "@qxyra_official",
    images: ["/images/tees_hero_boxy.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${cormorant.variable} ${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <CurrencyProvider>
            <TrackingPixels />
            <Suspense fallback={null}>
              <UrlPromoListener />
            </Suspense>
            {children}
            <WhatsAppFloatingButton />
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
