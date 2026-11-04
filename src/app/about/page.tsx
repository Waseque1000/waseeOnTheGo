import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = {
  title: 'About Wasee & Expedition Story — WaseeOnTheGo',
  description: 'Learn about documentary traveler and creator Wasee, slow travel methodology, surveyed countries, and the philosophy behind WaseeOnTheGo.',
  alternates: {
    canonical: 'https://waseeonthego.com/about',
  },
  keywords: [
    'Wasee travel writer',
    'WaseeOnTheGo',
    'documentary travel',
    'slow travel methodology',
    'travel monograph',
    'expedition philosophy',
    'about WaseeOnTheGo'
  ],
  openGraph: {
    title: 'About Wasee & Expedition Story — WaseeOnTheGo',
    description: '12 years of slow documentary travel journalism across 48 countries and 148,000 expedition miles.',
    url: 'https://waseeonthego.com/about',
    type: 'profile',
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN',
        width: 1200,
        height: 630,
        alt: 'Wasee - Documentary Photojournalist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Wasee & Expedition Story — WaseeOnTheGo',
    description: '12 years of slow documentary travel journalism across 48 countries.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN'],
  },
};

export default function AboutPage() {
  const authorJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Wasee & WaseeOnTheGo Expedition Monograph',
    url: 'https://waseeonthego.com/about',
    mainEntity: {
      '@type': 'Person',
      name: 'Wasee',
      jobTitle: 'Documentary Photojournalist & Travel Writer',
      url: 'https://waseeonthego.com/about',
      description: 'Documentary traveler specializing in mountain passes, remote routes, cultural heritage, and honest budgeting.',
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
