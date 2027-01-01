# SEO Recovery Plan for WaseeOnTheGo

**Website:** https://waseeonthego.com/\
**Google Search Console:**
https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fwaseeonthego.com%2F

## Objective

Improve Google indexing and organic search visibility by identifying the
causes of unnecessary URL discovery, improving valuable articles,
strengthening internal linking, and monitoring results.

The goal is not to get every URL indexed. The goal is to get the right,
useful, canonical pages indexed.

------------------------------------------------------------------------

## 1. Identify Exactly What Is Wrong

**Do this first.** Before editing articles or changing technical
settings, understand the approximately 15,100 URLs reported as not
indexed.

Open the [Google Search Console Page Indexing
report](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fwaseeonthego.com%2F).

Pay particular attention to these categories:

  -----------------------------------------------------------------------
  Indexing status                     What to investigate
  ----------------------------------- -----------------------------------
  Crawled -- currently not indexed    Review content quality,
                                      duplication, usefulness, and
                                      indexing signals.

  Discovered -- currently not indexed Investigate URL discovery, internal
                                      linking, crawl scheduling, and
                                      server capacity.

  Duplicate without user-selected     Investigate URL variations and
  canonical                           canonical configuration.

  Not found (404)                     Identify broken internal links and
                                      obsolete URLs; determine whether
                                      the 404 is intentional.

  Excluded by noindex                 Verify whether the exclusion is
                                      intentional.

  Alternate page with proper          Usually a legitimate exclusion;
  canonical                           verify the canonical target.

  Page with redirect                  Verify that the redirect is
                                      intentional and points to the
                                      correct destination.

  Blocked by robots.txt               Check whether important content is
                                      unintentionally blocked.
  -----------------------------------------------------------------------

Export the complete Page Indexing report, including the reason
categories and example URLs.

**Do not fix anything yet.**

------------------------------------------------------------------------

## 2. Investigate the URL Discovery Problem

The website has a large travel archive with filtering, searching, and
pagination. Investigate whether Google is discovering unnecessary URL
variations.

Illustrative examples of possible URL patterns:

``` text
/blog/new-york-travel-guide
/blog?country=usa
/blog?category=travel
/blog?search=new-york
/blog?page=2
```

These are examples only, not confirmed URLs from the website.

### What to investigate

-   Are search-result pages indexable?
-   Are filter combinations generating different URLs?
-   Are pagination URLs handled correctly?
-   Are category and tag pages useful?
-   Are canonical URLs consistent?
-   Does the XML sitemap contain only preferred, indexable URLs?
-   Are old or duplicate URLs still being discovered?
-   Do important articles have crawlable internal links?
-   Are URL parameters creating duplicate or low-value page variations?

**Expected outcome:** Establish where the non-indexed URLs originate and
distinguish useful pages from unnecessary URL variations.

Do not block, delete, redirect, or canonicalize URLs until their purpose
and impact are confirmed.

------------------------------------------------------------------------

## 3. Improve Existing Articles

After the technical investigation, review the existing article
inventory. Avoid immediately publishing hundreds of new articles. First
determine whether existing content can be made more useful and
distinctive.

Categorize each article into four groups:

  -----------------------------------------------------------------------
  Group                   Classification          Recommended approach
  ----------------------- ----------------------- -----------------------
  A                       Keep and improve        Useful, original
                                                  articles with search
                                                  potential. Maintain and
                                                  improve where needed.

  B                       Major content           Articles with weak,
                          improvement             outdated, incomplete,
                                                  or insufficiently
                                                  specific information.

  C                       Consolidation           Articles with
                          candidates              substantially
                                                  overlapping topics or
                                                  search intent. Review
                                                  whether consolidation
                                                  is appropriate.

  D                       Technical investigation Broken, inaccessible,
                                                  thin, or potentially
                                                  unnecessary pages
                                                  requiring further
                                                  review.
  -----------------------------------------------------------------------

### What important travel articles should contain

-   Accurate and updated travel information.
-   Original, destination-specific information.
-   Practical transportation guidance.
-   Realistic travel budgets, with clear explanations of what is
    included.
-   Relevant accommodation recommendations.
-   Local food and cultural experiences.
-   Useful itineraries.
-   Relevant frequently asked questions.
-   Contextual internal links.
-   Relevant, unique featured images.
-   Credible authorship and sources.
-   Clear distinctions between first-hand experience, researched
    information, and recommendations.

Do not update the publication date without making meaningful
improvements. Verify time-sensitive details such as prices, transport
schedules, entry requirements, and opening hours.

------------------------------------------------------------------------

## 4. Build a Stronger Internal Linking Structure

Create a clear relationship between destination pages and supporting
articles.

For example:

``` text
Bangladesh Travel Guide
|
|-- Bandarban Trekking
|-- Rangamati Guide
|-- Keokradong Guide
|-- Bangladesh Travel Budget
```

