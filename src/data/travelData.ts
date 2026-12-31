import allPostsData from './allPosts.json';

export interface Author {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socials: {
    instagram?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  imageSourceUrl?: string;
  imageAttribution?: string;
  imageLicense?: string;
  imageLicenseUrl?: string;
  bingSearchQuery?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageHash?: string;
  category: 'Mountains' | 'Coastal' | 'Ancient Cities' | 'Wild Expeditions' | 'Food & Culture' | 'Adventure';
  region: 'Europe' | 'Asia' | 'South America' | 'Africa' | 'North America' | 'Oceania';
  location: string;
  coordinates: string;
  altitude?: string;
  temp?: string;
  readTime: string;
  publishedAt: string;
  author: Author;
  featured?: boolean;
  coverFeature?: boolean;
  tripSummary?: {
    duration: string;
    budget: string;
    bestSeason: string;
    difficulty: 'Easy' | 'Moderate' | 'Strenuous' | 'Extreme';
  };
  content?: string[];
  pullQuote?: string;
  practicalTips?: {
    whereToStay: string;
    whatToEat: string;
    gettingAround: string;
  };
  budgetBreakdown?: {
    item: string;
    cost: string;
    notes: string;
  }[];
  gallery?: string[];
  cameraExif?: {
    camera: string;
    lens: string;
    iso: string;
    aperture: string;
  };
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  continent: 'Europe' | 'Asia' | 'South America' | 'Africa' | 'North America' | 'Oceania';
  tagline: string;
  coverImage: string;
  category: string;
  difficulty: string;
  bestSeason: string;
  guidesCount: number;
  lat: number;
  lng: number;
  coordinates: string;
  description: string;
  highlights: string[];
}

export const CURRENT_AUTHOR: Author = {
  name: "Wasee",
  role: "Founder, Solo Explorer & Visual Storyteller",
  bio: "Solo traveler, visual storyteller, and documentary photographer wandering off-grid trails across 6 continents. Sharing authentic itineraries, honest cost breakdowns, and slow-travel dispatches.",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  socials: {
    instagram: "https://instagram.com/waseeonthego",
    twitter: "https://twitter.com/waseeonthego",
    website: "https://waseeonthego.com"
  }
};

// Complete indexed database of 974+ destination posts
export const BLOG_POSTS: Post[] = allPostsData as unknown as Post[];

// Slug lookup map for O(1) instantaneous access
const postBySlugMap = new Map<string, Post>();
for (const p of BLOG_POSTS) {
  if (!postBySlugMap.has(p.slug)) {
    postBySlugMap.set(p.slug, p);
  }
}

export function getPostBySlug(slug: string): Post | undefined {
  return postBySlugMap.get(slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): Post[] {
  const current = postBySlugMap.get(currentSlug);
  if (!current) return BLOG_POSTS.slice(0, count);

  // Prioritize same country, then the region, then the category.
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

export function getClusterPosts(location: string, currentSlug: string, count = 6): Post[] {
  const current = postBySlugMap.get(currentSlug);
  const sameLocation = BLOG_POSTS.filter(
    (p) => p.location.toLowerCase() === location.toLowerCase() && p.slug !== currentSlug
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

export function getPrevNextPosts(currentSlug: string): { prev?: Post; next?: Post; totalInCluster: number } {
  const current = postBySlugMap.get(currentSlug);
  if (!current) return { totalInCluster: 0 };
  const sameCountry = BLOG_POSTS.filter((p) => p.location.toLowerCase() === current.location.toLowerCase());
  const index = sameCountry.findIndex((p) => p.slug === currentSlug);
  return {
    prev: index > 0 ? sameCountry[index - 1] : undefined,
    next: index < sameCountry.length - 1 ? sameCountry[index + 1] : undefined,
    totalInCluster: sameCountry.length,
  };
}

export const DESTINATIONS: Destination[] = [
  {
    id: "albania-riviera",
    slug: "albanian-riviera",
    name: "Albanian Riviera & Berat",
    country: "Albania",
    continent: "Europe",
    tagline: "Turquoise Ionian Seas & Ottoman Citadels",
    coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    category: "Coastal & Islets",
    difficulty: "Moderate Trail",
    bestSeason: "May – Oct",
    guidesCount: 20,
    lat: 41.3275,
    lng: 19.8187,
    coordinates: "41.3275° N, 19.8187° E",
    description: "From Ksamil and the coastal Llogara pass to the thousand windows of UNESCO Berat and the high peaks of Theth.",
    highlights: ["Ksamil Islands", "Berat Fortress", "Gjirokaster Old Town", "Theth to Valbona Hike"]
  },
  {
    id: "montenegro-bay-kotor",
    slug: "kotor-bay",
    name: "Bay of Kotor & Durmitor",
    country: "Montenegro",
    continent: "Europe",
    tagline: "Fjord-Like Bays & Limestone Peaks",
    coverImage: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1600&q=80",
    category: "Coastal",
    difficulty: "Moderate Elevation",
    bestSeason: "May – Oct",
    guidesCount: 12,
    lat: 42.4247,
    lng: 18.7712,
    coordinates: "42.4247° N, 18.7712° E",
    description: "Winding medieval ramparts of Kotor rising dramatically above the Adriatic, combined with glacial lakes in Durmitor.",
    highlights: ["Kotor Fortress Staircase", "Perast Our Lady of the Rocks", "Black Lake Zabljak", "Tara River Canyon"]
  },
  {
    id: "croatia-dalmatian-coast",
    slug: "croatia-coast",
    name: "Dalmatian Coast & Plitvice",
    country: "Croatia",
    continent: "Europe",
    tagline: "Venetian Fortresses & Cascading Waterfalls",
    coverImage: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1600&q=80",
    category: "Coastal",
    difficulty: "Easy to Moderate",
    bestSeason: "May – Oct",
    guidesCount: 25,
    lat: 44.0000,
    lng: 15.5000,
    coordinates: "44.0000° N, 15.5000° E",
    description: "Diocletian's Palace in Split, the fortified stone walls of Dubrovnik, and island-hopping across Hvar and Korcula.",
    highlights: ["Dubrovnik Ramparts", "Diocletian's Palace Split", "Plitvice Lakes National Park", "Hvar Lavender Trails"]
  },
  {
    id: "switzerland-alps",
    slug: "swiss-alps",
    name: "Swiss Alps & Lauterbrunnen",
    country: "Switzerland",
    continent: "Europe",
    tagline: "Glacier Express & Granite Monoliths",
    coverImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
    category: "High Alpine",
    difficulty: "Alpine Trekking",
    bestSeason: "Jun – Sep / Dec – Mar",
    guidesCount: 20,
    lat: 46.8182,
    lng: 8.2275,
    coordinates: "46.8182° N, 8.2275° E",
    description: "72 waterfalls cascading in Lauterbrunnen, the car-free trails beneath the Matterhorn, and high alpine railway traverses.",
    highlights: ["Matterhorn Sunrise", "Lauterbrunnen Valley", "Glacier Express Train", "Jungfraujoch Pass"]
  },
  {
    id: "norway-fjords",
    slug: "norwegian-fjords",
    name: "Lofoten & Western Fjords",
    country: "Norway",
    continent: "Europe",
    tagline: "Arctic Light & Vertical Sea Walls",
    coverImage: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1600&q=80",
    category: "Wild Expeditions",
    difficulty: "Strenuous",
    bestSeason: "Jun – Aug / Oct – Mar",
    guidesCount: 20,
    lat: 60.4720,
    lng: 8.4689,
    coordinates: "60.4720° N, 8.4689° E",
    description: "Red fisherman rorbuer cabins perched over Arctic waters, the Reinebringen ridge, and the northern lights above Tromso.",
    highlights: ["Reinebringen Lofoten Hike", "Geirangerfjord Ferry", "Trolltunga Cliff", "Tromso Aurora Safaris"]
  },
  {
    id: "japan-kyoto-north",
    slug: "kyoto-north",
    name: "Kyoto & Kitayama Groves",
    country: "Japan",
    continent: "Asia",
    tagline: "Zen Monasteries of the North",
    coverImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80",
    category: "Ancient Cities",
    difficulty: "Serene & Slow",
    bestSeason: "Oct – Dec",
    guidesCount: 18,
    lat: 35.0116,
    lng: 135.7681,
    coordinates: "35.0116° N, 135.7681° E",
    description: "Centuries of monastic stillness documented inside wood-and-wattle hermitages tucked deep into Kitayama cedar forests.",
    highlights: ["Enko-ji Dawn Meditation", "Kitayama Forest Trails", "Traditional Machiya Architecture", "Uji Tea Plantations"]
  }
];

export const TIMELINE_EVENTS = [
  {
    year: "2014",
    title: "First Solo Dispatch: Trans-Siberian Overland",
    location: "Moscow to Vladivostok",
    description: "Packed a mechanical Nikon FM2 and 60 rolls of Tri-X 400 film. Spent 4 weeks traversing 9,289 km of birch forests and Baikal ice."
  },
  {
    year: "2017",
    title: "National Geographic Young Explorer Grant",
    location: "Karakoram Range, Pakistan",
    description: "Documented climate displacement among remote Wakhi communities living along the Shimshal valley glaciated borders."
  },
  {
    year: "2020",
    title: "The Architecture of Solitude Fellowship",
    location: "Iceland & Norway",
    description: "Overwintered in Lofoten and the Westfjords, capturing arctic light, turf-roofed fishermen rorbuer, and cod-drying traditions."
  },
  {
    year: "2023",
    title: "WaseeOnTheGo Field Journal Launch",
    location: "Worldwide",
    description: "Founded WaseeOnTheGo as an independent, reader-supported field journal committed to slow journalism, honest budgets, and ethical travel."
  },
  {
    year: "2026",
    title: "1,000 Field Dispatches Global Milestone",
    location: "Worldwide Coverage",
    description: "Published comprehensive guides covering 38 countries across Europe, the Balkans, the Americas, Asia, and North Africa."
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    location: "Tre Cime, Dolomites",
    likes: "4.8k"
  },
  {
    id: "ig-2",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
    location: "Northern Kyoto, Japan",
    likes: "6.2k"
  },
  {
    id: "ig-3",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    location: "Cilento Secret Coast",
    likes: "3.9k"
  },
  {
    id: "ig-4",
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=600&q=80",
    location: "Patagonian Ice Field",
    likes: "5.5k"
  },
  {
    id: "ig-5",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=600&q=80",
    location: "Bay of Kotor, Montenegro",
    likes: "4.1k"
  },
  {
    id: "ig-6",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
    location: "Swiss Alps, Lauterbrunnen",
    likes: "7.8k"
  }
];
