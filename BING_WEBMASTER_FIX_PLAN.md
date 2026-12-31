# Microsoft Bing Webmaster Tools — Fix Plan (`waseeonthego.com`)

**Observed Bing Webmaster Tools Top Recommendations:**
1. **Error:** *Set up IndexNow and boost your site's visibility in search engines within minutes.*
2. **Warning:** *Your site does not have enough inbound links from high quality domains.*
3. **Warning:** *There are too many pages with identical titles. Update them to avoid confusion and improve search rankings.*
4. **Warning:** *There are too many pages with identical meta descriptions. Update them to avoid search engine penalties and improve click-through rates.*

---

## Codebase Audit Findings (Before Any Edits)

1. **IndexNow (`Not Set Up`):**
   - `public/` currently has no IndexNow verification key `.txt` file (`https://waseeonthego.com/<indexnow-key>.txt`), and no IndexNow batch-submission script exists to notify Bing (`api.indexnow.org/indexnow`) when pages are added or updated.
2. **Duplicate Titles & Meta Descriptions (3 Root Causes Found):**
   - **Exact duplicate post in `src/data/allPosts.json`:** `"Best Time To Visit Austria"` appears **2 times** with identical title and identical `excerpt` (`"A meticulously researched field guide for best time to visit austria..."`).
   - **Near-identical template `excerpt`s across ~1,155 posts:** Over 1,150 posts in `src/data/allPosts.json` use the exact same boilerplate sentence pattern (`"A meticulously researched field guide for <title> across <country>. Unpack transport routes, honest daily expenses, local customs, and insider recommendations."`), which search engines flag as near-duplicate meta descriptions.
   - **Static titles/descriptions on query-parameterized URLs (`/blog?country=...`, `/blog?category=...`, `/?q=...`):** Filtered `/blog` archive URLs currently share a single static `metadata` title & description in `src/app/blog/page.tsx` instead of reflecting the active country/category filter (or canonicalizing).
3. **Low High-Quality Inbound Links (Off-Page Authority):**
   - Bing's backlink warning reflects low external domain citations (`DA 70+` travel directories, tourism boards, Pinterest, Reddit, and syndication aggregators).

---

## Proposed Step-by-Step Fix Plan (Awaiting Your Approval)

### Step 1: Set Up IndexNow for Instant Bing & Yandex Indexing
- Generate a 32-character hex IndexNow API key and place `<key>.txt` inside `public/` so it is served at `https://waseeonthego.com/<key>.txt`.
- Create a lightweight local script (`submit_indexnow.mjs`) that reads `sitemap.xml` / `src/data/allPosts.json` and submits your URLs (starting with the 22 newly optimized articles + core hubs) to `https://api.indexnow.org/indexnow` after each deployment.

### Step 2: Fix Duplicate & Near-Duplicate Titles + Meta Descriptions
- **Deduplicate exact collisions in `src/data/allPosts.json`:** Fix the duplicate `"Best Time To Visit Austria"` title & excerpt so 100% of all `1,424` posts have strictly unique titles and meta descriptions.
- **Make `/blog` metadata dynamic (`generateMetadata`):** Update `src/app/blog/page.tsx` so filtered pages (`/blog?country=USA`, `/blog?category=Mountains`, etc.) generate unique, descriptive titles & meta descriptions (and set `robots: { index: false, follow: true }` on search query URLs like `?search=` or `/?q=` so Bing doesn't index duplicate search-parameter URLs).
- **Rewrite boilerplate `excerpt`s in `src/data/allPosts.json`:** Replace the ~1,155 repetitive `"A meticulously researched field guide for..."` template excerpts with varied, topic-specific meta descriptions tailored to each post's destination, category, budget, and duration.

### Step 3: Build High-Quality Inbound Links (Off-Page SEO)
- Submit `https://waseeonthego.com/feed.xml` and your domain to high-DA travel directories (**Bloglovin DA 93**, **Feedly DA 92**, **Feedspot**, **AllTop**).
- Execute outreach pitches and Pinterest/Reddit distribution using the templates in your Off-Page SEO Action Kit.

### Step 4: Verify & Deploy
- Run `npm run build` locally to confirm zero TypeScript/build errors.
- Deploy to Cloudflare Workers, verify `https://waseeonthego.com/<key>.txt` returns `HTTP 200`, and run `submit_indexnow.mjs` to push URLs directly to Bing IndexNow.

---

**Ready to begin?** Reply **"approve"** (or tell me which step to start with) and I will implement **Step 1 + Step 2** right away!
