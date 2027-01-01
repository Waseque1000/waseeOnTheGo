'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  Clock,
  MapPin,
  Bookmark,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  Globe,
} from 'lucide-react';
import {
  PostSummary,
  ALL_CATEGORIES,
  ALL_REGIONS,
} from '@/data/siteConstants';

interface BlogFilters {
  country: string;
  category: string;
  region: string;
  search: string;
  sort: 'newest' | 'title' | 'readTime';
}

interface BlogListingClientProps {
  posts: PostSummary[];
  featuredPost: PostSummary;
  totalArchiveCount: number;
  totalMatchingCount: number;
  currentPage: number;
  totalPages: number;
  allCountries: string[];
  activeFilters: BlogFilters;
}

function buildBlogHref(
  current: BlogFilters,
  overrides: Partial<BlogFilters & { page: number }>
): string {
  const next = {
    ...current,
    page: 1,
    ...overrides,
  };
  const params = new URLSearchParams();
  if (next.country && next.country !== 'All Countries') {
    params.set('country', next.country);
  }
  if (next.category && next.category !== 'All') {
    params.set('category', next.category);
  }
  if (next.region && next.region !== 'All') {
    params.set('region', next.region);
  }
  if (next.search && next.search.trim() !== '') {
    params.set('search', next.search.trim());
  }
  if (next.sort && next.sort !== 'newest') {
    params.set('sort', next.sort);
  }
  if (next.page && next.page > 1) {
    params.set('page', String(next.page));
  }
  const qs = params.toString();
  return qs ? `/blog?${qs}` : '/blog';
}

