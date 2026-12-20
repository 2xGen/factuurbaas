import path from 'path';
import { fileURLToPath } from 'url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingRoot: projectRoot,
  // Webpack polling plays nicer with OneDrive on Windows than Turbopack file watching.
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ['**/node_modules/**', '**/.git/**', '**/.next/**'],
      };
    }
    return config;
  },
  async redirects() {
    return [
      {
        source: '/tools/hypotheek-zzp',
        destination: '/hypotheek-zzp',
        statusCode: 301,
      },
      {
        source: '/blogs/hypotheek-berekenen-als-zzper',
        destination: '/tools/hypotheek-berekenen-zzp',
        statusCode: 301,
      },
      {
        source: '/blogs/hoeveel-hypotheek-kan-ik-krijgen-als-zzper',
        destination: '/tools/hypotheek-berekenen-zzp',
        statusCode: 301,
      },
      {
        source: '/blogs/hoe-lang-zzper-zijn-voor-hypotheek',
        destination: '/blogs/hypotheek-voor-startende-zzpers',
        statusCode: 301,
      },
      {
        source: '/blogs/hypotheek-zzp-zonder-3-jaar-cijfers',
        destination: '/blogs/hypotheek-voor-startende-zzpers',
        statusCode: 301,
      },
      {
        source: '/blogs/hypotheekadviseur-voor-zzpers',
        destination: '/hypotheek-zzp',
        statusCode: 301,
      },
      {
        source: '/blogs/jaarcijfers-nodig-voor-hypotheek-als-zzper',
        destination: '/blogs/hypotheek-voor-startende-zzpers',
        statusCode: 301,
      },
      {
        source: '/blogs/hypotheek-met-wisselend-inkomen-als-zzper',
        destination: '/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper',
        statusCode: 301,
      },
      {
        source: '/gidsen/geldigheid-van-een-offerte',
        destination: '/gidsen/hoe-maak-je-een-offerte',
        statusCode: 301,
      },
      {
        source: '/blogs/hoeveel-aov-heb-ik-nodig',
        destination: '/tools/aov-zzp',
        statusCode: 301,
      },
      {
        source: '/blogs/aov-zzp',
        destination: '/tools/aov-zzp',
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/M@tthijs1997', destination: '/admin-login' },
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=()',
      },
      {
        key: 'Content-Security-Policy-Report-Only',
        value: [
          "default-src 'self'",
          "base-uri 'self'",
          "frame-ancestors 'self'",
          "object-src 'none'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data: https://fonts.gstatic.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://*.daisycon.io https://*.daisycon.com",
          "connect-src 'self' https: wss:",
          "frame-src 'self' https:",
          "worker-src 'self' blob:",
          "form-action 'self'",
        ].join('; '),
      },
    ];

    if (process.env.NODE_ENV === 'production') {
      securityHeaders.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      });
    }

    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
          ...securityHeaders,
        ],
      },
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
