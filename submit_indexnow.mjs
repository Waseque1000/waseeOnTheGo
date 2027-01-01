#!/usr/bin/env node
/**
 * Submit updated or all URLs from waseeonthego.com to Microsoft Bing / IndexNow.
 * Usage:
 *   node submit_indexnow.mjs           # Submits core pages + top 100 latest/optimized posts
 *   node submit_indexnow.mjs --all     # Submits all 1,424+ URLs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'waseeonthego.com';
const KEY = 'dbad0cdfc3bb2e14aa689c80deda80e6';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const postsPath = path.resolve('src/data/allPosts.json');
const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));

const submitAll = process.argv.includes('--all');

const staticUrls = [
  `https://${HOST}/`,
  `https://${HOST}/blog`,
  `https://${HOST}/directory`,
  `https://${HOST}/destinations`,
  `https://${HOST}/about`,
  `https://${HOST}/editorial-policy`,
  `https://${HOST}/privacy`,
];

const prioritySlugs = [
  'iceland-ring-road-guide',
  'japan-iti10',
  'kyoto-slow-travel-guide-hidden-temples-zen-gardens',
  'bali-cultural-heart-and-waterfall-circuit',
  'amalfi-coast-without-the-crowds',
  'things-to-do-in-istanbul',
  'swiss-alps-hiking-guide',
  'cost-to-travel-in-albania-for-two-weeks',
  'one-week-albania-itinerary-by-bus',
  'driving-in-albania-tips-for-tourists',
  'best-places-to-visit-in-albania-for-first-timers',
  'hidden-gems-in-albania',
  'best-time-to-visit-albania',
  'where-to-stay-in-tirana',
  'things-to-do-in-tirana',
  'where-to-stay-in-berat',
  'where-to-stay-in-gjirokaster',
  'is-albania-expensive-to-travel',
  'best-beaches-in-albania',
  'cost-to-travel-in-montenegro-for-two-weeks',
  'kotor-travel-guide',
  'budva-travel-guide',
];

const postUrls = submitAll
  ? posts.map((p) => `https://${HOST}/blog/${p.slug}`)
  : [
      ...prioritySlugs.map((s) => `https://${HOST}/blog/${s}`),
      ...posts.slice(0, 80).map((p) => `https://${HOST}/blog/${p.slug}`),
    ];

const uniqueUrls = [...new Set([...staticUrls, ...postUrls])];

async function submitBatch(urlList) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  const text = await res.text();
  console.log(`IndexNow batch (${urlList.length} URLs): HTTP ${res.status} ${text || 'OK'}`);
}

const CHUNK = 1000;
for (let i = 0; i < uniqueUrls.length; i += CHUNK) {
  await submitBatch(uniqueUrls.slice(i, i + CHUNK));
}
