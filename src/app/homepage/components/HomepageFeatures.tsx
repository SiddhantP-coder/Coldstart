'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

const domains = [
  { icon: '🛒', name: 'E-Commerce', desc: 'Product recommendations with zero purchase history' },
  { icon: '🎬', name: 'Streaming', desc: 'Movie & show discovery for new subscribers' },
  { icon: '🎵', name: 'Music', desc: 'Playlist generation from taste signals' },
  { icon: '📰', name: 'News', desc: 'Article curation based on semantic interests' },
  { icon: '🔬', name: 'Research', desc: 'Paper discovery for new researchers' },
  { icon: '💼', name: 'Job Boards', desc: 'Role matching from profile semantics' },
];

export default function HomepageFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
      {/* Section header */}
      <div className="reveal mb-16">
        <span className="section-label">What We Solve</span>
        <h2
          className="text-3xl sm:text-4xl font-bold mt-3 mb-4"
          style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
        >
          One Engine.{' '}
          <span className="gradient-text">Every Domain.</span>
        </h2>
        <p className="text-base max-w-xl" style={{ color: '#94A3B8' }}>
          ColdStart AI is not domain-specific. It's a universal recommendation layer
          that plugs into any platform and starts delivering accurate results immediately.
        </p>
      </div>
      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        {/* Large feature card */}
        <div
          className="reveal glass-card p-8 md:col-span-2 relative overflow-hidden"
          style={{ minHeight: '280px' }}
        >
          <div className="orb orb-blue" style={{ width: '300px', height: '300px', top: '-100px', right: '-50px', position: 'absolute' }} />
          <div className="relative z-10">
            <div className="badge badge-blue mb-4">Core Technology</div>
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#E2E8F0' }}>LLM-Powered Cold Start Resolution</h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
              Traditional recommendation systems fail for new users with no history.
              Our LLM uses semantic understanding, demographic signals, and contextual
              features to generate accurate recommendations from the very first interaction.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Semantic Embeddings', 'Feature Engineering', 'Zero-Shot Learning', 'Context Awareness']?.map(tag => (
                <span key={tag} className="badge badge-purple">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Accuracy card */}
        <div className="reveal glass-card p-8 flex flex-col justify-between reveal-delay-1">
          <div>
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#E2E8F0' }}>47% Better</h3>
            <p className="text-sm" style={{ color: '#94A3B8' }}>than next-best baseline on cold start users across all tested datasets</p>
          </div>
          <div
            className="mt-6 h-2 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: '87%', background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }}
            />
          </div>
        </div>

        {/* Integration card */}
        <div className="reveal glass-card p-8 reveal-delay-2">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#E2E8F0' }}>Plug & Play</h3>
          <p className="text-sm mb-4" style={{ color: '#94A3B8' }}>Integrate in under 10 minutes with our REST API</p>
          <div
            className="code-block text-xs"
            style={{ padding: '12px 16px', fontSize: '11px' }}
          >
            <span className="code-keyword">POST</span>{' '}
            <span className="code-string">/api/recommend</span>
          </div>
        </div>

        {/* Domains grid card */}
        <div className="reveal glass-card p-8 md:col-span-2 reveal-delay-3">
          <h3 className="text-lg font-bold mb-6" style={{ color: '#E2E8F0' }}>Supported Domains</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {domains?.map((d) => (
              <div
                key={d?.name}
                className="p-3 rounded-xl transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="text-2xl mb-2">{d?.icon}</div>
                <div className="text-sm font-semibold mb-1" style={{ color: '#E2E8F0' }}>{d?.name}</div>
                <div className="text-xs" style={{ color: '#64748B' }}>{d?.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* CTA row */}
      <div className="reveal flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(96,165,250,0.2)' }}>
        <div>
          <h3 className="text-xl font-bold mb-1" style={{ color: '#E2E8F0' }}>Ready to see it in action?</h3>
          <p className="text-sm" style={{ color: '#94A3B8' }}>Try the live demo with real domain scenarios</p>
        </div>
        <div className="flex gap-3">
          <Link href="/demo" className="btn-primary">Launch Demo →</Link>
          <Link href="/how-it-works" className="btn-secondary">How It Works</Link>
        </div>
      </div>
    </section>
  );
}
