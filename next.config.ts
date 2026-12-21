import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/shop',
        destination: '/store',
        permanent: true,
      },
      {
        source: '/shop/:slug',
        destination: '/store/:slug',
        permanent: true,
      },
      {
        source: '/product/:slug',
        destination: '/store/:slug',
        permanent: true,
      },
      {
        source: '/categories',
        destination: '/store',
        permanent: true,
      },
      {
        source: '/categories/fashion',
        destination: '/store/fashion',
        permanent: true,
      },
      {
        source: '/categories/accessories',
        destination: '/store/accessories',
        permanent: true,
      },
      {
        source: '/categories/:slug',
        destination: '/store',
        permanent: true,
      },
      {
        source: '/admin/product',
        destination: '/admin/products',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
