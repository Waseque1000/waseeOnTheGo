import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  BLOG_POSTS,
  getPostBySlug,
  getRelatedPostSummaries,
  getClusterPostSummaries,
  getPrevNextPostSummaries,
} from '@/data/travelData';
import SinglePostClient from '@/components/SinglePostClient';

// Featured flagship dispatches generated at build time; others statically generated on demand
export async function generateStaticParams() {
  return BLOG_POSTS.filter((post) => post.featured).map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Dispatch Not Found — WaseeOnTheGo',
    };
  }

  const canonicalUrl = `https://waseeonthego.com/blog/${post.slug}`;

  return {
    title: `${post.title} — WaseeOnTheGo Travel Journal`,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    // Index pruning: only featured flagship posts are indexable for now.
    // Archive posts remain reachable for readers (follow) but stay out of
    // the index until upgraded and marked featured.
    robots: post.featured
      ? { index: true, follow: true }
      : { index: false, follow: true },
    keywords: [
      post.title,
      post.location,
      post.category,
      'travel itinerary',
      'budget travel',
      'where to stay',
      'things to do',
      'packing list'
    ],
    openGraph: {
      title: `${post.title} | WaseeOnTheGo Field Dispatch`,
      description: post.excerpt,
      url: canonicalUrl,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postUrl = `https://waseeonthego.com/blog/${post.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}/#article`,
        isPartOf: {
          '@type': 'WebPage',
          '@id': postUrl,
          url: postUrl,
          name: post.title,
        },
        headline: post.title,
        description: post.excerpt,
        image: [post.coverImage],
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: {
          '@type': 'Person',
          name: post.author.name,
          url: 'https://waseeonthego.com/about',
        },
        publisher: {
          '@type': 'Organization',
          name: 'WaseeOnTheGo',
          url: 'https://waseeonthego.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://waseeonthego.com/icon.svg',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        keywords: `${post.location}, ${post.category}, travel guide, budget, itinerary, packing list`,
        articleSection: post.category,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${postUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://waseeonthego.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Dispatches',
            item: 'https://waseeonthego.com/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.location,
            item: `https://waseeonthego.com/blog?country=${encodeURIComponent(post.location)}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: post.title,
            item: postUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${postUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: `What is the estimated budget for ${post.title.toLowerCase()}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The estimated travel budget for ${post.location} is approximately ${post.tripSummary?.budget || '$45 - $80/day'} with an ideal duration of ${post.tripSummary?.duration || '10-14 days'}.`,
            },
          },
          {
            '@type': 'Question',
            name: `When is the best season to visit ${post.location}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The recommended travel season for ${post.location} is ${post.tripSummary?.bestSeason || 'May through October'}.`,
            },
          },
          {
            '@type': 'Question',
            name: `What is the difficulty rating for travelling in ${post.location}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The expedition is ranked as ${post.tripSummary?.difficulty || 'Moderate'} difficulty, focusing on ${post.category.toLowerCase()} and slow travel exploration.`,
            },
          },
        ],
      },
    ],
  };

  const relatedPosts = getRelatedPostSummaries(post.slug, 3);
  const clusterPosts = getClusterPostSummaries(post.location, post.slug, 6);
  const {
    prev: prevPost,
    next: nextPost,
    totalInCluster,
  } = getPrevNextPostSummaries(post.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SinglePostClient
        post={post}
        relatedPosts={relatedPosts}
        clusterPosts={clusterPosts}
        prevPost={prevPost}
        nextPost={nextPost}
        totalInCluster={totalInCluster}
      />
    </>
  );
}
