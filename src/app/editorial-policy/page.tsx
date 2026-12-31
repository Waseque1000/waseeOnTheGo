import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Editorial Policy & Research Standards — WaseeOnTheGo',
  description:
    'How WaseeOnTheGo researches, verifies, and updates travel itineraries, transport fares, hotel budgets, and destination photography.',
  alternates: {
    canonical: 'https://waseeonthego.com/editorial-policy',
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <header className="space-y-4 border-b border-[var(--outline-variant)]/30 pb-8">
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
          Trust &amp; E-E-A-T Standards
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)]">
          Editorial Policy &amp; Research Standards
        </h1>
        <p className="text-sm text-[var(--outline)]">
          Last updated: December 31, 2026 • WaseeOnTheGo Publication Standards
        </p>
      </header>

      <section className="space-y-6 text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed">
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            1. Editorial Independence
          </h2>
          <p>
            WaseeOnTheGo is an independent travel publication. We do not accept paid placement in exchange for positive destination reviews, nor do we sell editorial backlinks.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            2. Price Estimates vs. Official Sources
          </h2>
          <p>
            Travel logistics—including ferry fares, national park entry fees, tourist taxes, rail passes, and hotel rates—change seasonally. Whenever possible, we verify figures against official tourism boards, national railway operators, and government portals, and clearly label variable ranges as estimates (<code>est.</code>).
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            3. Photography &amp; Attribution
          </h2>
          <p>
            Visual essays and destination guides feature curated photography sourced with destination relevance in mind, alongside camera and source metadata where available. If you believe an image attribution requires correction or removal, please reach out immediately.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            4. Corrections &amp; Updates
          </h2>
          <p>
            We regularly audit and update older dispatches based on official rule changes and reader feedback. To report an outdated fare, closed trail, or factual error, please contact us via the{' '}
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
