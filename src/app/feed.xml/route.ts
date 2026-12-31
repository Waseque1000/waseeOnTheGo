import { BLOG_POSTS } from '@/data/travelData';

export async function GET() {
  const baseUrl = 'https://waseeonthego.com';

  const feedItems = BLOG_POSTS.slice(0, 50)
    .map((post) => {
      const postUrl = `${baseUrl}/blog/${post.slug}`;
      const pubDate = new Date(post.publishedAt || '2026-11-04').toUTCString();
      const safeImg = (post.coverImage || '').replace(/&/g, '&amp;');
      const fullHtml = [
        post.coverImage
          ? `<p><img src="${post.coverImage}" alt="${post.title.replace(/"/g, '&quot;')}" /></p>`
          : '',
        `<p><em>${post.excerpt}</em></p>`,
        ...(post.content || []).map((para) => `<p>${para}</p>`),
        `<p><a href="${postUrl}">Read the full dispatch &amp; budget breakdown on WaseeOnTheGo</a></p>`,
      ].join('');

      return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <content:encoded><![CDATA[${fullHtml}]]></content:encoded>
      ${safeImg ? `<media:content url="${safeImg}" medium="image" width="1200" height="800" />` : ''}
      <category><![CDATA[${post.category}]]></category>
      <pubDate>${pubDate}</pubDate>
      <author>hello@waseeonthego.com (${post.author.name})</author>
    </item>`;
    })
    .join('');

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>WaseeOnTheGo — Travel Blog &amp; Expedition Dispatches</title>
    <link>${baseUrl}</link>
    <description>Authentic slow travel field guides, detailed budget breakdowns, and backpacking itineraries across 60+ countries.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${feedItems}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}

