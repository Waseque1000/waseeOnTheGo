'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Compass, 
  MapPin, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Play, 
  Bookmark, 
  Sparkles,
  Camera,
  ArrowUpRight
} from 'lucide-react';
import { Destination, PostSummary, INSTAGRAM_POSTS } from '@/data/siteConstants';

const HERO_SLIDES = [
  {
    id: 1,
    title: "Stories from the",
    highlight: "Edge of Wonder",
    subtitle: "Immersive dispatches, slow travel guides, and visual essays from six continents by documentary traveler and photographer Wasee.",
    location: "Tre Cime di Lavaredo, Italy • 46.6187° N, 12.2996° E",
    dispatch: "Field Dispatch #148",
    name: "01 Dolomites",
    tagline: "Alpine Sun",
    bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoZhWCSOxwSjLdVpOYKuWxkNTxMsM64M0qWZnJsg2GyqunQUQUXYb64ImUa1G5T16slfGoJ0dfmzHq7ZXTm6Kbb2e12uklZCyu5oq-1M4eQgeJ7_L51PGzTZk9wNoft92IHUPw67Frm0lZhGVCkKaynjdA-CBewt8CWSGUd7vbaBScpyIDZdUxt1kQO9Jcb6A34GE8pkWkPaxb83dFhSLuo-OgtXaI912pAovD1nFN"
  },
  {
    id: 2,
    title: "Sacred Silence in the",
    highlight: "Kitayama Groves",
    subtitle: "Documenting centuries of monastic Zen meditation, moss gardens, and cedar-scented tranquility in northern Kyoto.",
    location: "Kitayama, Kyoto, Japan • 35.0116° N, 135.7681° E",
    dispatch: "Field Dispatch #142",
    name: "02 Kyoto Temples",
    tagline: "Autumn Moss",
    bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtRqzmxQhqhra0KjzQwH-yhpsiijB9TU0x6G5MhCWWcl4-O2iKVMjpkrTcVzpVUe5R9r3488207-VH54H1z4X6yOJtpkS601Y1wdtn8uoEcAq_OP8lIBhtpX3VWx92HAX5pNyfZe8yQoKjuB6nCi9jRCM5iYZpWmJ25FvoT00BOv2ozNK2ELD83QIVn-qHElVvBJj8u9PZocCRmv7kL-wYJWhxlML-2TRPJY7n7Xud"
  },
  {
    id: 3,
    title: "Katabatic Winds of the",
    highlight: "Southern Ice Field",
    subtitle: "A 9-day self-sustained expedition traversing fractured seracs and granite towers across the Patagonian wilderness.",
    location: "Los Glaciares, Argentina • 49.2889° S, 73.0478° W",
    dispatch: "Field Dispatch #137",
    name: "03 Patagonia",
    tagline: "Glacial Traverses",
    bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpnp8GtDzvJcwH7iX1BsGxmWouPeHVaZ0aJeTt_QaRupRxoNmgwdBc5Of6L8LiFDvf-ez28QWxPu0gjSD7ncsAejOSyqTkDg6wmVNWdnCW0M-lGE6Y81lW8xi0Pif2jePmGY8Imn2quYUsZH6C4mPRwIcSdkdVTmuE9oZVhUJeOTBc0HDXQkW0Jp_LNjof3LnvwWykHs8uQSPr4xBvbhMKZZuwpJKuyICYeHCb8ZKE"
  },
  {
    id: 4,
    title: "Forgotten Trails of the",
    highlight: "Tyrrhenian Coast",
    subtitle: "Secret cliffside footpaths, ancient olive terraces, and forgotten fishing cooperatives in southern Campania.",
    location: "Cilento Coast, Italy • 40.2185° N, 14.9964° E",
    dispatch: "Field Dispatch #134",
    name: "04 Cilento",
    tagline: "Secret Shores",
    bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBKF79yHD1l7D8fjVoOBb6jdN7dmQKYmmp7yStFxUSJ5zaUw2n_Ot3KiJ887eJWAuDff4k0WRo2l9RwRtHWZF_lSiiFPn0KwrRbLorin6e7QcsUB3kWYo1VzchHEi0HhPYtfmQmNVDiGzJ7WdB_CkIviwYfL7GTxOAzHj-T4nDcqKLdePIDUy3lXWHEGXF4SXBr9Z6Y714bj_-lCtvb8tBPXGf_2Dxhh0UWR3mKC3H"
  }
];

