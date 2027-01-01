'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Globe, 
  MapPin, 
  Navigation, 
  ArrowRight, 
  Calendar, 
  Compass,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { DestinationWithGuides } from '@/data/siteConstants';

const CONTINENTS = ['All', 'Europe', 'Asia', 'South America', 'Africa', 'North America', 'Oceania'];

interface DestinationsClientProps {
  destinations: DestinationWithGuides[];
  countriesSummary: { country: string; region: string; count: number }[];
}

export default function DestinationsClient({
  destinations,
  countriesSummary,
}: DestinationsClientProps) {
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [activePin, setActivePin] = useState(destinations[0]);
  const [search, setSearch] = useState('');

  const filteredDestinations = destinations.filter((d) => {
    const matchesContinent =
      selectedContinent === 'All' || d.continent === selectedContinent;
    const matchesSearch =
      search.trim() === '' ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase());
    return matchesContinent && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
          Global Cartography
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--on-surface)] tracking-tight">
          Destinations & Interactive Atlas
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[var(--on-surface-variant)] max-w-2xl font-light">
          Surveyed waypoints across six continents. Explore interactive terrain coordinates, verified climate windows, and linked field journals.
        </p>
      </div>

      {/* 1. INTERACTIVE WORLD MAP & TELEMETRY MODULE */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/30 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center">
              <Globe className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--on-surface)]">
                Interactive Global Waypoint Matrix
              </h2>
              <span className="text-xs text-[var(--outline)]">
                Click any visited expedition beacon to inspect field telemetry
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              6 Continents Traversed
            </span>
          </div>
        </div>

        {/* Visual Map Canvas with Interactive Pinpoints */}
        <div className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden bg-[#18262f] border border-white/10 shadow-inner flex items-center justify-center">
          {/* Subtle Stylized World Map SVG Pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-35 object-cover pointer-events-none"
            viewBox="0 0 1000 500"
            fill="none"
            stroke="#48849b"
            strokeWidth="0.75"
          >
            {/* Latitude / Longitude Grid lines */}
            <line x1="0" y1="125" x2="1000" y2="125" strokeDasharray="3 3" />
            <line x1="0" y1="250" x2="1000" y2="250" strokeDasharray="5 5" />
            <line x1="0" y1="375" x2="1000" y2="375" strokeDasharray="3 3" />
            <line x1="250" y1="0" x2="250" y2="500" strokeDasharray="3 3" />
            <line x1="500" y1="0" x2="500" y2="500" strokeDasharray="5 5" />
            <line x1="750" y1="0" x2="750" y2="500" strokeDasharray="3 3" />
            
            {/* Stylized Continents Outlines */}
            {/* North America */}
            <path d="M150,80 Q220,90 280,140 Q250,220 180,260 Q120,200 130,120 Z" fill="#224b5a" fillOpacity="0.4" />
            {/* South America */}
            <path d="M260,280 Q340,310 320,420 Q280,480 250,420 Q230,340 260,280 Z" fill="#224b5a" fillOpacity="0.4" />
            {/* Europe */}
            <path d="M470,90 Q540,80 560,130 Q510,180 470,160 Q440,120 470,90 Z" fill="#224b5a" fillOpacity="0.4" />
            {/* Africa */}
            <path d="M480,180 Q560,190 570,300 Q530,400 480,360 Q440,260 480,180 Z" fill="#224b5a" fillOpacity="0.4" />
            {/* Asia */}
            <path d="M570,80 Q780,70 850,180 Q760,280 650,260 Q570,180 570,80 Z" fill="#224b5a" fillOpacity="0.4" />
            {/* Australia / Oceania */}
            <path d="M780,330 Q880,340 860,420 Q800,440 760,390 Z" fill="#224b5a" fillOpacity="0.4" />
          </svg>

          {/* Interactive Pins on Map (Positioned by lat/lng percentages) */}
          {destinations.map((dest) => {
            // Mapping lat (-90 to 90) -> (100% to 0%), lng (-180 to 180) -> (0% to 100%)
            const topPct = `${((90 - dest.lat) / 180) * 100}%`;
            const leftPct = `${((dest.lng + 180) / 360) * 100}%`;
            const isSelected = activePin.id === dest.id;

            return (
              <button
                key={dest.id}
                onClick={() => setActivePin(dest)}
                style={{ top: topPct, left: leftPct }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none"
                aria-label={`Select ${dest.name}`}
              >
                <div className="relative flex items-center justify-center">
                  <span
                    className={`absolute w-7 h-7 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'bg-[var(--primary)]/50 scale-125 animate-ping'
                        : 'bg-white/20 group-hover:scale-110'
                    }`}
                  />
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shadow-lg transition-transform ${
                      isSelected
                        ? 'bg-[var(--primary)] text-white scale-125 ring-2 ring-white'
                        : 'bg-amber-400 text-black hover:scale-110'
                    }`}
                  >
                    <MapPin className="w-3 h-3 fill-current" />
                  </div>
                </div>
                {/* Pin Tooltip */}
                <div
                  className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[11px] whitespace-nowrap pointer-events-none transition-opacity ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {dest.name}
                </div>
              </button>
            );
          })}

          {/* Floating Selected Waypoint Drawer */}
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md p-5 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-md border border-white/20 shadow-2xl z-30 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--primary)]">
                  Active Telemetry Node
                </span>
                <h3 className="font-serif text-xl font-bold text-[var(--on-surface)] mt-0.5">
                  {activePin.name}
                </h3>
                <span className="text-xs text-[var(--outline)] block">
                  {activePin.country} • {activePin.coordinates}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[var(--primary-fixed)] text-[var(--on-primary-fixed)] text-[10px] font-bold">
                {activePin.difficulty}
              </span>
            </div>

            <p className="text-xs text-[var(--on-surface-variant)] mt-2 leading-relaxed line-clamp-2">
              {activePin.description}
            </p>

            <div className="mt-3 pt-3 border-t border-[var(--outline-variant)]/20 flex items-center justify-between text-xs">
              <span className="text-[var(--on-surface-variant)]">
                Best window: <strong>{activePin.bestSeason}</strong>
              </span>
              <Link
                href={`/blog?country=${encodeURIComponent(activePin.country)}`}
                className="font-bold text-[var(--primary)] hover:underline flex items-center gap-1"
              >
                Browse Posts <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DESTINATION FILTER & SEARCH BAR */}
      <div className="p-6 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 shadow-xs flex flex-wrap items-center justify-between gap-4">
        {/* Continent Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[var(--outline)] uppercase tracking-wider mr-1">
            Continent:
          </span>
          {CONTINENTS.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedContinent(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedContinent === c
                  ? 'bg-[var(--primary)] text-white shadow-xs'
                  : 'bg-[var(--surface)] text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] border border-[var(--outline-variant)]/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Quick Search */}
        <div className="w-full sm:w-64">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter destinations..."
            className="w-full px-4 py-2 rounded-full bg-[var(--surface)] text-xs text-[var(--on-surface)] border border-[var(--outline-variant)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
      </div>

      {/* 3. DESTINATIONS PHOTO CARDS GRID */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-[var(--on-surface)]">
            Surveyed Destinations ({filteredDestinations.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              id={dest.slug}
              className="group flex flex-col rounded-3xl overflow-hidden bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-xs hover:shadow-xl transition-all duration-300"
            >
              {/* Photo Header */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.coverImage}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                    {dest.country}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-black text-xs font-bold uppercase tracking-wider">
                    {dest.continent}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[var(--outline)] mb-2">
                    <span>{dest.difficulty}</span>
                    <span>•</span>
                    <span>Season: {dest.bestSeason}</span>
                    <span>•</span>
                    <span>{dest.guidesCount} Guides</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors">
                    {dest.name}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed font-light">
                    {dest.description}
                  </p>

                  {/* Highlights list */}
                  <div className="mt-4 pt-4 border-t border-[var(--outline-variant)]/20 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary)] block">
                      Key Field Highlights
                    </span>
                    <ul className="text-xs text-[var(--on-surface-variant)] space-y-1">
                      {dest.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Featured Cluster Field Guides (Internal Linking) */}
                  <div className="mt-4 pt-4 border-t border-[var(--outline-variant)]/20 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary)] block">
                      Featured Field Guides
                    </span>
                    <div className="space-y-1.5">
                      {dest.featuredGuides.slice(0, 2).map((guide) => (
                        <Link
                          key={guide.id}
                          href={`/blog/${guide.slug}`}
                          className="text-xs text-[var(--on-surface)] hover:text-[var(--primary)] transition-colors flex items-center justify-between group/link py-0.5"
                        >
                          <span className="line-clamp-1">→ {guide.title}</span>
                          <ArrowRight className="w-3 h-3 text-[var(--outline)] group-hover/link:text-[var(--primary)] group-hover/link:translate-x-0.5 transition-all shrink-0 ml-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer link to destination specific posts */}
                <div className="pt-5 mt-6 border-t border-[var(--outline-variant)]/20 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActivePin(dest);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className="text-xs text-[var(--outline)] hover:text-[var(--on-surface)] flex items-center gap-1"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Locate on Map
                  </button>
                  <Link
                    href={`/blog?country=${encodeURIComponent(dest.country)}`}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-semibold transition-colors"
                  >
                    View Dispatches <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPLETE COUNTRY HUB INDEX (SSR INTERNAL LINKING) */}
      <section className="p-8 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
              Country-by-Country Index
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--on-surface)]">
              All {countriesSummary.length} Surveyed Countries &amp; Territories
            </h2>
          </div>
          <Link
            href="/directory"
            className="text-xs font-bold text-[var(--primary)] hover:underline inline-flex items-center gap-1"
          >
            Open Complete A–Z Article Directory <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {countriesSummary.map((item) => (
            <Link
              key={item.country}
              href={`/blog?country=${encodeURIComponent(item.country)}`}
              className="px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--outline-variant)]/20 hover:border-[var(--primary)] flex items-center justify-between text-xs transition-colors group"
            >
              <span className="font-medium text-[var(--on-surface)] group-hover:text-[var(--primary)] truncate pr-2">
                {item.country}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--surface-container)] text-[var(--outline)] shrink-0">
                {item.count}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

