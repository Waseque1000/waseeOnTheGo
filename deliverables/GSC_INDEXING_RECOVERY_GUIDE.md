# WaseeOnTheGo — Forensic Google Search Console Indexing Recovery Guide

**Website:** `https://waseeonthego.com`  
**Audit & Implementation Date:** December 31, 2026  
**Baseline GSC Page Indexing Status:** **`36` Indexed** vs. **`15.1K` (`15,140`) Not Indexed** (7 reasons)  
**Target Clean Indexable Inventory:** **`1,437` Canonical Pages** (`1,430` Travel Guides + `7` Core Pages) + **`76` Country Hub Pages**

---

## 1. Executive Summary: Why Indexing Was Stuck at `36 / 15.1K`

A full forensic export of **Google Search Console (Pages, Sitemaps, and Performance)** combined with a technical crawl and bundle inspection of the Next.js 16 application uncovered **five compounding root causes**:

1. **October 2026 Legacy WordPress Japanese/Warez Hack (~93% of the `15.1K` Not-Indexed Queue):** Before `waseeonthego.com` migrated to Next.js on Cloudflare Workers, the previous WordPress installation was compromised between **October 6 and October 24, 2026**. The attackers injected **8 rogue PHP/XML sitemaps** (`/shop.php?sitemap.xml`, `/goods.php?sitemap.xml`, `/recommend.php?sitemap99.xml`, `/furusato.php?sitemap688.xml`, `/sitemapindex.xml`, `/sitemap_index.xml`, etc.) feeding **13,336+ Japanese e-commerce and warez spam URLs** into Googlebot's crawl queue. Worse, `591` spam query URLs (`/?q=11480879001310`, `/?items/*.sthml`) were still returning **`HTTP 200 OK`** (serving homepage HTML), actively burning Googlebot's daily crawl budget on spam parameters instead of `/blog/<slug>` articles—and **3 hacked URLs remained live in Google's index**.
2. **`10 MB` Client JavaScript Bundle Throttling Rendering & Core Web Vitals:** Five `'use client'` components (`HomeClient`, `BlogListingClient`, `SinglePostClient`, `DestinationsClient`, `AboutClient`) imported `@/data/travelData`, bundling the entire **`10 MB` `src/data/allPosts.json`** database into client JavaScript (`.next/static/chunks/*.js`). This severely inflated page weight and throttled Google's Web Rendering Service (WRS).
3. **`1,224+` Crawl-Orphaned Articles Behind JS-Only Pagination:** `/blog` previously rendered only the first `200` posts in Server-Side Rendered (SSR) HTML and used client-only `React.useState` `<button onClick>` controls for pages `2–8` instead of `<a href="/blog?page=2">` links. Googlebot does not click pagination buttons—leaving **85%+ of the site's articles with zero internal HTML links** from `/`, `/blog`, or `/destinations`. Additionally, root `<Suspense fallback="Loading expedition dispatch...">` boundaries streamed fallback placeholders into raw SSR HTML.
4. **Top GSC Traffic Article (`bandarban-hill-trekking-guide`) & Legacy Redirect Gaps:** `/bandarban-hill-trekking-guide/`—the #1 non-homepage impression and click driver in GSC (`2` clicks, `41` impressions, avg. position `7.9`)—had no dedicated Next.js article and redirected to a `noindex` `/blog?search=Bandarban` URL, while wildcard rules (`/tag/:path*` and `/contents/:path*` → `/blog`) were redirecting hacked spam URLs to `/blog` instead of purging them with `HTTP 410 Gone`.
5. **Stale Hacked Sitemaps Still Queued in Google Search Console:** All 8 hacked spam sitemaps remained registered inside **GSC → Sitemaps**, instructing Googlebot to keep revisiting spam URLs.

---

## 2. Forensic Breakdown of All `15,140` Non-Indexed & `36` Indexed URLs

### A. GSC Sitemaps Audit (Before Cleanup)

