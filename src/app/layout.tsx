import { Suspense } from "react";
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://waseeonthego.com"),
  title: {
    default: "WaseeOnTheGo — Travel Blog, Expeditions & Field Guides",
    template: "%s | WaseeOnTheGo",
  },
  description: "A modern wanderlust-inspired travel blog by Wasee. Discover 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across 60+ countries.",
  keywords: [
    "WaseeOnTheGo",
    "travel blog",
    "wanderlust",
    "expeditions",
    "photojournalism",
    "slow travel",
    "travel itineraries",
    "budget travel guide",
    "cost to travel",
    "solo travel",
    "backpacking guides",
    "where to stay",
    "things to do"
  ],
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "WaseeOnTheGo — Travel Blog, Expeditions & Field Guides",
    description: "Stories from the edge of wonder. 1,170+ immersive dispatches, slow travel guides, realistic budget breakdowns, and visual essays.",
    url: "https://waseeonthego.com",
    type: "website",
    locale: "en_US",
    siteName: "WaseeOnTheGo",
    images: [
      {
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "WaseeOnTheGo Travel Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WaseeOnTheGo — Travel Blog, Expeditions & Field Guides",
    description: "1,170+ immersive dispatches, slow travel guides, and visual essays across 60+ countries.",
    images: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} antialiased`}>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="WaseeOnTheGo RSS Feed"
          href="/feed.xml"
        />

        {/* Google AdSense */}
        <meta name="google-adsense-account" content="ca-pub-5309951566661761" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5309951566661761"
          crossOrigin="anonymous"
        />

        {/* Abscloud Ad Script */}
        <script
          data-cfasync="false"
          src="https://abscloud.org/1/739b1f6aab56a976846b47b1c7b55fa5"
        />

        {/* Bauval Ad Script */}
        <script
          data-cfasync="false"
          src="https://bauval.org/14/df8744490ee9aace147b4238b6e30d4e"
        />

        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2KJBCLTHWP"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-2KJBCLTHWP');
            `,
          }}
        />

        {/* Global Organization & WebSite Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://waseeonthego.com/#website",
                  "url": "https://waseeonthego.com",
                  "name": "WaseeOnTheGo",
                  "description": "A modern wanderlust-inspired travel blog and field journal featuring slow travel guides, detailed itineraries, and realistic cost breakdowns across 60+ countries.",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://waseeonthego.com/blog?search={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://waseeonthego.com/#organization",
                  "name": "WaseeOnTheGo",
                  "url": "https://waseeonthego.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://waseeonthego.com/icon.svg"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--surface)] text-[var(--on-surface)]">
        <ThemeProvider>
          <Suspense fallback={<div className="h-20" />}>
            <Header />
          </Suspense>
          <main className="flex-1 pt-20">
            <Suspense fallback={<div className="p-10 text-center">Loading expedition dispatch...</div>}>
              {children}
            </Suspense>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

