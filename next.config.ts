import type { NextConfig } from 'next';
import { LOCKED_ROUTES, SITE_LOCKED } from './utils/siteLock';

const nextConfig: NextConfig = {
  async redirects() {
    if (!SITE_LOCKED) return [];
    return LOCKED_ROUTES.map((source) => ({ source, destination: '/?locked=1', permanent: false }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xtzkhxklkydewfzpqvbc.supabase.co', // Your Supabase domain
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com', // Add this to fix the crash
      },
    ],
  },
};

export default nextConfig;
