const standalone = process.env.BUILD_STANDALONE === 'true';

// Sent with every response of the server build
const securityHeaders = [
  // browsers must keep using HTTPS (this domain only, not its sibling subdomains)
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // no other site may show this one in a frame
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: standalone ? 'standalone' : 'export',
  poweredByHeader: false,
  // a static export has no server to send headers
  ...(standalone && {
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders }];
    }
  }),
  experimental: {
    // the two languages have their own root layout: unknown addresses need their own document
    globalNotFound: true
  },
  images: {
    // the page uses no next/image: the image optimization service stays off (it has had security flaws)
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com"
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