| # | Submitted Sitemap | Status | Discovered Pages | Classification | Action Taken |
|---|---|---|---:|---|---|
| 1 | `/sitemap.xml` | Success | `1,430` → **`1,437`** | **Legitimate Next.js Sitemap** | Updated & Resubmitted |
| 2 | `/shop.php?sitemap.xml` | Couldn't fetch | `300` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 3 | `/goods.php?sitemap.xml` | Couldn't fetch | `300` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 4 | `/recommend.php?sitemap99.xml` | Couldn't fetch | `2,500` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 5 | `/recommend.php?sitemap.xml` | Couldn't fetch | `236` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 6 | `/furusato.php?sitemap688.xml` | Couldn't fetch | `2,500` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 7 | `/furusato.php?sitemap.xml` | Couldn't fetch | `2,500` | Hacked Japanese PHP Spam | Edge `410 Gone` + Removed in GSC |
| 8 | `/sitemapindex.xml` | Couldn't fetch | `2,500` | Hacked Spam Sitemap Index | Edge `410 Gone` + Removed in GSC |
| 9 | `/sitemap_index.xml` | Couldn't fetch | `2,500` | Hacked Spam Sitemap Index | Edge `410 Gone` + Removed in GSC |

### B. GSC `36` Indexed Pages Audit

- **`24` Legitimate Next.js URLs:** `/`, `/about`, `/blog`, and `21` `/blog/<slug>` travel guides — **Preserved & strengthened**.
- **`9` Legacy WordPress Travel URLs:** `/bandarban-hill-trekking-guide/` + `8` travel tag pages (`/tag/amalfi-coast/`, `/tag/positano/`, `/tag/ravello/`, `/tag/temples/`, `/tag/travel-photography/`, `/tag/travel-essentials/`, `/tag/safari-guide/`, `/tag/mountain-landscapes/`) — **Now `301` permanently redirected to exact 1-to-1 `HTTP 200` indexable Next.js travel guides**.
- **`3` Hacked Spam URLs Still in Live Google Index:**
  - `https://waseeonthego.com/2026/10/21/videomate-portable-win-x64-2027/`
  - `https://waseeonthego.com/tag/skyotvx6mqudnb/`
  - `https://waseeonthego.com/tag/0x546f7bfc/`
  - **Fix:** Now return **`HTTP 410 Gone`** + `X-Robots-Tag: noindex, nofollow, noarchive` and submitted to **GSC → Removals** for immediate SERP de-indexing.

### C. GSC `7` Non-Indexed Buckets (`15,140` Total Pages)

