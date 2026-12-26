const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Dev only: stop copying browser console messages into the terminal. Edge autofill adds
  // fdprocessedid to buttons and inputs, which shows up there as a false hydration warning.
  // Real errors still appear in the browser's DevTools console and the Next.js error overlay.
  logging: {
    browserToTerminal: false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75, 82],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920, 2400],
    imageSizes: [64, 96, 160, 256, 320],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