export default function BlogListingClient({
  posts,
  featuredPost,
  totalArchiveCount,
  totalMatchingCount,
  currentPage,
  totalPages,
  allCountries,
  activeFilters,
}: BlogListingClientProps) {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(activeFilters.search);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);

  useEffect(() => {
    setSearchInput(activeFilters.search);
  }, [activeFilters.search]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildBlogHref(activeFilters, { search: searchInput, page: 1 }));
  };

  const showFeaturedHero =
    currentPage === 1 &&
    !activeFilters.search &&
    activeFilters.category === 'All' &&
    activeFilters.country === 'All Countries' &&
    activeFilters.region === 'All';

  const countryCount = Math.max(1, allCountries.length - 1);

  // Render all page numbers directly when <= 12 pages so crawlers discover every paginated page in 1 hop
  const pageNumbers =
    totalPages <= 12
      ? Array.from({ length: totalPages }, (_, idx) => idx + 1)
      : Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
          let pageNum = i + 1;
          if (currentPage > 4) {
            pageNum = currentPage - 3 + i;
            if (pageNum > totalPages) pageNum = totalPages - (6 - i);
          }
          return pageNum;
        });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header Banner */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
            Complete Field Archive ({totalArchiveCount} Dispatches)
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)] tracking-tight">
            {activeFilters.country !== 'All Countries'
              ? `${activeFilters.country} Travel Guides & Cost Audits`
              : 'The WaseeOnTheGo Field Journal & Directory'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[var(--on-surface-variant)] max-w-3xl font-light">
            Browse through all {totalArchiveCount} verified travel guides,
            itineraries, transit fares, and budget breakdowns across{' '}
            {countryCount} surveyed countries.
          </p>
        </div>
        <Link
          href="/directory"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] border border-[var(--outline-variant)]/30 text-xs font-semibold text-[var(--on-surface)] transition-colors shrink-0 self-start lg:self-auto"
        >
          <Globe className="w-3.5 h-3.5 text-[var(--primary)]" />
          <span>Full A–Z Country Directory</span>
        </Link>
      </div>

      {/* Featured Post Hero Banner */}
      {showFeaturedHero && featuredPost && (
        <div className="relative rounded-3xl overflow-hidden bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-md mb-12 group">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto overflow-hidden">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[var(--primary)] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Curator&apos;s Flagship
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--outline)] mb-3">
                  <span className="text-[var(--primary)] font-bold">
                    {featuredPost.location}
                  </span>
                  <span>•</span>
                  <span>{featuredPost.publishedAt}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
                  </span>
                </div>
                <Link href={`/blog/${featuredPost.slug}`}>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                </Link>
                <p className="mt-3 text-sm text-[var(--on-surface-variant)] leading-relaxed font-light">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--outline-variant)]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[var(--on-surface)]">
                      {featuredPost.author.name}
                    </span>
                    <span className="block text-[10px] text-[var(--on-surface-variant)]">
                      {featuredPost.author.role}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[var(--primary-container)] transition-colors shadow-sm"
                >
                  Read Dispatch <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="p-6 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 shadow-xs mb-8 space-y-4">
        {/* Top Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={`Search across all ${totalArchiveCount} dispatches by country, city, itinerary, budget, or keywords...`}
              className="w-full pl-12 pr-20 py-3 rounded-full bg-[var(--surface)] text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
            />
            {(searchInput || activeFilters.search) && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  router.push(buildBlogHref(activeFilters, { search: '', page: 1 }));
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--outline)] hover:text-[var(--on-surface)] font-medium"
              >
                Clear
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-5 py-3 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-semibold transition-colors shrink-0"
          >
            Search
          </button>
        </form>

        {/* Filter Chips & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--outline-variant)]/10">
          {/* Categories as crawlable Links */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[var(--outline)] uppercase tracking-wider mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Topic:
            </span>
            {ALL_CATEGORIES.map((cat) => {
              const isSelected =
                activeFilters.category.toLowerCase() === cat.toLowerCase();
              return (
                <Link
                  key={cat}
                  href={buildBlogHref(activeFilters, { category: cat, page: 1 })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-[var(--primary)] text-white shadow-xs'
                      : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] border border-[var(--outline-variant)]/20'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Region, Country & Sort Dropdowns */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by country"
              value={activeFilters.country}
              onChange={(e) =>
                router.push(
                  buildBlogHref(activeFilters, {
                    country: e.target.value,
                    page: 1,
                  })
                )
              }
              className="px-3 py-1.5 rounded-full bg-[var(--surface)] text-xs font-medium text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none"
            >
              {allCountries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by region"
              value={activeFilters.region}
              onChange={(e) =>
                router.push(
                  buildBlogHref(activeFilters, {
                    region: e.target.value,
                    page: 1,
                  })
                )
              }
              className="px-3 py-1.5 rounded-full bg-[var(--surface)] text-xs font-medium text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none"
            >
              {ALL_REGIONS.map((r) => (
                <option key={r} value={r}>
                  Region: {r}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort dispatches"
              value={activeFilters.sort}
              onChange={(e) =>
                router.push(
                  buildBlogHref(activeFilters, {
                    sort: e.target.value as 'newest' | 'title' | 'readTime',
                    page: 1,
                  })
                )
              }
              className="px-3 py-1.5 rounded-full bg-[var(--surface)] text-xs font-medium text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none"
            >
              <option value="newest">Sort: Default Order</option>
              <option value="title">Sort: Title A-Z</option>
              <option value="readTime">Sort: Longest Read</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header Info */}
      <div className="flex items-center justify-between mb-6 text-sm text-[var(--on-surface-variant)]">
        <span>
          Showing{' '}
          <span className="font-bold text-[var(--on-surface)]">
            {posts.length}
          </span>{' '}
          of{' '}
          <span className="font-bold text-[var(--primary)]">
            {totalMatchingCount}
          </span>{' '}
          matching dispatches
        </span>
        {totalPages > 1 && (
          <span className="text-xs font-medium">
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      {/* Grid of Posts */}
      {posts.length === 0 ? (
        <div className="p-16 text-center rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20">
          <p className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            No dispatches match your criteria
          </p>
          <p className="text-sm text-[var(--on-surface-variant)] mt-2">
            Try adjusting your search terms or clearing your country and
            category filters.
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-block px-6 py-2.5 rounded-full bg-[var(--primary)] text-white text-xs font-semibold"
          >
            Reset All Filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-[var(--surface-container)] rounded-3xl overflow-hidden border border-[var(--outline-variant)]/20 shadow-xs hover:shadow-xl transition-all duration-300"
            >
              {/* Card Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <Link
                    href={`/blog?country=${encodeURIComponent(post.location)}`}
                    className="px-3 py-1 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                  >
                    {post.location}
                  </Link>
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-black text-[10px] font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
                <button
                  onClick={(e) => toggleBookmark(post.id, e)}
                  aria-label="Bookmark dispatch"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md text-black hover:text-[var(--primary)] flex items-center justify-center transition-colors shadow-xs"
                >
                  <Bookmark
                    className={`w-4 h-4 ${
                      savedPosts.includes(post.id)
                        ? 'fill-[var(--primary)] text-[var(--primary)]'
                        : ''
                    }`}
                  />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[var(--outline)] mb-2.5">
                    <Link
                      href={`/blog?country=${encodeURIComponent(post.location)}`}
                      className="text-[var(--primary)] font-bold flex items-center gap-1 hover:underline"
                    >
                      <MapPin className="w-3.5 h-3.5" /> {post.location}
                    </Link>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-serif text-xl font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-xs sm:text-sm text-[var(--on-surface-variant)] line-clamp-3 leading-relaxed font-light">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer */}
                <div className="pt-4 mt-6 border-t border-[var(--outline-variant)]/20 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[var(--on-surface)]">
                        {post.author.name}
                      </span>
                      <span className="text-[10px] text-[var(--outline)]">
                        {post.publishedAt}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-bold text-[var(--primary)] hover:underline flex items-center gap-1"
                  >
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Crawlable SSR Pagination Navigation Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Archive Pagination"
          className="mt-14 pt-8 border-t border-[var(--outline-variant)]/20 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {currentPage > 1 ? (
            <Link
              href={buildBlogHref(activeFilters, { page: currentPage - 1 })}
              className="px-5 py-2.5 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] text-[var(--on-surface)] border border-[var(--outline-variant)]/30 text-xs font-semibold flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> Previous 200 Posts
            </Link>
          ) : (
            <span className="px-5 py-2.5 rounded-full bg-[var(--surface-container)] text-[var(--on-surface)] border border-[var(--outline-variant)]/30 text-xs font-semibold opacity-40 cursor-not-allowed flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Previous 200 Posts
            </span>
          )}

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
            {pageNumbers.map((pageNum) => (
              <Link
                key={pageNum}
                href={buildBlogHref(activeFilters, { page: pageNum })}
                aria-current={currentPage === pageNum ? 'page' : undefined}
                className={`w-8 h-8 rounded-full font-bold transition-all flex items-center justify-center ${
                  currentPage === pageNum
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container)] border border-[var(--outline-variant)]/20'
                }`}
              >
                {pageNum}
              </Link>
            ))}
          </div>

          {currentPage < totalPages ? (
            <Link
              href={buildBlogHref(activeFilters, { page: currentPage + 1 })}
              className="px-5 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-semibold flex items-center gap-2 shadow-xs"
            >
              Next 200 Posts <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="px-5 py-2.5 rounded-full bg-[var(--primary)] text-white text-xs font-semibold opacity-40 cursor-not-allowed flex items-center gap-2 shadow-xs">
              Next 200 Posts <ChevronRight className="w-4 h-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
