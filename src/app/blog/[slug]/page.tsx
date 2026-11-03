import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getPostBySlug } from '@/data/travelData';
import SinglePostClient from '@/components/SinglePostClient';

// Top 35 flagship dispatches generated at build time; others statically generated on demand
export async function generateStaticParams() {
  return BLOG_POSTS.slice(0, 35).map((post) => ({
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
      title: 'Dispatch Not Found — Terra Nova',
    };
  }

  return {
    title: `${post.title} — Terra Nova Travel Journal`,
    description: post.excerpt,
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
      title: `${post.title} | Terra Nova Field Dispatch`,
      description: post.excerpt,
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

  return <SinglePostClient post={post} />;
}
