import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import BlogListingClient from '@/components/BlogListingClient';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; category?: string; page?: string; search?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const country = params?.country?.trim();
  const category = params?.category?.trim();
  const search = params?.search?.trim();
  const pageNum = params?.page ? parseInt(params.page, 10) : 1;

  let title = 'Travel Dispatches, Itineraries & Budget Guides';
  let description =
    'Explore 1,420+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across Europe, Asia, Americas, and Africa.';

  if (country) {
    title = `${country} Travel Guides, Costs & Itineraries`;
    description = `Browse our complete ${country} travel dispatches covering transport, hotel costs, local food, and honest daily budgets on WaseeOnTheGo.`;
  } else if (category) {
    title = `${category} Field Guides & Travel Dispatches`;
    description = `Discover curated ${category.toLowerCase()} travel guides, itineraries, and realistic cost breakdowns across 60+ countries.`;
  } else if (pageNum > 1) {
    title = `Page ${pageNum} — Travel Dispatches, Itineraries & Budget Guides`;
    description = `Page ${pageNum} of WaseeOnTheGo's archive of 1,420+ travel itineraries, budget breakdowns, and destination guides.`;
  }

  if (search) {
    title = `Search: ${search} — WaseeOnTheGo Travel Dispatches`;
  }

  const hasFilterParams =
    Boolean(country) ||
    Boolean(category) ||
    Boolean(search) ||
    pageNum > 1;

  return {
    title,
    description,
    alternates: {
      canonical: 'https://waseeonthego.com/blog',
    },
    ...(hasFilterParams
      ? { robots: { index: false, follow: true } }
      : { robots: { index: true, follow: true } }),
    keywords: [
      'travel blog directory',
      'travel itineraries',
      'budget travel guides',
      'backpacking guides',
      'where to stay in Europe',
      'cost to travel for two weeks',
      'solo female travel guides',
      'hidden gems in Balkans',
      'road trip itineraries',
    ],
    openGraph: {
      title: `${title} — WaseeOnTheGo`,
      description,
      url: 'https://waseeonthego.com/blog',
      type: 'website',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
          width: 1200,
          height: 630,
          alt: 'WaseeOnTheGo Travel Dispatches & Guides',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — WaseeOnTheGo`,
      description,
      images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'],
    },
  };
}

export default function BlogPage() {
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Travel Dispatches, Itineraries & Budget Guides — WaseeOnTheGo',
    description: 'Explore 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across 60+ countries.',
    url: 'https://waseeonthego.com/blog',
    isPartOf: {
      '@type': 'WebSite',
      name: 'WaseeOnTheGo',
      url: 'https://waseeonthego.com',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://waseeonthego.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Dispatches',
          item: 'https://waseeonthego.com/blog',
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Suspense fallback={<div className="p-10 text-center">Loading expedition dispatches...</div>}>
        <BlogListingClient />
      </Suspense>
    </>
  );
}
