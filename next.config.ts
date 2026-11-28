import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The mini games no longer have case study pages.
  async redirects() {
    return ['guess-my-number', 'pig-game'].map((slug) => ({
      source: `/projects/${slug}`,
      destination: '/projects#mini-games',
      permanent: false,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagekit.io',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dribbble.com',
      },
      {
        protocol: 'https',
        hostname: 'i.postimg.cc',
      },
      {
        protocol: 'https',
        hostname: 'images-na.ssl-images-amazon.com',
      },
    ],
  },
};

export default nextConfig;
