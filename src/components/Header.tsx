'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Search, Menu, X } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'About & Story', href: '/about' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/blog?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-light border-b border-[var(--outline-variant)]/20 shadow-xs">
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
              <Compass className="w-5 h-5 text-white animate-[spin_12s_linear_infinite]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold leading-tight tracking-tight text-[var(--on-surface)]">
                Terra Nova
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--primary)]">
                Expeditions & Dispatches
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                      ? 'bg-[var(--primary)] text-white shadow-sm'
                      : 'text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] hover:bg-[var(--surface-container)]'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="p-2.5 rounded-full bg-[var(--surface-container-low)] hover:bg-[var(--surface-container-high)] text-[var(--on-surface)] transition-colors flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-[var(--primary)]" />
              <span className="hidden lg:inline text-xs text-[var(--on-surface-variant)] pr-1 font-mono">
                ⌘K
              </span>
            </button>

            {/* Author Avatar Pill */}
            <Link
              href="/about"
              className="hidden sm:flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-[var(--surface-container-low)] hover:ring-2 hover:ring-[var(--primary)] transition-all"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN"
                alt="Elena Rostova"
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-xs font-medium text-[var(--on-surface)]">
                Elena
              </span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full bg-[var(--surface-container-low)] text-[var(--on-surface)]"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Global Search Expand Bar */}
        {searchOpen && (
          <div className="border-t border-[var(--outline-variant)]/20 bg-[var(--surface-container-low)] px-4 py-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
              <Search className="w-5 h-5 text-[var(--primary)] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search expeditions, mountains, trails, cultural essays..."
                className="w-full bg-transparent border-none text-[var(--on-surface)] placeholder-[var(--outline)] focus:outline-none text-sm py-1 font-sans"
                autoFocus
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[var(--primary)] text-white text-xs font-semibold hover:bg-[var(--primary-container)] transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[var(--outline)] hover:text-[var(--on-surface)]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[var(--surface)] border-b border-[var(--outline-variant)]/20 px-6 py-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-base font-medium ${pathname === link.href
                    ? 'text-[var(--primary)] font-bold'
                    : 'text-[var(--on-surface)]'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
