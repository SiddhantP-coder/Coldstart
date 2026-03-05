import React from 'react';
import Link from 'next/link';

const techStack = [
  { name: 'Next.js', color: '#E2E8F0' },
  { name: 'TypeScript', color: '#3B82F6' },
  { name: 'Python', color: '#34D399' },
  { name: 'PyTorch', color: '#EF4444' },
  { name: 'Transformers', color: '#F59E0B' },
];

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Demo', href: '/demo' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Integration', href: '/integration' },
  { label: 'Results', href: '/results' },
  { label: 'Use Cases', href: '/use-cases' },
];

export default function Footer() {
  return (
    <footer
      className="mt-16"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.3)' }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}
              >
                CS
              </div>
              <span
                className="font-bold text-base"
                style={{ background: 'linear-gradient(135deg, #60A5FA, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                ColdStart AI
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: '#64748B' }}>
              Universal LLM-powered recommendation engine that solves cold start problems
              across any domain or platform.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="text-xs px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                GitHub →
              </a>
              <a
                href="#"
                className="text-xs px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                Research Paper →
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold mb-4" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>NAVIGATION</h3>
            <div className="space-y-2">
              {navLinks?.map((link) => (
                <Link
                  key={link?.href}
                  href={link?.href}
                  className="block text-xs transition-colors"
                  style={{ color: '#64748B' }}
                >
                  {link?.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <h3 className="text-xs font-semibold mb-4" style={{ color: '#E2E8F0', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>TECH STACK</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {techStack?.map((tech) => (
                <span
                  key={tech?.name}
                  className="text-xs px-2 py-1 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.04)', color: tech?.color, border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {tech?.name}
                </span>
              ))}
            </div>
            <p className="text-xs" style={{ color: '#475569' }}>Academic Research Project · 2025–2026</p>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)', color: '#475569', fontFamily: 'var(--font-mono)' }}
        >
          <span>© 2026 ColdStart AI · All rights reserved</span>
          <span>AI/ML · NLP · Recommendation Systems · Feature Engineering</span>
        </div>
      </div>
    </footer>
  );
}