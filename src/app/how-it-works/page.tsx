'use client';

import { useEffect, useRef } from 'react';
import SiteNav from '../homepage/components/SiteNav';
import Footer from '../../components/Footer';

const steps = [
  {
    num: '01',
    title: 'Input Layer',
    subtitle: 'User Profile / Item Metadata / Context',
    desc: 'The system accepts any combination of user profile data, item metadata, and contextual signals. No prior interaction history required.',
    features: ['User demographics & preferences', 'Item attributes & descriptions', 'Session context & device signals', 'Temporal & geographic context'],
    color: '#3B82F6',
    icon: '📥',
  },
  {
    num: '02',
    title: 'Feature Engineering Module',
    subtitle: 'Semantic Embeddings + Behavioral Patterns',
    desc: 'Our proprietary feature engineering pipeline transforms raw inputs into rich multi-dimensional representations that capture semantic meaning and behavioral patterns.',
    features: ['Demographic feature extraction', 'Semantic text embeddings (BERT)', 'Contextual signal processing', 'Behavioral pattern inference'],
    color: '#8B5CF6',
    icon: '⚙️',
  },
  {
    num: '03',
    title: 'LLM Inference + Ranking',
    subtitle: 'Ranked Recommendations with Confidence Scores',
    desc: 'The fine-tuned LLM processes engineered features to generate a ranked list of recommendations with calibrated confidence scores and explanations.',
    features: ['Transformer-based scoring', 'Multi-objective ranking', 'Confidence calibration', 'Explainable output generation'],
    color: '#34D399',
    icon: '🎯',
  },
];