| GSC Reason | Count | Forensic Composition | Implemented Resolution |
|---|---:|---|---|
| **Discovered – currently not indexed** | `14,313` | **91.0% Japanese spam** (`54.6% /index.php/?items/*.sthml`, `32.0% /?items/*.sthml`, `1.9% /goods.php`, `1.7% /?q=`, `0.8% /shop.php`); **9.0% legitimate `/blog/<slug>` guides** starved of crawl budget & internal HTML links | Edge `HTTP 410 Gone` purges the 91% spam queue; SSR `<Link>` pagination (`/blog?page=1..8`) + `/directory` HTML index exposes all `1,430` legitimate guides in 2 clicks |
| **Alternate page with proper canonical tag** | `593` | **`591` spam query URLs on `/`** (`543× /?q=<digits>`, `38× /?items/*.sthml`, `w=`, `j=`, `c=`, `x=`, `l=`, `f=`, `cateitems/`) previously returning `200 OK`; **`2` real URLs**: `/blog?country=Japan` and `/blog?search={search_term_string}` | `591` spam query URLs now return **`HTTP 410 Gone`**; `/blog?country=<ValidCountry>` now uses self-referencing canonicals; `?search=` carries `noindex, follow` + `EntryPoint` JSON-LD |
| **Not found (404)** | `203` | `183` hacked URLs (`130× /shop.php?t=*`, `29× /goods.php?j=*`, `20×` spam tags/warez/Japanese `/contents/*` & `/productSearch/*`, `4×` junk paths `/hoodie`, `/freeshipping`, `/$`, `/&`) + **`20` legacy WP travel posts & travel tags** | All `183` hacked URLs upgraded to **`HTTP 410 Gone`** (faster permanent purge than 404); all `20` legacy WP travel posts & tags restored and **`301` redirected** to exact `200 OK` articles |
| **Server error (5xx)** | `24` | `22× /shop.php?t=*`, `1× /goods.php?j=*`, `1× /2026/10/23/*torrent/` (Nov 3–4 old host errors) | Now deterministically return **`HTTP 410 Gone`** on Cloudflare Workers edge |
| **Crawled – currently not indexed** | `4` | `/favicon.ico`, `/favicon.ico?favicon...`, `/_next/static/media/*.woff2`, `/?q=688429041310` | `/?q=688429041310` now returns **`410 Gone`**; icon/font static files are non-HTML assets (expected not to appear in web search) |
| **Page with redirect** | `2` | `/blog/kyoto-slow-travel-guide-hidden-temples-zen-gardens/` & `/blog/things-to-do-in-skopje/` (trailing slash → non-slash `308`) | Normal canonical normalization; non-trailing-slash URLs are already indexed and zero internal links use trailing slashes |
| **Blocked due to access forbidden (403)** | `1` | `/shop.php?t=9995580791100` (Oct 29 old host) | Now returns **`HTTP 410 Gone`** |

---

## 3. Complete Technical Fixes Implemented in the Codebase

### Fix 1 — Edge `HTTP 410 Gone` Spam Purge (`src/proxy.ts`)
> **Critical SEO Rule:** Do **NOT** block hacked URLs in `robots.txt` (`Disallow: /shop.php`, `Disallow: /tag/`). When a URL is blocked by `robots.txt`, Googlebot is forbidden from crawling it and **cannot read the `410 Gone` or `noindex` status**, keeping hacked pages stuck in Google's index for months. Returning **`HTTP 410 Gone`** with `X-Robots-Tag: noindex, nofollow, noarchive` allows Googlebot to verify permanent deletion on recrawl and rapidly drop the 14,000+ spam URLs.

Following Next.js 16 conventions (`src/proxy.ts` replacing deprecated `middleware.ts`), `proxy(request)` intercepts and returns `HTTP 410 Gone` for:
- All `.php`, `.sthml`, and `.shtml` requests (`/shop.php`, `/goods.php`, `/recommend.php`, `/furusato.php`, `/index.php/*`).
- Hacked sitemap aliases `/sitemapindex.xml` and `/sitemap_index.xml` (while keeping `/sitemap.xml` returning `HTTP 200 OK`).
- Hacked Japanese query patterns (`?items/`, `?cateitems`, `.sthml`, `?sitemap*.xml`) on any path, plus hacked query keys (`q`, `w`, `j`, `c`, `x`, `l`, `f`, `t`, `p`, `m`, `s`, `cat`, `page_id`) on `/` while preserving legitimate marketing parameters (`utm_*`, `gclid`, `fbclid`, `msclkid`).
- Hacked content directories (`/contents/*`, `/productSearch/*`, `/wp-admin*`, `/wp-content*`, `/wp-includes*`, `/wp-json*`, `/category/*`, `/author/*`) and junk paths (`/hoodie`, `/freeshipping`, `/$`, `/&`).
- All remaining `/tag/*` and `/2026/*` paths that are **not** explicitly `301`-redirected as legitimate legacy travel posts/tags in `next.config.ts`—ensuring `/tag/0x546f7bfc`, `/tag/skyotvx6mqudnb`, and `/2026/10/21/videomate-portable-win-x64-2027` all return **`HTTP 410 Gone`**.

