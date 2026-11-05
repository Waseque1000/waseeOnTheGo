'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Clock,
  MapPin,
  Share2,
  Bookmark,
  Camera,
  ArrowLeft,
  MessageSquare,
  Send,
  ThumbsUp,
  ArrowRight,
  Globe,
  Sparkles
} from 'lucide-react';
import { Post, getRelatedPosts, getClusterPosts, getPrevNextPosts } from '@/data/travelData';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  text: string;
  likes: number;
}

export default function SinglePostClient({ post }: { post: Post }) {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Marcus Vance',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdTa6PLsy0PY5T1N_BKCEBbaqb6BxJ2vLjiL8IPOk6Vv-6xrSdtTCVKMFooty9cy1k0dNokgOm86C37KPGAe2BN05SoMmTYY8QkmKuyEd-moEVFGC1aMmfQ_A7Rm2eMvInEwoboKIWjxzd4p7YWUChvRqL_ApzKeCCgSz1VqOO1XJ61qdTZAJhxdGMfZc-c2BRoiC368knLO61CL6ZLX61h-h2q2lPCygSGtAFWFe',
      date: '2 days ago',
      text: `Invaluable insights for navigating ${post.location}. The pricing breakdown and practical transport routes match current on-the-ground reality accurately.`,
      likes: 12,
    },
    {
      id: '2',
      author: 'Anika Sharma',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkERph-phe_lM9N5kGBjuORHY_4aiC2VNGr8PiaUN7CSJVH9_7YmcT30rN-yRpBSt8gUnOkLxSmiqVrjle_eTC2b1jJhSpkmPDzkchCj7xMysbh9xXaksydZzzmXH0Tyuc1MDeaKk_bR80bD_8UloitRdHdxVoT80HiiKkauG3535vWqQLx-Jx6wTux9F-gATpOzbQcNceE10aDWHnbSgE_FWYl1TRy6RwQclJaiIj',
      date: '4 days ago',
      text: `Thank you for highlighting ethical travel considerations and supporting local communities in ${post.location}. The neighborhood recommendations are stellar!`,
      likes: 9,
    }
  ]);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  // Sibling related posts with relevant context
  const relatedPosts = getRelatedPosts(post.slug, 3);
  const clusterPosts = getClusterPosts(post.location, post.slug, 6);
  const { prev: prevPost, next: nextPost, totalInCluster } = getPrevNextPosts(post.slug);

  // Ultra-smooth, GPU-accelerated reading progress bar with lerp physics (zero React re-renders)
  useEffect(() => {
    let animationFrameId: number;
    let targetProgress = 0;
    let currentProgress = 0;
    let isRunning = false;

    const animate = () => {
      // Fluid lerp damping factor (0.22 gives instant responsiveness with velvety deceleration)
      const diff = targetProgress - currentProgress;
      currentProgress += diff * 0.22;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${currentProgress})`;
      }

      if (Math.abs(diff) > 0.0005) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        currentProgress = targetProgress;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${currentProgress})`;
        }
        isRunning = false;
      }
    };

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = scrollHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollHeight)) : 0;
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    // Calculate initial position on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const added: Comment = {
      id: Date.now().toString(),
      author: newCommentName.trim(),
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN',
      date: 'Just now',
      text: newCommentText.trim(),
      likes: 1,
    };
    setComments([added, ...comments]);
    setNewCommentText('');
    setNewCommentName('');
  };

  return (
    <div className="w-full -mt-20">
      {/* Reading Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-black/5 dark:bg-white/5 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[var(--primary)] origin-left will-change-transform shadow-[0_0_8px_rgba(184,80,48,0.5)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Hero Header */}
      <section className="relative w-full h-[75vh] min-h-[520px] max-h-[800px] overflow-hidden bg-black flex items-end">
        <img
          src={post.coverImage}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          {/* Breadcrumb Internal Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center flex-wrap gap-2 text-xs font-medium text-white/80">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/40">/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Dispatches</Link>
            <span className="text-white/40">/</span>
            <Link href={`/blog?country=${encodeURIComponent(post.location)}`} className="hover:text-white text-amber-300 font-semibold transition-colors">
              {post.location}
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white/60 line-clamp-1 max-w-[240px] sm:max-w-xs">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-[var(--primary)] text-white text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              {post.location} • {post.coordinates}
            </span>
            {post.region && (
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white/90 text-xs">
                {post.region}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-white max-w-4xl tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/80 border-t border-white/20 pt-4 max-w-4xl">
            <div className="flex items-center gap-2">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-8 h-8 rounded-full object-cover ring-1 ring-white/50"
              />
              <span className="font-medium text-white">{post.author.name}</span>
            </div>
            <span>•</span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" /> {post.readTime}
            </span>
            <span>•</span>
            <span className="text-amber-300 font-mono">Verified Dispatch</span>
          </div>
        </div>
      </section>

      {/* Main Article Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="sticky top-28 space-y-6">
              <div className="p-4 rounded-2xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-xs flex items-center justify-around">
                <button
                  onClick={handleShare}
                  className="flex flex-col items-center gap-1 text-xs text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{copiedLink ? 'Copied!' : 'Share'}</span>
                </button>
                <div className="h-6 w-px bg-[var(--outline-variant)]/30" />
                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className="flex flex-col items-center gap-1 text-xs text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors"
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-[var(--primary)] text-[var(--primary)]' : ''}`} />
                  <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                </button>
                <div className="h-6 w-px bg-[var(--outline-variant)]/30" />
                <a
                  href="#comments-section"
                  className="flex flex-col items-center gap-1 text-xs text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{comments.length}</span>
                </a>
              </div>

              {/* Table of contents */}
              <div className="p-5 rounded-2xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20">
                <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[var(--primary)] mb-3">
                  Field Guide Contents
                </h4>
                <ul className="space-y-2 text-xs text-[var(--on-surface-variant)]">
                  <li><a href="#narrative" className="hover:text-[var(--primary)] transition-colors block py-1">1. Field Narrative & Telemetry</a></li>
                  {post.tripSummary && <li><a href="#trip-summary" className="hover:text-[var(--primary)] transition-colors block py-1">2. Expedition Summary</a></li>}
                  {post.practicalTips && <li><a href="#practical-tips" className="hover:text-[var(--primary)] transition-colors block py-1">3. Practical Logistics & Stays</a></li>}
                  {post.budgetBreakdown && <li><a href="#budget-breakdown" className="hover:text-[var(--primary)] transition-colors block py-1">4. Transparent Expense Audit</a></li>}
                  {post.gallery && <li><a href="#photo-gallery" className="hover:text-[var(--primary)] transition-colors block py-1">5. Documentary Photos</a></li>}
                  <li><a href="#interlinks-section" className="hover:text-[var(--primary)] transition-colors block py-1">6. Linked Country Guides</a></li>
                  <li><a href="#comments-section" className="hover:text-[var(--primary)] transition-colors block py-1">7. Reader Discussion</a></li>
                </ul>
              </div>

              {/* Cluster Sister Guides in Sidebar */}
              {clusterPosts.length > 0 && (
                <div className="p-5 rounded-2xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--primary)]">
                      {post.location} Cluster
                    </span>
                    <span className="text-[10px] text-[var(--outline)] font-mono">{totalInCluster} Guides</span>
                  </div>
                  <div className="space-y-2">
                    {clusterPosts.slice(0, 4).map((cp) => (
                      <Link
                        key={cp.id}
                        href={`/blog/${cp.slug}`}
                        className="block text-xs text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug py-1 border-b border-[var(--outline-variant)]/10 last:border-0"
                      >
                        • {cp.title}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/blog?country=${encodeURIComponent(post.location)}`}
                    className="text-[11px] font-bold text-[var(--primary)] hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    All {post.location} Guides <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}

              {post.cameraExif && (
                <div className="p-5 rounded-2xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 text-xs">
                  <div className="flex items-center gap-2 text-[var(--primary)] font-bold mb-2">
                    <Camera className="w-4 h-4" />
                    <span>Optical Telemetry</span>
                  </div>
                  <div className="space-y-1 text-[var(--on-surface-variant)] font-mono text-[11px]">
                    <div>Body: {post.cameraExif.camera}</div>
                    <div>Glass: {post.cameraExif.lens}</div>
                    <div>Settings: {post.cameraExif.iso} • {post.cameraExif.aperture}</div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Central Article Content */}
          <main className="lg:col-span-9 order-1 lg:order-2 space-y-10">
            <div id="narrative" className="prose prose-lg max-w-none">
              <p className="font-serif text-xl sm:text-2xl text-[var(--on-surface)] leading-relaxed italic font-normal text-balance">
                &ldquo;{post.excerpt}&rdquo;
              </p>

              {post.pullQuote && (
                <blockquote className="my-8 p-6 rounded-2xl bg-[var(--surface-container)] border-l-4 border-[var(--primary)] font-serif text-lg sm:text-xl text-[var(--on-surface)] not-italic">
                  {post.pullQuote}
                </blockquote>
              )}

              {post.content && post.content.map((paragraph, idx) => (
                <React.Fragment key={idx}>
                  <p className="text-base sm:text-lg text-[var(--on-surface-variant)] leading-relaxed font-light mb-6">
                    {paragraph}
                  </p>
                  {idx === 1 && clusterPosts.length > 0 && (
                    <aside className="my-8 p-5 sm:p-6 rounded-2xl bg-[var(--surface-container-low)] border-l-4 border-[var(--primary)] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 not-prose">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative bg-[var(--surface-container)]">
                          <img src={clusterPosts[0].coverImage} alt={clusterPosts[0].title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--primary)] block">
                            Essential Companion Guide
                          </span>
                          <Link href={`/blog/${clusterPosts[0].slug}`} className="text-sm font-serif font-bold text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors line-clamp-1">
                            {clusterPosts[0].title}
                          </Link>
                          <span className="text-[11px] text-[var(--outline)] block">
                            {clusterPosts[0].location} • {clusterPosts[0].readTime}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${clusterPosts[0].slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--surface-container)] hover:bg-[var(--primary)] hover:text-white text-xs font-semibold text-[var(--on-surface)] transition-all shrink-0"
                      >
                        Read Guide <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </aside>
                  )}
                </React.Fragment>
              ))}
            </div>

            {post.tripSummary && (
              <div id="trip-summary" className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/30 shadow-xs">
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
                  Field Briefing
                </span>
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)] mb-6">
                  Expedition Telemetry Summary
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-[var(--surface-container-low)]">
                    <span className="text-xs text-[var(--outline)] block">Duration</span>
                    <span className="font-serif text-lg font-bold text-[var(--on-surface)] mt-1 block">
                      {post.tripSummary.duration}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[var(--surface-container-low)]">
                    <span className="text-xs text-[var(--outline)] block">Est. Daily Budget</span>
                    <span className="font-serif text-lg font-bold text-[var(--on-surface)] mt-1 block">
                      {post.tripSummary.budget}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[var(--surface-container-low)]">
                    <span className="text-xs text-[var(--outline)] block">Best Season</span>
                    <span className="font-serif text-lg font-bold text-[var(--on-surface)] mt-1 block">
                      {post.tripSummary.bestSeason}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[var(--surface-container-low)]">
                    <span className="text-xs text-[var(--outline)] block">Difficulty</span>
                    <span className="font-serif text-lg font-bold text-[var(--primary)] mt-1 block">
                      {post.tripSummary.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {post.practicalTips && (
              <div id="practical-tips" className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30 space-y-6">
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
                  Curated Logistics
                </span>
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                  Practical Field Protocols
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20">
                    <h4 className="font-bold text-sm text-[var(--on-surface)] mb-2">🏡 Where to Stay</h4>
                    <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                      {post.practicalTips.whereToStay}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20">
                    <h4 className="font-bold text-sm text-[var(--on-surface)] mb-2">🍲 What to Eat</h4>
                    <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                      {post.practicalTips.whatToEat}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20">
                    <h4 className="font-bold text-sm text-[var(--on-surface)] mb-2">🧭 Getting Around</h4>
                    <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                      {post.practicalTips.gettingAround}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {post.budgetBreakdown && (
              <div id="budget-breakdown" className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/30">
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
                  Financial Transparency
                </span>
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)] mb-4">
                  Detailed Expense Breakdown
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[var(--outline-variant)]/30 text-[var(--outline)] uppercase font-semibold">
                        <th className="py-3 px-2">Line Item</th>
                        <th className="py-3 px-2">Estimated Range</th>
                        <th className="py-3 px-2">Logistics & Insight</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--outline-variant)]/20">
                      {post.budgetBreakdown.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[var(--surface-container-high)]/40 transition-colors">
                          <td className="py-3.5 px-2 font-medium text-[var(--on-surface)]">{row.item}</td>
                          <td className="py-3.5 px-2 font-mono font-bold text-[var(--primary)]">{row.cost}</td>
                          <td className="py-3.5 px-2 text-[var(--on-surface-variant)]">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Embedded Interlinking Hub */}
            <div id="interlinks-section" className="p-6 sm:p-8 rounded-3xl bg-amber-500/5 border border-amber-500/20 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                  <Globe className="w-5 h-5 text-[var(--primary)]" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {post.location} Expedition Cluster ({totalInCluster} Dispatches)
                  </span>
                </div>
                <Link
                  href={`/blog?country=${encodeURIComponent(post.location)}`}
                  className="text-xs font-bold text-[var(--primary)] hover:underline flex items-center gap-1"
                >
                  View All {post.location} Guides ({totalInCluster}) <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed">
                Planning an overland route or deep dive through <strong>{post.location}</strong>? Explore these cross-referenced field guides covering route budgets, local transit, where to stay, and hidden gems:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                {(clusterPosts.length > 0 ? clusterPosts : relatedPosts).map((item) => (
                  <Link
                    key={item.id}
                    href={`/blog/${item.slug}`}
                    className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20 hover:border-[var(--primary)] hover:shadow-md flex flex-col justify-between group transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[var(--outline)] mb-2">
                        <span className="font-bold text-[var(--primary)] uppercase tracking-wider">{item.category}</span>
                        <span>{item.readTime}</span>
                      </div>
                      <h4 className="font-serif text-sm font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <div className="mt-3 pt-2 border-t border-[var(--outline-variant)]/10 flex items-center justify-between text-[11px] font-semibold text-[var(--primary)]">
                      <span>Read Dispatch</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sequential Cluster Navigation */}
            {(prevPost || nextPost) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}`}
                    className="p-5 rounded-2xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 hover:border-[var(--primary)] group transition-all flex flex-col justify-between"
                  >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--outline)] flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" /> Previous in {post.location}
                    </span>
                    <span className="font-serif text-sm sm:text-base font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : <div />}
                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="p-5 rounded-2xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 hover:border-[var(--primary)] group transition-all flex flex-col justify-between text-right sm:text-right"
                  >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--outline)] flex items-center justify-end gap-1 mb-1">
                      Next in {post.location} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="font-serif text-sm sm:text-base font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                      {nextPost.title}
                    </span>
                  </Link>
                ) : <div />}
              </div>
            )}

            {/* Photo Gallery */}
            {post.gallery && post.gallery.length > 0 && (
              <div id="photo-gallery" className="space-y-4">
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
                  Documentary Imagery
                </span>
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                  Archival Field Gallery
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {post.gallery.map((img, i) => (
                    <div key={i} className="group relative aspect-4/3 rounded-2xl overflow-hidden shadow-xs bg-[var(--surface-container)]">
                      <img
                        src={img}
                        alt={`${post.title} gallery view ${i + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Author Profile */}
            <div className="p-8 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/30 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md shrink-0"
              />
              <div className="text-center sm:text-left">
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
                  About the Author
                </span>
                <h4 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                  {post.author.name}
                </h4>
                <p className="text-xs text-[var(--primary)] font-medium mb-3">
                  {post.author.role}
                </p>
                <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed font-light">
                  {post.author.bio}
                </p>
              </div>
            </div>

            {/* Comments Section */}
            <div id="comments-section" className="p-8 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30 space-y-8">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)]">
                  Community Discourse
                </span>
                <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                  Expedition Responses ({comments.length})
                </h3>
              </div>

              <form onSubmit={handleAddComment} className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20 space-y-4">
                <span className="text-xs font-bold text-[var(--on-surface)] block">
                  Add to the Expedition Log
                </span>
                <input
                  type="text"
                  required
                  value={newCommentName}
                  onChange={(e) => setNewCommentName(e.target.value)}
                  placeholder="Your Name / Call Sign..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
                <textarea
                  required
                  rows={3}
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  placeholder="Share field reflections, trail questions, or gear insights..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[var(--primary-container)] transition-colors flex items-center gap-1.5"
                >
                  Post Dispatch Comment <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--outline-variant)]/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={comment.avatar}
                          alt={comment.author}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <span className="block text-xs font-bold text-[var(--on-surface)]">
                            {comment.author}
                          </span>
                          <span className="block text-[10px] text-[var(--outline)]">
                            {comment.date}
                          </span>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-xs text-[var(--outline)] hover:text-[var(--primary)] transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{comment.likes}</span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed pl-11">
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Further Dispatches with Smart Interlinking */}
            <div className="pt-10 border-t border-[var(--outline-variant)]/20 space-y-6">
              <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
                Further Dispatches
              </span>
              <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
                Recommended Expeditions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="group flex flex-col rounded-2xl overflow-hidden bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={rel.coverImage}
                        alt={rel.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] uppercase font-bold">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <h4 className="font-serif text-sm font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h4>
                      <span className="text-[11px] text-[var(--outline)] mt-2 block">
                        {rel.readTime} • {rel.location}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </main>
        </div>
      </section>
    </div>
  );
}
