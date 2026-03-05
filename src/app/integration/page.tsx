'use client';

import { useState, useEffect, useRef } from 'react';
import SiteNav from '../homepage/components/SiteNav';
import Footer from '../../components/Footer';

const tabs = [
  { id: 'ecommerce', label: 'E-Commerce', icon: '🛒' },
  { id: 'streaming', label: 'Streaming', icon: '🎬' },
  { id: 'news', label: 'News', icon: '📰' },
  { id: 'research', label: 'Research', icon: '🔬' },
  { id: 'jobs', label: 'Jobs', icon: '💼' },
];

const tabContent: Record<string, { request: string; response: string; useCase: string }> = {
  ecommerce: {
    useCase: 'Recommend products to new shoppers with zero purchase history using profile semantics and trending signals.',
    request: `POST /api/v1/recommend
{
  "domain": "ecommerce",
  "user_profile": {
    "age_group": "25-34",
    "interests": ["technology", "productivity"],
    "location": "US",
    "device": "desktop"
  },
  "top_k": 5,
  "cold_start": true
}`,
    response: `{
  "status": "success",
  "latency_ms": 38,
  "cold_start": true,
  "recommendations": [
    {
      "product_id": "P001",
      "title": "Wireless Headphones",
      "category": "Electronics",
      "price_range": "$89-$199",
      "relevance_score": 0.94,
      "reasoning": "Tech interest + demographic match"
    }
  ]
}`,
  },
  streaming: {
    useCase: 'Surface relevant movies and shows for new subscribers without any watch history.',
    request: `POST /api/v1/recommend
{
  "domain": "streaming",
  "user_profile": {
    "genres_liked": ["sci-fi", "thriller"],
    "age_group": "18-35",
    "language": "en"
  },
  "top_k": 10,
  "cold_start": true
}`,
    response: `{
  "status": "success",
  "latency_ms": 41,
  "recommendations": [
    {
      "content_id": "M001",
      "title": "Inception",
      "genre": "Sci-Fi/Thriller",
      "year": 2010,
      "match_score": 0.96,
      "reasoning": "Genre preference alignment"
    }
  ]
}`,
  },
  news: {
    useCase: 'Curate personalized news feeds for new readers based on stated interests and semantic signals.',
    request: `POST /api/v1/recommend
{
  "domain": "news",
  "user_profile": {
    "topics": ["AI", "technology", "policy"],
    "reading_level": "advanced",
    "recency_bias": 0.8
  },
  "top_k": 8
}`,
    response: `{
  "status": "success",
  "latency_ms": 29,
  "recommendations": [
    {
      "article_id": "N001",
      "headline": "GPT-5 Achieves Human-Level Reasoning",
      "category": "AI/Technology",
      "source": "MIT Tech Review",
      "relevance_score": 0.96
    }
  ]
}`,
  },
  research: {
    useCase: 'Help new researchers discover relevant papers without citation history using topic embeddings.',
    request: `POST /api/v1/recommend
{
  "domain": "research",
  "user_profile": {
    "research_area": "machine learning",
    "keywords": ["cold start", "LLM", "recommendation"],
    "experience_level": "graduate"
  },
  "top_k": 6
}`,
    response: `{
  "status": "success",
  "latency_ms": 52,
  "recommendations": [
    {
      "paper_id": "R001",
      "title": "Attention Is All You Need",
      "authors": ["Vaswani et al."],
      "year": 2017,
      "citations": 87000,
      "relevance_score": 0.97
    }
  ]
}`,
  },
  jobs: {
    useCase: 'Match job seekers to relevant roles based on skills and profile semantics, even for first-time users.',
    request: `POST /api/v1/recommend
{
  "domain": "jobs",
  "user_profile": {
    "skills": ["Python", "PyTorch", "NLP"],
    "experience_years": 5,
    "preferred_location": "remote",
    "salary_expectation": 180000
  },
  "top_k": 5
}`,
    response: `{
  "status": "success",
  "latency_ms": 35,
  "recommendations": [
    {
      "job_id": "J001",
      "title": "Senior ML Engineer",
      "company": "Google DeepMind",
      "salary_range": "$180K-$250K",
      "match_score": 0.95,
      "reasoning": "Skills + experience alignment"
    }
  ]
}`,
  },
};

