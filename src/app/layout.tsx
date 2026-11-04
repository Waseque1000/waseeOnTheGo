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
    default: "Terra Nova — Expeditions & Dispatches | Modern Travel Journal",
    template: "%s | Terra Nova",
  },
  description: "A wanderlust-inspired, modern documentary travel monograph. Discover 1,170+ authentic slow travel guides, detailed budget breakdowns, and backpacking itineraries across 60+ countries.",
  keywords: [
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
    title: "Terra Nova — Expeditions & Dispatches | Modern Travel Journal",
    description: "Stories from the edge of wonder. 1,170+ immersive dispatches, slow travel guides, realistic budget breakdowns, and visual essays.",
    url: "https://waseeonthego.com",
    type: "website",
    locale: "en_US",
    siteName: "Terra Nova — Wasee on the Go",
    images: [
      {
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Terra Nova Travel Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terra Nova — Expeditions & Dispatches",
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
                  "name": "Terra Nova — Wasee on the Go",
                  "description": "A modern wanderlust-inspired documentary travel blog and field journal featuring slow travel guides, detailed itineraries, and realistic cost breakdowns across 60+ countries.",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://waseeonthego.com/blog?search={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://waseeonthego.com/#organization",
                  "name": "Terra Nova Expeditions",
                  "url": "https://waseeonthego.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80"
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