Supporting articles should link naturally to relevant destination guides
and to other genuinely related articles.

### Internal linking checks

-   Important articles should be reachable through relevant navigation
    or contextual links.
-   Avoid orphan pages that have no meaningful internal links.
-   Use descriptive, natural anchor text.
-   Link to the most relevant destination or topic guide.
-   Avoid adding excessive or irrelevant links just to increase link
    counts.
-   Keep the navigation structure understandable for visitors.

A good internal linking structure helps visitors navigate the website
and helps search engines understand relationships between pages.

------------------------------------------------------------------------

## 5. Monitor Indexing and Organic Growth

After the causes have been diagnosed and approved fixes have been
implemented, establish a monitoring routine.

  -----------------------------------------------------------------------
  Metric                              What to monitor
  ----------------------------------- -----------------------------------
  Indexed valuable articles           Whether important canonical
                                      articles become indexed over time.

  Crawled -- currently not indexed    Whether this category decreases for
                                      pages that have genuinely improved.

  Discovered -- currently not indexed Whether discovery and crawling
                                      improve for important pages.

  Organic impressions                 Whether search visibility grows
                                      consistently.

  Organic clicks                      Whether organic visits increase.

  Average position                    Whether target queries improve.

  Sitemap status                      Whether Google successfully
                                      processes the submitted sitemap.

  Core Web Vitals                     Whether the site provides a healthy
                                      user experience.
  -----------------------------------------------------------------------

Do not treat a reduction in the total non-indexed count as the only
success metric. Some non-indexed URLs should remain excluded.

------------------------------------------------------------------------

## 6. Recommended Step-by-Step Workflow

Follow this order:

1.  **Export the Page Indexing report from Google Search Console.**
    Include all indexing reasons and example URLs.
2.  **Export the Sitemaps report.** Review submitted sitemap
    information, status, and discovered URL counts.
3.  **Export Performance -- Queries and Pages.** Collect both
    three-month and twelve-month data where available.
4.  **Collect 20--50 indexed and non-indexed URL examples.** Include
    examples from the largest exclusion categories. If possible, include
    URL Inspection details.
5.  **Complete a technical URL and content audit.** Identify root causes
    before making changes.
6.  **Prepare a prioritized fixing plan.** Separate critical technical
    issues from content improvements and lower-priority opportunities.
7.  **Implement approved fixes and monitor results.** Proceed only after
    the audit and explicit approval.

### Suggested progress checklist

-   [ ] Export the Page Indexing report from GSC.
-   [ ] Export the Sitemaps report.
-   [ ] Export Performance -- Queries and Pages.
-   [ ] Collect 20--50 indexed and non-indexed URL examples.
-   [ ] Complete a technical URL and content audit.
-   [ ] Prepare a prioritized implementation plan.
-   [ ] Implement approved fixes and monitor results.

------------------------------------------------------------------------

## 7. The First Reports to Provide

Start with these three reports:

### 1. Page Indexing report

[Open Page Indexing in Google Search
Console](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fwaseeonthego.com%2F)

Provide the indexing reason categories, URL counts, and example URLs.

### 2. Sitemaps report

[Open Sitemaps in Google Search
Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fwaseeonthego.com%2F)

Provide submitted sitemap URLs, status, discovered pages, and last-read
information where available.

### 3. Performance report

[Open Performance in Google Search
Console](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fwaseeonthego.com%2F)

Export both the Queries and Pages tabs. Ideally include three-month and
twelve-month periods.

Also provide representative indexed and non-indexed URL examples.

------------------------------------------------------------------------

## 8. Important Rules

-   Do not delete articles simply to reduce the non-indexed URL count.
-   Do not block URLs in robots.txt before understanding their purpose.
-   Do not change canonical tags without verifying the correct preferred
    URL.
-   Do not request indexing for thousands of URLs indiscriminately.
-   Do not publish large volumes of thin or repetitive content.
-   Do not change publication dates without meaningful content updates.
-   Do not assume every non-indexed URL is a problem.
-   Do not make technical changes based only on assumptions.
-   Keep a record of the original state and each approved change.
-   Measure results over time; indexing is not guaranteed and may take
    time.

------------------------------------------------------------------------

## 9. Overall Recovery Strategy

Use this staged workflow:

**Audit → Confirm root causes → Approve strategy → Implement technical
and content improvements → Push/deploy → Verify changes → Monitor
indexing and performance.**

The first priority is to understand the Page Indexing report and
determine whether the approximately 15,100 non-indexed URLs are
primarily legitimate exclusions, unnecessary URL variations, crawling
issues, content-quality issues, or a combination.

Only after that evidence is available should implementation begin.

**Current status: Investigation and data collection. No website changes
are authorized at this stage.**
