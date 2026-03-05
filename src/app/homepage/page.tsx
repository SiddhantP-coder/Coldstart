import React from 'react';
import type { Metadata } from 'next';
import SiteNav from './components/SiteNav';
import HeroSection from './components/HeroSection';
import HomepageFeatures from './components/HomepageFeatures';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'ColdStart AI — Universal LLM Recommendation Engine',
  description:
    'A universal AI-powered recommendation system that solves cold start problems. Integrate into any platform for highly accurate personalized recommendations from day one.',
  keywords: [
    'Cold Start Problem',
    'LLM Recommendation',
    'Feature Engineering',
    'Machine Learning',
    'Universal Recommendation Engine',
    'AI Integration',
  ],
};

export default function HomepagePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main>
        <HeroSection />
        <HomepageFeatures />
      </main>
      <Footer />
    </div>
  );
}