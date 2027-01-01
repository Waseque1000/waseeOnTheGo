import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/travelData';

// Directory lists flagship guides only. Listing all 1,430 archive posts
// here forced Google to crawl the full templated archive; archive posts
// are noindex until upgraded and marked featured.
const FEATURED_POSTS = BLOG_POSTS.filter((post) => post.featured);
const FEATURED_COUNTRIES = Array.from(
  new Set(FEATURED_POSTS.map((post) => post.location))
).sort((a, b) => a.localeCompare(b));

export const metadata: Metadata = {
  title: 'Flagship Travel Guides & Country Directory',
  description: `Browse the flagship A–Z index of ${FEATURED_POSTS.length} travel guides, transport cost audits, itineraries, and destination dispatches across ${FEATURED_COUNTRIES.length} countries on WaseeOnTheGo.`,
  alternates: {
    canonical: 'https://waseeonthego.com/directory',
  },
  robots: {
    index: true,
    follow: true,
  },
};

function slugifyId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function DirectoryPage() {
  const groupedByCountry = new Map<
    string,
    { region: string; posts: typeof BLOG_POSTS }
  >();

  for (const country of FEATURED_COUNTRIES) {
    groupedByCountry.set(country, { region: '', posts: [] });
  }

  for (const post of FEATURED_POSTS) {
    const entry = groupedByCountry.get(post.location);
    if (entry) {
      if (!entry.region) entry.region = post.region;
      entry.posts.push(post);
    }
  }

  const directoryJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Flagship Travel Guides & Country Directory — WaseeOnTheGo',
    description: `HTML index of ${FEATURED_POSTS.length} flagship travel guides across ${FEATURED_COUNTRIES.length} countries.`,
    url: 'https://waseeonthego.com/directory',
    isPartOf: {
      '@type': 'WebSite',
      name: 'WaseeOnTheGo',
      url: 'https://waseeonthego.com',
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(directoryJsonLd) }}
      />

      {/* Header */}
      <header className="space-y-4 border-b border-[var(--outline-variant)]/30 pb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
          Flagship Guide Index • {FEATURED_COUNTRIES.length} Countries •{' '}
          {FEATURED_POSTS.length} Guides
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)] tracking-tight">
          Flagship Country &amp; Travel Dispatch Directory
        </h1>
        <p className="text-sm sm:text-base text-[var(--on-surface-variant)] max-w-3xl leading-relaxed">
          Our flagship field dispatches, transport breakdowns, hotel cost
          guides, and regional itineraries on WaseeOnTheGo—organized
          alphabetically by country for rapid discovery.
        </p>
      </header>

      {/* Country Jump Nav */}
      <nav
        aria-label="Jump to country"
        className="p-6 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 space-y-3"
      >
        <span className="text-xs uppercase font-bold tracking-wider text-[var(--outline)] block">
          Jump to Country ({FEATURED_COUNTRIES.length})
        </span>
        <div className="flex flex-wrap gap-2">
          {FEATURED_COUNTRIES.map((country) => {
            const count = groupedByCountry.get(country)?.posts.length || 0;
            return (
              <a
                key={country}
                href={`#country-${slugifyId(country)}`}
                className="px-3 py-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--primary)] hover:text-white border border-[var(--outline-variant)]/20 text-xs font-medium text-[var(--on-surface)] transition-colors"
              >
                {country}{' '}
                <span className="opacity-60 font-mono text-[10px]">
                  ({count})
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Country Sections */}
      <div className="space-y-10">
        {FEATURED_COUNTRIES.map((country) => {
          const entry = groupedByCountry.get(country);
          if (!entry || entry.posts.length === 0) return null;
          return (
            <section
              key={country}
              id={`country-${slugifyId(country)}`}
              className="scroll-mt-28 p-6 sm:p-8 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--outline-variant)]/20 pb-3">
                <div className="flex items-baseline gap-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--on-surface)]">
                    {country}
                  </h2>
                  <span className="text-xs font-mono text-[var(--outline)]">
                    {entry.region} • {entry.posts.length}{' '}
                    {entry.posts.length === 1 ? 'Guide' : 'Guides'}
                  </span>
                </div>
                <Link
                  href={`/blog?country=${encodeURIComponent(country)}`}
                  className="text-xs font-bold text-[var(--primary)] hover:underline"
                >
                  Open {country} Visual Hub →
                </Link>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm">
                {entry.posts.map((post) => (
                  <li key={post.slug} className="py-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors leading-snug inline-flex items-baseline gap-2"
                    >
                      <span className="text-[var(--primary)] shrink-0">•</span>
                      <span>{post.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
