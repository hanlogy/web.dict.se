import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '172.20.10.3',
        port: '9220',
      },
      {
        protocol: 'https',
        hostname: 'public.dict.se',
      },
      {
        protocol: 'https',
        hostname: 'public.dev.dict.se',
      },
    ],
  },
};

export default nextConfig;
