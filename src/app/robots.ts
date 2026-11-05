import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'Applebot',
          'PerplexityBot',
          'GPTBot',
          'ClaudeBot',
          'CCBot',
          'Twitterbot',
          'facebookexternalhit',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://waseeonthego.com/sitemap.xml',
    host: 'https://waseeonthego.com',
  };
}