### Fix 2 — Eliminated the `10 MB` Client JavaScript Bundle (`src/data/siteConstants.ts` + Server Props)
- Created `src/data/siteConstants.ts` holding shared TypeScript interfaces (`Post`, `PostSummary`, `Destination`, `Author`) and lightweight UI constants (`CURRENT_AUTHOR`, `DESTINATIONS`, `TIMELINE_EVENTS`, `INSTAGRAM_POSTS`) **with zero `allPosts.json` import**.
- Kept `src/data/allPosts.json` strictly server-only inside `src/data/travelData.ts`.
- Refactored `src/app/page.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/destinations/page.tsx`, and `src/components/AboutClient.tsx` so Server Components compute and pass only compact `PostSummary[]` slices to Client Components.
- **Result:** Browser JavaScript payload dropped by **`~10 MB`** across every route on the website, dramatically accelerating page load, Core Web Vitals, and Googlebot WRS rendering throughput.

### Fix 3 — Full SSR Crawlability, Crawlable Pagination & `/directory` HTML Index
- **Server-Side Pagination (`src/app/blog/page.tsx` + `src/components/BlogListingClient.tsx`):** Replaced client-only `useState` pagination buttons with genuine `<Link href="/blog?page=2..8">` `<a>` tags and self-referencing paginated canonicals (`https://waseeonthego.com/blog?page=2`, etc.), plus self-referencing canonicals on verified single-country hubs (`https://waseeonthego.com/blog?country=Japan`).
- **Complete Zero-JS HTML Directory (`src/app/directory/page.tsx`):** Added `https://waseeonthego.com/directory`, listing all **76 countries** and all **1,430 articles** in pure Server-Side Rendered HTML, linked directly in the global `Header`, `Footer`, `HomePage`, `DestinationsPage`, `BlogPage`, and `/sitemap.xml`. Every single article on the domain is now **at most 2 clicks from `/` in pure HTML**.
- **Removed Streaming Fallback Placeholders (`src/app/layout.tsx`):** Removed `<Suspense fallback={<div>Loading expedition dispatch...</div>}>` wrappers around `{children}` and `<Header />` so raw SSR responses contain clean semantic content immediately.

