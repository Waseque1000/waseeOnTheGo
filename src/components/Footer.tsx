'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubscribed(true);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.85 },
        colors: ['#9d3e1a', '#e07a52', '#1b4958', '#ffdcc4']
      });
    } catch {
      // ignore
    }
  };

  return (
    <footer className="bg-[var(--surface-container-high)] text-[var(--on-surface)] border-t border-[var(--outline-variant)]/30 mt-24">
      {/* Newsletter Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative rounded-3xl p-8 md:p-12 bg-gradient-to-br from-[var(--surface-container-low)] to-[var(--surface-container)] border border-[var(--outline-variant)]/30 overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-[var(--primary)]/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[var(--primary)] font-bold">
              Dispatch Transmission
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold mt-2 text-[var(--on-surface)]">
              Receive Unhurried Field Dispatches
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed font-light">
              Sent once a month on the full moon. Long-form journals, high-altitude photo essays, unfiltered route maps, and zero sponsored fluff.
            </p>

            {subscribed ? (
              <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-[var(--surface-container-lowest)] border border-emerald-500/30 text-emerald-800">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">
                  Welcome to the expedition circle. Your first dispatch is en route.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--outline)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your personal email address..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-[var(--surface)] text-[var(--on-surface)] border border-[var(--outline-variant)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white font-medium text-sm transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 shrink-0"
                >
                  Join Field Circle <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-[var(--outline)] mt-3">
              We respect your privacy. No trackers, one-click unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Links & Colophon */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-10">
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
