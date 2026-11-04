import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import BlogListingClient from '@/components/BlogListingClient';

export const metadata: Metadata = {
  title: 'Travel Dispatches, Itineraries & Budget Guides',
  description: 'Explore 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across Europe, Asia, Americas, and Africa.',
  alternates: {
    canonical: 'https://waseeonthego.com/blog',
  },
  keywords: [
    'travel blog directory',
    'travel itineraries',
    'budget travel guides',
    'backpacking guides',
    'where to stay in Europe',
    'cost to travel for two weeks',
    'solo female travel guides',
    'hidden gems in Balkans',
    'road trip itineraries'
  ],
  openGraph: {
    title: 'Travel Dispatches & Field Guides — WaseeOnTheGo',
    description: 'Explore 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across 60+ countries.',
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
    title: 'Travel Dispatches & Field Guides — WaseeOnTheGo',
    description: 'Explore 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries.',
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'],
  },
};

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