const CATEGORIES = [
  { label: 'All Dispatches', filter: 'All' },
  { label: 'Coastal & Islets', icon: '🏖️', filter: 'Coastal' },
  { label: 'High Alpine', icon: '🏔️', filter: 'Mountains' },
  { label: 'Ancient Cities', icon: '🏛️', filter: 'Ancient Cities' },
  { label: 'Wild Expeditions', icon: '🧭', filter: 'Wild Expeditions' },
  { label: 'Food & Culture', icon: '🍜', filter: 'Food & Culture' },
];

interface HomeClientProps {
  postsByCategory: Record<string, PostSummary[]>;
  categoryCounts: Record<string, number>;
  destinations: Destination[];
}

export default function HomeClient({
  postsByCategory,
  categoryCounts,
  destinations,
}: HomeClientProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);

  // Auto rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const activePosts =
    postsByCategory[activeCategory] || postsByCategory['All'] || [];
  const activeCount =
    categoryCounts[activeCategory] ?? categoryCounts['All'] ?? 0;

  const coverPost = activePosts[0];
  const secondaryPosts = activePosts.slice(1, 4);

  return (
    <div className="flex flex-col w-full -mt-20">
      {/* 1. HERO SECTION WITH IMAGE/VIDEO CAROUSEL & PARALLAX VIBE */}
      <section className="relative w-full h-[95vh] min-h-[640px] max-h-[1000px] overflow-hidden bg-black flex items-end">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            } transition-all duration-1000 ease-out`}
          >
            <img
              src={slide.bg}
              alt={slide.name}
              className="w-full h-full object-cover object-center"
            />
            {/* Scrim Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
          </div>
        ))}

        {/* Ambient Warm Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--primary)]/20 blur-3xl pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          {/* Geotag pill */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
              {HERO_SLIDES[currentSlide].dispatch}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-xs">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              {HERO_SLIDES[currentSlide].location}
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-none mb-4">
              {HERO_SLIDES[currentSlide].title}{' '}
              <span className="italic font-normal text-[var(--primary-fixed)]">
                {HERO_SLIDES[currentSlide].highlight}
              </span>
            </h1>
            <p className="text-base sm:text-xl text-white/90 font-light max-w-2xl leading-relaxed mb-8">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-orange-900/30 hover:-translate-y-0.5"
            >
              <Compass className="w-4 h-4" />
              Explore Recent Dispatches
            </Link>
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-sm font-medium transition-all duration-300 border border-white/20"
            >
              <span className="w-6 h-6 rounded-full bg-[var(--primary)] flex items-center justify-center text-white">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
              Watch Expedition Reel
              <span className="text-xs text-white/60 font-mono">2:45 min</span>
            </button>
          </div>

          {/* Carousel Slide Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className={`text-left p-2 rounded-lg transition-all ${
                  idx === currentSlide
                    ? 'opacity-100 bg-white/10'
                    : 'opacity-50 hover:opacity-80'
                }`}
              >
                <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full bg-[var(--primary-fixed)] transition-all duration-500 ${
                      idx === currentSlide ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-white">
                  <span className="font-bold uppercase tracking-wider">{slide.name}</span>
                  <span className="text-white/70 hidden sm:inline">{slide.tagline}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POPULAR CATEGORIES HORIZON FILTER BAR (STICKY) */}
      <section className="sticky top-20 z-40 bg-[var(--surface-container-low)]/90 backdrop-blur-md border-b border-[var(--outline-variant)]/20 shadow-xs py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.filter}
                onClick={() => setActiveCategory(cat.filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 shrink-0 ${
                  activeCategory === cat.filter
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] hover:bg-[var(--surface-container)] border border-[var(--outline-variant)]/20'
                }`}
              >
                {cat.icon && <span>{cat.icon}</span>}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-[var(--on-surface-variant)] shrink-0 font-medium">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)]" />
            <span>{activeCount} Archival Field Notes Found</span>
          </div>
        </div>
      </section>

      {/* 3. CURATOR'S EXPEDITION LOG CALLOUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="relative p-6 sm:p-10 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6 overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
              Curator&apos;s Expedition Log • Issue XXXII
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--on-surface)]">
              &ldquo;The genuine journey does not seek territory, but eyes tuned to silence.&rdquo;
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed">
              Winter field dispatches are now unfolding from the Karakoram passes to the temple gardens of northern Kyoto. Read unhurried, long-form narratives focused on fragile communities and primordial geology.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0 relative z-10">
            <div className="flex -space-x-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                alt="Wasee"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-[var(--surface)]"
              />
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
                alt="Contributor"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-[var(--surface)]"
              />
            </div>
            <div>
              <span className="block text-sm font-bold text-[var(--on-surface)]">Wasee & Fellows</span>
              <span className="block text-xs text-[var(--on-surface-variant)]">Currently scouting: Annapurna Sanctuary</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DESTINATIONS BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)]">
              Seasonal Monograph
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--on-surface)] tracking-tight mt-1">
              Featured Destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-container)] group transition-colors"
          >
            <span>Explore Global Atlas</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {destinations.slice(0, 4).map((dest, i) => {
            const isWide = i === 0 || i === 3;
            return (
              <div
                key={dest.id}
                className={`${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                } group relative rounded-3xl overflow-hidden min-h-[440px] flex flex-col justify-between p-6 bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-sm hover:shadow-xl transition-all duration-500`}
              >
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-black text-xs font-bold uppercase tracking-wider">
                    {dest.country} • {dest.continent}
                  </span>
                  <button
                    onClick={(e) => toggleBookmark(dest.id, e)}
                    className="w-9 h-9 rounded-full bg-white/80 backdrop-blur-md text-black hover:text-[var(--primary)] flex items-center justify-center transition-colors"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        savedPosts.includes(dest.id) ? 'fill-[var(--primary)] text-[var(--primary)]' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Drawer bottom info card */}
                <div className="relative z-10 p-5 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-md border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3 text-xs text-[var(--on-surface-variant)] mb-1.5 font-medium">
                    <span>{dest.difficulty}</span>
                    <span>•</span>
                    <span>Best: {dest.bestSeason}</span>
                    <span>•</span>
                    <span>{dest.guidesCount} Guides</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] line-clamp-2 mt-1">
                    {dest.description}
                  </p>
                  <Link
                    href={`/destinations#${dest.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline"
                  >
                    View Destination Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. LATEST BLOG POSTS: EDITORIAL MAGAZINE LAYOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24" id="recent-dispatches">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)]">
              Documentary Archives
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--on-surface)] tracking-tight mt-1">
              Latest Long-Form Dispatches
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
            >
              <span>A–Z Directory (75+ Countries)</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-container)] group transition-colors"
            >
              <span>View all archival entries</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Magazine Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Cover Feature (7 columns) */}
          <article className="lg:col-span-7 flex flex-col bg-[var(--surface-container)] rounded-3xl overflow-hidden border border-[var(--outline-variant)]/20 shadow-xs hover:shadow-lg transition-all group">
            <div className="relative w-full h-[380px] sm:h-[440px] overflow-hidden">
              <img
                src={coverPost.coverImage}
                alt={coverPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 rounded-full bg-[var(--primary)] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Cover Feature
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-black text-xs font-bold uppercase tracking-wider shadow-sm">
                  {coverPost.category}
                </span>
              </div>
              <button
                onClick={(e) => toggleBookmark(coverPost.id, e)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-black hover:text-[var(--primary)] flex items-center justify-center shadow-sm"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    savedPosts.includes(coverPost.id) ? 'fill-[var(--primary)] text-[var(--primary)]' : ''
                  }`}
                />
              </button>
            </div>

            <div className="p-6 sm:p-10 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--outline)] mb-3">
                  <span className="text-[var(--primary)] font-bold">{coverPost.location}</span>
                  <span>•</span>
                  <span>{coverPost.publishedAt}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {coverPost.readTime}
                  </span>
                </div>
                <Link href={`/blog/${coverPost.slug}`}>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors leading-tight">
                    {coverPost.title}
                  </h3>
                </Link>
                <p className="mt-3 text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed font-light">
                  {coverPost.excerpt}
                </p>

                {coverPost.pullQuote && (
                  <div className="my-6 p-4 rounded-xl bg-[var(--surface-container-high)] border-l-4 border-[var(--primary)] italic font-serif text-sm text-[var(--on-surface)]">
                    &ldquo;{coverPost.pullQuote}&rdquo;
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[var(--outline-variant)]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={coverPost.author.avatar}
                    alt={coverPost.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <span className="block text-sm font-bold text-[var(--on-surface)]">
                      {coverPost.author.name}
                    </span>
                    <span className="block text-xs text-[var(--on-surface-variant)]">
                      {coverPost.author.role}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/blog/${coverPost.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-semibold transition-all shadow-sm"
                >
                  Read Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Secondary Stacked Posts (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col sm:flex-row bg-[var(--surface-container)] rounded-2xl overflow-hidden border border-[var(--outline-variant)]/20 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="sm:w-5/12 h-48 sm:h-auto relative overflow-hidden shrink-0">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] uppercase font-bold">
                    {post.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[var(--outline)] mb-1.5">
                      <span className="text-[var(--primary)] font-semibold">{post.region}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <h4 className="font-serif text-lg font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h4>
                    </Link>
                    <p className="text-xs text-[var(--on-surface-variant)] mt-1.5 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[var(--outline-variant)]/10 flex items-center justify-between text-xs">
                    <span className="text-[var(--outline)]">{post.publishedAt}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[var(--primary)] font-bold flex items-center gap-1 hover:underline"
                    >
                      Read <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM FEED PREVIEW STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                Field Telemetry & Moments
              </h3>
              <p className="text-xs text-[var(--on-surface-variant)]">
                Follow @waseeonthego on Instagram
              </p>
            </div>
          </div>
          <a
            href="https://instagram.com/waseeonthego"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline"
          >
            Follow Along <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {INSTAGRAM_POSTS.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[var(--surface-container)] shadow-xs"
            >
              <img
                src={item.image}
                alt={item.location}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-white">
                <Camera className="w-5 h-5 mb-1 text-white" />
                <span className="text-xs font-bold">{item.likes}</span>
                <span className="text-[10px] text-white/80 line-clamp-1 mt-1">{item.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Reel Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-[var(--surface)] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <div className="p-4 bg-[var(--surface-container-high)] flex items-center justify-between border-b border-[var(--outline-variant)]/20">
              <span className="font-serif font-bold text-sm text-[var(--on-surface)]">
                WaseeOnTheGo: 2026 Himalayan & Mediterranean Expedition Reel
              </span>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="px-3 py-1 rounded-full bg-[var(--primary)] text-white text-xs font-semibold"
              >
                Close ✕
              </button>
            </div>
            <div className="aspect-video bg-black relative flex items-center justify-center">
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster="https://lh3.googleusercontent.com/aida-public/AB6AXuDoZhWCSOxwSjLdVpOYKuWxkNTxMsM64M0qWZnJsg2GyqunQUQUXYb64ImUa1G5T16slfGoJ0dfmzHq7ZXTm6Kbb2e12uklZCyu5oq-1M4eQgeJ7_L51PGzTZk9wNoft92IHUPw67Frm0lZhGVCkKaynjdA-CBewt8CWSGUd7vbaBScpyIDZdUxt1kQO9Jcb6A34GE8pkWkPaxb83dFhSLuo-OgtXaI912pAovD1nFN"
              >
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
