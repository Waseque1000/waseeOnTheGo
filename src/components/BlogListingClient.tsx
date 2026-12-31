'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Clock,
  MapPin,
  Bookmark,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  Sparkles
} from 'lucide-react';
import { BLOG_POSTS } from '@/data/travelData';

const ALL_CATEGORIES = ['All', 'Mountains', 'Coastal', 'Ancient Cities', 'Wild Expeditions', 'Food & Culture'];
const ALL_REGIONS = ['All', 'Europe', 'Asia', 'South America', 'Africa', 'North America', 'Oceania'];

const ALL_COUNTRIES = [
  'All Countries',
  'Albania', 'Argentina', 'Australia', 'Austria', 'Balkans', 'Belgium', 'Bosnia & Herzegovina',
  'Brazil', 'Bulgaria', 'Cambodia', 'Canada', 'Chile', 'Colombia', 'Costa Rica',
  'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'Denmark', 'Egypt', 'Finland', 'France',
  'Georgia', 'Greece', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Italy', 'Japan',
  'Jordan', 'Kosovo', 'Luxembourg', 'Malaysia', 'Mexico', 'Mongolia', 'Montenegro',
  'Morocco', 'Nepal', 'Netherlands', 'New Zealand', 'North Macedonia', 'Norway',
  'Peru', 'Philippines', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'South Korea',
  'Spain', 'Sri Lanka', 'Sweden', 'Switzerland', 'Taiwan', 'Thailand', 'Turkey',
  'UAE', 'USA', 'United Kingdom', 'Uzbekistan', 'Vietnam'
];

const POSTS_PER_PAGE = 200;

export default function BlogListingClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialCountry = searchParams.get('country') || 'All Countries';
  const initialSearch = searchParams.get('search') || '';
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [sortBy, setSortBy] = useState<'newest' | 'title' | 'readTime'>('newest');
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
      q === '' ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.location.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;

      const matchesRegion =
        selectedRegion === 'All' || post.region === selectedRegion;

      const matchesCountry =
        selectedCountry === 'All Countries' || post.location === selectedCountry;

      return matchesSearch && matchesCategory && matchesRegion && matchesCountry;
    }).sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'readTime') {
        return parseInt(b.readTime) - parseInt(a.readTime);
      }
      return 0; // default order
    });
}, [search, selectedCategory, selectedRegion, selectedCountry, sortBy]);

// Reset to page 1 whenever filters change
const handleCategoryChange = (cat: string) => {
  setSelectedCategory(cat);
  setCurrentPage(1);
};

const handleSearchChange = (val: string) => {
  setSearch(val);
  setCurrentPage(1);
};

const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
const paginatedPosts = filteredPosts.slice(
  (currentPage - 1) * POSTS_PER_PAGE,
  currentPage * POSTS_PER_PAGE
);

const featuredPost = BLOG_POSTS.find((p) => p.coverFeature) || BLOG_POSTS[0];

