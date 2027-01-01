import { NextRequest, NextResponse } from 'next/server';

const GONE_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Cache-Control': 'public, max-age=86400, s-maxage=604800',
};

function respondGone(): NextResponse {
  return new NextResponse('410 Gone — Legacy spam resource permanently removed.', {
    status: 410,
    headers: GONE_HEADERS,
  });
}

// Hacked spam query parameter keys injected on `/` during the October 2026 WordPress compromise
const ROOT_SPAM_QUERY_KEYS = new Set([
  'q',
  'w',
  'j',
  'c',
  'x',
  'l',
  'f',
  't',
  'p',
  'm',
  's',
  'cat',
  'tag',
  'page_id',
  'attachment_id',
]);

// Exact junk 404 paths discovered in Google Search Console
const EXACT_SPAM_PATHS = new Set([
  '/sitemapindex.xml',
  '/sitemap_index.xml',
  '/hoodie',
  '/freeshipping',
  '/$',
  '/&',
  '/%24',
  '/%26',
]);

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const lowerPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  // 1. Purge hacked Japanese query strings (`/?items/*.sthml`, `/?cateitems/*`, `?sitemap*.xml`) on ANY route
  if (search) {
    const lowerSearch = search.toLowerCase();
    if (
      lowerSearch.includes('items/') ||
      lowerSearch.includes('cateitems') ||
      lowerSearch.includes('.sthml') ||
      lowerSearch.includes('.shtml') ||
      /sitemap\d*\.xml/.test(lowerSearch)
    ) {
      return respondGone();
    }

    // Purge hacked query parameters on homepage `/` (e.g. `/?q=11480879001310`, `/?w=...`, `/?j=...`)
    // Preserves legitimate marketing parameters like utm_*, gclid, fbclid, msclkid, ref.
    if (lowerPath === '/') {
      for (const key of searchParams.keys()) {
        if (ROOT_SPAM_QUERY_KEYS.has(key.toLowerCase())) {
          return respondGone();
        }
      }
    }

    // Purge 6+ digit numeric spam IDs on single-letter hack params anywhere
    for (const spamKey of ['t', 'j', 'w', 'q']) {
      const val = searchParams.get(spamKey);
      if (val && /^\d{6,}$/.test(val)) {
        return respondGone();
      }
    }
  }

  // 2. Purge exact hacked sitemap aliases & junk paths
  if (EXACT_SPAM_PATHS.has(lowerPath)) {
    return respondGone();
  }

  // 3. Purge all legacy PHP endpoints (`/shop.php`, `/goods.php`, `/recommend.php`, `/furusato.php`, `/index.php/*`)
  if (
    lowerPath.endsWith('.php') ||
    lowerPath.endsWith('.sthml') ||
    lowerPath.endsWith('.shtml') ||
    lowerPath.startsWith('/index.php/') ||
    lowerPath.startsWith('/shop.php/') ||
    lowerPath.startsWith('/goods.php/') ||
    lowerPath.startsWith('/recommend.php/') ||
    lowerPath.startsWith('/furusato.php/')
  ) {
    return respondGone();
  }

  // 4. Purge hacked Japanese content directories & WordPress system paths
  if (
    lowerPath === '/contents' ||
    lowerPath.startsWith('/contents/') ||
    lowerPath === '/productsearch' ||
    lowerPath.startsWith('/productsearch/') ||
    lowerPath.startsWith('/wp-admin') ||
    lowerPath.startsWith('/wp-content') ||
    lowerPath.startsWith('/wp-includes') ||
    lowerPath.startsWith('/wp-json') ||
    lowerPath === '/category' ||
    lowerPath.startsWith('/category/') ||
    lowerPath === '/author' ||
    lowerPath.startsWith('/author/')
  ) {
    return respondGone();
  }

  // 5. Purge all remaining `/tag/*` and `/2026/*` paths
  // Note: All legitimate legacy travel `/tag/*` and `/2026/10/19/*` slugs are 301-redirected
  // BEFORE `proxy.ts` by `redirects()` in `next.config.ts`. Anything reaching here under `/tag/*`
  // or `/2026/*` is a hacked hex/gibberish tag (e.g. `/tag/0x546f7bfc`, `/tag/skyotvx6mqudnb`)
  // or an Oct 21-24 warez/torrent post (e.g. `/2026/10/21/videomate-portable-win-x64-2027`).
  if (
    lowerPath === '/tag' ||
    lowerPath.startsWith('/tag/') ||
    /^\/202\d(\/|$)/.test(lowerPath)
  ) {
    return respondGone();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|apple-icon\\.svg|ads\\.txt|sw\\.js|dbad0cdfc3bb2e14aa689c80deda80e6\\.txt).*)',
  ],
};
