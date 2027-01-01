import { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/travelData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://waseeonthego.com';

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/directory`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/destinations`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2026-12-31'),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Hero-only sitemap: featured posts are the indexable flagship set.
  // The remaining archive posts stay live but are noindex,follow
  // (see generateMetadata in blog/[slug]/page.tsx) until upgraded.
  const postPages: MetadataRoute.Sitemap = BLOG_POSTS.filter(
    (post) => post.featured
  ).map((post) => {
    const parsedDate = post.publishedAt ? new Date(post.publishedAt) : null;
    const lastMod =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate
        : new Date('2026-12-31');
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: post.featured ? 0.8 : 0.6,
    };
  });

  return [...staticPages, ...postPages];
}

