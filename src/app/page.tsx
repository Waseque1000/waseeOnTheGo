import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; search?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Boolean(params?.q || params?.search);

  return {
    title: 'WaseeOnTheGo — Modern Travel Blog, Expeditions & Field Guides',
    description: 'A wanderlust-inspired, documentary travel blog. Explore 1,420+ slow travel guides, detailed budget breakdowns, and backpacking itineraries across six continents.',
    alternates: {
      canonical: 'https://waseeonthego.com',
    },
    ...(hasQuery ? { robots: { index: false, follow: true } } : {}),
    keywords: [
      'WaseeOnTheGo',
      'travel blog',
      'slow travel',
      'travel dispatches',
      'backpacking itineraries',
      'cost to travel for two weeks',
      'balkans travel guide',
      'central europe budget travel',
      'where to stay',
      'things to do',
    ],
    openGraph: {
      title: 'WaseeOnTheGo — Modern Travel Blog, Expeditions & Field Guides',
      description: 'Immersive dispatches, slow travel guides, and visual essays from six continents.',
      url: 'https://waseeonthego.com',
      type: 'website',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
          width: 1200,
          height: 630,
          alt: 'WaseeOnTheGo Travel Journal',
        },
      ],
    },
  };
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading expedition journal...</div>}>
      <HomeClient />
    </Suspense>
  );
}