return (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    {/* Header Banner */}
    <div className="mb-10">
      <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
        Complete Field Archive ({BLOG_POSTS.length} Dispatches)
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)] tracking-tight">
        The WaseeOnTheGo Field Journal & Directory
      </h1>
        <p className="mt-3 text-base sm:text-lg text-[var(--on-surface-variant)] max-w-3xl font-light">
          Browse through all {BLOG_POSTS.length} verified travel guides, itineraries, transit maps, and budget calculators across 38 countries.
        </p>
    </div>

    {/* Featured Post Hero Banner */}
                {currentPage === 1 && !search && selectedCategory === 'All' && selectedCountry === 'All Countries' && (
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
                                    <span className="text-[var(--primary)] font-bold">{featuredPost.location}</span>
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

                        {/* Filter & Live Search Bar */}
                        <div className="p-6 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 shadow-xs mb-8 space-y-4">
                          {/* Top Search Input */}
                          <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--primary)]" />
                            <input
                              type="text"
                              value={search}
                              onChange={(e) => handleSearchChange(e.target.value)}
                              placeholder={`Search across all ${BLOG_POSTS.length} dispatches by country, city, itinerary, budget, or keywords...`}
                              className="w-full pl-12 pr-4 py-3 rounded-full bg-[var(--surface)] text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
                            />
                            {search && (
                              <button
                                onClick={() => handleSearchChange('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--outline)] hover:text-[var(--on-surface)] font-medium"
                              >
                                Clear
                              </button>
                            )}
                          </div>

                          {/* Filter Chips & Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--outline-variant)]/10">
                              {/* Categories */}
                              <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-xs font-bold text-[var(--outline)] uppercase tracking-wider mr-1 flex items-center gap-1">
                                    <Filter className="w-3 h-3" /> Topic:
                                  </span>
                                  {ALL_CATEGORIES.map((cat) => (
                                    <button
                                      key={cat}
                                      onClick={() => handleCategoryChange(cat)}
                                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === cat
                                          ? 'bg-[var(--primary)] text-white shadow-xs'
                                          : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] border border-[var(--outline-variant)]/20'
                                        }`}
                                    >
                                      {cat}
                                    </button>
                                  ))}
                              </div>

                                {/* Region, Country & Sort Dropdowns */}
                                <div className="flex flex-wrap items-center gap-2.5">
                                  {/* Country Selector */}
                                  <select
                                    value={selectedCountry}
                                    onChange={(e) => {
                                      setSelectedCountry(e.target.value);
                                      setCurrentPage(1);
                                    }}
                                    className="px-3 py-1.5 rounded-full bg-[var(--surface)] text-xs font-medium text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none"
                                  >
                                    {ALL_COUNTRIES.map((c) => (
                                      <option key={c} value={c}>
                                        {c}
                                      </option>
                                    ))}
                                  </select>

                                  {/* Region Selector */}
                                  <select
                                    value={selectedRegion}
                                    onChange={(e) => {
                                      setSelectedRegion(e.target.value);
                                      setCurrentPage(1);
                                    }}
                                    className="px-3 py-1.5 rounded-full bg-[var(--surface)] text-xs font-medium text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none"
                                  >
                                    {ALL_REGIONS.map((r) => (
                                      <option key={r} value={r}>
                                        Region: {r}
                                      </option>
                                    ))}
                                  </select>

                                  {/* Sort Dropdown */}
                                  <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as 'newest' | 'title' | 'readTime')}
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
                                    Showing <span className="font-bold text-[var(--on-surface)]">{paginatedPosts.length}</span> of{' '}
                                    <span className="font-bold text-[var(--primary)]">{filteredPosts.length}</span> matching dispatches
                                  </span>
                                  {totalPages > 1 && (
                                    <span className="text-xs font-medium">
                                      Page {currentPage} of {totalPages}
                                    </span>
                                  )}
                                </div>

                                {/* Grid of Posts */}
                                {filteredPosts.length === 0 ? (
                                  <div className="p-16 text-center rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20">
                                    <p className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                                      No dispatches match your criteria
                                    </p>
                                    <p className="text-sm text-[var(--on-surface-variant)] mt-2">
                                      Try adjusting your search terms or clearing your country and category filters.
                                    </p>
                                    <button
                                      onClick={() => {
                                        setSearch('');
                                        setSelectedCategory('All');
                                        setSelectedRegion('All');
                                        setSelectedCountry('All Countries');
                                      }}
                                      className="mt-4 px-6 py-2.5 rounded-full bg-[var(--primary)] text-white text-xs font-semibold"
                                    >
                                      Reset All Filters
                                    </button>
                                  </div>
                                ) : (
                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                      {
                                        paginatedPosts.map((post) => (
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
                                                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                                                  {post.location}
                                                </span>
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
                                                  className={`w-4 h-4 ${savedPosts.includes(post.id) ? 'fill-[var(--primary)] text-[var(--primary)]' : ''
                                                    }`}
                                                />
                                              </button>
                                            </div>

                                            {/* Card Body */}
                                            <div className="p-6 flex flex-col justify-between flex-1">
                                              <div>
                                                <div className="flex items-center gap-2 text-xs text-[var(--outline)] mb-2.5">
                                                  <span className="text-[var(--primary)] font-bold flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5" /> {post.location}
                                                  </span>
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
                                        ))
                                      }
        </div>
                                )}

                                    {/* Pagination Navigation Controls */}
                                    {totalPages > 1 && (
                                      <div className="mt-14 pt-8 border-t border-[var(--outline-variant)]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <button
                                          onClick={() => {
                                            setCurrentPage((prev) => Math.max(1, prev - 1));
                                            window.scrollTo({ top: 300, behavior: 'smooth' });
                                          }}
                                          disabled={currentPage === 1}
                                          className="px-5 py-2.5 rounded-full bg-[var(--surface-container)] hover:bg-[var(--surface-container-high)] text-[var(--on-surface)] border border-[var(--outline-variant)]/30 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                                        >
                                          <ChevronLeft className="w-4 h-4" /> Previous 200 Posts
                                        </button>

                                        <div className="flex items-center gap-1 text-xs">
                                          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum = i + 1;
                                            if (currentPage > 3 && totalPages > 5) {
                                              pageNum = currentPage - 2 + i;
                                              if (pageNum > totalPages) pageNum = totalPages - (4 - i);
                                            }
                                            return (
                                              <button
                                                key={pageNum}
                                                onClick={() => {
                                                  setCurrentPage(pageNum);
                                                  window.scrollTo({ top: 300, behavior: 'smooth' });
                                                }}
                                                className={`w-8 h-8 rounded-full font-bold transition-all ${currentPage === pageNum
                                                    ? 'bg-[var(--primary)] text-white shadow-xs'
                                                    : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container)] border border-[var(--outline-variant)]/20'
                                                  }`}
                                              >
                                                {pageNum}
                                              </button>
                                            );
                                          })}
                                          {totalPages > 5 && currentPage < totalPages - 2 && (
                                            <>
                                              <span className="px-1 text-[var(--outline)]">...</span>
                                              <button
                                                onClick={() => {
                                                  setCurrentPage(totalPages);
                                                  window.scrollTo({ top: 300, behavior: 'smooth' });
                                                }}
                                                className="w-8 h-8 rounded-full bg-[var(--surface)] text-[var(--on-surface-variant)] border border-[var(--outline-variant)]/20 font-bold"
                                              >
                                                {totalPages}
                                              </button>
                                            </>
                                          )}
                                        </div>

                                        <button
                                          onClick={() => {
                                            setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                                            window.scrollTo({ top: 300, behavior: 'smooth' });
                                          }}
                                          disabled={currentPage === totalPages}
                                          className="px-5 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-xs"
                                        >
                                          Next 200 Posts <ChevronRight className="w-4 h-4" />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                );
}
