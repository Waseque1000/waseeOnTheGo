import React from 'react';
import type { Metadata } from 'next';
import BlogListingClient from '@/components/BlogListingClient';
import {
  BLOG_POSTS,
  ALL_COUNTRIES_LIST,
  toPostSummary,
} from '@/data/travelData';

const POSTS_PER_PAGE = 200;

interface BlogSearchParams {
  country?: string;
  category?: string;
  region?: string;
  page?: string;
  search?: string;
  sort?: string;
}

function matchCountryCaseInsensitive(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === 'all countries') return undefined;
  return ALL_COUNTRIES_LIST.find(
    (c) => c.toLowerCase() === trimmed.toLowerCase()
  );
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const rawCountry = params?.country?.trim();
  const matchedCountry = matchCountryCaseInsensitive(rawCountry);
  const category =
    params?.category && params.category !== 'All'
      ? params.category.trim()
      : undefined;
  const region =
    params?.region && params.region !== 'All'
      ? params.region.trim()
      : undefined;
  const search = params?.search?.trim() || undefined;
  const sort =
    params?.sort && params.sort !== 'newest' ? params.sort.trim() : undefined;
  const parsedPage = params?.page ? parseInt(params.page, 10) : 1;
  const pageNum = Number.isFinite(parsedPage) && parsedPage > 1 ? parsedPage : 1;

  const totalUnfilteredPages = Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE);

  let title = 'Travel Dispatches, Itineraries & Budget Guides';
  let description = `Explore ${BLOG_POSTS.length}+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across ${ALL_COUNTRIES_LIST.length} countries.`;
  let canonicalUrl = 'https://waseeonthego.com/blog';
  let shouldIndex = true;

  // Determine canonical & indexability rules:
  // 1) Clean archive page 1 (/blog) -> index: true, self-canonical /blog
  // 2) Clean paginated archive (/blog?page=2..8) -> index: true, self-canonical /blog?page=N
  // 3) Verified country hub (/blog?country=<ValidCountry>, page 1, no extra filters) -> index: true, self-canonical
  // 4) Search queries, sort variations, unknown params, or multi-faceted filters -> noindex, follow
  const isCleanPaginatedArchive =
    !rawCountry &&
    !category &&
    !region &&
    !search &&
    !sort &&
    pageNum >= 1 &&
    pageNum <= totalUnfilteredPages;

  const isVerifiedSingleCountryHub =
    Boolean(matchedCountry) &&
    !category &&
    !region &&
    !search &&
    !sort &&
    pageNum === 1;

  if (isVerifiedSingleCountryHub && matchedCountry) {
    const countryCount = BLOG_POSTS.filter(
      (p) => p.location === matchedCountry
    ).length;
    title = `${matchedCountry} Travel Guides, Costs & Itineraries (${countryCount} Dispatches)`;
    description = `Browse all ${countryCount} verified ${matchedCountry} travel guides covering transport fares, hotel costs, parking, ferries, local food, and daily budgets on WaseeOnTheGo.`;
    canonicalUrl = `https://waseeonthego.com/blog?country=${encodeURIComponent(
      matchedCountry
    )}`;
    shouldIndex = true;
  } else if (isCleanPaginatedArchive && pageNum > 1) {
    title = `Travel Dispatches & Destination Guides — Page ${pageNum} of ${totalUnfilteredPages}`;
    description = `Browse page ${pageNum} of ${totalUnfilteredPages} in WaseeOnTheGo's archive of ${BLOG_POSTS.length}+ travel itineraries, transport breakdowns, and destination budgets.`;
    canonicalUrl = `https://waseeonthego.com/blog?page=${pageNum}`;
    shouldIndex = true;
  } else if (isCleanPaginatedArchive && pageNum === 1) {
    canonicalUrl = 'https://waseeonthego.com/blog';
    shouldIndex = true;
  } else {
    shouldIndex = false;
    canonicalUrl = matchedCountry
      ? `https://waseeonthego.com/blog?country=${encodeURIComponent(
          matchedCountry
        )}`
      : 'https://waseeonthego.com/blog';
    if (search) {
      title = `Search: ${search} — WaseeOnTheGo Travel Dispatches`;
    } else if (category) {
      title = `${category} Field Guides & Travel Dispatches`;
      description = `Discover curated ${category.toLowerCase()} travel guides, itineraries, and realistic cost breakdowns across ${ALL_COUNTRIES_LIST.length} countries.`;
    } else if (rawCountry) {
      title = `${rawCountry} Travel Guides & Dispatches`;
    }
  }

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: shouldIndex,
      follow: true,
    },
    keywords: [
      'travel blog directory',
      'travel itineraries',
      'budget travel guides',
      'backpacking guides',
      'where to stay in Europe',
      'cost to travel for two weeks',
      'solo travel guides',
      'hidden gems in Balkans',
      'road trip itineraries',
    ],
    openGraph: {
      title: `${title} — WaseeOnTheGo`,
      description,
      url: canonicalUrl,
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
      images: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      ],
    },
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParams>;
}) {
  const params = await searchParams;
  const matchedCountry = matchCountryCaseInsensitive(params?.country);
  const selectedCountry =
    matchedCountry ||
    (params?.country?.trim() &&
    params.country.trim().toLowerCase() !== 'all countries'
      ? params.country.trim()
      : 'All Countries');

  const selectedCategory = params?.category?.trim() || 'All';
  const selectedRegion = params?.region?.trim() || 'All';
  const search = params?.search?.trim() || '';
  const sortParam = params?.sort?.trim();
  const sortBy: 'newest' | 'title' | 'readTime' =
    sortParam === 'title' || sortParam === 'readTime' ? sortParam : 'newest';

  const filtered = BLOG_POSTS.filter((post) => {
    const q = search.toLowerCase();
    const matchesSearch =
      q === '' ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.location.toLowerCase().includes(q);

    const matchesCategory =
      selectedCategory === 'All' ||
      post.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesRegion =
      selectedRegion === 'All' ||
      post.region.toLowerCase() === selectedRegion.toLowerCase();

    const matchesCountry =
      selectedCountry === 'All Countries' ||
      post.location.toLowerCase() === selectedCountry.toLowerCase();

    return matchesSearch && matchesCategory && matchesRegion && matchesCountry;
  });

  if (sortBy === 'title') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'readTime') {
    filtered.sort((a, b) => parseInt(b.readTime, 10) - parseInt(a.readTime, 10));
  }

  const totalMatchingCount = filtered.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalMatchingCount / POSTS_PER_PAGE)
  );
  const parsedPage = params?.page ? parseInt(params.page, 10) : 1;
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage >= 1
      ? Math.min(parsedPage, totalPages)
      : 1;

  const paginatedPosts = filtered
    .slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)
    .map(toPostSummary);

  const featuredSource =
    BLOG_POSTS.find((p) => p.coverFeature) || BLOG_POSTS[0];
  const featuredPost = toPostSummary(featuredSource);

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: matchedCountry
      ? `${matchedCountry} Travel Guides & Dispatches — WaseeOnTheGo`
      : 'Travel Dispatches, Itineraries & Budget Guides — WaseeOnTheGo',
    description: `Explore ${BLOG_POSTS.length}+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across ${ALL_COUNTRIES_LIST.length} countries.`,
    url: matchedCountry
      ? `https://waseeonthego.com/blog?country=${encodeURIComponent(
          matchedCountry
        )}`
      : currentPage > 1
        ? `https://waseeonthego.com/blog?page=${currentPage}`
        : 'https://waseeonthego.com/blog',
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
        ...(matchedCountry
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: matchedCountry,
                item: `https://waseeonthego.com/blog?country=${encodeURIComponent(
                  matchedCountry
                )}`,
              },
            ]
          : []),
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <BlogListingClient
        posts={paginatedPosts}
        featuredPost={featuredPost}
        totalArchiveCount={BLOG_POSTS.length}
        totalMatchingCount={totalMatchingCount}
        currentPage={currentPage}
        totalPages={totalPages}
        allCountries={['All Countries', ...ALL_COUNTRIES_LIST]}
        activeFilters={{
          country: selectedCountry,
          category: selectedCategory,
          region: selectedRegion,
          search,
          sort: sortBy,
        }}
      />
    </>
  );
}
