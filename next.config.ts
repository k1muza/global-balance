import type { NextConfig } from 'next';

const site = process.env.PUBLIC_SITE_URL;
if (process.env.NODE_ENV === 'production' && !site) {
  console.warn(
    '\n[global-balance] PUBLIC_SITE_URL is not set: canonical URLs, social images and the sitemap are disabled.\n' +
      'Set it to the verified HTTPS origin for the release build, e.g. PUBLIC_SITE_URL=https://www.example.co.zw\n',
  );
}

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75],
    deviceSizes: [480, 640, 750, 828, 1080, 1280, 1600, 1920],
    imageSizes: [96, 160, 200, 256, 320, 400],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // Icons and the social card are not content-hashed: cache for a day.
        source: '/:file(favicon.ico|icon-192.png|icon-512.png|apple-touch-icon.png|og-image.jpg)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ];
  },
};

export default nextConfig;
