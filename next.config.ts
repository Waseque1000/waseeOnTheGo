import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One canonical URL format: no trailing slash.
  // /blog/<slug>/ 308-redirects to /blog/<slug>
  trailingSlash: false,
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
      // Legacy top-level WordPress travel articles -> exact 200-OK Next.js guides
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
        source: '/bandarban-hill-trekking-guide',
        destination: '/blog/bandarban-hill-trekking-guide',
        permanent: true,
      },
      {
        source: '/travel-europe-on-a-budget',
        destination: '/blog/travel-europe-on-a-budget',
        permanent: true,
      },
      // Legacy /2026/10/19/ WordPress travel posts -> exact 200-OK Next.js guides
      {
        source: '/2026/10/19/travel-europe-on-a-budget',
        destination: '/blog/travel-europe-on-a-budget',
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
        source: '/2026/10/19/a-guide-to-photographing-mountain-landscapes',
        destination: '/blog/guide-to-photographing-mountain-landscapes',
        permanent: true,
      },
      {
        source: '/2026/10/19/cycling-through-the-ancient-temples-of-bagan-myanmar',
        destination: '/blog/cycling-ancient-temples-bagan-myanmar',
        permanent: true,
      },
      {
        source: '/2026/10/19/wildlife-encounters-in-tanzania-a-guide-to-safari-travel',
        destination: '/blog/tanzania-wildlife-safari-travel-guide',
        permanent: true,
      },
      {
        source: '/2026/10/19/the-art-of-traveling-with-less',
        destination: '/blog/art-of-traveling-with-less-minimalist-carry-on-guide',
        permanent: true,
      },
      // Legitimate legacy WordPress travel tags -> exact 200-OK Next.js guides
      // (All other hacked hex/gibberish /tag/* paths fall through to src/proxy.ts and return HTTP 410 Gone)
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
        source: '/tag/kyoto',
        destination: '/blog/kyoto-slow-travel-guide-hidden-temples-zen-gardens',
        permanent: true,
      },
      {
        source: '/tag/travel-photography',
        destination: '/blog/guide-to-photographing-mountain-landscapes',
        permanent: true,
      },
      {
        source: '/tag/photography-tips',
        destination: '/blog/guide-to-photographing-mountain-landscapes',
        permanent: true,
      },
      {
        source: '/tag/mountain-landscapes',
        destination: '/blog/guide-to-photographing-mountain-landscapes',
        permanent: true,
      },
      {
        source: '/tag/cycling',
        destination: '/blog/cycling-ancient-temples-bagan-myanmar',
        permanent: true,
      },
      {
        source: '/tag/bagan',
        destination: '/blog/cycling-ancient-temples-bagan-myanmar',
        permanent: true,
      },
      {
        source: '/tag/myanmar',
        destination: '/blog/cycling-ancient-temples-bagan-myanmar',
        permanent: true,
      },
      {
        source: '/tag/tanzania',
        destination: '/blog/tanzania-wildlife-safari-travel-guide',
        permanent: true,
      },
      {
        source: '/tag/wildlife-travel',
        destination: '/blog/tanzania-wildlife-safari-travel-guide',
        permanent: true,
      },
      {
        source: '/tag/safari-guide',
        destination: '/blog/tanzania-wildlife-safari-travel-guide',
        permanent: true,
      },
      {
        source: '/tag/carry-on-travel',
        destination: '/blog/art-of-traveling-with-less-minimalist-carry-on-guide',
        permanent: true,
      },
      {
        source: '/tag/minimalist-travel',
        destination: '/blog/art-of-traveling-with-less-minimalist-carry-on-guide',
        permanent: true,
      },
      {
        source: '/tag/travel-essentials',
        destination: '/blog/art-of-traveling-with-less-minimalist-carry-on-guide',
        permanent: true,
      },
      {
        source: '/tag/bandarban',
        destination: '/blog/bandarban-hill-trekking-guide',
        permanent: true,
      },
      {
        source: '/tag/iceland',
        destination: '/blog/iceland-ring-road-guide',
        permanent: true,
      },
      {
        source: '/tag/swiss-alps',
        destination: '/blog/swiss-alps-hiking-guide',
        permanent: true,
      },
      {
        source: '/tag/istanbul',
        destination: '/blog/things-to-do-in-istanbul',
        permanent: true,
      },
      {
        source: '/tag/bali',
        destination: '/blog/bali-cultural-heart-and-waterfall-circuit',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
