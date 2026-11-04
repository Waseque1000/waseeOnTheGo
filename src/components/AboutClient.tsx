'use client';

import React, { useState } from 'react';
import { 
  Camera, 
  MapPin, 
  Award, 
  Globe, 
  Send, 
  CheckCircle2, 
  Mail, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { CURRENT_AUTHOR, TIMELINE_EVENTS } from '@/data/travelData';
import confetti from 'canvas-confetti';

const STATS = [
  { value: "48", label: "Countries Surveyed", icon: Globe },
  { value: "148,000+", label: "Expedition Miles", icon: Compass },
  { value: "148", label: "Field Dispatches Published", icon: Camera },
  { value: "12", label: "Years of Slow Journalism", icon: Award },
];

const PHOTO_GALLERY = [
  {
    title: "Morning Mist, Tre Cime",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoZhWCSOxwSjLdVpOYKuWxkNTxMsM64M0qWZnJsg2GyqunQUQUXYb64ImUa1G5T16slfGoJ0dfmzHq7ZXTm6Kbb2e12uklZCyu5oq-1M4eQgeJ7_L51PGzTZk9wNoft92IHUPw67Frm0lZhGVCkKaynjdA-CBewt8CWSGUd7vbaBScpyIDZdUxt1kQO9Jcb6A34GE8pkWkPaxb83dFhSLuo-OgtXaI912pAovD1nFN"
  },
  {
    title: "Zen Monasteries, Kitayama",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtRqzmxQhqhra0KjzQwH-yhpsiijB9TU0x6G5MhCWWcl4-O2iKVMjpkrTcVzpVUe5R9r3488207-VH54H1z4X6yOJtpkS601Y1wdtn8uoEcAq_OP8lIBhtpX3VWx92HAX5pNyfZe8yQoKjuB6nCi9jRCM5iYZpWmJ25FvoT00BOv2ozNK2ELD83QIVn-qHElVvBJj8u9PZocCRmv7kL-wYJWhxlML-2TRPJY7n7Xud"
  },
  {
    title: "Tyrrhenian Pebble Cove",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBKF79yHD1l7D8fjVoOBb6jdN7dmQKYmmp7yStFxUSJ5zaUw2n_Ot3KiJ887eJWAuDff4k0WRo2l9RwRtHWZF_lSiiFPn0KwrRbLorin6e7QcsUB3kWYo1VzchHEi0HhPYtfmQmNVDiGzJ7WdB_CkIviwYfL7GTxOAzHj-T4nDcqKLdePIDUy3lXWHEGXF4SXBr9Z6Y714bj_-lCtvb8tBPXGf_2Dxhh0UWR3mKC3H"
  },
  {
    title: "Patagonian Glacial Seracs",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpnp8GtDzvJcwH7iX1BsGxmWouPeHVaZ0aJeTt_QaRupRxoNmgwdBc5Of6L8LiFDvf-ez28QWxPu0gjSD7ncsAejOSyqTkDg6wmVNWdnCW0M-lGE6Y81lW8xi0Pif2jePmGY8Imn2quYUsZH6C4mPRwIcSdkdVTmuE9oZVhUJeOTBc0HDXQkW0Jp_LNjof3LnvwWykHs8uQSPr4xBvbhMKZZuwpJKuyICYeHCb8ZKE"
  },
  {
    title: "Atlas Terraced Hamlets",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHzq30iqlqE_IZhR3d1TgRJkpW246kJ_7LWTtpjyaNZlNTj6mPnLe_-DZMciPvz2zd683hzw_DVFZL6HtXSAan2sLi6P9w-NkZatrFUiP4oHgDGnLR_bwo1FBpjTGDk1KwizgWE4P5Ac61Y4-5fvxqnAAcQutMe9wyXk-NvmJt69A4zoLB8bwVsKfLS1s_egfjEuU3wYJnnigZeHbHH9Qqa0RIo7HBD2Dmity0UigL"
  },
  {
    title: "Annapurna Sanctuary Ridge",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLTfaqCNyEZiPQFf8CPPmU9qqnUuUIq_i31KvbgJDORv5YFWcYNeL9d1MGjbkPM6b498NuC1kRGXH4vNx6GNsTpxS9ajkRMrE6NRn0jvH8EzqVTjOh2EAND4RyjTFriARtyQgdk33rtsjbYnDjukXl5zRjVY5hPWivjLfhT5bqmEj91e3UmeSjEOFVR7lqRR1Qlb_jm_gspFRLTR1TBsrNIAwqy_Budo8Ks92PQpcH"
  }
];

export default function AboutClient() {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormSent(true);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#9d3e1a', '#e07a52', '#ffdcc4']
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* 1. HERO BIO SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-md p-8 sm:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block">
              About the Photojournalist & Traveler
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--on-surface)] tracking-tight leading-none">
              Elena Rostova
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[var(--primary)] font-normal italic">
              &ldquo;Travel is not the consumption of geography, but an unhurried pilgrimage toward empathy.&rdquo;
            </p>
            <p className="text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed font-light">
              For over twelve years, I have lived out of a 45-liter canvas pack, traveling by foot, mule, cargo vessel, and regional train. As an independent documentary photojournalist, my goal is to peel back the gloss of commercial travel influencer culture to illuminate the quiet truths of remote communities, ancient geological frontiers, and slow craft traditions.
            </p>
            <p className="text-sm sm:text-base text-[var(--on-surface-variant)] leading-relaxed font-light">
              WaseeOnTheGo was conceived in a stone mountain hut in the Italian Dolomites during an autumn blizzard. It remains 100% independent, zero-sponsored, and dedicated to transparent budgeting, ethical environmentalism, and high-fidelity storytelling.
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20 aspect-3/4">
              <img
                src={CURRENT_AUTHOR.avatar}
                alt="Elena Rostova in field"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs uppercase tracking-wider font-mono text-amber-300">
                  Active Coordinates
                </span>
                <span className="font-serif text-lg font-bold">
                  Annapurna Massif, Nepal
                </span>
                <span className="text-xs text-white/80">4,130m Elevation • Leica M11-P</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS CARDS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/20 shadow-xs flex flex-col items-center text-center group hover:bg-[var(--surface-container)] transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                <Icon className="w-6 h-6" />
              </div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[var(--on-surface)]">
                {stat.value}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--outline)] mt-1">
                {stat.label}
              </span>
            </div>
          );
        })}
      </section>

      {/* 3. TIMELINE OF TRAVELS */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
            Historical Trajectory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--on-surface)]">
            Timeline of Expeditions (2014 – 2026)
          </h2>
        </div>

        <div className="relative border-l-2 border-[var(--primary)]/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {TIMELINE_EVENTS.map((event, idx) => (
            <div key={idx} className="relative group">
              {/* Dot Beacon */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[var(--primary)] ring-4 ring-[var(--surface)] transition-transform group-hover:scale-125" />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                <span className="font-serif text-2xl font-bold text-[var(--primary)]">
                  {event.year}
                </span>
                <span className="text-xs font-mono uppercase text-[var(--outline)]">
                  {event.location}
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[var(--on-surface)] mt-1">
                {event.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] leading-relaxed mt-2 max-w-2xl font-light">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PHOTO GALLERY */}
      <section className="space-y-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
            Visual Proof of Presence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--on-surface)]">
            Selected Photographic Archive
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PHOTO_GALLERY.map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-4/3 rounded-3xl overflow-hidden bg-[var(--surface-container)] border border-[var(--outline-variant)]/20 shadow-xs"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <span className="font-serif text-sm font-bold text-white">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CONTACT FORM */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[var(--surface-container-low)] border border-[var(--outline-variant)]/30 max-w-3xl mx-auto shadow-md">
        <div className="text-center mb-8">
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--primary)] block mb-1">
            Direct Transmissions
          </span>
          <h2 className="font-serif text-3xl font-bold text-[var(--on-surface)]">
            Dispatch a Note to Elena
          </h2>
          <p className="text-xs sm:text-sm text-[var(--on-surface-variant)] mt-2">
            Inquiries regarding photo assignments, monograph rights, speaking engagements, or remote trail coordination.
          </p>
        </div>

        {formSent ? (
          <div className="p-8 rounded-2xl bg-[var(--surface)] border border-emerald-500/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-[var(--on-surface)]">
              Transmission Received
            </h3>
            <p className="text-xs sm:text-sm text-[var(--on-surface-variant)]">
              Thank you for reaching out. As satellite relay windows permit between mountain passes, I will respond within 48 to 72 hours.
            </p>
            <button
              onClick={() => setFormSent(false)}
              className="mt-4 px-6 py-2 rounded-full bg-[var(--primary)] text-white text-xs font-semibold"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[var(--on-surface)] mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. David Thorne"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--on-surface)] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. david@fieldnote.org"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--on-surface)] mb-1">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Editorial query, licensing, or trail inquiry..."
                className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--on-surface)] mb-1">
                Message Body
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your transmission here..."
                className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--outline-variant)]/30 text-xs text-[var(--on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-container)] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
            >
              Transmit Dispatch Note <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

