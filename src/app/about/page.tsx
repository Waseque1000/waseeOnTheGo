import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = {
  title: 'About Elena Rostova & Expedition Story',
  description: 'Learn about documentary photojournalist Elena Rostova, her 12-year slow travel methodology, surveyed countries, and the philosophy behind Terra Nova.',
  alternates: {
    canonical: 'https://waseeonthego.com/about',
  },
  keywords: [
    'Elena Rostova travel writer',
    'documentary photojournalist',
    'slow travel methodology',
    'travel monograph',
    'expedition philosophy',
    'about Terra Nova'
  ],
  openGraph: {
    title: 'About Elena Rostova & Expedition Story — Terra Nova',
    description: '12 years of slow documentary travel journalism across 48 countries and 148,000 expedition miles.',
    url: 'https://waseeonthego.com/about',
    type: 'profile',
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN',
        width: 1200,
        height: 630,
        alt: 'Elena Rostova - Documentary Photojournalist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Elena Rostova & Expedition Story — Terra Nova',
    description: '12 years of slow documentary travel journalism across 48 countries.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN'],
  },
};

export default function AboutPage() {
  const authorJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Elena Rostova & Terra Nova Expedition Monograph',
    url: 'https://waseeonthego.com/about',
    mainEntity: {
      '@type': 'Person',
      name: 'Elena Rostova',
      jobTitle: 'Documentary Photojournalist & Travel Writer',
      url: 'https://waseeonthego.com/about',
      description: 'Documentary photojournalist specializing in high-altitude geology, remote vernacular architecture, and indigenous slow food traditions.',
      knowsAbout: ['Slow Travel', 'Photojournalism', 'Balkans', 'Patagonia', 'Alpine Routes'],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(authorJsonLd) }}
      />
      <Suspense fallback={<div className="p-10 text-center">Loading expedition story...</div>}>
        <AboutClient />
      </Suspense>
    </>
  );
}
