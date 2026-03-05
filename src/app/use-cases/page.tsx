'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import SiteNav from '../homepage/components/SiteNav';
import Footer from '../../components/Footer';

const useCases = [
  {
    icon: '🛒',
    domain: 'E-Commerce',
    tagline: 'Product Recommendations',
    desc: 'Recommend products to new shoppers with zero purchase history. Use demographic signals, browsing context, and semantic product embeddings to drive conversions from the first visit.',
    metric: '+34% conversion rate',
    metricSub: 'for new users vs baseline',
    features: ['Zero-history cold start', 'Real-time personalization', 'Category-aware ranking', 'Price sensitivity modeling'],
    color: '#3B82F6',
    span: 'md:col-span-2',
  },
  {
    icon: '🎬',
    domain: 'Streaming',
    tagline: 'Movie & Show Discovery',
    desc: 'Surface relevant content for new subscribers without any watch history. Genre inference, mood signals, and demographic patterns drive engagement from day one.',
    metric: '+52% watch time',
    metricSub: 'for new subscriber cohort',
    features: ['Genre preference inference', 'Mood-based filtering', 'Trending + personalized blend'],
    color: '#8B5CF6',
    span: '',
  },
  {
    icon: '🎵',
    domain: 'Music',
    tagline: 'Playlist Generation',
    desc: 'Generate personalized playlists from minimal taste signals. BPM, genre, mood, and activity context create cohesive listening experiences without listening history.',
    metric: '+41% session length',
    metricSub: 'vs random playlist baseline',
    features: ['BPM & energy matching', 'Activity context awareness', 'Artist similarity graph'],
    color: '#34D399',
    span: '',
  },
  {
    icon: '📰',
    domain: 'News',
    tagline: 'Article Curation',
    desc: 'Curate personalized news feeds for new readers using stated interests and semantic topic modeling. Recency, credibility, and relevance scores ensure quality recommendations.',
    metric: '+28% click-through rate',
    metricSub: 'on recommended articles',
    features: ['Topic semantic modeling', 'Source credibility scoring', 'Recency bias control'],
    color: '#F59E0B',
    span: '',
  },
  {
    icon: '🔬',
    domain: 'Research',
    tagline: 'Paper Discovery',
    desc: 'Help new researchers discover relevant papers without citation history. Research area embeddings, keyword extraction, and citation graph traversal surface the most relevant work.',
    metric: '+61% relevant discovery',
    metricSub: 'vs keyword search baseline',
    features: ['Citation graph traversal', 'Semantic keyword matching', 'Author network analysis'],
    color: '#EC4899',
    span: '',
  },
  {
    icon: '💼',
    domain: 'Job Boards',
    tagline: 'Role Matching',
    desc: 'Match job seekers to relevant roles based on skills, experience, and profile semantics. Works for first-time users with no application history, improving placement rates significantly.',
    metric: '+39% placement rate',
    metricSub: 'for first-time job seekers',
    features: ['Skills semantic extraction', 'Salary expectation modeling', 'Culture fit inference'],
    color: '#06B6D4',
    span: 'md:col-span-2',
  },
];

export default function UseCasesPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main ref={sectionRef} className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="reveal mb-16">
          <span className="section-label">Applications</span>
          <h1
            className="text-3xl sm:text-4xl font-bold mt-3 mb-4"
            style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
          >
            Use Cases Across <span className="gradient-text">Every Domain</span>
          </h1>
          <p className="text-base max-w-xl" style={{ color: '#94A3B8' }}>
            ColdStart AI is domain-agnostic. The same engine powers recommendations
            across radically different verticals with consistent accuracy.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {useCases?.map((uc, i) => (
            <div
              key={uc?.domain}
              className={`reveal glass-card p-8 flex flex-col justify-between ${uc?.span} reveal-delay-${(i % 3) + 1}`}
              style={{ minHeight: '320px' }}
            >
              <div>
                {/* Icon + domain */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${uc?.color}20`, border: `1px solid ${uc?.color}30` }}
                  >
                    {uc?.icon}
                  </div>
                  <div>
                    <h2 className="text-base font-bold" style={{ color: '#E2E8F0' }}>{uc?.domain}</h2>
                    <p className="text-xs" style={{ color: uc?.color }}>{uc?.tagline}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed mb-5" style={{ color: '#94A3B8' }}>{uc?.desc}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {uc?.features?.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-2 py-1 rounded-lg"
                      style={{ background: `${uc?.color}10`, color: uc?.color, border: `1px solid ${uc?.color}20` }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metric + CTA */}
              <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div className="text-lg font-bold" style={{ color: uc?.color, fontFamily: 'var(--font-mono)' }}>{uc?.metric}</div>
                  <div className="text-xs" style={{ color: '#475569' }}>{uc?.metricSub}</div>
                </div>
                <Link
                  href="/demo"
                  className="text-xs font-semibold px-4 py-2 rounded-lg transition-all"
                  style={{ background: `${uc?.color}20`, color: uc?.color, border: `1px solid ${uc?.color}30` }}
                >
                  See Demo →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal text-center p-12 rounded-2xl"
          style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(96,165,250,0.2)' }}
        >
          <h2 className="text-2xl font-bold mb-3" style={{ color: '#E2E8F0' }}>Your domain not listed?</h2>
          <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>ColdStart AI is designed to work with any recommendation use case. The API is fully configurable for custom domains.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/demo" className="btn-primary">Try Live Demo</Link>
            <Link href="/integration" className="btn-secondary">View Integration Guide</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
