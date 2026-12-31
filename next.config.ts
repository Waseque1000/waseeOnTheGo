import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: '/iceland-ring-road-guide',
        destination: '/blog/iceland-ring-road-guide',
        permanent: true,
      },
      {
        source: '/10-day-japan-itinerary',
        destination: '/blog/japan-iti10',
        permanent: true,
      },
      {
        source: '/2026/10/19/a-slow-travel-guide-to-kyoto-japan',
        destination: '/blog/kyoto-slow-travel-guide-hidden-temples-zen-gardens',
        permanent: true,
      },
      {
        source: '/2026/10/19/exploring-bali-beyond-the-beaches',
        destination: '/blog/bali-cultural-heart-and-waterfall-circuit',
        permanent: true,
      },
      {
        source: '/2026/10/19/the-ultimate-amalfi-coast-itinerary-for-first-time-visitors',
        destination: '/blog/amalfi-coast-without-the-crowds',
        permanent: true,
      },
      {
        source: '/2026/10/19/street-food-worth-discovering-in-istanbul',
        destination: '/blog/things-to-do-in-istanbul',
        permanent: true,
      },
      {
        source: '/2026/10/19/a-first-time-guide-to-the-swiss-alps',
        destination: '/blog/swiss-alps-hiking-guide',
        permanent: true,
      },
      {
        source: '/travel-europe-on-a-budget',
        destination: '/blog?category=Food%20%26%20Culture',
        permanent: true,
      },
      {
        source: '/tag/amalfi-coast',
        destination: '/blog/amalfi-coast-without-the-crowds',
        permanent: true,
      },
      {
        source: '/tag/positano',
        destination: '/blog/amalfi-coast-without-the-crowds',
        permanent: true,
      },
      {
        source: '/tag/ravello',
        destination: '/blog/amalfi-coast-without-the-crowds',
        permanent: true,
      },
      {
        source: '/tag/temples',
        destination: '/blog/kyoto-slow-travel-guide-hidden-temples-zen-gardens',
        permanent: true,
      },
      {
        source: '/tag/travel-photography',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/tag/photography-tips',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/tag/cycling',
        destination: '/blog?country=Netherlands',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());

