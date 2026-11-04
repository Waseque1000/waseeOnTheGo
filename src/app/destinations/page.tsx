import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import DestinationsClient from '@/components/DestinationsClient';

export const metadata: Metadata = {
  title: 'Global Expedition Map & Travel Destinations',
  description: 'Interactive world map and directory of 48+ surveyed countries. Find route coordinates, expedition briefs, and linked travel guides across six continents.',
  alternates: {
    canonical: 'https://waseeonthego.com/destinations',
  },
  keywords: [
    'interactive world travel map',
    'destinations guide',
    'travel coordinates',
    'visited countries map',
    'balkans travel destinations',
    'alps expeditions',
    'patagonia routes',
    'southeast asia itineraries'
  ],
  openGraph: {
    title: 'Global Expedition Map & Travel Destinations — WaseeOnTheGo',
    description: 'Interactive world map and directory of surveyed destinations with live GPS telemetry, field briefs, and dispatches.',
    url: 'https://waseeonthego.com/destinations',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'WaseeOnTheGo Global Expedition Destinations Map',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Expedition Map & Travel Destinations — WaseeOnTheGo',
    description: 'Interactive world map and directory of surveyed destinations with live GPS telemetry, field briefs, and dispatches.',
    images: ['https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80'],
  },
};

export default function DestinationsPage() {
  const destinationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: 'WaseeOnTheGo Travel Destinations Directory',
    description: 'Comprehensive directory and interactive map of 48+ surveyed global travel destinations.',
    url: 'https://waseeonthego.com/destinations',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(destinationJsonLd) }}
      />
      <Suspense fallback={<div className="p-10 text-center">Loading expedition map...</div>}>
        <DestinationsClient />
      </Suspense>
    </>
  );
}
