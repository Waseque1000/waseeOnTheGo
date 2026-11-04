'use client';

import React from 'react';
import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--surface-container-high)] text-[var(--on-surface)] border-t border-[var(--outline-variant)]/30 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Links & Colophon */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[var(--primary)] text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">Terra Nova</span>
            </Link>
            <p className="text-sm text-[var(--on-surface-variant)] max-w-md leading-relaxed">
              A documentary travel monograph created by Elena Rostova. Documenting the quiet corners, ancient geological wonders, and enduring cultural heritage across Earth.
            </p>
            <div className="flex gap-4 text-xs text-[var(--outline)]">
              <span>Coordinates: 46.6187° N, 12.2996° E</span>
              <span>•</span>
              <span>ISSN 2940-184X</span>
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
              <li><Link href="/about" className="hover:text-[var(--primary)] transition-colors">About Elena Rostova</Link></li>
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

        <div className="mt-12 pt-8 border-t border-[var(--outline-variant)]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--outline)] gap-4">
          <p>© 2026 Terra Nova Monograph. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Ethical Tourism Pledge</span>
            <span>Leave No Trace</span>
            <span>Made with Next.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
