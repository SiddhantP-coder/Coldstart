'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

const stats = [
  { value: '98.7%', label: 'Accuracy Score' },
  { value: '<50ms', label: 'Inference Latency' },
  { value: '12+', label: 'Domains Supported' },
  { value: '10K+', label: 'Integrations Ready' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const items = el.querySelectorAll('.hero-reveal');
    items.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = '1';
        (item as HTMLElement).style.transform = 'translateY(0)';
      }, i * 120);
    });
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: '80px', paddingBottom: '80px' }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid" />

      {/* Gradient orbs */}
      <div className="orb orb-blue" style={{ width: '600px', height: '600px', top: '-100px', left: '-100px' }} />
      <div className="orb orb-purple" style={{ width: '500px', height: '500px', bottom: '-50px', right: '-50px' }} />
      <div className="orb orb-teal" style={{ width: '300px', height: '300px', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Badge */}
        <div
          className="hero-reveal inline-flex items-center gap-2 mb-8"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <span className="badge badge-blue">✦ Universal AI Recommendation Engine</span>
          <span className="badge badge-green">Live Demo Available</span>
        </div>

        {/* Main heading */}
        <h1
          className="hero-reveal text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6 max-w-5xl"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)', color: '#E2E8F0', letterSpacing: '-0.02em' }}
        >
          Solve Cold Start.
          <br />
          <span className="gradient-text">Recommend Anything.</span>
          <br />
          <span style={{ color: '#94A3B8', fontSize: '0.7em', fontWeight: 400 }}>Integrate Everywhere.</span>
        </h1>

        {/* Subtitle */}
        <p
          className="hero-reveal text-base sm:text-xl max-w-2xl mb-10 leading-relaxed"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)', color: '#94A3B8' }}
        >
          A universal LLM-powered recommendation system that eliminates cold start problems
          with zero user history. Plug into any platform — e-commerce, streaming, research,
          news, jobs — and deliver accurate personalized recommendations from day one.
        </p>

        {/* CTA buttons */}
        <div
          className="hero-reveal flex flex-wrap gap-4 mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <Link href="/demo" className="btn-primary" style={{ fontSize: '15px', padding: '14px 28px' }}>
            <span>⚡</span> Try Live Demo
          </Link>
          <Link href="/integration" className="btn-secondary" style={{ fontSize: '15px', padding: '14px 28px' }}>
            <span>📦</span> View Integration Guide
          </Link>
        </div>

        {/* Stats row */}
        <div
          className="hero-reveal grid grid-cols-2 sm:grid-cols-4 gap-4"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)' }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-5 text-center"
            >
              <div
                className="text-2xl sm:text-3xl font-bold mb-1"
                style={{ fontFamily: 'var(--font-mono)', background: 'linear-gradient(135deg, #60A5FA, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                {stat.value}
              </div>
              <div className="text-xs" style={{ color: '#94A3B8', fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex items-center gap-3" style={{ color: '#475569' }}>
          <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, transparent, rgba(96,165,250,0.5))' }} />
          <span className="text-xs" style={{ fontFamily: 'var(--font-mono)' }}>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}