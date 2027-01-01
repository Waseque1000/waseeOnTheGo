import allPostsData from './allPosts.json';
import {
  Author,
  Post,
  PostSummary,
  Destination,
  DestinationWithGuides,
  CURRENT_AUTHOR,
  DESTINATIONS,
  TIMELINE_EVENTS,
  INSTAGRAM_POSTS,
  ALL_CATEGORIES,
  ALL_REGIONS,
} from './siteConstants';

export type {
  Author,
  Post,
  PostSummary,
  Destination,
  DestinationWithGuides,
};

export {
  CURRENT_AUTHOR,
  DESTINATIONS,
  TIMELINE_EVENTS,
  INSTAGRAM_POSTS,
  ALL_CATEGORIES,
  ALL_REGIONS,
};

// Server-only indexed database of 1,430+ destination posts.
// IMPORTANT: Never import `@/data/travelData` inside `'use client'` components;
// import lightweight types/constants from `@/data/siteConstants` instead.
export const BLOG_POSTS: Post[] = allPostsData as unknown as Post[];

const postBySlugMap = new Map<string, Post>();
for (const p of BLOG_POSTS) {
  if (!postBySlugMap.has(p.slug)) {
    postBySlugMap.set(p.slug, p);
  }
}

export const ALL_COUNTRIES_LIST: string[] = Array.from(
  new Set(BLOG_POSTS.map((p) => p.location))
).sort((a, b) => a.localeCompare(b));

export const ALL_COUNTRIES_SET = new Set<string>(ALL_COUNTRIES_LIST);

export function toPostSummary(post: Post): PostSummary {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    subtitle: post.subtitle,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    category: post.category,
    region: post.region,
    location: post.location,
    readTime: post.readTime,
    publishedAt: post.publishedAt,
    author: {
      name: post.author.name,
      role: post.author.role,
      avatar: post.author.avatar,
    },
    featured: post.featured,
    coverFeature: post.coverFeature,
    pullQuote: post.pullQuote,
  };
}

export function getPostBySlug(slug: string): Post | undefined {
  return postBySlugMap.get(slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): Post[] {
  const current = postBySlugMap.get(currentSlug);
  if (!current) return BLOG_POSTS.slice(0, count);

  const sameCountry = BLOG_POSTS.filter(
    (p) => p.location === current.location && p.slug !== currentSlug
  );
  const sameRegion = BLOG_POSTS.filter(
    (p) =>
      p.region === current.region &&
      p.slug !== currentSlug &&
      !sameCountry.includes(p)
  );
  const sameCategory = BLOG_POSTS.filter(
    (p) =>
      p.category === current.category &&
      p.slug !== currentSlug &&
      !sameCountry.includes(p) &&
      !sameRegion.includes(p)
  );

  return [...sameCountry, ...sameRegion, ...sameCategory].slice(0, count);
}

export function getRelatedPostSummaries(
  currentSlug: string,
  count = 3
): PostSummary[] {
  return getRelatedPosts(currentSlug, count).map(toPostSummary);
}

export function getClusterPosts(
  location: string,
  currentSlug: string,
  count = 6
): Post[] {
  const current = postBySlugMap.get(currentSlug);
  const sameLocation = BLOG_POSTS.filter(
    (p) =>
      p.location.toLowerCase() === location.toLowerCase() &&
      p.slug !== currentSlug
  );
  if (!current) return sameLocation.slice(0, count);

  const sameRegion = BLOG_POSTS.filter(
    (p) =>
      p.region === current.region &&
      p.slug !== currentSlug &&
      !sameLocation.includes(p)
  );

  return [...sameLocation, ...sameRegion].slice(0, count);
}

export function getClusterPostSummaries(
  location: string,
  currentSlug: string,
  count = 6
): PostSummary[] {
  return getClusterPosts(location, currentSlug, count).map(toPostSummary);
}

export function getPrevNextPosts(currentSlug: string): {
  prev?: Post;
  next?: Post;
  totalInCluster: number;
} {
  const current = postBySlugMap.get(currentSlug);
  if (!current) return { totalInCluster: 0 };
  const sameCountry = BLOG_POSTS.filter(
    (p) => p.location.toLowerCase() === current.location.toLowerCase()
  );
  const index = sameCountry.findIndex((p) => p.slug === currentSlug);
  return {
    prev: index > 0 ? sameCountry[index - 1] : undefined,
    next:
      index < sameCountry.length - 1 ? sameCountry[index + 1] : undefined,
    totalInCluster: sameCountry.length,
  };
}

export function getPrevNextPostSummaries(currentSlug: string): {
  prev?: PostSummary;
  next?: PostSummary;
  totalInCluster: number;
} {
  const { prev, next, totalInCluster } = getPrevNextPosts(currentSlug);
  return {
    prev: prev ? toPostSummary(prev) : undefined,
    next: next ? toPostSummary(next) : undefined,
    totalInCluster,
  };
}

export function getHomeFeedData(): {
  postsByCategory: Record<string, PostSummary[]>;
  categoryCounts: Record<string, number>;
  destinations: Destination[];
} {
  const categories = [
    'All',
    'Coastal',
    'Mountains',
    'Ancient Cities',
    'Wild Expeditions',
    'Food & Culture',
    'Adventure',
  ];
  const postsByCategory: Record<string, PostSummary[]> = {};
  const categoryCounts: Record<string, number> = {};

  for (const cat of categories) {
    const matching =
      cat === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.category === cat);
    categoryCounts[cat] = matching.length;
    postsByCategory[cat] = matching.slice(0, 4).map(toPostSummary);
  }

  const destinations = DESTINATIONS.map((d) => ({
    ...d,
    guidesCount:
      BLOG_POSTS.filter(
        (p) => p.location.toLowerCase() === d.country.toLowerCase()
      ).length || d.guidesCount,
  }));

  return { postsByCategory, categoryCounts, destinations };
}

export function getDestinationsPageData(): {
  destinations: DestinationWithGuides[];
  countriesSummary: { country: string; region: string; count: number }[];
} {
  const destinations: DestinationWithGuides[] = DESTINATIONS.map((dest) => {
    const matching = BLOG_POSTS.filter((p) =>
      p.location.toLowerCase().includes(dest.country.toLowerCase())
    );
    return {
      ...dest,
      guidesCount: matching.length || dest.guidesCount,
      featuredGuides: matching.slice(0, 3).map(toPostSummary),
    };
  });

  const countryMap = new Map<string, { region: string; count: number }>();
  for (const post of BLOG_POSTS) {
    const existing = countryMap.get(post.location);
    if (existing) {
      existing.count += 1;
    } else {
      countryMap.set(post.location, { region: post.region, count: 1 });
    }
  }

  const countriesSummary = Array.from(countryMap.entries())
    .map(([country, info]) => ({
      country,
      region: info.region,
      count: info.count,
    }))
    .sort((a, b) => a.country.localeCompare(b.country));

  return { destinations, countriesSummary };
}