const integrationSteps = [
  { num: '01', title: 'Install SDK', desc: 'Add the ColdStart AI package to your project', code: 'npm install @coldstart-ai/sdk' },
  { num: '02', title: 'Configure API Key', desc: 'Initialize with your API key from the dashboard', code: 'const ai = new ColdStartAI({ apiKey: process.env.COLDSTART_API_KEY });' },
  { num: '03', title: 'Pass User Context', desc: 'Send user profile or item metadata to the API', code: 'const recs = await ai.recommend({ domain, userProfile });' },
  { num: '04', title: 'Receive Recommendations', desc: 'Get ranked results with confidence scores instantly', code: 'console.log(recs.recommendations); // Top-K results' },
];

const frameworks = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Vue', color: '#42B883' },
  { name: 'Angular', color: '#DD0031' },
  { name: 'Vanilla JS', color: '#F7DF1E' },
  { name: 'Python', color: '#3776AB' },
  { name: 'Node.js', color: '#339933' },
];

export default function IntegrationPage() {
  const [activeTab, setActiveTab] = useState('ecommerce');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal')?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const content = tabContent[activeTab];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main ref={sectionRef} className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="reveal mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="section-label">Developer Docs</span>
            <span className="badge badge-green">⚡ Plug & Play · Works in &lt;10 min</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
          >
            Integration <span className="gradient-text">Guide</span>
          </h1>
          <p className="text-base max-w-xl" style={{ color: '#94A3B8' }}>
            Embed ColdStart AI into any website or app in minutes. Works with any framework,
            any language, any domain.
          </p>
        </div>

        {/* Integration steps */}
        <div className="reveal mb-16">
          <h2 className="text-lg font-bold mb-6" style={{ color: '#E2E8F0' }}>Quick Start — 4 Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrationSteps.map((step, i) => (
              <div key={step.num} className={`glass-card p-6 reveal reveal-delay-${i + 1}`}>
                <div
                  className="text-3xl font-bold mb-4"
                  style={{ fontFamily: 'var(--font-mono)', color: 'rgba(96,165,250,0.3)' }}
                >
                  {step.num}
                </div>
                <h3 className="text-sm font-bold mb-2" style={{ color: '#E2E8F0' }}>{step.title}</h3>
                <p className="text-xs mb-4" style={{ color: '#64748B' }}>{step.desc}</p>
                <div
                  className="code-block text-xs"
                  style={{ padding: '10px 12px', fontSize: '10px', wordBreak: 'break-all' }}
                >
                  <span className="code-string">{step.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Framework badges */}
        <div className="reveal mb-16">
          <h2 className="text-lg font-bold mb-4" style={{ color: '#E2E8F0' }}>Supported Frameworks</h2>
          <div className="flex flex-wrap gap-3">
            {frameworks.map((fw) => (
              <div
                key={fw.name}
                className="flex items-center gap-2 px-4 py-2 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: fw.color }} />
                <span className="text-sm font-medium" style={{ color: '#CBD5E1' }}>{fw.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Domain-specific API examples */}
        <div className="reveal">
          <h2 className="text-lg font-bold mb-6" style={{ color: '#E2E8F0' }}>Domain-Specific Examples</h2>

          {/* Tab switcher */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Use case description */}
          <div
            className="p-4 rounded-xl mb-6"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}
          >
            <p className="text-sm" style={{ color: '#93C5FD' }}>💡 {content.useCase}</p>
          </div>

          {/* Code panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold mb-3" style={{ color: '#60A5FA', fontFamily: 'var(--font-mono)' }}>REQUEST</p>
              <div className="code-block" style={{ whiteSpace: 'pre', overflowX: 'auto' }}>
                {content.request.split('\n').map((line, i) => (
                  <div key={i}>
                    {line.includes('POST') ? (
                      <><span className="code-keyword">POST</span>{line.replace('POST', '')}</>
                    ) : line.includes('"') ? (
                      <span style={{ color: '#E2E8F0' }}>{line}</span>
                    ) : (
                      <span style={{ color: '#E2E8F0' }}>{line}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold mb-3" style={{ color: '#34D399', fontFamily: 'var(--font-mono)' }}>RESPONSE</p>
              <div className="code-block" style={{ whiteSpace: 'pre', overflowX: 'auto' }}>
                {content.response.split('\n').map((line, i) => (
                  <div key={i} style={{ color: '#E2E8F0' }}>{line}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