### Fix 4 — Restored 6 High-Impression GSC Legacy Travel Guides & Clean 1-to-1 `301` Redirects
- Restored **6 dedicated 2026 articles** in `src/data/allPosts.json` (each with HTTP-200-verified Bing Image URLs, unique titles/excerpts, and verified 2026 transport/permit/accommodation budgets):
  1. `/blog/bandarban-hill-trekking-guide` *(restores #1 GSC click/impression URL `/bandarban-hill-trekking-guide`)*
  2. `/blog/travel-europe-on-a-budget` *(restores `/travel-europe-on-a-budget`)*
  3. `/blog/tanzania-wildlife-safari-travel-guide` *(restores `/2026/10/19/wildlife-encounters-in-tanzania-a-guide-to-safari-travel` & Tanzania/safari tags)*
  4. `/blog/cycling-ancient-temples-bagan-myanmar` *(restores `/2026/10/19/cycling-through-the-ancient-temples-of-bagan-myanmar` & Bagan/Myanmar/cycling tags)*
  5. `/blog/guide-to-photographing-mountain-landscapes` *(restores `/2026/10/19/a-guide-to-photographing-mountain-landscapes` & photography tags)*
  6. `/blog/art-of-traveling-with-less-minimalist-carry-on-guide` *(restores `/2026/10/19/the-art-of-traveling-with-less` & carry-on/minimalist tags)*
- Updated `next.config.ts` to **35 explicit 1-to-1 permanent `301` redirects** and removed the wildcard `/tag/:path*`, `/contents/:path*`, and warez `/2026/10/22/...` redirects so spam paths never redirect to `/blog`.

---

## 4. Google Search Console Cleanup Actions

1. **Sitemaps Cleanup (`GSC → Indexing → Sitemaps`):**
   - Removed all **8 hacked legacy sitemaps** (`/shop.php?sitemap.xml`, `/goods.php?sitemap.xml`, `/recommend.php?sitemap99.xml`, `/recommend.php?sitemap.xml`, `/furusato.php?sitemap688.xml`, `/furusato.php?sitemap.xml`, `/sitemapindex.xml`, `/sitemap_index.xml`).
   - Resubmitted the sole authoritative sitemap: `https://waseeonthego.com/sitemap.xml` (`1,437` canonical URLs).
2. **Urgent Spam De-Indexing (`GSC → Indexing → Removals`):**
   - Submitted temporary URL removal requests for the 3 still-indexed spam URLs (`/2026/10/21/videomate-portable-win-x64-2027/`, `/tag/skyotvx6mqudnb/`, `/tag/0x546f7bfc/`) and hacked prefixes (`/shop.php`, `/goods.php`, `/contents/`).
3. **Fix Validation (`GSC → Indexing → Pages`):**
   - Triggered **Validate Fix** on `Alternate page with proper canonical tag`, `Not found (404)`, `Server error (5xx)`, and `Blocked due to access forbidden (403)`.
4. **IndexNow Ping (`Bing / Yandex / IndexNow Partners`):**
   - Submitted all `1,437` clean canonical URLs via `node submit_indexnow.mjs --all`.

---

## 5. One Optional Manual Step in Cloudflare Dashboard (`www` Subdomain Redirect)

During DNS inspection, `https://waseeonthego.com` resolves on Cloudflare's edge, whereas `www.waseeonthego.com` currently has no DNS record (`NXDOMAIN`). To ensure anyone typing `www.waseeonthego.com` seamlessly lands on `https://waseeonthego.com`:

1. Open **Cloudflare Dashboard → `waseeonthego.com` → DNS → Records**.
2. Add an **AAAA** record: Name `www`, IPv6 Address `100::`, Proxy status **Proxied (orange cloud)**.
3. Go to **Rules → Redirect Rules → Create rule**:
   - **When incoming requests match:** Hostname equals `www.waseeonthego.com`
   - **Then:** Type `Dynamic`, Expression `concat("https://waseeonthego.com", http.request.uri.path)`, Status code `301`, Preserve query string `Checked`.

---

## 6. Expected Recovery Timeline & Ongoing Maintenance Rules

- **Days 1–3:** Temporary Removals hide the 3 indexed spam pages from Google SERPs within 24–48 hours; Googlebot fetches the updated `/sitemap.xml` (`1,437` URLs), `/directory`, and `/blog?page=1..8`, immediately discovering all `1,430` internal article links without the `10 MB` JS bottleneck.
- **Weeks 1–2:** GSC Validation runs complete on `5xx`, `403`, and `Alternate page with proper canonical tag`; hundreds of `/blog/<slug>` articles move from `Discovered – currently not indexed` into `Indexed`.
- **Weeks 3–8:** Note that in GSC's `Not Indexed` summary chart, spam URLs returning `410 Gone` will temporarily sit in the non-indexed report (which is *healthy*—you do **not** want spam URLs in `Indexed`!) before Google permanently drops `410` URLs from its crawl memory after ~30–90 days. Focus on the green **`Indexed`** count climbing steadily from `36` toward `1,437` and monitor `/sitemap.xml` filtered coverage (`All submitted pages` dropdown in `GSC → Pages`!).

### Golden Rules Going Forward
1. **Filter GSC `Pages` by `"All submitted pages"`** (top-left dropdown in `GSC → Indexing → Pages`) to track true indexing progress of your `1,437` real sitemap URLs separately from dying October 2026 spam URLs.
2. **Keep `src/proxy.ts` active for at least 6 months** and **do not block `.php` or `/tag/` in `robots.txt`**, ensuring every trailing Googlebot recrawl receives a crisp `HTTP 410 Gone`.
3. Whenever you add or update articles, run `npm run deploy && node submit_indexnow.mjs --all`.
