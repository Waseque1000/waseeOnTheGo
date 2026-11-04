import { Suspense } from "react";
import type { Metadata } from "next";
import Script from "next/script";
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
  title: "Terra Nova — Expeditions & Dispatches | Modern Travel Journal",
  description: "A wanderlust-inspired, modern documentary travel monograph by Elena Rostova. Stories from the edge of wonder, slow travel guides, and visual essays across six continents.",
  keywords: ["travel blog", "wanderlust", "expeditions", "photojournalism", "slow travel", "mountains", "alps", "patagonia", "kyoto"],
  openGraph: {
    title: "Terra Nova — Expeditions & Dispatches",
    description: "Stories from the edge of wonder. Immersive dispatches, slow travel guides, and visual essays.",
    url: "https://waseeonthego.com",
    type: "website",
    locale: "en_US",
    siteName: "Terra Nova — Wasee on the Go",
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
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2KJBCLTHWP"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-2KJBCLTHWP');
          `}
        </Script>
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

