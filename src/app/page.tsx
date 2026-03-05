import React from 'react';
import type { Metadata } from 'next';
import SiteNav from './homepage/components/SiteNav';

export const metadata: Metadata = {
  title: 'ColdStart AI — Universal LLM Recommendation Engine',
  description:
    'A universal AI-powered recommendation system that solves cold start problems.',
};

export default function RootPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main style={{ paddingTop: '80px', paddingBottom: '80px', maxWidth: '1200px', margin: '0 auto', padding: '80px 1rem' }}>
        <h1 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '2rem', color: '#E2E8F0' }}>
          ColdStart AI
        </h1>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '3rem', color: '#94A3B8' }}>
          Universal LLM Recommendation Engine
        </p>
        <p style={{ textAlign: 'center', color: '#64748B' }}>
          This application is running successfully on port 4028.
        </p>
      </main>
    </div>
  );
}
