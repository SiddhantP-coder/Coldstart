'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Demo', href: '/demo' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Integration', href: '/integration' },
  { label: 'Results', href: '/results' },
  { label: 'Use Cases', href: '/use-cases' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className="site-nav"
      style={{ boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none' }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}
            >
              CS
            </div>
            <span
              className="font-bold text-base gradient-text"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              ColdStart AI
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems?.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ color: 'var(--color-text-muted)' }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#E2E8F0'; (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'var(--color-text-muted)'; (e.target as HTMLElement).style.background = 'transparent'; }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/demo"
              className="hidden sm:inline-flex btn-primary text-sm"
              style={{ padding: '8px 18px', fontSize: '13px' }}
            >
              Try Demo
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="w-5 space-y-1">
                <div className="h-0.5 bg-gray-300 transition-all" style={{ transform: open ? 'rotate(45deg) translate(2px,5px)' : 'none' }} />
                <div className="h-0.5 bg-gray-300" style={{ opacity: open ? 0 : 1 }} />
                <div className="h-0.5 bg-gray-300" style={{ transform: open ? 'rotate(-45deg) translate(2px,-5px)' : 'none' }} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            className="lg:hidden pb-4 flex flex-col gap-1"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}
          >
            {navItems?.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/demo"
              className="btn-primary mt-2 justify-center"
              onClick={() => setOpen(false)}
            >
              Try Demo
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}