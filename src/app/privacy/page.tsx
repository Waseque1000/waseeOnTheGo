import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — WaseeOnTheGo',
  description:
    'Privacy Policy for WaseeOnTheGo explaining analytics, Google AdSense cookies, reader inquiries, and data protection.',
  alternates: {
    canonical: 'https://waseeonthego.com/privacy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <header className="space-y-4 border-b border-[var(--outline-variant)]/30 pb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
          Legal &amp; Transparency
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[var(--outline)]">
          Last updated: December 31, 2026 • WaseeOnTheGo (https://waseeonthego.com)
        </p>
      </header>

      <section className="space-y-6 text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed">
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            1. Information We Collect
          </h2>
          <p>
            WaseeOnTheGo is an informational travel publication. When you browse our articles, we do not require user accounts or collect personal identity data unless you voluntarily submit a message through our{' '}
            <Link href="/about" className="text-[var(--primary)] underline">
              contact form
            </Link>
            .
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            2. Analytics &amp; Advertising Cookies
          </h2>
          <p>
            We use <strong>Google Analytics 4</strong> to understand aggregate traffic patterns, popular destination guides, and page performance. We also partner with advertising networks including <strong>Google AdSense</strong>, which may use cookies or web beacons to serve relevant ads based on your visits to this and other websites.
          </p>
          <p>
            You can opt out of personalized Google advertising anytime via{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--primary)] underline"
            >
              Google Ads Settings
            </a>{' '}
            or manage cookies in your browser preferences.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            3. External Links
          </h2>
          <p>
            Our travel dispatches link to official tourism boards, transit operators, national parks, and accommodation portals for your convenience. We are not responsible for the privacy practices of external websites.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            4. Contact
          </h2>
          <p>
            Questions regarding this Privacy Policy can be sent via our{' '}
            <Link href="/about" className="text-[var(--primary)] underline">
              About &amp; Contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
