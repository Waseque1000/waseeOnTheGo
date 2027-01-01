'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import BannerAd320x50 from '@/components/BannerAd320x50';

export default function Footer() {
  return (
    <footer className="bg-[var(--surface-container-high)] text-[var(--on-surface)] border-t border-[var(--outline-variant)]/30 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Links & Colophon */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <Logo size="md" />
            <p className="text-sm text-[var(--on-surface-variant)] max-w-md leading-relaxed">
              An authentic documentary travel field journal and expedition guide created by Wasee. Documenting the quiet corners, mountain passes, local food traditions, and honest budgeting across 60+ countries.
            </p>
            <div className="flex gap-4 text-xs text-[var(--outline)]">
              <span>WaseeOnTheGo Field Journal</span>
              <span>•</span>
              <span>60+ Surveyed Countries</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-4 text-[var(--on-surface)]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[var(--on-surface-variant)]">
              <li><Link href="/" className="hover:text-[var(--primary)] transition-colors">Home Dispatches</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--primary)] transition-colors">Complete Journal</Link></li>
              <li><Link href="/destinations" className="hover:text-[var(--primary)] transition-colors">Destinations & Atlas</Link></li>
              <li><Link href="/directory" className="hover:text-[var(--primary)] transition-colors">All Guides Directory (A–Z)</Link></li>
              <li><Link href="/about" className="hover:text-[var(--primary)] transition-colors">About Wasee</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-4 text-[var(--on-surface)]">
              Categories
            </h4>
            <ul className="space-y-2 text-sm text-[var(--on-surface-variant)]">
              <li><Link href="/blog?category=Mountains" className="hover:text-[var(--primary)] transition-colors">High Alpine</Link></li>
              <li><Link href="/blog?category=Coastal" className="hover:text-[var(--primary)] transition-colors">Coastal & Islets</Link></li>
              <li><Link href="/blog?category=Ancient Cities" className="hover:text-[var(--primary)] transition-colors">Ancient Cities</Link></li>
              <li><Link href="/blog?category=Wild Expeditions" className="hover:text-[var(--primary)] transition-colors">Wild Expeditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--outline-variant)]/20">
          <BannerAd320x50 />
        </div>

        <div className="mt-6 pt-6 border-t border-[var(--outline-variant)]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--outline)] gap-4">
          <p>© 2026 WaseeOnTheGo. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/editorial-policy" className="hover:text-[var(--primary)] transition-colors">Editorial Policy</Link>
            <Link href="/privacy" className="hover:text-[var(--primary)] transition-colors">Privacy Policy</Link>
            <span>Ethical Tourism Pledge</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