export default function HowItWorksPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal')?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <SiteNav />
      <main ref={sectionRef} className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">System Architecture</span>
          <h1
            className="text-3xl sm:text-4xl font-bold mt-3 mb-4"
            style={{ color: '#E2E8F0', letterSpacing: '-0.02em' }}
          >
            How It <span className="gradient-text">Works</span>
          </h1>
          <p className="text-base" style={{ color: '#94A3B8' }}>
            A three-stage pipeline that transforms raw user context into accurate,
            explainable recommendations — even with zero prior history.
          </p>
        </div>

        {/* Pipeline steps */}
        <div className="space-y-6 mb-20">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`reveal reveal-delay-${i + 1} glass-card p-8`}
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Step number + icon */}
                <div className="flex-shrink-0 flex flex-row lg:flex-col items-center lg:items-start gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="text-5xl font-bold"
                    style={{ fontFamily: 'var(--font-mono)', color: `${step.color}30`, lineHeight: 1 }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h2 className="text-xl font-bold" style={{ color: '#E2E8F0' }}>{step.title}</h2>
                    <span className="badge" style={{ background: `${step.color}20`, color: step.color, border: `1px solid ${step.color}40` }}>
                      {step.subtitle}
                    </span>
                  </div>
                  <p className="text-sm mb-5 leading-relaxed" style={{ color: '#94A3B8' }}>{step.desc}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {step.features.map((f) => (
                      <div
                        key={f}
                        className="p-3 rounded-xl text-xs"
                        style={{ background: `${step.color}10`, border: `1px solid ${step.color}20`, color: '#CBD5E1' }}
                      >
                        <span style={{ color: step.color }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center w-8 flex-shrink-0">
                    <div
                      className="w-px h-full"
                      style={{ background: `linear-gradient(to bottom, ${step.color}60, ${steps[i+1].color}60)` }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pipeline diagram */}
        <div className="reveal mb-20">
          <h2 className="text-xl font-bold mb-8" style={{ color: '#E2E8F0' }}>Visual Pipeline</h2>
          <div
            className="glass-card p-8 overflow-x-auto"
          >
            <div className="flex items-center gap-3 min-w-max mx-auto" style={{ width: 'fit-content' }}>
              {[
                { label: 'User Context', sub: 'Profile + Metadata', color: '#3B82F6' },
                { label: '→', sub: '', color: 'transparent' },
                { label: 'Feature Extractor', sub: 'BERT + Demographics', color: '#8B5CF6' },
                { label: '→', sub: '', color: 'transparent' },
                { label: 'Embedding Layer', sub: '768-dim vectors', color: '#8B5CF6' },
                { label: '→', sub: '', color: 'transparent' },
                { label: 'LLM Scorer', sub: 'Transformer', color: '#34D399' },
                { label: '→', sub: '', color: 'transparent' },
                { label: 'Ranked Output', sub: 'Top-K + Scores', color: '#34D399' },
              ].map((node, i) => (
                node.label === '→' ? (
                  <div key={i} className="text-2xl" style={{ color: '#334155' }}>→</div>
                ) : (
                  <div
                    key={i}
                    className="pipeline-node"
                    style={{
                      borderColor: `${node.color}40`,
                      background: `${node.color}10`,
                      minWidth: '120px',
                    }}
                  >
                    <div className="text-xs font-semibold mb-1" style={{ color: node.color, fontFamily: 'var(--font-mono)' }}>{node.label}</div>
                    <div className="text-xs" style={{ color: '#64748B' }}>{node.sub}</div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        {/* API code snippet */}
        <div className="reveal">
          <h2 className="text-xl font-bold mb-6" style={{ color: '#E2E8F0' }}>API Integration</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold mb-3" style={{ color: '#60A5FA', fontFamily: 'var(--font-mono)' }}>REQUEST</p>
              <div className="code-block">
                <div><span className="code-keyword">POST</span> <span className="code-string">/api/v1/recommend</span></div>
                <div className="code-comment mt-2">// Headers</div>
                <div><span className="code-key">Authorization</span>: <span className="code-string">Bearer YOUR_API_KEY</span></div>
                <div><span className="code-key">Content-Type</span>: <span className="code-string">application/json</span></div>
                <div className="mt-3 code-comment">// Body</div>
                <div>{'{'}</div>
                <div>{'  '}<span className="code-key">"domain"</span>: <span className="code-string">"ecommerce"</span>,</div>
                <div>{'  '}<span className="code-key">"user_profile"</span>: {'{'}</div>
                <div>{'    '}<span className="code-key">"age"</span>: <span className="code-number">28</span>,</div>
                <div>{'    '}<span className="code-key">"interests"</span>: [<span className="code-string">"tech"</span>, <span className="code-string">"productivity"</span>],</div>
                <div>{'    '}<span className="code-key">"description"</span>: <span className="code-string">"Software engineer..."</span></div>
                <div>{'  '}{'}'}</div>
                <div>{'}'}</div>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold mb-3" style={{ color: '#34D399', fontFamily: 'var(--font-mono)' }}>RESPONSE</p>
              <div className="code-block">
                <div>{'{'}</div>
                <div>{'  '}<span className="code-key">"status"</span>: <span className="code-string">"success"</span>,</div>
                <div>{'  '}<span className="code-key">"latency_ms"</span>: <span className="code-number">43</span>,</div>
                <div>{'  '}<span className="code-key">"cold_start"</span>: <span className="code-keyword">false</span>,</div>
                <div>{'  '}<span className="code-key">"recommendations"</span>: [</div>
                <div>{'    {'}</div>
                <div>{'      '}<span className="code-key">"id"</span>: <span className="code-string">"prod_001"</span>,</div>
                <div>{'      '}<span className="code-key">"title"</span>: <span className="code-string">"Wireless Headphones"</span>,</div>
                <div>{'      '}<span className="code-key">"score"</span>: <span className="code-number">0.94</span>,</div>
                <div>{'      '}<span className="code-key">"reasoning"</span>: <span className="code-string">"Tech profile match"</span></div>
                <div>{'    }'}</div>
                <div>{'  ]'}</div>
                <div>{'}'}</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
